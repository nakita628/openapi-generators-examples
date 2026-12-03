import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionTestFailoverRouter = t.router({
  getActionTestFailover: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        NodeGroupId: z.string().regex(/\d+/).min(1).max(4),
        Action: z.literal('TestFailover'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestFailover: t.procedure
    .input(z.object({ Action: z.literal('TestFailover'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
