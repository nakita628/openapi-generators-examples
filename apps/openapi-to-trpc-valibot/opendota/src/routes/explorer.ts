import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const explorerRouter = t.router({
  getExplorer: t.procedure
    .input(v.partial(v.object({ sql: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
