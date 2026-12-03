import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  ImageIdSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  ScheduledInstancesBlockDeviceMappingSetSchema,
  ScheduledInstancesIamInstanceProfileSchema,
  ScheduledInstancesMonitoringSchema,
  ScheduledInstancesNetworkInterfaceSetSchema,
  ScheduledInstancesPlacementSchema,
  ScheduledInstancesSecurityGroupIdSetSchema,
  StringSchema,
  SubnetIdSchema,
} from '../components'

export const getActionRunScheduledInstances = os
  .route({
    method: 'GET',
    path: '/#Action=RunScheduledInstances',
    description:
      '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      InstanceCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      LaunchSpecification: z
        .object({
          BlockDeviceMappings: z
            .intersection(
              ScheduledInstancesBlockDeviceMappingSetSchema,
              z.any().meta({ description: 'The block device mapping entries.' }),
            )
            .exactOptional(),
          EbsOptimized: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
                }),
            )
            .exactOptional(),
          IamInstanceProfile: z
            .intersection(
              ScheduledInstancesIamInstanceProfileSchema,
              z.any().meta({ description: 'The IAM instance profile.' }),
            )
            .exactOptional(),
          ImageId: z.intersection(
            ImageIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Machine Image (AMI).' }),
          ),
          InstanceType: z
            .intersection(StringSchema, z.any().meta({ description: 'The instance type.' }))
            .exactOptional(),
          KernelId: z
            .intersection(KernelIdSchema, z.any().meta({ description: 'The ID of the kernel.' }))
            .exactOptional(),
          KeyName: z
            .intersection(
              KeyPairNameSchema,
              z.any().meta({ description: 'The name of the key pair.' }),
            )
            .exactOptional(),
          Monitoring: z
            .intersection(
              ScheduledInstancesMonitoringSchema,
              z.any().meta({ description: 'Enable or disable monitoring for the instances.' }),
            )
            .exactOptional(),
          NetworkInterfaces: z
            .intersection(
              ScheduledInstancesNetworkInterfaceSetSchema,
              z.any().meta({ description: 'The network interfaces.' }),
            )
            .exactOptional(),
          Placement: z
            .intersection(
              ScheduledInstancesPlacementSchema,
              z.any().meta({ description: 'The placement information.' }),
            )
            .exactOptional(),
          RamdiskId: z
            .intersection(RamdiskIdSchema, z.any().meta({ description: 'The ID of the RAM disk.' }))
            .exactOptional(),
          SecurityGroupIds: z
            .intersection(
              ScheduledInstancesSecurityGroupIdSetSchema,
              z.any().meta({ description: 'The IDs of the security groups.' }),
            )
            .exactOptional(),
          SubnetId: z
            .intersection(
              SubnetIdSchema,
              z
                .any()
                .meta({ description: 'The ID of the subnet in which to launch the instances.' }),
            )
            .exactOptional(),
          UserData: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The base64-encoded MIME user data.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
        }),
      ScheduledInstanceId: z.string(),
      Action: z.literal('RunScheduledInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRunScheduledInstances = os
  .route({
    method: 'POST',
    path: '/#Action=RunScheduledInstances',
    description:
      '<p>Launches the specified Scheduled Instances.</p> <p>Before you can launch a Scheduled Instance, you must purchase it and obtain an identifier using <a>PurchaseScheduledInstances</a>.</p> <p>You must launch a Scheduled Instance during its scheduled time period. You can\'t stop or reboot a Scheduled Instance, but you can terminate it as needed. If you terminate a Scheduled Instance before the current scheduled time period ends, you can launch it again after a few minutes. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-scheduled-instances.html">Scheduled Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RunScheduledInstances'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
