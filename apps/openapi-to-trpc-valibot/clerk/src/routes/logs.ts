import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LogGroupSchema,
  LogSchema,
  LogSchemaListSchema,
  LogSchemaSchema,
  LogWithPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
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
        payload_filter: v.optional(v.record(v.string(), v.string())),
        payload_fields: v.optional(v.string()),
        filter_match: v.optional(v.picklist(['all', 'any']), 'all'),
        event_time_after: v.optional(
          v.pipe(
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
            v.metadata({ examples: [1705315800000] }),
          ),
        ),
        event_time_before: v.optional(
          v.pipe(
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
            v.metadata({ examples: [1705319400000] }),
          ),
        ),
        end_user_facing_only: v.optional(v.boolean()),
        view: v.optional(v.picklist(['flat', 'grouped']), 'grouped'),
        group_type: v.optional(v.array(v.string())),
        status: v.optional(v.array(v.string())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsSchemas: t.procedure
    .input(v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['sign_in.*'] })) }))
    .output(LogSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsTypes: t.procedure.output(LogSchemaListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsGroupsGroupIdEvents: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        started_at: v.optional(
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
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsEventTimeAndId: t.procedure
    .input(
      v.object({
        event_time_and_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
        ),
      }),
    )
    .output(LogWithPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
