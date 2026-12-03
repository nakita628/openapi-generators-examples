import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const GlobalAlertsRouter = t.router({
  getGlobalAlerts: t.procedure
    .input(v.partial(v.object({ includestreaming: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
