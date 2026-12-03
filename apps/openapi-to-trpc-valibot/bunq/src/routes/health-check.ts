import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HealthCheckListingSchema } from '../components'

const t = initTRPC.create()

export const healthCheckRouter = t.router({
  getHealthCheck: t.procedure.output(v.array(HealthCheckListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
