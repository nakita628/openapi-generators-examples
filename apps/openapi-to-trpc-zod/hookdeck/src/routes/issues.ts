import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttemptErrorCodesSchema,
  IssueCountSchema,
  IssueSchema,
  IssueWithDataPaginatedResultSchema,
  IssueWithDataSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const issuesRouter = t.router({
  getIssues: t.procedure
    .input(
      z.object({
        id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            z.array(
              z
                .string()
                .max(255)
                .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue IDs' })
          .exactOptional(),
        issue_trigger_id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            z.array(
              z
                .string()
                .max(255)
                .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue trigger IDs' })
          .exactOptional(),
        type: z
          .union([
            z
              .enum(['delivery', 'transformation', 'backpressure'])
              .meta({ description: 'Issue type', examples: ['delivery'] }),
            z.array(
              z
                .enum(['delivery', 'transformation', 'backpressure'])
                .meta({ description: 'Issue type', examples: ['delivery'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue types' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
              .meta({ description: 'Issue status', examples: ['OPENED'] }),
            z.array(
              z
                .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                .meta({ description: 'Issue status', examples: ['OPENED'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue statuses' })
          .exactOptional(),
        merged_with: z
          .union([
            z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            z.array(
              z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            ),
          ])
          .meta({ description: 'Filter by Merged Issue IDs' })
          .exactOptional(),
        aggregation_keys: z
          .strictObject({
            webhook_id: z.union([z.string(), z.array(z.string())]).exactOptional(),
            response_status: z.union([z.float32(), z.array(z.float32())]).exactOptional(),
            error_code: z
              .union([AttemptErrorCodesSchema, z.array(AttemptErrorCodesSchema)])
              .exactOptional(),
          })
          .meta({ description: 'Filter by aggregation keys' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by created dates' })
          .exactOptional(),
        first_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by first seen dates' })
          .exactOptional(),
        last_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by last seen dates' })
          .exactOptional(),
        dismissed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by dismissed dates' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            z
              .array(z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']))
              .length(2),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IssueWithDataPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesCount: t.procedure
    .input(
      z.object({
        id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            z.array(
              z
                .string()
                .max(255)
                .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue IDs' })
          .exactOptional(),
        issue_trigger_id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            z.array(
              z
                .string()
                .max(255)
                .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue trigger IDs' })
          .exactOptional(),
        type: z
          .union([
            z
              .enum(['delivery', 'transformation', 'backpressure'])
              .meta({ description: 'Issue type', examples: ['delivery'] }),
            z.array(
              z
                .enum(['delivery', 'transformation', 'backpressure'])
                .meta({ description: 'Issue type', examples: ['delivery'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue types' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
              .meta({ description: 'Issue status', examples: ['OPENED'] }),
            z.array(
              z
                .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                .meta({ description: 'Issue status', examples: ['OPENED'] }),
            ),
          ])
          .meta({ description: 'Filter by Issue statuses' })
          .exactOptional(),
        merged_with: z
          .union([
            z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            z.array(
              z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            ),
          ])
          .meta({ description: 'Filter by Merged Issue IDs' })
          .exactOptional(),
        aggregation_keys: z
          .strictObject({
            webhook_id: z.union([z.string(), z.array(z.string())]).exactOptional(),
            response_status: z.union([z.float32(), z.array(z.float32())]).exactOptional(),
            error_code: z
              .union([AttemptErrorCodesSchema, z.array(AttemptErrorCodesSchema)])
              .exactOptional(),
          })
          .meta({ description: 'Filter by aggregation keys' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by created dates' })
          .exactOptional(),
        first_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by first seen dates' })
          .exactOptional(),
        last_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by last seen dates' })
          .exactOptional(),
        dismissed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by dismissed dates' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            z
              .array(z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']))
              .length(2),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IssueCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Issue ID' }) }))
    .output(IssueWithDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssuesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Issue ID' }),
        status: z
          .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
          .meta({ description: 'New status' }),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssuesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Issue ID' }) }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
