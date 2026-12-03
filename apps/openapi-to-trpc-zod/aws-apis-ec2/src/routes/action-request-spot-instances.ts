import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const ActionRequestSpotInstancesRouter = t.router({
  getActionRequestSpotInstances: t.procedure
    .input(
      z.object({
        AvailabilityZoneGroup: z.string().exactOptional(),
        BlockDurationMinutes: z.int().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        InstanceCount: z.int().exactOptional(),
        LaunchGroup: z.string().exactOptional(),
        LaunchSpecification: z
          .object({
            SecurityGroupIds: z
              .intersection(
                RequestSpotLaunchSpecificationSecurityGroupIdListSchema,
                z.any().meta({ description: 'One or more security group IDs.' }),
              )
              .exactOptional(),
            SecurityGroups: z
              .intersection(
                RequestSpotLaunchSpecificationSecurityGroupListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'One or more security groups. When requesting instances in a VPC, you must specify the IDs of the security groups. When requesting instances in EC2-Classic, you can specify the names or the IDs of the security groups.',
                  }),
              )
              .exactOptional(),
            AddressingType: z
              .intersection(StringSchema, z.any().meta({ description: 'Deprecated.' }))
              .exactOptional(),
            BlockDeviceMappings: z
              .intersection(
                BlockDeviceMappingListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "One or more block device mapping entries. You can't specify both a snapshot ID and an encryption value. This is because only blank volumes can be encrypted on creation. If a snapshot is the basis for a volume, it is not blank and its encryption status is used for the volume encryption status.",
                  }),
              )
              .exactOptional(),
            EbsOptimized: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Indicates whether the instance is optimized for EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p> <p>Default: <code>false</code> </p>",
                  }),
              )
              .exactOptional(),
            IamInstanceProfile: z
              .intersection(
                IamInstanceProfileSpecificationSchema,
                z.any().meta({ description: 'The IAM instance profile.' }),
              )
              .exactOptional(),
            ImageId: z
              .intersection(ImageIdSchema, z.any().meta({ description: 'The ID of the AMI.' }))
              .exactOptional(),
            InstanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The instance type. Only one instance type can be specified.',
                  }),
              )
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
                RunInstancesMonitoringEnabledSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether basic or detailed monitoring is enabled for the instance.</p> <p>Default: Disabled</p>',
                  }),
              )
              .exactOptional(),
            NetworkInterfaces: z
              .intersection(
                InstanceNetworkInterfaceSpecificationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'One or more network interfaces. If you specify a network interface, you must specify subnet IDs and security group IDs using the network interface.',
                  }),
              )
              .exactOptional(),
            Placement: z
              .intersection(
                SpotPlacementSchema,
                z.any().meta({ description: 'The placement information for the instance.' }),
              )
              .exactOptional(),
            RamdiskId: z
              .intersection(
                RamdiskIdSchema,
                z.any().meta({ description: 'The ID of the RAM disk.' }),
              )
              .exactOptional(),
            SubnetId: z
              .intersection(
                SubnetIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the subnet in which to launch the instance.' }),
              )
              .exactOptional(),
            UserData: z
              .intersection(
                SensitiveUserDataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The base64-encoded user data that instances use when starting up. User data is limited to 16 KB.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the launch specification for an instance.' })
          .exactOptional(),
        SpotPrice: z.string().exactOptional(),
        Type: z.enum(['one-time', 'persistent']).exactOptional(),
        ValidFrom: z.iso.datetime({ offset: true }).exactOptional(),
        ValidUntil: z.iso.datetime({ offset: true }).exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        InstanceInterruptionBehavior: z.enum(['hibernate', 'stop', 'terminate']).exactOptional(),
        Action: z.literal('RequestSpotInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRequestSpotInstances: t.procedure
    .input(
      z.object({ Action: z.literal('RequestSpotInstances'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
