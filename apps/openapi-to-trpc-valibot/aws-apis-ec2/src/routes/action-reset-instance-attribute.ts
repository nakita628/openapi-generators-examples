import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetInstanceAttributeRouter = t.router({
  getActionResetInstanceAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.picklist([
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
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        Action: v.literal('ResetInstanceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetInstanceAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ResetInstanceAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
