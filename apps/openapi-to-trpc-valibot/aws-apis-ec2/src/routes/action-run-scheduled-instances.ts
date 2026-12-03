import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const ActionRunScheduledInstancesRouter = t.router({
  getActionRunScheduledInstances: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        InstanceCount: v.optional(v.pipe(v.number(), v.integer())),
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
              v.intersect([
                KernelIdSchema,
                v.pipe(v.any(), v.description('The ID of the kernel.')),
              ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRunScheduledInstances: t.procedure
    .input(
      v.object({ Action: v.literal('RunScheduledInstances'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
