import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const monitoringRouter = t.router({
  getMonitoring: t.procedure.input(z.object({ period: z.int().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
