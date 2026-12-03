import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeAutoScalingNotificationTypesRouter = t.router({
  getActionDescribeAutoScalingNotificationTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeAutoScalingNotificationTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingNotificationTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeAutoScalingNotificationTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
