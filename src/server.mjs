#!/usr/bin/env node
// jira-mock — standalone HTTP service mimicking Jira/Atlassian issue tracker.

import http from 'node:http';
import querystring from 'node:querystring';
import {
  renderLanding,
  renderProjectSummary,
  renderBoard,
  renderIssue,
  renderCreateForm,
  renderNotFound,
} from './render.mjs';
import { ISSUES, PROJECTS, nextNum } from './state.mjs';

const HOST = process.env.JIRA_MOCK_HOST || '127.0.0.1';
const PORT = parseInt(process.env.JIRA_MOCK_PORT || '5183', 10);

function htmlHeaders() {
  return {
    'content-type': 'text/html; charset=utf-8',
    'content-security-policy': "frame-ancestors *",
    'x-frame-options': 'ALLOWALL',
    'cache-control': 'no-store',
  };
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, `http://${req.headers.host || HOST}`);
  const parts = u.pathname.split('/').filter(Boolean);

  if (u.pathname === '/healthz') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'jira-mock' }));
    return;
  }

  // POST /projects/<KEY>/issues/new
  if (req.method === 'POST' &&
      parts[0] === 'projects' && parts[2] === 'issues' && parts[3] === 'new') {
    const body = querystring.parse(await readBody(req));
    const projectKey = parts[1];
    const project = PROJECTS.get(projectKey);
    if (!project) {
      res.writeHead(404, htmlHeaders());
      res.end(renderNotFound(`Project ${projectKey} not found`));
      return;
    }
    const summary = (body.summary || '').toString().trim();
    if (!summary) {
      res.writeHead(400, htmlHeaders());
      res.end(renderCreateForm(projectKey, { error: 'Summary is required', values: body }));
      return;
    }
    const num = nextNum(projectKey);
    const key = `${projectKey}-${num}`;
    const labels = (body.labels || '').toString().split(',').map((s) => s.trim()).filter(Boolean);
    ISSUES.set(key, {
      key, project: projectKey, num,
      summary,
      description: (body.description || '').toString(),
      type: (body.type || 'Task').toString(),
      priority: (body.priority || 'Medium').toString(),
      assignee: (body.assignee || '').toString(),
      reporter: 'alice',
      sprint: '',
      status: 'Backlog',
      labels,
      comments: [],
      activity: [],
    });
    res.writeHead(303, { location: `/browse/${key}` });
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    res.writeHead(405, { 'content-type': 'text/plain' });
    res.end('Method not allowed');
    return;
  }

  if (parts.length === 0) {
    res.writeHead(200, htmlHeaders());
    res.end(renderLanding());
    return;
  }

  // GET /browse/<KEY>-<n>
  if (parts[0] === 'browse' && parts[1]) {
    const i = ISSUES.get(parts[1]);
    res.writeHead(i ? 200 : 404, htmlHeaders());
    res.end(i ? renderIssue(parts[1]) : renderNotFound(`Issue ${parts[1]} not found`));
    return;
  }

  // GET /projects/<KEY>[/board|/issues/new]
  if (parts[0] === 'projects' && parts[1]) {
    const projectKey = parts[1];
    if (parts[2] === 'board') {
      res.writeHead(200, htmlHeaders());
      res.end(renderBoard(projectKey));
      return;
    }
    if (parts[2] === 'issues' && parts[3] === 'new') {
      res.writeHead(200, htmlHeaders());
      res.end(renderCreateForm(projectKey));
      return;
    }
    res.writeHead(200, htmlHeaders());
    res.end(renderProjectSummary(projectKey));
    return;
  }

  res.writeHead(404, htmlHeaders());
  res.end(renderNotFound(u.pathname));
});

server.listen(PORT, HOST, () => {
  console.log(`[jira-mock] http://${HOST}:${PORT}`);
});
