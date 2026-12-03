import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionTestFailoverRouter = t.router({
  getActionTestFailover: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        NodeGroupId: v.pipe(v.string(), v.regex(/\d+/), v.minCodePoints(1), v.maxCodePoints(4)),
        Action: v.literal('TestFailover'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestFailover: t.procedure
    .input(v.object({ Action: v.literal('TestFailover'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
