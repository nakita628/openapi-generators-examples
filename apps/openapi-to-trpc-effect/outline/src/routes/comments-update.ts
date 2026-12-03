import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsUpdateRouter = t.router({
  postCommentsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(CommentSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
