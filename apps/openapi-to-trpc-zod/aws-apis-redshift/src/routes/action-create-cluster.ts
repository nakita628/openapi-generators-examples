import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterRouter = t.router({
  getActionCreateCluster: t.procedure
    .input(
      z.object({
        DBName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647),
        MasterUsername: z.string().max(2147483647),
        MasterUserPassword: z.string().max(2147483647),
        ClusterSecurityGroups: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z.int().exactOptional(),
        ManualSnapshotRetentionPeriod: z.int().exactOptional(),
        Port: z.int().exactOptional(),
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.boolean().exactOptional(),
        NumberOfNodes: z.int().exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.boolean().exactOptional(),
        AdditionalInfo: z.string().max(2147483647).exactOptional(),
        IamRoles: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        AvailabilityZoneRelocation: z.boolean().exactOptional(),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        LoadSampleData: z.string().max(2147483647).exactOptional(),
        Action: z.literal('CreateCluster'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCluster: t.procedure
    .input(z.object({ Action: z.literal('CreateCluster'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
