export class LoggingError extends Error { constructor(code, message) { super(message); this.code = code; } }
const role = (actor, required) => { if (actor.role !== required) throw new LoggingError('FORBIDDEN', 'The actor is not authorized for this supplier logging transition.'); };
export function createLoggingRegistry() {
  const policies = new Map(); const events = []; const audit = [];
  const log = (action, id, actor) => audit.push({ id: `AUD-${audit.length + 1}`, action, policyId: id, actor });
  const get = id => { const policy = policies.get(id); if (!policy) throw new LoggingError('NOT_FOUND', 'The supplier logging policy was not found.'); return policy; };
  return {
    define(actor, input) { role(actor, 'logging-engineer'); if (!/^LOG-[A-Z0-9]{3,}$/.test(input.id || '') || !input.supplier || !['operational', 'security'].includes(input.category)) throw new LoggingError('VALIDATION', 'Identifier, supplier, and supported log category are required.'); if (policies.has(input.id)) throw new LoggingError('CONFLICT', 'The supplier logging policy already exists.'); const policy = { id: input.id, supplier: input.supplier, category: input.category, state: 'draft' }; policies.set(policy.id, policy); log('policy.defined', policy.id, actor.id); return { ...policy }; },
    approve(actor, id, evidence) { role(actor, 'logging-governor'); const policy = get(id); if (policy.state !== 'draft') throw new LoggingError('CONFLICT', 'Only draft logging policies can be approved.'); if (!evidence || evidence.length < 25) throw new LoggingError('VALIDATION', 'Logging approval evidence is required.'); policy.state = 'active'; log('policy.approved', id, actor.id); return { ...policy }; },
    ingest(actor, id, input) { role(actor, 'logging-runtime'); const policy = get(id); if (policy.state !== 'active') throw new LoggingError('CONFLICT', 'Only active policies can receive log events.'); if (!input || !input.type || !input.message || input.message.length > 280) throw new LoggingError('VALIDATION', 'A bounded log event type and message are required.'); events.push({ policyId: id, type: input.type, message: input.message }); log('event.ingested', id, actor.id); return { accepted: true }; },
    retire(actor, id, reason) { role(actor, 'logging-governor'); const policy = get(id); if (policy.state !== 'active') throw new LoggingError('CONFLICT', 'Only active logging policies can retire.'); if (!reason || reason.length < 15) throw new LoggingError('VALIDATION', 'A detailed retirement reason is required.'); policy.state = 'retired'; log('policy.retired', id, actor.id); return { ...policy }; },
    count: () => policies.size, eventCount: () => events.length, audit: () => audit.map(item => ({ ...item }))
  };
}
