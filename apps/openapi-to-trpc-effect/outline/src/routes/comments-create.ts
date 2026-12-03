import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsCreateRouter = t.router({
  postCommentsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          documentId: Schema.String.check(Schema.isUUID()),
          parentCommentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The body of the comment.' }),
          ),
          text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'The body of the comment in markdown.',
              jsonSchemaExamples: ['Sounds great'],
            }),
          ),
          anchorText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
            }),
          ),
          anchorPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
            }),
          ),
          anchorSuffix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CommentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
