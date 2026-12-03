import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const supportRouter = t.router({
  getSupport: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
