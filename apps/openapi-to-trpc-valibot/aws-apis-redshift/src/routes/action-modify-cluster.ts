import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterRouter = t.router({
  getActionModifyCluster: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NodeType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NumberOfNodes: v.optional(v.pipe(v.number(), v.integer())),
        ClusterSecurityGroups: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        MasterUserPassword: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterParameterGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AutomatedSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        PreferredMaintenanceWindow: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterVersion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AllowVersionUpgrade: v.optional(v.boolean()),
        HsmClientCertificateIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        HsmConfigurationIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NewClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        PubliclyAccessible: v.optional(v.boolean()),
        ElasticIp: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EnhancedVpcRouting: v.optional(v.boolean()),
        MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Encrypted: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AvailabilityZoneRelocation: v.optional(v.boolean()),
        AvailabilityZone: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('ModifyCluster'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCluster: t.procedure
    .input(v.object({ Action: v.literal('ModifyCluster'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
