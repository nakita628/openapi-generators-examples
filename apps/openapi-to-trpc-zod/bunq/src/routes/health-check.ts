import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HealthCheckListingSchema } from '../components'

const t = initTRPC.create()

export const healthCheckRouter = t.router({
  getHealthCheck: t.procedure.output(z.array(HealthCheckListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
