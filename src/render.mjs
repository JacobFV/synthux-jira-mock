// Pure HTML rendering for jira-mock.

import { CSS } from './css.mjs';
import { PROJECTS, ISSUES, STATUSES, listIssuesByProject } from './state.mjs';

export function escape(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function initials(name) {
  if (!name) return '?';
  return name.split(/[\s-]+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
}

function statusClass(s) {
  return s.toLowerCase().replace(/\s+/g, '');
}

function typeIcon(t) {
  return { Bug: '🐞', Task: '✅', Story: '📗', Epic: '⚡' }[t] || '◆';
}

function header() {
  return `
<div class="header">
  <a class="brand" href="/"><span class="brand-mark"></span> Jira</a>
  <nav class="nav">
    <a href="/">Your work</a>
    <a href="/">Projects</a>
    <a href="#">Filters</a>
    <a href="#">Dashboards</a>
  </nav>
  <input class="search" placeholder="Search" />
  <div class="right">
    <button class="btn-primary btn" onclick="location.href='/projects/ACME/issues/new'">Create</button>
    <span class="avatar">AL</span>
  </div>
</div>`;
}

function sidebar(project, active) {
  const p = project;
  return `<aside class="side">
    <div class="project-title">Project</div>
    <div class="project-name"><span class="avatar">${escape(p.mark)}</span> ${escape(p.name)}</div>
    <a class="nav-item ${active === 'summary' ? 'active' : ''}" href="/projects/${escape(p.key)}">📊 Summary</a>
    <a class="nav-item ${active === 'board' ? 'active' : ''}" href="/projects/${escape(p.key)}/board">🗂 Board</a>
    <a class="nav-item ${active === 'backlog' ? 'active' : ''}" href="/projects/${escape(p.key)}">📋 Backlog</a>
    <a class="nav-item" href="/projects/${escape(p.key)}/issues/new">＋ Create issue</a>
    <a class="nav-item" href="#">⚙ Project settings</a>
  </aside>`;
}

function shell(body) {
  return `<!DOCTYPE html><html><head>
  <meta charset="utf-8" />
  <title>Jira</title>
  <style>${CSS}</style>
</head><body>${header()}${body}</body></html>`;
}

export function renderLanding() {
  const cards = Array.from(PROJECTS.values()).map((p) => `
    <a class="project-card" href="/projects/${escape(p.key)}">
      <span class="pa">${escape(p.mark)}</span>
      <div>
        <div class="name">${escape(p.name)}</div>
        <div class="key">${escape(p.key)} ● ${escape(p.type)} ● Lead: ${escape(p.lead)}</div>
      </div>
    </a>`).join('');
  const body = `<div class="content" style="grid-column:1/-1">
    <div class="breadcrumb">Projects</div>
    <h1>Projects</h1>
    <div class="projects-grid">${cards}</div>
  </div>`;
  return shell(body);
}

export function renderProjectSummary(projectKey) {
  const p = PROJECTS.get(projectKey);
  if (!p) return renderNotFound(`Project ${projectKey} not found`);
  const issues = listIssuesByProject(projectKey);
  const rows = issues.map((i) => `
    <tr>
      <td><a href="/browse/${escape(i.key)}">${escape(i.key)}</a></td>
      <td>${typeIcon(i.type)} ${escape(i.type)}</td>
      <td><a href="/browse/${escape(i.key)}">${escape(i.summary)}</a></td>
      <td><span class="status-pill ${statusClass(i.status)}">${escape(i.status)}</span></td>
      <td>${escape(i.priority)}</td>
      <td>${escape(i.assignee || '—')}</td>
      <td>${escape(i.sprint || '—')}</td>
    </tr>`).join('');

  const body = `<div class="app">${sidebar(p, 'summary')}
  <div class="content">
    <div class="breadcrumb"><a href="/">Projects</a> / ${escape(p.name)}</div>
    <h1>${escape(p.name)}</h1>
    <div style="margin-bottom:16px;display:flex;gap:8px">
      <a class="btn-primary btn" href="/projects/${escape(p.key)}/board">Open board</a>
      <a class="btn" href="/projects/${escape(p.key)}/issues/new">＋ Create issue</a>
    </div>
    <h2>Issues</h2>
    <table class="issue-table">
      <thead><tr><th>Key</th><th>Type</th><th>Summary</th><th>Status</th><th>Priority</th><th>Assignee</th><th>Sprint</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div></div>`;
  return shell(body);
}

export function renderBoard(projectKey) {
  const p = PROJECTS.get(projectKey);
  if (!p) return renderNotFound(`Project ${projectKey} not found`);
  const issues = listIssuesByProject(projectKey);
  const cols = STATUSES.map((s) => {
    const items = issues.filter((i) => i.status === s);
    const cards = items.map((i) => `
      <a class="card" href="/browse/${escape(i.key)}">
        <div class="summary">${escape(i.summary)}</div>
        <div class="meta">
          <span class="type">${typeIcon(i.type)}</span>
          <span class="key">${escape(i.key)}</span>
          <span class="priority ${escape(i.priority.toLowerCase())}" title="${escape(i.priority)}"></span>
          <span style="margin-left:auto" class="avatar" title="${escape(i.assignee || 'unassigned')}">${escape(initials(i.assignee))}</span>
        </div>
      </a>`).join('');
    return `<div class="column">
      <div class="column-header"><span>${escape(s)}</span><span>${items.length}</span></div>
      ${cards || '<div class="muted" style="color:#5e6c84;padding:8px;font-size:12px">No issues</div>'}
    </div>`;
  }).join('');

  const body = `<div class="app">${sidebar(p, 'board')}
  <div class="content">
    <div class="breadcrumb"><a href="/">Projects</a> / <a href="/projects/${escape(p.key)}">${escape(p.name)}</a> / Board</div>
    <h1>${escape(p.name)} board</h1>
    <div class="board-toolbar">
      <input placeholder="Search board" />
      <button class="btn">Group by: Status</button>
      <button class="btn">Insights</button>
    </div>
    <div class="board">${cols}</div>
  </div></div>`;
  return shell(body);
}

export function renderIssue(issueKey) {
  const i = ISSUES.get(issueKey);
  if (!i) return renderNotFound(`Issue ${issueKey} not found`);
  const p = PROJECTS.get(i.project);
  const descLines = i.description.split('\n').map((l) => `<p>${escape(l)}</p>`).join('');
  const comments = i.comments.map((c) => `
    <div class="comment">
      <div class="avatar">${escape(initials(c.author))}</div>
      <div>
        <div class="meta"><span class="who">${escape(c.author)}</span><span>${escape(c.time)}</span></div>
        <div class="body">${escape(c.text)}</div>
      </div>
    </div>`).join('');
  const labels = i.labels.map((l) => `<span class="label-chip">${escape(l)}</span>`).join('');

  const body = `<div class="app">${sidebar(p, '')}
  <div class="content">
    <div class="breadcrumb"><a href="/">Projects</a> / <a href="/projects/${escape(p.key)}">${escape(p.name)}</a> / <a href="/browse/${escape(i.key)}">${escape(i.key)}</a></div>
    <div class="issue-grid">
      <div class="issue-main">
        <div style="color:#5e6c84;font-size:13px;font-weight:600;margin-bottom:6px">${typeIcon(i.type)} ${escape(i.type)} ${escape(i.key)}</div>
        <h1 style="margin-bottom:12px">${escape(i.summary)}</h1>
        <div style="display:flex;gap:8px;margin-bottom:16px">
          <button class="btn-primary btn">Edit</button>
          <button class="btn">Add comment</button>
          <button class="btn">Assign</button>
        </div>
        <h2>Description</h2>
        <div class="description">${descLines}</div>
        <h2>Comments</h2>
        <div class="comments-block">${comments || '<p style="color:#5e6c84">No comments yet.</p>'}</div>
        <h2>Activity</h2>
        <div class="activity-block">
          <p style="color:#5e6c84;font-size:13px">${escape(i.reporter)} created this issue.</p>
        </div>
      </div>
      <aside class="issue-side">
        <h3>Details</h3>
        <div class="field"><div class="label">Status</div><div class="value"><span class="status-pill ${statusClass(i.status)}">${escape(i.status)}</span></div></div>
        <div class="field"><div class="label">Assignee</div><div class="value">${escape(i.assignee || 'Unassigned')}</div></div>
        <div class="field"><div class="label">Reporter</div><div class="value">${escape(i.reporter)}</div></div>
        <div class="field"><div class="label">Priority</div><div class="value">${escape(i.priority)}</div></div>
        <div class="field"><div class="label">Labels</div><div class="value">${labels || '—'}</div></div>
        <div class="field"><div class="label">Sprint</div><div class="value">${escape(i.sprint || '—')}</div></div>
        <div class="field"><div class="label">Project</div><div class="value">${escape(p.name)}</div></div>
      </aside>
    </div>
  </div></div>`;
  return shell(body);
}

export function renderCreateForm(projectKey, { error = '', values = {} } = {}) {
  const p = PROJECTS.get(projectKey);
  if (!p) return renderNotFound(`Project ${projectKey} not found`);
  const opt = (name, choices, selected) =>
    choices.map((c) => `<option value="${escape(c)}"${c === selected ? ' selected' : ''}>${escape(c)}</option>`).join('');
  const body = `<div class="app">${sidebar(p, '')}
  <div class="content">
    <div class="breadcrumb"><a href="/">Projects</a> / <a href="/projects/${escape(p.key)}">${escape(p.name)}</a> / Create issue</div>
    <h1>Create issue</h1>
    ${error ? `<div style="background:#ffebe6;color:#bf2600;padding:8px 12px;border-radius:4px;margin-bottom:12px">${escape(error)}</div>` : ''}
    <form class="form" method="POST" action="/projects/${escape(p.key)}/issues/new">
      <div class="row"><label>Summary</label><input name="summary" required value="${escape(values.summary || '')}" /></div>
      <div class="row"><label>Description</label><textarea name="description">${escape(values.description || '')}</textarea></div>
      <div class="row"><label>Type</label><select name="type">${opt('type', ['Task','Bug','Story','Epic'], values.type || 'Task')}</select></div>
      <div class="row"><label>Priority</label><select name="priority">${opt('priority', ['Highest','High','Medium','Low','Lowest'], values.priority || 'Medium')}</select></div>
      <div class="row"><label>Assignee</label><input name="assignee" value="${escape(values.assignee || '')}" /></div>
      <div class="row"><label>Labels (comma-separated)</label><input name="labels" value="${escape(values.labels || '')}" /></div>
      <div class="actions">
        <button class="btn-primary btn" type="submit">Create</button>
        <a class="btn" href="/projects/${escape(p.key)}">Cancel</a>
      </div>
    </form>
  </div></div>`;
  return shell(body);
}

export function renderNotFound(msg) {
  const body = `<div class="content" style="grid-column:1/-1">
    <div class="breadcrumb"><a href="/">Projects</a></div>
    <h1>Not found</h1>
    <p>${escape(msg)}</p>
  </div>`;
  return shell(body);
}
