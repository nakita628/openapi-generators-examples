import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DetailedHealthResponseSchema, HealthStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthStatus: t.procedure
    .input(z.object({ force: z.boolean().default(false).exactOptional() }))
    .output(HealthStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthDetailed: t.procedure.output(DetailedHealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
