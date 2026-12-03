import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getfullnamematchRouter = t.router({
  getGetfullnamematch: t.procedure
    .input(v.object({ license: v.string(), fullname: v.string() }))
    .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
