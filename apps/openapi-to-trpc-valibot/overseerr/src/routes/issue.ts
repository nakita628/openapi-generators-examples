import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IssueSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const issueRouter = t.router({
  getIssue: t.procedure
    .input(
      v.object({
        take: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [20] }))),
        skip: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [0] }))),
        sort: v.optional(v.picklist(['added', 'modified']), 'added'),
        filter: v.optional(v.picklist(['all', 'open', 'resolved']), 'open'),
        requestedBy: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))),
      }),
    )
    .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(IssueSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssue: t.procedure
    .input(v.partial(v.object({ issueType: v.number(), message: v.string(), mediaId: v.number() })))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueCount: t.procedure
    .output(
      v.partial(
        v.object({
          total: v.number(),
          video: v.number(),
          audio: v.number(),
          subtitles: v.number(),
          others: v.number(),
          open: v.number(),
          closed: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueIssueId: t.procedure
    .input(v.object({ issueId: v.pipe(v.number(), v.metadata({ examples: [1] })) }))
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueIssueId: t.procedure.input(v.object({ issueId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIssueIssueIdComment: t.procedure
    .input(
      v.object({ issueId: v.pipe(v.number(), v.metadata({ examples: [1] })), message: v.string() }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueIssueIdStatus: t.procedure
    .input(
      v.object({
        issueId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.picklist(['open', 'resolved']),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
