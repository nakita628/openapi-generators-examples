import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BundleIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeBundleTasksRouter = t.router({
  getActionDescribeBundleTasks: t.procedure
    .input(
      z.object({
        BundleId: z.array(z.intersection(BundleIdSchema, z.any())).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeBundleTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeBundleTasks: t.procedure
    .input(z.object({ Action: z.literal('DescribeBundleTasks'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
