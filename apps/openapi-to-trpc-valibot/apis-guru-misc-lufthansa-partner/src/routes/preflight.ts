import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const preflightRouter = t.router({
  putPreflightAutocheckinTicketnumber: t.procedure
    .input(v.object({ ticketnumber: v.string(), emailAddress: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
