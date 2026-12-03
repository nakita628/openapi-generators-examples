import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HealthCheckSchema } from '../components'

const t = initTRPC.create()

export const HealthcheckRouter = t.router({
  getHealthcheck: t.procedure.output(Schema.toStandardSchemaV1(HealthCheckSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
