import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const liveRouter = t.router({
  getLive: t.procedure.output(z.array(z.object({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
