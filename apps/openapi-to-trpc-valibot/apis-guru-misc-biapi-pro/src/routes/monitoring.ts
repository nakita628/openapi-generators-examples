import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const monitoringRouter = t.router({
  getMonitoring: t.procedure
    .input(v.partial(v.object({ period: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
