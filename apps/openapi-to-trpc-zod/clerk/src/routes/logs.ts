import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(500).default(10).exactOptional(),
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
        payload_filter: z.record(z.string(), z.string()).exactOptional(),
        payload_fields: z.string().exactOptional(),
        filter_match: z.enum(['all', 'any']).default('all').exactOptional(),
        event_time_after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1705315800000] })
          .exactOptional(),
        event_time_before: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1705319400000] })
          .exactOptional(),
        end_user_facing_only: z.boolean().exactOptional(),
        view: z.enum(['flat', 'grouped']).default('grouped').exactOptional(),
        group_type: z.array(z.string()).exactOptional(),
        status: z.array(z.string()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsSchemas: t.procedure
    .input(z.object({ type: z.string().meta({ examples: ['sign_in.*'] }) }))
    .output(LogSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsTypes: t.procedure.output(LogSchemaListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsGroupsGroupIdEvents: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        started_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsEventTimeAndId: t.procedure
    .input(
      z.object({
        event_time_and_id: z
          .string()
          .meta({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
      }),
    )
    .output(LogWithPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
