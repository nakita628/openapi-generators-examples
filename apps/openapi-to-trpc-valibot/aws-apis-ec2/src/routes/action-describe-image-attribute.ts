import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeImageAttributeRouter = t.router({
  getActionDescribeImageAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.picklist([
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
        ImageId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImageAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeImageAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
