import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IssueCommentSchema } from '../components'

const t = initTRPC.create()

export const issueCommentRouter = t.router({
  getIssueCommentCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueCommentCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }),
          message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueCommentCommentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
