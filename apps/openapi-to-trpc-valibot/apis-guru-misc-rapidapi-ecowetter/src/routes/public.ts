import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicHistory: t.procedure
    .input(v.partial(v.object({ q: v.string(), from: v.string(), to: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
