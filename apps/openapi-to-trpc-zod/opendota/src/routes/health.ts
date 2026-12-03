import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
