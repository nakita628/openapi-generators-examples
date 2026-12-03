import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.boolean(),
        agents: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              createdAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              targetHint: v.pipe(
                v.string(),
                v.description("Short hint describing the run's target (first URL or prompt)"),
              ),
              origin: v.pipe(v.string(), v.description('Origin of the run (e.g. "api")')),
              integration: v.pipe(
                v.string(),
                v.description('Integration identifier, if the run was started with one'),
              ),
              settings: v.partial(
                v.object({ hidden: v.boolean(), starred: v.boolean(), label: v.string() }),
              ),
              status: v.picklist(['processing', 'completed', 'failed']),
              options: v.pipe(
                v.partial(
                  v.object({
                    urls: v.array(v.pipe(v.string(), v.url())),
                    prompt: v.string(),
                    schema: v.object({}),
                    model: v.pipe(
                      v.picklist(['spark-2', 'spark-1-pro', 'spark-1-mini']),
                      v.description(
                        'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                      ),
                    ),
                    effort: v.pipe(
                      v.picklist(['low', 'medium', 'high']),
                      v.description(
                        'Reasoning budget used for the agent run (only present for runs that set effort)',
                      ),
                    ),
                  }),
                ),
                v.description('Options the run was started with'),
              ),
            }),
          ),
        ),
        next: v.pipe(
          v.string(),
          v.description('Absolute URL of the next page. Only present when more pages exist.'),
        ),
      }),
    ),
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
    v.object({
      urls: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Optional list of URLs to constrain the agent to'),
        ),
      ),
      prompt: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('The prompt describing what data to extract'),
      ),
      schema: v.optional(
        v.pipe(v.object({}), v.description('Optional JSON schema to structure the extracted data')),
      ),
      maxCredits: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
          ),
        ),
      ),
      strictConstrainToURLs: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If true, agent will only visit URLs provided in the urls array'),
        ),
      ),
      model: v.pipe(
        v.optional(v.picklist(['spark-2', 'spark-1-mini', 'spark-1-pro']), 'spark-2'),
        v.description(
          'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
        ),
      ),
      effort: v.optional(
        v.pipe(
          v.picklist(['low', 'medium', 'high']),
          v.description(
            'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
          ),
        ),
      ),
      webhook: v.optional(
        v.pipe(
          v.object({
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The URL to send webhook events to.'),
            ),
            headers: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Headers to send to the webhook URL.'),
              ),
            ),
            metadata: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description(
                  'Custom metadata that will be included in all webhook payloads for this agent job.',
                ),
              ),
            ),
            events: v.pipe(
              v.optional(
                v.array(v.picklist(['started', 'action', 'completed', 'failed', 'cancelled'])),
                ['started', 'action', 'completed', 'failed', 'cancelled'],
              ),
              v.description('The events to send to the webhook URL. Defaults to all events.'),
            ),
          }),
          v.description(
            'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
          ),
        ),
      ),
      auditMetadata: v.optional(AuditMetadataSchema),
      threatProtection: v.optional(ThreatProtectionOverrideSchema),
      threadId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
          ),
        ),
      ),
      mode: v.pipe(
        v.optional(v.picklist(['extract', 'chat']), 'extract'),
        v.description(
          "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
        ),
      ),
      exchange: v.optional(
        v.pipe(
          v.strictObject({
            enabled: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
              ),
            ),
            toolkits: v.optional(
              v.pipe(
                v.pipe(v.array(v.string()), v.maxLength(5)),
                v.description(
                  'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
                ),
              ),
            ),
            maxCalls: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 16),
              v.description('Most provider calls the agent may make in this turn.'),
            ),
            requireApproval: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
              ),
            ),
            approve: v.optional(
              v.pipe(
                v.strictObject({
                  approvalId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The `pendingApproval.id` to answer.'),
                  ),
                  callIds: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                      ),
                    ),
                  ),
                  always: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description(
                      'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                    ),
                  ),
                }),
                v.description(
                  'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
                ),
              ),
            ),
            decline: v.optional(
              v.pipe(
                v.strictObject({
                  approvalId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The `pendingApproval.id` to answer.'),
                  ),
                }),
                v.description(
                  'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
                ),
              ),
            ),
            onTermsRequired: v.pipe(
              v.optional(v.picklist(['skip', 'ask']), 'skip'),
              v.description(
                "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
              ),
            ),
          }),
          v.description(
            "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.boolean(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
          ),
        ),
        threadTurn: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("This run's turn in the thread, starting at 1."),
        ),
      }),
    ),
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
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.object({
      success: v.optional(v.boolean()),
      status: v.optional(v.picklist(['processing', 'completed', 'failed'])),
      data: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
          ),
        ),
      ),
      partial: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
          ),
        ),
      ),
      partialSchemaValid: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
          ),
        ),
      ),
      stopReason: v.optional(
        v.pipe(
          v.literal('credit_limit_reached'),
          v.description(
            'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
          ),
        ),
      ),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
          ),
        ),
      ),
      model: v.pipe(
        v.optional(v.picklist(['spark-2', 'spark-1-pro', 'spark-1-mini']), 'spark-2'),
        v.description(
          'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
        ),
      ),
      effort: v.optional(
        v.pipe(
          v.picklist(['low', 'medium', 'high']),
          v.description(
            'Reasoning budget used for the agent run (only present for runs that set effort)',
          ),
        ),
      ),
      error: v.optional(
        v.pipe(v.string(), v.description('Error message (only present when status is failed)')),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creditsUsed: v.optional(v.number()),
      threadId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The thread this run belongs to.'),
        ),
      ),
      threadTurn: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("This run's turn in the thread, starting at 1."),
        ),
      ),
      mode: v.optional(v.picklist(['extract', 'chat'])),
      suggestions: v.optional(
        v.pipe(
          v.array(v.partial(v.object({ label: v.string(), prompt: v.string() }))),
          v.description('Follow-ups the agent offers for the next turn of the thread.'),
        ),
      ),
      pendingApproval: v.optional(AgentPendingApprovalSchema),
      exchange: v.optional(AgentExchangeSummarySchema),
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
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentJobIdTrace = os
  .route({
    method: 'GET',
    path: '/agent/{jobId}/trace',
    tags: ['Agent'],
    summary: 'Get the execution trace of an agent job',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      liveView: v.optional(v.picklist(['true', 'false'])),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.boolean(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        events: v.pipe(
          v.array(AgentTraceEventSchema),
          v.description(
            'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
          ),
        ),
        creditsUsed: v.pipe(
          v.number(),
          v.description('Credits consumed so far, capped at maxCredits if one was set.'),
        ),
        activeBrowserSessions: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.string(),
                liveViewUrl: v.string(),
                viewport: v.partial(v.object({ width: v.number(), height: v.number() })),
              }),
            ),
          ),
          v.description('Currently active browser sessions (only present when liveView=true).'),
        ),
      }),
    ),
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
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      snapshotId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.boolean(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        snapshotId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        snapshot: v.pipe(
          v.string(),
          v.description(
            "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
