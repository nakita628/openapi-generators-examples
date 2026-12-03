import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pairRouter = t.router({
  getPairSimJaccardId1Id2: t.procedure
    .input(v.object({ id2: v.string(), id1: v.string(), object_category: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
