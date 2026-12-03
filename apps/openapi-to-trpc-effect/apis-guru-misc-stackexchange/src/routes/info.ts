import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
