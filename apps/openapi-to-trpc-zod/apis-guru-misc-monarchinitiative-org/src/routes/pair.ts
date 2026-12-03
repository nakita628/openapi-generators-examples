import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pairRouter = t.router({
  getPairSimJaccardId1Id2: t.procedure
    .input(
      z.object({ id2: z.string(), id1: z.string(), object_category: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
