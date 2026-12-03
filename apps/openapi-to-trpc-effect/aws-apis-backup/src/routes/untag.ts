import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntagResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          TagKeyList: Schema.Array(StringSchema).annotate({
            description:
              'A list of keys to identify which key-value tags to remove from a resource.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
