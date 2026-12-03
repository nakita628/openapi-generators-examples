import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      starting_after: v.optional(v.string()),
      ending_before: v.optional(v.string()),
      subject: v.optional(v.string()),
      actor: v.optional(v.string()),
      user_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user_2abcDEF'] }))),
      identifier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ana@example.com'] }))),
      trace_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
          v.metadata({ examples: ['1234567890abcdef1234567890abcdef'] }),
        ),
      ),
      type: v.optional(v.string()),
      client_id: v.optional(v.string()),
      session_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sess_2abcDEF'] }))),
      impersonator_user_id: v.optional(v.string()),
      ip_address: v.optional(v.string()),
      payload_filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(v.string(), v.string()),
        ),
      ),
      payload_fields: v.optional(v.string()),
      filter_match: v.optional(v.optional(v.picklist(['all', 'any']), 'all')),
      event_time_after: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1705315800000] }),
        ),
      ),
      event_time_before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1705319400000] }),
        ),
      ),
      end_user_facing_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      view: v.optional(v.optional(v.picklist(['flat', 'grouped']), 'grouped')),
      group_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.object({
      data: v.pipe(
        v.array(
          v.union([
            v.intersect([LogSchema, v.object({ object: v.literal('log') })]),
            v.intersect([LogGroupSchema, v.object({ object: v.literal('log_group') })]),
          ]),
        ),
        v.description(
          'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.partial(
            v.object({
              starting_after: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to fetch the next page of results.'),
              ),
              ending_before: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to fetch the previous page of results.'),
              ),
              has_next_page: v.pipe(
                v.boolean(),
                v.description(
                  'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                ),
              ),
              next_page_status: v.pipe(
                v.picklist(['true', 'false', 'unknown']),
                v.description(
                  'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                ),
              ),
              retention_limit_reached: v.pipe(
                v.boolean(),
                v.description(
                  'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                ),
              ),
              retention_days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                ),
              ),
              retention_floor: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                ),
              ),
              searched_from: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                ),
              ),
              searched_to: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                ),
              ),
            }),
          ),
          v.description('Cursor information for pagination.'),
        ),
      ),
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
  .input(v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['sign_in.*'] })) }))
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
    v.object({
      group_id: v.string(),
      started_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      starting_after: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      data: v.pipe(
        v.array(
          v.union([
            v.intersect([LogSchema, v.object({ object: v.literal('log') })]),
            v.intersect([LogGroupSchema, v.object({ object: v.literal('log_group') })]),
          ]),
        ),
        v.description(
          'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.partial(
            v.object({
              starting_after: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to fetch the next page of results.'),
              ),
              ending_before: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to fetch the previous page of results.'),
              ),
              has_next_page: v.pipe(
                v.boolean(),
                v.description(
                  'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                ),
              ),
              next_page_status: v.pipe(
                v.picklist(['true', 'false', 'unknown']),
                v.description(
                  'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                ),
              ),
              retention_limit_reached: v.pipe(
                v.boolean(),
                v.description(
                  'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                ),
              ),
              retention_days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                ),
              ),
              retention_floor: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                ),
              ),
              searched_from: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                ),
              ),
              searched_to: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                ),
              ),
            }),
          ),
          v.description('Cursor information for pagination.'),
        ),
      ),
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
    v.object({
      event_time_and_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
      ),
    }),
  )
  .output(LogWithPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
