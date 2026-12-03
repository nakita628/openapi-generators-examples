import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionResetInstanceAttributeRouter = t.router({
  getActionResetInstanceAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attribute: Schema.Literals([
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
          DryRun: Schema.optionalKey(Schema.Boolean),
          InstanceId: Schema.String,
          Action: Schema.Literal('ResetInstanceAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetInstanceAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ResetInstanceAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
