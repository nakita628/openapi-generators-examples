import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsUnresolveRouter = t.router({
  postCommentsUnresolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the comment.',
          }),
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
