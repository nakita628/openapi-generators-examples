import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const linksRouter = t.router({
  getLinksNOffset: t.procedure
    .input(
      v.object({ n: v.pipe(v.number(), v.integer()), offset: v.pipe(v.number(), v.integer()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
