import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalNetmonCorrelation: t.procedure
    .input(v.partial(v.object({ macAddress: v.string() })))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
