import { initTRPC, TRPCError } from '@trpc/server'
import { HealthControllerCheck200ResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthReady: t.procedure.output(HealthControllerCheck200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
