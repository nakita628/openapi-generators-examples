import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeStorageRouter = t.router({
  getActionDescribeStorage: t.procedure
    .input(v.object({ Action: v.literal('DescribeStorage'), Version: v.literal('2012-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStorage: t.procedure
    .input(v.object({ Action: v.literal('DescribeStorage'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
