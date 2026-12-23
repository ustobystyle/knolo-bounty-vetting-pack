import { spawn } from 'node:child_process';
const config = process.argv[2];
const child = spawn('npx', ['-y', '@knolo/mcp@0.2.4', '--config', config], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '';
const pending = new Map();
child.stdout.on('data', (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i); buf = buf.slice(i + 1);
    if (!line.trim()) continue;
    const msg = JSON.parse(line);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  }
});
let id = 0;
function call(method, params) {
  return new Promise((res) => { const my = ++id; pending.set(my, res); child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: my, method, params }) + '\n'); });
}
function notify(method, params) { child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n'); }
const init = await call('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'knolo-pack-demo', version: '1.0.0' } });
console.log('INIT', JSON.stringify(init.result?.serverInfo ?? init));
notify('notifications/initialized', {});
const tools = await call('tools/list', {});
console.log('TOOLS', (tools.result?.tools ?? []).map(t => t.name).join(','));
const searchTool = (tools.result?.tools ?? []).find(t => t.name.includes('search'));
console.log('SCHEMA', JSON.stringify(searchTool?.inputSchema));
const res = await call('tools/call', { name: searchTool.name, arguments: { query: 'bounty vetting deadline eligibility payout' } });
console.log('SEARCH', JSON.stringify(res.result ?? res.error).slice(0, 4000));
child.stdin.end();
setTimeout(() => process.exit(0), 500);
