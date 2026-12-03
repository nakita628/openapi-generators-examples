import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getfullnameparsedmatchRouter = t.router({
  getGetfullnameparsedmatch: t.procedure
    .input(v.object({ license: v.string(), firstname: v.string(), lastname: v.string() }))
    .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
