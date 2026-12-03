import { os } from '@orpc/server'
import * as z from 'zod'
import { LogResponseSchema, LogsResponseSchema } from '../components'

export const getLogsLogId = os
  .route({
    method: 'GET',
    path: '/logs/{log_id}',
    tags: ['Logs'],
    summary: 'Show Log',
    description:
      "Fetches a single Log entry by its `log_id`. The entry's type is\ndetermined from the `log_id` itself: its first character identifies\nthe log stream (`c` change, `5` session, `f` flow, `a` api_request).\n",
    successDescription: 'Log Response',
  })
  .input(z.object({ log_id: z.string() }))
  .output(LogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Logs'],
    summary: 'List Logs',
    description:
      "Retrieves Firezone audit, session, network flow, or REST API request logs\nfor the authenticated account. Use this to investigate configuration\nchanges, review session activity, or troubleshoot network access and API\nrequests. Returns a page of log entries, most recent first.\n\n- `change`: audit entries recording each insert, update, or delete event\n  against an account-scoped object, most recent first.\n- `session`: one entry per Client, Gateway, or Portal session created,\n  most recent first.\n- `flow`: one entry per network flow reported by Clients and Gateways,\n  most recently started first.\n- `api_request`: one entry per authenticated REST API request, most\n  recent first.\n\nSelect one log stream with the required `type` argument. Narrow results\nwith `begin` and `end` RFC 3339 timestamps, for example\n`2026-05-26T00:00:00Z`. The inclusive window applies to the entry's\n`timestamp`, or `flow_start` for flows. Non-UTC offsets are converted\nto UTC. The default window is the last 90 days; `begin` must not be\nlater than `end`.\n\nResults can be further narrowed by `actor_id` (every type) or\n`actor_email` (`change`, `session`, and `flow`), which matches the\nemail recorded when the entry was created. API requests are made by\nAPI clients, which have no email, so `actor_email` is not supported\nfor `api_request`.\n\nReturns up to `limit` entries (default 50, maximum 100). Pass the\n`next_page` cursor from the response's `metadata` as `page_cursor`\nto retrieve the next page.\n",
    successDescription: 'Logs Response',
  })
  .input(
    z.object({
      type: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      begin: z.string().exactOptional(),
      end: z.string().exactOptional(),
      actor_id: z.string().exactOptional(),
      actor_email: z.string().exactOptional(),
    }),
  )
  .output(LogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
