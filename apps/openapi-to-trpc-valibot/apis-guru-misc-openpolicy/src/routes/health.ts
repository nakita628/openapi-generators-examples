import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .input(v.partial(v.object({ bundles: v.boolean(), plugins: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
