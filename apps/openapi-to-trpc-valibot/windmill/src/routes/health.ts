import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DetailedHealthResponseSchema, HealthStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthStatus: t.procedure
    .input(v.object({ force: v.optional(v.boolean(), false) }))
    .output(HealthStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthDetailed: t.procedure.output(DetailedHealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
