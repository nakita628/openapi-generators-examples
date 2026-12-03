import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(z.record(z.string(), z.any())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
