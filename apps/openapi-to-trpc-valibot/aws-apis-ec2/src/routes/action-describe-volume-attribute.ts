import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeVolumeAttributeRouter = t.router({
  getActionDescribeVolumeAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.picklist(['autoEnableIO', 'productCodes']),
        VolumeId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVolumeAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVolumeAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeVolumeAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
