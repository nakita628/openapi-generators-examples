import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BundleIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeBundleTasksRouter = t.router({
  getActionDescribeBundleTasks: t.procedure
    .input(
      v.object({
        BundleId: v.optional(v.array(v.intersect([BundleIdSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeBundleTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeBundleTasks: t.procedure
    .input(v.object({ Action: v.literal('DescribeBundleTasks'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
