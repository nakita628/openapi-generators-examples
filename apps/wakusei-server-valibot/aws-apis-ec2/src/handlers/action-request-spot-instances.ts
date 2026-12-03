import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AvailabilityZoneGroup: v.optional(v.string()),
      BlockDurationMinutes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      LaunchGroup: v.optional(v.string()),
      LaunchSpecification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SecurityGroupIds: v.intersect([
                RequestSpotLaunchSpecificationSecurityGroupIdListSchema,
                v.pipe(v.any(), v.description('One or more security group IDs.')),
              ]),
              SecurityGroups: v.intersect([
                RequestSpotLaunchSpecificationSecurityGroupListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
                  ),
                ),
              ]),
              AddressingType: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('Deprecated.')),
              ]),
              BlockDeviceMappings: v.intersect([
                BlockDeviceMappingListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
                  ),
                ),
              ]),
              EbsOptimized: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
                  ),
                ),
              ]),
              IamInstanceProfile: v.intersect([
                IamInstanceProfileSpecificationSchema,
                v.pipe(v.any(), v.description('The IAM instance profile.')),
              ]),
              ImageId: v.intersect([
                ImageIdSchema,
                v.pipe(v.any(), v.description('The ID of the AMI.')),
              ]),
              InstanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The instance type. Only one instance type can be specified.'),
                ),
              ]),
              KernelId: v.intersect([
                KernelIdSchema,
                v.pipe(v.any(), v.description('The ID of the kernel.')),
              ]),
              KeyName: v.intersect([
                KeyPairNameSchema,
                v.pipe(v.any(), v.description('The name of the key pair.')),
              ]),
              Monitoring: v.intersect([
                RunInstancesMonitoringEnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
                  ),
                ),
              ]),
              NetworkInterfaces: v.intersect([
                InstanceNetworkInterfaceSpecificationListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
                  ),
                ),
              ]),
              Placement: v.intersect([
                SpotPlacementSchema,
                v.pipe(v.any(), v.description('The placement information for the instance.')),
              ]),
              RamdiskId: v.intersect([
                RamdiskIdSchema,
                v.pipe(v.any(), v.description('The ID of the RAM disk.')),
              ]),
              SubnetId: v.intersect([
                SubnetIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the subnet in which to launch the instance.'),
                ),
              ]),
              UserData: v.intersect([
                SensitiveUserDataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes the launch specification for an instance.'),
        ),
      ),
      SpotPrice: v.optional(v.string()),
      Type: v.optional(v.picklist(['one-time', 'persistent'])),
      ValidFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ValidUntil: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      InstanceInterruptionBehavior: v.optional(v.picklist(['hibernate', 'stop', 'terminate'])),
      Action: v.literal('RequestSpotInstances'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('RequestSpotInstances'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
