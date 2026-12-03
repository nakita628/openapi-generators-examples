import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ImageIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFastLaunchImagesRouter = t.router({
  getActionDescribeFastLaunchImages: t.procedure
    .input(
      v.object({
        ImageId: v.optional(v.array(v.intersect([ImageIdSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200))),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeFastLaunchImages'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFastLaunchImages: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeFastLaunchImages'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
