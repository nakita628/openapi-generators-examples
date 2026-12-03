import { initTRPC, TRPCError } from '@trpc/server'
import { HealthCheckSchema } from '../components'

const t = initTRPC.create()

export const HealthcheckRouter = t.router({
  getHealthcheck: t.procedure.output(HealthCheckSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
