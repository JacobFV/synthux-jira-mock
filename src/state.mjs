// In-memory state for jira-mock. Single module so server + render share it.

export const PROJECTS = new Map([
  ['ACME', { key: 'ACME', name: 'ACME Checkout',  lead: 'alice', type: 'Software', mark: 'A' }],
  ['PLAT', { key: 'PLAT', name: 'Platform',       lead: 'dan',   type: 'Software', mark: 'P' }],
  ['DES',  { key: 'DES',  name: 'Design System',  lead: 'carol', type: 'Software', mark: 'D' }],
]);

const STATUSES = ['Backlog', 'In Progress', 'In Review', 'Done'];

export const ISSUES = new Map();

function add(p) {
  const key = `${p.project}-${p.num}`;
  ISSUES.set(key, { ...p, key, comments: p.comments || [], activity: p.activity || [] });
}

// Seed realistic engineering issues for ACME
add({
  project: 'ACME', num: 421,
  summary: 'Checkout 5xx spike after redis pool deploy',
  type: 'Bug', status: 'Done', priority: 'Highest',
  assignee: 'alice', reporter: 'eve-pm', sprint: 'Sprint 24',
  labels: ['incident', 'p0'],
  description: 'Rolled back deploy abc123. p99 returned to baseline.\nPostmortem in docs.\n\nSteps:\n- Confirm rollback green\n- Add canary stage to inventory deploys\n- Update status page playbook',
  comments: [
    { author: 'alice',  time: '2026-05-27 10:09', text: 'rollback green, error rate back to 0.2%' },
    { author: 'carol',  time: '2026-05-27 10:14', text: 'postmortem doc started' },
  ],
});
add({
  project: 'ACME', num: 422,
  summary: 'Validate checkout totals when line item count is zero',
  type: 'Task', status: 'In Review', priority: 'High',
  assignee: 'bob', reporter: 'alice', sprint: 'Sprint 24',
  labels: ['checkout', 'v3'],
  description: 'Reject empty carts with a 422. Surface client-side message.',
  comments: [
    { author: 'bob', time: '2026-05-26 14:02', text: 'PR up: github.com/acme/api/pull/4821' },
  ],
});
add({
  project: 'ACME', num: 423,
  summary: 'Wire feature flag for Checkout v3',
  type: 'Story', status: 'In Progress', priority: 'High',
  assignee: 'alice', reporter: 'eve-pm', sprint: 'Sprint 24',
  labels: ['v3', 'feature-flag'],
  description: 'Gate the v3 flow on the launch-darkly key `checkout-v3`. Enable for staff users.',
  comments: [],
});
add({
  project: 'ACME', num: 424,
  summary: 'Design crit: order summary card v3',
  type: 'Task', status: 'In Progress', priority: 'Medium',
  assignee: 'carol', reporter: 'carol', sprint: 'Sprint 24',
  labels: ['design'],
  description: 'Review with eng + PM, finalize tokens.',
  comments: [],
});
add({
  project: 'ACME', num: 425,
  summary: 'Harmonize redis versions across environments',
  type: 'Task', status: 'Backlog', priority: 'Medium',
  assignee: '', reporter: 'carol', sprint: '',
  labels: ['platform', 'tech-debt'],
  description: 'Staging on 6.2, prod on 7.0. Pick one and roll.',
  comments: [],
});
add({
  project: 'ACME', num: 426,
  summary: 'Customer comms template for incidents',
  type: 'Task', status: 'Backlog', priority: 'Low',
  assignee: 'eve-pm', reporter: 'eve-pm', sprint: '',
  labels: ['ops'],
  description: 'Draft + legal review for the standard incident comms.',
  comments: [],
});
add({
  project: 'ACME', num: 427,
  summary: 'Order service test suite flakes on CI',
  type: 'Bug', status: 'In Progress', priority: 'Medium',
  assignee: 'dan', reporter: 'alice', sprint: 'Sprint 24',
  labels: ['ci', 'flake'],
  description: 'Intermittent timeout on the integration tests. Suspect db pool exhaustion.',
  comments: [],
});
add({
  project: 'ACME', num: 428,
  summary: 'Status page lagged the incident by 18 minutes',
  type: 'Task', status: 'Backlog', priority: 'High',
  assignee: '', reporter: 'eve-pm', sprint: '',
  labels: ['ops', 'p1'],
  description: 'Automate status updates from PagerDuty incidents.',
  comments: [],
});

export function listIssuesByProject(projectKey) {
  return Array.from(ISSUES.values())
    .filter((i) => i.project === projectKey)
    .sort((a, b) => a.num - b.num);
}

export function nextNum(projectKey) {
  const max = listIssuesByProject(projectKey).reduce((m, i) => Math.max(m, i.num), 0);
  return max + 1;
}

export { STATUSES };
