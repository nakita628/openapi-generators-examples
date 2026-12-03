import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeImageAttributeRouter = t.router({
  getActionDescribeImageAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.enum([
          'description',
          'kernel',
          'ramdisk',
          'launchPermission',
          'productCodes',
          'blockDeviceMapping',
          'sriovNetSupport',
          'bootMode',
          'tpmSupport',
          'uefiData',
          'lastLaunchedTime',
          'imdsSupport',
        ]),
        ImageId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeImageAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImageAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeImageAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
