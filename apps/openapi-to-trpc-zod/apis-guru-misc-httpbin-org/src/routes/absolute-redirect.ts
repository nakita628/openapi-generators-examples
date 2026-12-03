import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const absoluteRedirectRouter = t.router({
  getAbsoluteRedirectN: t.procedure.input(z.object({ n: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
