import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNames: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(Schema.String))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
