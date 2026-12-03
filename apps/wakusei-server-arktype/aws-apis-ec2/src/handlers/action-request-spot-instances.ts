import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BlockDeviceMappingListSchema,
  BooleanSchema,
  IamInstanceProfileSpecificationSchema,
  ImageIdSchema,
  InstanceNetworkInterfaceSpecificationListSchema,
  InstanceTypeSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  RamdiskIdSchema,
  RequestSpotLaunchSpecificationSecurityGroupIdListSchema,
  RequestSpotLaunchSpecificationSecurityGroupListSchema,
  RunInstancesMonitoringEnabledSchema,
  SensitiveUserDataSchema,
  SpotPlacementSchema,
  StringSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionRequestSpotInstances = os
  .route({
    method: 'GET',
    path: '/#Action=RequestSpotInstances',
    description:
      '<p>Creates a Spot Instance request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html">Spot Instance requests</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <important> <p>We strongly discourage using the RequestSpotInstances API because it is a legacy API with no planned investment. For options for requesting Spot Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html#which-spot-request-method-to-use">Which is the best Spot request method to use?</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </important> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'AvailabilityZoneGroup?': type('string'),
      'BlockDurationMinutes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'InstanceCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'LaunchGroup?': type('string'),
      'LaunchSpecification?': type({
        'SecurityGroupIds?': type(RequestSpotLaunchSpecificationSecurityGroupIdListSchema).and(
          type('unknown').describe('One or more security group IDs.'),
        ),
        'SecurityGroups?': type(RequestSpotLaunchSpecificationSecurityGroupListSchema).and(
          type('unknown').describe(
            'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
          ),
        ),
        'AddressingType?': type(StringSchema).and(type('unknown').describe('Deprecated.')),
        'BlockDeviceMappings?': type(BlockDeviceMappingListSchema).and(
          type('unknown').describe(
            "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
          ),
        ),
        'EbsOptimized?': type(BooleanSchema).and(
          type('unknown').describe(
            "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
          ),
        ),
        'IamInstanceProfile?': type(IamInstanceProfileSpecificationSchema).and(
          type('unknown').describe('The IAM instance profile.'),
        ),
        'ImageId?': type(ImageIdSchema).and(type('unknown').describe('The ID of the AMI.')),
        'InstanceType?': type(InstanceTypeSchema).and(
          type('unknown').describe('The instance type. Only one instance type can be specified.'),
        ),
        'KernelId?': type(KernelIdSchema).and(type('unknown').describe('The ID of the kernel.')),
        'KeyName?': type(KeyPairNameSchema).and(
          type('unknown').describe('The name of the key pair.'),
        ),
        'Monitoring?': type(RunInstancesMonitoringEnabledSchema).and(
          type('unknown').describe(
            '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
          ),
        ),
        'NetworkInterfaces?': type(InstanceNetworkInterfaceSpecificationListSchema).and(
          type('unknown').describe(
            'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
          ),
        ),
        'Placement?': type(SpotPlacementSchema).and(
          type('unknown').describe('The placement information for the instance.'),
        ),
        'RamdiskId?': type(RamdiskIdSchema).and(
          type('unknown').describe('The ID of the RAM disk.'),
        ),
        'SubnetId?': type(SubnetIdSchema).and(
          type('unknown').describe('The ID of the subnet in which to launch the instance.'),
        ),
        'UserData?': type(SensitiveUserDataSchema).and(
          type('unknown').describe(
            'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
          ),
        ),
      }).describe('Describes the launch specification for an instance.'),
      'SpotPrice?': type('string'),
      'Type?': type("'one-time' | 'persistent'"),
      'ValidFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ValidUntil?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'InstanceInterruptionBehavior?': type("'hibernate' | 'stop' | 'terminate'"),
      Action: type("'RequestSpotInstances'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRequestSpotInstances = os
  .route({
    method: 'POST',
    path: '/#Action=RequestSpotInstances',
    description:
      '<p>Creates a Spot Instance request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-requests.html">Spot Instance requests</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <important> <p>We strongly discourage using the RequestSpotInstances API because it is a legacy API with no planned investment. For options for requesting Spot Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-best-practices.html#which-spot-request-method-to-use">Which is the best Spot request method to use?</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </important> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RequestSpotInstances'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
