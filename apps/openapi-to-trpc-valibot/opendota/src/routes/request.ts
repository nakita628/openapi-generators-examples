import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const requestRouter = t.router({
  getRequestJobId: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestMatchId: t.procedure
    .input(v.object({ match_id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
