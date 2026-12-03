import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const metricsJsonRouter = t.router({
  getMetricsJson: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
