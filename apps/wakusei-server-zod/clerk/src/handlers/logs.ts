import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LogGroupSchema,
  LogSchema,
  LogSchemaListSchema,
  LogSchemaSchema,
  LogWithPayloadSchema,
} from '../components'

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Logs'],
    summary: 'List all logs',
    description:
      'Returns a list of logs for the authenticated instance.\n\nUse it to find specific events, such as one user\'s failed sign-ins or\nevery event in a trace. Narrow the search with filters and a time range\n(`event_time_after` and `event_time_before`), and stop paginating once\nyou have what you need. Syncing or exporting logs through this endpoint\nisn\'t allowed; use log drains, part of the Enterprise plan, instead.\n\nResults are paginated with cursors. The `next_page_status` field in the\ncursor object says whether more results exist:\n- `"true"`: more results are available. Pass `starting_after` to get the\n  next page.\n- `"unknown"`: to keep latency predictable, the server read only part of\n  the time range, reported as `searched_from` and `searched_to`. More\n  matches may exist in the rest of the range; pass `starting_after` to\n  keep searching.\n- `"false"`: no more results exist within the requested range.\n\nResults never go back further than the plan\'s log retention.\n`retention_floor` in the cursor object is the oldest timestamp the plan\ncan return. `retention_limit_reached` is `true` when `next_page_status`\nis `"false"` because the search ended at that floor, either because\n`event_time_after` asked for older events or because it was omitted.',
    successDescription: 'A list of log entries with cursor-based pagination.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      ending_before: z.string().exactOptional(),
      subject: z.string().exactOptional(),
      actor: z.string().exactOptional(),
      user_id: z
        .string()
        .meta({ examples: ['user_2abcDEF'] })
        .exactOptional(),
      identifier: z
        .string()
        .meta({ examples: ['ana@example.com'] })
        .exactOptional(),
      trace_id: z
        .string()
        .regex(/^[0-9a-f]{32}$/)
        .meta({ examples: ['1234567890abcdef1234567890abcdef'] })
        .exactOptional(),
      type: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      session_id: z
        .string()
        .meta({ examples: ['sess_2abcDEF'] })
        .exactOptional(),
      impersonator_user_id: z.string().exactOptional(),
      ip_address: z.string().exactOptional(),
      payload_filter: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string()),
        )
        .exactOptional(),
      payload_fields: z.string().exactOptional(),
      filter_match: z.enum(['all', 'any']).default('all').exactOptional(),
      event_time_after: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1705315800000] })
        .exactOptional(),
      event_time_before: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1705319400000] })
        .exactOptional(),
      end_user_facing_only: z.stringbool().exactOptional(),
      view: z.enum(['flat', 'grouped']).default('grouped').exactOptional(),
      group_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .array(
          z.xor([
            z.intersection(LogSchema, z.object({ object: z.literal('log') })),
            z.intersection(LogGroupSchema, z.object({ object: z.literal('log_group') })),
          ]),
        )
        .meta({
          description:
            'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
        }),
      cursor: z
        .object({
          starting_after: z
            .string()
            .nullable()
            .meta({ description: 'Cursor to fetch the next page of results.' })
            .exactOptional(),
          ending_before: z
            .string()
            .nullable()
            .meta({ description: 'Cursor to fetch the previous page of results.' })
            .exactOptional(),
          has_next_page: z
            .boolean()
            .meta({
              description:
                'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
            })
            .exactOptional(),
          next_page_status: z
            .enum(['true', 'false', 'unknown'])
            .meta({
              description:
                'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
            })
            .exactOptional(),
          retention_limit_reached: z
            .boolean()
            .meta({
              description:
                'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
            })
            .exactOptional(),
          retention_days: z
            .int()
            .meta({
              description:
                "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
            })
            .exactOptional(),
          retention_floor: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
            })
            .exactOptional(),
          searched_from: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
            })
            .exactOptional(),
          searched_to: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Cursor information for pagination.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsSchemas = os
  .route({
    method: 'GET',
    path: '/logs/schemas',
    tags: ['Logs'],
    summary: 'Retrieve the payload schema of a log event type',
    description:
      "Returns the payload schema of a log event type: which fields its\npayload carries, addressed by the dot-paths that the `payload_filter`\nand `payload_fields` parameters of the list endpoint accept.\n\n`type` accepts a concrete event type (`sign_in.completed`), a\ntrailing-`*` wildcard (`sign_in.*`), or a bare family name (`sign_in`,\nnormalized to `sign_in.*` when no concrete type matches — the\nresponse's `event_type`\nechoes the normalized form). For wildcard lookups the fields are the\nintersection across every matching event type, and `matched_event_types`\nlists what the intersection was computed over; per-type metadata\n(description, severity, docs_group) is present only for concrete types.",
    successDescription: 'The payload schema of a log event type.',
  })
  .input(z.object({ type: z.string().meta({ examples: ['sign_in.*'] }) }))
  .output(LogSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsTypes = os
  .route({
    method: 'GET',
    path: '/logs/types',
    tags: ['Logs'],
    summary: 'List all log event types',
    description:
      'Returns every event type the instance can see in its logs, each with\nits payload schema, sorted by `event_type`. Each entry is the same as\nthe response of `GET /logs/schemas` for that type.\n\nUse it to discover the values that the `type` parameter of the list\nendpoint accepts, and the payload fields each one carries. The list is\nnot paginated. Event types whose logs are enabled per instance (such as\n`sms.*` and `email.*`) are listed only once enabled.',
    successDescription: 'Every log event type the instance can see, with its payload schema.',
  })
  .output(LogSchemaListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsGroupsGroupIdEvents = os
  .route({
    method: 'GET',
    path: '/logs/groups/{group_id}/events',
    tags: ['Logs'],
    summary: "List an event group's logs",
    description:
      'Returns the log entries of one event group past the ones a grouped\npage of `GET /logs` includes, oldest first, for loading\nmore of a group. Accepts the same event filters as listing logs, so a\nfiltered page keeps loading only matching events.',
    successDescription: 'A list of log entries with cursor-based pagination.',
  })
  .input(
    z.object({
      group_id: z.string(),
      started_at: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .array(
          z.xor([
            z.intersection(LogSchema, z.object({ object: z.literal('log') })),
            z.intersection(LogGroupSchema, z.object({ object: z.literal('log_group') })),
          ]),
        )
        .meta({
          description:
            'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
        }),
      cursor: z
        .object({
          starting_after: z
            .string()
            .nullable()
            .meta({ description: 'Cursor to fetch the next page of results.' })
            .exactOptional(),
          ending_before: z
            .string()
            .nullable()
            .meta({ description: 'Cursor to fetch the previous page of results.' })
            .exactOptional(),
          has_next_page: z
            .boolean()
            .meta({
              description:
                'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
            })
            .exactOptional(),
          next_page_status: z
            .enum(['true', 'false', 'unknown'])
            .meta({
              description:
                'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
            })
            .exactOptional(),
          retention_limit_reached: z
            .boolean()
            .meta({
              description:
                'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
            })
            .exactOptional(),
          retention_days: z
            .int()
            .meta({
              description:
                "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
            })
            .exactOptional(),
          retention_floor: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
            })
            .exactOptional(),
          searched_from: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
            })
            .exactOptional(),
          searched_to: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Cursor information for pagination.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsEventTimeAndId = os
  .route({
    method: 'GET',
    path: '/logs/{event_time_and_id}',
    tags: ['Logs'],
    summary: 'Retrieve a single log',
    description:
      'Returns a single log entry by its composite key ({event_time_ms}:{event_id}).\nUnlike the list endpoint, this returns the full payload for the event.',
    successDescription: 'A single log entry with full payload.',
  })
  .input(
    z.object({
      event_time_and_id: z
        .string()
        .meta({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
    }),
  )
  .output(LogWithPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
