import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeVolumeAttributeRouter = t.router({
  getActionDescribeVolumeAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.enum(['autoEnableIO', 'productCodes']),
        VolumeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeVolumeAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVolumeAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeVolumeAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
