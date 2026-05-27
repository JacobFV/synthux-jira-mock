// Atlassian-flavored CSS for jira-mock. Inline, zero deps.

export const CSS = String.raw`
* { box-sizing: border-box; margin: 0; padding: 0 }
body {
  font-family: -apple-system, "Segoe UI", system-ui, "Helvetica Neue", sans-serif;
  background: #fafbfc; color: #172b4d; line-height: 1.4; font-size: 14px;
}
a { color: #0052cc; text-decoration: none }
a:hover { text-decoration: underline }
input, textarea, select, button { font: inherit }
button { cursor: pointer }

/* ---- Header ---- */
.header {
  background: white; border-bottom: 1px solid #dfe1e6;
  display: flex; align-items: center; gap: 16px;
  padding: 0 24px; height: 56px; position: sticky; top: 0; z-index: 30;
}
.header .brand {
  font-weight: 800; color: #0052cc; font-size: 18px;
  display: flex; align-items: center; gap: 8px;
}
.header .brand-mark {
  width: 24px; height: 24px; background: #0052cc; border-radius: 4px;
  display: inline-block;
}
.header .nav { display: flex; gap: 4px }
.header .nav a {
  padding: 6px 12px; color: #42526e; font-weight: 600; border-radius: 4px;
}
.header .nav a:hover { background: #f4f5f7; text-decoration: none }
.header .search {
  flex: 1; max-width: 400px; padding: 6px 12px;
  background: #f4f5f7; border: 1px solid #dfe1e6; border-radius: 4px;
  color: #172b4d;
}
.header .right { margin-left: auto; display: flex; align-items: center; gap: 12px }
.header .avatar {
  width: 32px; height: 32px; border-radius: 50%; background: #0052cc;
  color: white; font-weight: 700; display: flex; align-items: center;
  justify-content: center; font-size: 13px;
}

/* ---- Layout ---- */
.app { display: grid; grid-template-columns: 240px 1fr; min-height: calc(100vh - 56px) }
.side {
  background: white; border-right: 1px solid #dfe1e6; padding: 20px 0;
}
.side .project-title {
  padding: 0 20px 12px; font-size: 11px; font-weight: 700;
  letter-spacing: 0.6px; color: #5e6c84; text-transform: uppercase;
}
.side .project-name {
  padding: 0 20px 16px; font-size: 16px; font-weight: 700; color: #172b4d;
  display: flex; align-items: center; gap: 8px;
}
.side .project-name .avatar {
  width: 28px; height: 28px; background: #00875a; color: white;
  border-radius: 4px; display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px;
}
.side .nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 20px; color: #42526e; font-size: 14px; font-weight: 500;
}
.side .nav-item:hover { background: #f4f5f7; text-decoration: none }
.side .nav-item.active { background: #deebff; color: #0052cc; border-left: 3px solid #0052cc; padding-left: 17px }

/* ---- Main ---- */
.content { padding: 24px 32px }
.breadcrumb { color: #5e6c84; font-size: 13px; margin-bottom: 8px }
.breadcrumb a { color: #5e6c84 }
h1 { font-size: 24px; font-weight: 700; color: #172b4d; margin-bottom: 16px }
h2 { font-size: 18px; font-weight: 700; color: #172b4d; margin: 18px 0 10px }

.btn {
  background: #f4f5f7; color: #172b4d; border: 1px solid #dfe1e6;
  padding: 6px 12px; border-radius: 4px; font-weight: 600; font-size: 13px;
}
.btn:hover { background: #ebecf0 }
.btn-primary { background: #0052cc; color: white; border-color: #0052cc }
.btn-primary:hover { background: #0747a6 }
.btn-success { background: #00875a; color: white; border-color: #00875a }

/* ---- Board ---- */
.board-toolbar { display: flex; gap: 8px; margin: 12px 0 20px; align-items: center }
.board-toolbar input {
  padding: 6px 10px; border: 1px solid #dfe1e6; border-radius: 4px;
  width: 240px; background: white;
}
.board {
  display: grid; grid-template-columns: repeat(4, minmax(240px, 1fr));
  gap: 12px;
}
.column {
  background: #f4f5f7; border-radius: 4px; padding: 8px;
  display: flex; flex-direction: column;
}
.column-header {
  padding: 6px 10px 12px; color: #5e6c84; font-size: 12px;
  font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px;
  display: flex; justify-content: space-between;
}
.card {
  background: white; border-radius: 4px; padding: 10px 12px; margin-bottom: 8px;
  box-shadow: 0 1px 1px rgba(9,30,66,0.13); display: block;
  color: #172b4d;
}
.card:hover { background: #f4f5f7; text-decoration: none }
.card .summary { font-size: 14px; font-weight: 500; margin-bottom: 8px; color: #172b4d }
.card .meta {
  display: flex; gap: 8px; align-items: center; font-size: 12px; color: #5e6c84;
}
.card .meta .key { font-weight: 700 }
.card .priority { width: 12px; height: 12px; border-radius: 50% }
.card .priority.highest { background: #cd1316 }
.card .priority.high    { background: #de350b }
.card .priority.medium  { background: #ffab00 }
.card .priority.low     { background: #57d9a3 }
.card .priority.lowest  { background: #b3d4ff }
.card .type { font-size: 14px }
.card .avatar {
  width: 22px; height: 22px; border-radius: 50%; background: #0052cc;
  color: white; font-size: 10px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}

/* ---- Issue detail ---- */
.issue-grid { display: grid; grid-template-columns: 1fr 320px; gap: 24px }
.issue-main { background: white; border: 1px solid #dfe1e6; border-radius: 4px; padding: 24px }
.issue-side {
  background: white; border: 1px solid #dfe1e6; border-radius: 4px;
  padding: 16px; align-self: start;
}
.issue-side h3 {
  font-size: 12px; font-weight: 700; color: #5e6c84;
  text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 10px;
}
.field { display: grid; grid-template-columns: 110px 1fr; gap: 8px; padding: 6px 0 }
.field .label { color: #5e6c84; font-size: 13px }
.field .value { color: #172b4d; font-size: 13px; font-weight: 500 }

.status-pill {
  display: inline-block; padding: 2px 8px; border-radius: 3px;
  font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px;
}
.status-pill.todo       { background: #dfe1e6; color: #42526e }
.status-pill.inprogress { background: #deebff; color: #0747a6 }
.status-pill.inreview   { background: #fff0b3; color: #974f0c }
.status-pill.done       { background: #e3fcef; color: #006644 }

.description, .activity-block, .comments-block {
  margin-top: 16px; color: #172b4d; font-size: 14px; line-height: 1.6;
}
.description p { margin-bottom: 8px }
.description ul { margin: 8px 0 8px 20px }

.comment {
  border-top: 1px solid #dfe1e6; padding: 12px 0;
  display: grid; grid-template-columns: 40px 1fr; gap: 10px;
}
.comment .avatar {
  width: 32px; height: 32px; border-radius: 50%; background: #0052cc;
  color: white; font-weight: 700; display: flex; align-items: center;
  justify-content: center; font-size: 13px;
}
.comment .meta { font-size: 13px; color: #5e6c84 }
.comment .meta .who { font-weight: 700; color: #172b4d; margin-right: 8px }
.comment .body { margin-top: 4px; font-size: 14px; color: #172b4d; white-space: pre-wrap }

.label-chip {
  display: inline-block; padding: 2px 6px; background: #dfe1e6;
  color: #42526e; border-radius: 3px; font-size: 11px; margin-right: 4px;
}

/* ---- Projects listing ---- */
.projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px }
.project-card {
  background: white; border: 1px solid #dfe1e6; border-radius: 4px;
  padding: 16px; display: flex; gap: 12px; align-items: center;
  color: #172b4d;
}
.project-card:hover { border-color: #0052cc; text-decoration: none }
.project-card .pa {
  width: 40px; height: 40px; background: #00875a; color: white;
  border-radius: 4px; display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 16px;
}
.project-card .name { font-weight: 700; font-size: 15px }
.project-card .key  { color: #5e6c84; font-size: 12px }

/* ---- Forms ---- */
.form { background: white; border: 1px solid #dfe1e6; border-radius: 4px; padding: 24px; max-width: 720px }
.form .row { margin-bottom: 14px; display: flex; flex-direction: column; gap: 4px }
.form .row label { font-size: 12px; font-weight: 700; color: #5e6c84 }
.form .row input, .form .row textarea, .form .row select {
  padding: 6px 10px; border: 1px solid #dfe1e6; border-radius: 4px;
  background: white; color: #172b4d;
}
.form .row textarea { min-height: 120px; resize: vertical }
.form .actions { display: flex; gap: 8px; margin-top: 12px }

/* ---- Tables ---- */
.issue-table { width: 100%; border-collapse: collapse; background: white; border: 1px solid #dfe1e6; border-radius: 4px }
.issue-table th, .issue-table td {
  text-align: left; padding: 8px 12px; border-bottom: 1px solid #dfe1e6; font-size: 13px;
}
.issue-table th { background: #f4f5f7; color: #5e6c84; font-weight: 700 }
.issue-table tr:last-child td { border-bottom: none }
.issue-table td a { color: #0052cc; font-weight: 600 }
`;
