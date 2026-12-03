import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HealthStatusSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthAlive: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthReady: t.procedure
    .output(z.object({ status: z.string().meta({ description: 'Always "ok".' }).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
