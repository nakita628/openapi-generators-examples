import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const batchRouter = t.router({
  getBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ urls: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
