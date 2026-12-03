import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const GlobalAlertsRouter = t.router({
  getGlobalAlerts: t.procedure
    .input(z.object({ includestreaming: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
