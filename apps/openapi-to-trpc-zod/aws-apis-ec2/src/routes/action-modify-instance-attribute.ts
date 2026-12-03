import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlobSchema,
  BooleanSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  SecurityGroupIdSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceAttributeRouter = t.router({
  getActionModifyInstanceAttribute: t.procedure
    .input(
      z.object({
        SourceDestCheck: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        Attribute: z
          .enum([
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
          ])
          .exactOptional(),
        BlockDeviceMapping: z
          .array(z.intersection(InstanceBlockDeviceMappingSpecificationSchema, z.any()))
          .exactOptional(),
        DisableApiTermination: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        EbsOptimized: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        EnaSupport: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        GroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())).exactOptional(),
        InstanceId: z.string(),
        InstanceInitiatedShutdownBehavior: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        InstanceType: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        Kernel: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        Ramdisk: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        SriovNetSupport: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        UserData: z
          .object({ Value: z.intersection(BlobSchema, z.any()).exactOptional() })
          .exactOptional(),
        Value: z.string().exactOptional(),
        DisableApiStop: z
          .object({
            Value: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        Action: z.literal('ModifyInstanceAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyInstanceAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
