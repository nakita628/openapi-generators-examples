import { initTRPC, TRPCError } from '@trpc/server'
import { HealthCheckResponseSchema } from '../components'

const t = initTRPC.create()

export const helloRouter = t.router({
  getHello: t.procedure.output(HealthCheckResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
