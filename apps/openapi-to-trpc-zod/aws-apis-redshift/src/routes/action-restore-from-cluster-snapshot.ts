import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreFromClusterSnapshotRouter = t.router({
  getActionRestoreFromClusterSnapshot: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Port: z.int().exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.boolean().exactOptional(),
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        ClusterSecurityGroups: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z.int().exactOptional(),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.boolean().exactOptional(),
        AdditionalInfo: z.string().max(2147483647).exactOptional(),
        IamRoles: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z.int().exactOptional(),
        AvailabilityZoneRelocation: z.boolean().exactOptional(),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        Action: z.literal('RestoreFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreFromClusterSnapshot: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
