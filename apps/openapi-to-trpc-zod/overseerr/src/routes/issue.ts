import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IssueSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const issueRouter = t.router({
  getIssue: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .nullable()
          .meta({ examples: [20] })
          .exactOptional(),
        skip: z
          .number()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        filter: z.enum(['all', 'open', 'resolved']).default('open').exactOptional(),
        requestedBy: z
          .number()
          .nullable()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(IssueSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssue: t.procedure
    .input(
      z.object({
        issueType: z.number().exactOptional(),
        message: z.string().exactOptional(),
        mediaId: z.number().exactOptional(),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueCount: t.procedure
    .output(
      z.object({
        total: z.number().exactOptional(),
        video: z.number().exactOptional(),
        audio: z.number().exactOptional(),
        subtitles: z.number().exactOptional(),
        others: z.number().exactOptional(),
        open: z.number().exactOptional(),
        closed: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueIssueId: t.procedure
    .input(z.object({ issueId: z.number().meta({ examples: [1] }) }))
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueIssueId: t.procedure.input(z.object({ issueId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIssueIssueIdComment: t.procedure
    .input(z.object({ issueId: z.number().meta({ examples: [1] }), message: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueIssueIdStatus: t.procedure
    .input(
      z.object({
        issueId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['open', 'resolved']),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
