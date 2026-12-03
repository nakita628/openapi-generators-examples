import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const goRouter = t.router({
  getGoGuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
