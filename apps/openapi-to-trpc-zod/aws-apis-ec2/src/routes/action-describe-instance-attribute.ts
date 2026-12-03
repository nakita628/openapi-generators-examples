import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeInstanceAttributeRouter = t.router({
  getActionDescribeInstanceAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.enum([
          'instanceType',
          'kernel',
          'ramdisk',
          'userData',
          'disableApiTermination',
          'instanceInitiatedShutdownBehavior',
          'rootDeviceName',
          'blockDeviceMapping',
          'productCodes',
          'sourceDestCheck',
          'groupSet',
          'ebsOptimized',
          'sriovNetSupport',
          'enaSupport',
          'enclaveOptions',
          'disableApiStop',
        ]),
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        Action: z.literal('DescribeInstanceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeInstanceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
