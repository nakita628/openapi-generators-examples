import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeStorageRouter = t.router({
  getActionDescribeStorage: t.procedure
    .input(z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStorage: t.procedure
    .input(z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
