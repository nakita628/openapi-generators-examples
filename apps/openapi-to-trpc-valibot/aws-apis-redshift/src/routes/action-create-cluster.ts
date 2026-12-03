import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterRouter = t.router({
  getActionCreateCluster: t.procedure
    .input(
      v.object({
        DBName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NodeType: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        MasterUsername: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        MasterUserPassword: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterSecurityGroups: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ClusterSubnetGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AvailabilityZone: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        PreferredMaintenanceWindow: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterParameterGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AutomatedSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        ClusterVersion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AllowVersionUpgrade: v.optional(v.boolean()),
        NumberOfNodes: v.optional(v.pipe(v.number(), v.integer())),
        PubliclyAccessible: v.optional(v.boolean()),
        Encrypted: v.optional(v.boolean()),
        HsmClientCertificateIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        HsmConfigurationIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ElasticIp: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EnhancedVpcRouting: v.optional(v.boolean()),
        AdditionalInfo: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        IamRoles: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AvailabilityZoneRelocation: v.optional(v.boolean()),
        AquaConfigurationStatus: v.optional(v.picklist(['enabled', 'disabled', 'auto'])),
        DefaultIamRoleArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        LoadSampleData: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('CreateCluster'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCluster: t.procedure
    .input(v.object({ Action: v.literal('CreateCluster'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
