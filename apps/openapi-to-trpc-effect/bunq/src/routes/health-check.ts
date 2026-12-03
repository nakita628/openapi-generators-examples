import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HealthCheckListingSchema } from '../components'

const t = initTRPC.create()

export const healthCheckRouter = t.router({
  getHealthCheck: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(HealthCheckListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
