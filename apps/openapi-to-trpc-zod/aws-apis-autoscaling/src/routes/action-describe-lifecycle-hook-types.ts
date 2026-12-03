import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeLifecycleHookTypesRouter = t.router({
  getActionDescribeLifecycleHookTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeLifecycleHookTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLifecycleHookTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeLifecycleHookTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
