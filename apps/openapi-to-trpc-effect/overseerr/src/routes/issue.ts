import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IssueSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const issueRouter = t.router({
  getIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
          ),
          sort: Schema.Literals(['added', 'modified']).pipe(
            Schema.withDecodingDefault(Effect.succeed('added')),
          ),
          filter: Schema.Literals(['all', 'open', 'resolved']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          requestedBy: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageInfo: Schema.optionalKey(PageInfoSchema),
          results: Schema.optionalKey(Schema.Array(IssueSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueType: Schema.optionalKey(Schema.Number),
          message: Schema.optionalKey(Schema.String),
          mediaId: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(Schema.Number),
          video: Schema.optionalKey(Schema.Number),
          audio: Schema.optionalKey(Schema.Number),
          subtitles: Schema.optionalKey(Schema.Number),
          others: Schema.optionalKey(Schema.Number),
          open: Schema.optionalKey(Schema.Number),
          closed: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueId: Schema.Number.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueIssueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueIssueIdComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          message: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueIssueIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          status: Schema.Literals(['open', 'resolved']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
