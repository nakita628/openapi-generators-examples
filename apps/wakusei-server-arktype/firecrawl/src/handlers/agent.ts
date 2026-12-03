import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AgentExchangeSummarySchema,
  AgentPendingApprovalSchema,
  AgentTraceEventSchema,
  AuditMetadataSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const getAgent = os
  .route({
    method: 'GET',
    path: '/agent',
    tags: ['Agent'],
    summary: 'List agent runs',
    successDescription: 'List of agent runs, most recent first',
  })
  .input(
    type({
      'before?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'agents?': type(
        type({
          'id?': 'string.uuid',
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'targetHint?': type('string').describe(
            "Short hint describing the run's target (first URL or prompt)",
          ),
          'origin?': type('string').describe('Origin of the run (e.g. "api")'),
          'integration?': type('string').describe(
            'Integration identifier, if the run was started with one',
          ),
          'settings?': type({ 'hidden?': 'boolean', 'starred?': 'boolean', 'label?': 'string' }),
          'status?': "'processing' | 'completed' | 'failed'",
          'options?': type({
            'urls?': 'string.url[]',
            'prompt?': 'string',
            'schema?': type({}),
            'model?': type("'spark-2' | 'spark-1-pro' | 'spark-1-mini'").describe(
              'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
            ),
            'effort?': type("'low' | 'medium' | 'high'").describe(
              'Reasoning budget used for the agent run (only present for runs that set effort)',
            ),
          }).describe('Options the run was started with'),
        }),
      ).array(),
      'next?': type('string').describe(
        'Absolute URL of the next page. Only present when more pages exist.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgent = os
  .route({
    method: 'POST',
    path: '/agent',
    tags: ['Agent'],
    summary: 'Start an agent task for agentic data extraction',
    successDescription: 'Agent task started successfully',
  })
  .input(
    type({
      'urls?': type('string.url[]').describe('Optional list of URLs to constrain the agent to'),
      prompt: type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The prompt describing what data to extract'),
      'schema?': type({}).describe('Optional JSON schema to structure the extracted data'),
      'maxCredits?': type('number').describe(
        'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
      ),
      'strictConstrainToURLs?': type('boolean').describe(
        'If true, agent will only visit URLs provided in the urls array',
      ),
      'model?': type("'spark-2' | 'spark-1-mini' | 'spark-1-pro'").describe(
        'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
      ),
      'effort?': type("'low' | 'medium' | 'high'").describe(
        'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
      ),
      'webhook?': type({
        url: type('string.url').describe('The URL to send webhook events to.'),
        'headers?': type({ '[string]': 'string' }).describe('Headers to send to the webhook URL.'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Custom metadata that will be included in all webhook payloads for this agent job.',
        ),
        'events?': type("'started' | 'action' | 'completed' | 'failed' | 'cancelled'")
          .array()
          .describe('The events to send to the webhook URL. Defaults to all events.'),
      }).describe(
        'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
      ),
      'auditMetadata?': AuditMetadataSchema,
      'threatProtection?': ThreatProtectionOverrideSchema,
      'threadId?': type('string.uuid').describe(
        "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
      ),
      'mode?': type("'extract' | 'chat'").describe(
        "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
      ),
      'exchange?': type({
        'enabled?': type('boolean').describe(
          'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
        ),
        'toolkits?': type('string[]')
          .and(type('unknown[] <= 5'))
          .describe(
            'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
          ),
        'maxCalls?': type('number.integer >= 1 & number.integer <= 30').describe(
          'Most provider calls the agent may make in this turn.',
        ),
        'requireApproval?': type('boolean').describe(
          'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
        ),
        'approve?': type({
          approvalId: type('string.uuid').describe('The `pendingApproval.id` to answer.'),
          'callIds?': type('string[]').describe(
            'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
          ),
          'always?': type('boolean').describe(
            'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
          ),
          '+': 'reject',
        }).describe(
          'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
        ),
        'decline?': type({
          approvalId: type('string.uuid').describe('The `pendingApproval.id` to answer.'),
          '+': 'reject',
        }).describe(
          'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
        ),
        'onTermsRequired?': type("'skip' | 'ask'").describe(
          "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
        ),
        '+': 'reject',
      }).describe(
        "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
      ),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'id?': 'string.uuid',
      'threadId?': type('string.uuid').describe(
        'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
      ),
      'threadTurn?': type('number.integer').describe(
        "This run's turn in the thread, starting at 1.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentJobId = os
  .route({
    method: 'GET',
    path: '/agent/{jobId}',
    tags: ['Agent'],
    summary: 'Get the status of an agent job',
    successDescription: 'Successful response',
  })
  .input(type({ jobId: type('string.uuid') }))
  .output(
    type({
      'success?': 'boolean',
      'status?': "'processing' | 'completed' | 'failed'",
      'data?': type({}).describe(
        'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
      ),
      'partial?': type('unknown').describe(
        'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
      ),
      'partialSchemaValid?': type('boolean').describe(
        "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
      ),
      'stopReason?': type("'credit_limit_reached'").describe(
        'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
      ),
      'message?': type('string').describe(
        'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
      ),
      'model?': type("'spark-2' | 'spark-1-pro' | 'spark-1-mini'").describe(
        'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
      ),
      'effort?': type("'low' | 'medium' | 'high'").describe(
        'Reasoning budget used for the agent run (only present for runs that set effort)',
      ),
      'error?': type('string').describe('Error message (only present when status is failed)'),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'creditsUsed?': 'number',
      'threadId?': type('string.uuid').describe('The thread this run belongs to.'),
      'threadTurn?': type('number.integer').describe(
        "This run's turn in the thread, starting at 1.",
      ),
      'mode?': "'extract' | 'chat'",
      'suggestions?': type(type({ 'label?': 'string', 'prompt?': 'string' }))
        .array()
        .describe('Follow-ups the agent offers for the next turn of the thread.'),
      'pendingApproval?': AgentPendingApprovalSchema,
      'exchange?': AgentExchangeSummarySchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgentJobId = os
  .route({
    method: 'DELETE',
    path: '/agent/{jobId}',
    tags: ['Agent'],
    summary: 'Cancel an agent job',
    successDescription: 'Agent job cancelled successfully',
  })
  .input(type({ jobId: type('string.uuid') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentJobIdTrace = os
  .route({
    method: 'GET',
    path: '/agent/{jobId}/trace',
    tags: ['Agent'],
    summary: 'Get the execution trace of an agent job',
    successDescription: 'Successful response',
  })
  .input(type({ jobId: type('string.uuid'), 'liveView?': type("'true' | 'false'") }))
  .output(
    type({
      'success?': 'boolean',
      'id?': 'string.uuid',
      'events?': type(AgentTraceEventSchema)
        .array()
        .describe(
          'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
        ),
      'creditsUsed?': type('number').describe(
        'Credits consumed so far, capped at maxCredits if one was set.',
      ),
      'activeBrowserSessions?': type(
        type({
          'id?': 'string',
          'liveViewUrl?': 'string',
          'viewport?': type({ 'width?': 'number', 'height?': 'number' }),
        }),
      )
        .array()
        .describe('Currently active browser sessions (only present when liveView=true).'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentJobIdSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/agent/{jobId}/snapshots/{snapshotId}',
    tags: ['Agent'],
    summary: 'Get an output snapshot of an agent job',
    successDescription: 'Successful response',
  })
  .input(type({ jobId: type('string.uuid'), snapshotId: type('string.uuid') }))
  .output(
    type({
      'success?': 'boolean',
      'id?': 'string.uuid',
      'snapshotId?': 'string.uuid',
      'snapshot?': type('string').describe(
        "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
