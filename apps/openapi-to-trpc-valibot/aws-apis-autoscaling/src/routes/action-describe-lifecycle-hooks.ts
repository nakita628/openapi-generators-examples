import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AsciiStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLifecycleHooksRouter = t.router({
  getActionDescribeLifecycleHooks: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        LifecycleHookNames: v.optional(
          v.pipe(v.array(AsciiStringMaxLen255Schema), v.maxLength(50)),
        ),
        Action: v.literal('DescribeLifecycleHooks'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLifecycleHooks: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeLifecycleHooks'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
