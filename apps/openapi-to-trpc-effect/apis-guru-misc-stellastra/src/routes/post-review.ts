import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const postReviewRouter = t.router({
  postPostReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_email: Schema.String.annotate({
            description:
              "User's email must exist and must not use a professional domain (I.E., not from a free service).",
          }),
          user_name: Schema.optionalKey(Schema.String),
          rating: Schema.Literals([1, 2, 3, 4, 5]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Review posted successfully'] }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [{ data: 'Review posted successfully' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
