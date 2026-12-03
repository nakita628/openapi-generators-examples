import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'InstanceCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      LaunchSpecification: type({
        'BlockDeviceMappings?': type(ScheduledInstancesBlockDeviceMappingSetSchema).and(
          type('unknown').describe('The block device mapping entries.'),
        ),
        'EbsOptimized?': type(BooleanSchema).and(
          type('unknown').describe(
            "<p>Indicates whether the instances are optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.</p> <p>Default: <code>false</code> </p>",
          ),
        ),
        'IamInstanceProfile?': type(ScheduledInstancesIamInstanceProfileSchema).and(
          type('unknown').describe('The IAM instance profile.'),
        ),
        ImageId: type(ImageIdSchema).and(
          type('unknown').describe('The ID of the Amazon Machine Image (AMI).'),
        ),
        'InstanceType?': type(StringSchema).and(type('unknown').describe('The instance type.')),
        'KernelId?': type(KernelIdSchema).and(type('unknown').describe('The ID of the kernel.')),
        'KeyName?': type(KeyPairNameSchema).and(
          type('unknown').describe('The name of the key pair.'),
        ),
        'Monitoring?': type(ScheduledInstancesMonitoringSchema).and(
          type('unknown').describe('Enable or disable monitoring for the instances.'),
        ),
        'NetworkInterfaces?': type(ScheduledInstancesNetworkInterfaceSetSchema).and(
          type('unknown').describe('The network interfaces.'),
        ),
        'Placement?': type(ScheduledInstancesPlacementSchema).and(
          type('unknown').describe('The placement information.'),
        ),
        'RamdiskId?': type(RamdiskIdSchema).and(
          type('unknown').describe('The ID of the RAM disk.'),
        ),
        'SecurityGroupIds?': type(ScheduledInstancesSecurityGroupIdSetSchema).and(
          type('unknown').describe('The IDs of the security groups.'),
        ),
        'SubnetId?': type(SubnetIdSchema).and(
          type('unknown').describe('The ID of the subnet in which to launch the instances.'),
        ),
        'UserData?': type(StringSchema).and(
          type('unknown').describe('The base64-encoded MIME user data.'),
        ),
      }).describe(
        '<p>Describes the launch specification for a Scheduled Instance.</p> <p>If you are launching the Scheduled Instance in EC2-VPC, you must specify the ID of the subnet. You can specify the subnet using either <code>SubnetId</code> or <code>NetworkInterface</code>.</p>',
      ),
      ScheduledInstanceId: type('string'),
      Action: type("'RunScheduledInstances'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'RunScheduledInstances'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
