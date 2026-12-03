import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AsciiStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLifecycleHooksRouter = t.router({
  getActionDescribeLifecycleHooks: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        LifecycleHookNames: z.array(AsciiStringMaxLen255Schema).max(50).exactOptional(),
        Action: z.literal('DescribeLifecycleHooks'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLifecycleHooks: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeLifecycleHooks'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
