import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAddress: t.procedure
    .input(v.object({ address: v.string() }))
    .output(v.partial(v.object({ description: v.string(), trap: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
