import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!(api|feed)\/).*/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
