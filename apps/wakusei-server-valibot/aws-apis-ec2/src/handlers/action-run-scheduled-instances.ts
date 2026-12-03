import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      LaunchSpecification: v.pipe(
        v.object({
          BlockDeviceMappings: v.optional(
            v.intersect([
              ScheduledInstancesBlockDeviceMappingSetSchema,
              v.pipe(v.any(), v.description('The block device mapping entries.')),
            ]),
          ),
          EbsOptimized: v.optional(
            v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
                ),
              ),
            ]),
          ),
          IamInstanceProfile: v.optional(
            v.intersect([
              ScheduledInstancesIamInstanceProfileSchema,
              v.pipe(v.any(), v.description('The IAM instance profile.')),
            ]),
          ),
          ImageId: v.intersect([
            ImageIdSchema,
            v.pipe(v.any(), v.description('The ID of the Amazon Machine Image (AMI).')),
          ]),
          InstanceType: v.optional(
            v.intersect([StringSchema, v.pipe(v.any(), v.description('The instance type.'))]),
          ),
          KernelId: v.optional(
            v.intersect([KernelIdSchema, v.pipe(v.any(), v.description('The ID of the kernel.'))]),
          ),
          KeyName: v.optional(
            v.intersect([
              KeyPairNameSchema,
              v.pipe(v.any(), v.description('The name of the key pair.')),
            ]),
          ),
          Monitoring: v.optional(
            v.intersect([
              ScheduledInstancesMonitoringSchema,
              v.pipe(v.any(), v.description('Enable or disable monitoring for the instances.')),
            ]),
          ),
          NetworkInterfaces: v.optional(
            v.intersect([
              ScheduledInstancesNetworkInterfaceSetSchema,
              v.pipe(v.any(), v.description('The network interfaces.')),
            ]),
          ),
          Placement: v.optional(
            v.intersect([
              ScheduledInstancesPlacementSchema,
              v.pipe(v.any(), v.description('The placement information.')),
            ]),
          ),
          RamdiskId: v.optional(
            v.intersect([
              RamdiskIdSchema,
              v.pipe(v.any(), v.description('The ID of the RAM disk.')),
            ]),
          ),
          SecurityGroupIds: v.optional(
            v.intersect([
              ScheduledInstancesSecurityGroupIdSetSchema,
              v.pipe(v.any(), v.description('The IDs of the security groups.')),
            ]),
          ),
          SubnetId: v.optional(
            v.intersect([
              SubnetIdSchema,
              v.pipe(
                v.any(),
                v.description('The ID of the subnet in which to launch the instances.'),
              ),
            ]),
          ),
          UserData: v.optional(
            v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The base64-encoded MIME user data.')),
            ]),
          ),
        }),
        v.description(
          '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
        ),
      ),
      ScheduledInstanceId: v.string(),
      Action: v.literal('RunScheduledInstances'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('RunScheduledInstances'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
