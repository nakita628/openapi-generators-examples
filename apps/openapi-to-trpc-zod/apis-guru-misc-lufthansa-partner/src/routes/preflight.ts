import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const preflightRouter = t.router({
  putPreflightAutocheckinTicketnumber: t.procedure
    .input(z.object({ ticketnumber: z.string(), emailAddress: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
