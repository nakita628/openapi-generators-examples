import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeLifecycleHookTypesRouter = t.router({
  getActionDescribeLifecycleHookTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeLifecycleHookTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLifecycleHookTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeLifecycleHookTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
