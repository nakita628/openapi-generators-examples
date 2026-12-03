import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HealthStatusSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthAlive: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthReady: t.procedure
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
