import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const bookmarkRouter = t.router({
  postBookmarkGameId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
          v: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
