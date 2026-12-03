import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlobSchema,
  BooleanSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  SecurityGroupIdSchema,
  StringSchema,
} from '../components'

export const getActionModifyInstanceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceAttribute',
    description:
      '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(InstanceBlockDeviceMappingSpecificationSchema, z.any())),
        )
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
      DryRun: z.stringbool().exactOptional(),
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
      GroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceAttribute',
    description:
      '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyInstanceAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
