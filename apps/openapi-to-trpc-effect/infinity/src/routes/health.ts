import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
