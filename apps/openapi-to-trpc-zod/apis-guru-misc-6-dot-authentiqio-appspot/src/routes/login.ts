import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(z.object({ callback: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'sent' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
