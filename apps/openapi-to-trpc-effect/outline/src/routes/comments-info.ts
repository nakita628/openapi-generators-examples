import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsInfoRouter = t.router({
  postCommentsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          includeAnchorText: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include the document text that the comment is anchored to, if any, in the response.',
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
