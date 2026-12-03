import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterRouter = t.router({
  getActionModifyCluster: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z.int().exactOptional(),
        ClusterSecurityGroups: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        MasterUserPassword: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z.int().exactOptional(),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.boolean().exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        NewClusterIdentifier: z.string().max(2147483647).exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.boolean().exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        AvailabilityZoneRelocation: z.boolean().exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        Port: z.int().exactOptional(),
        Action: z.literal('ModifyCluster'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCluster: t.procedure
    .input(z.object({ Action: z.literal('ModifyCluster'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
