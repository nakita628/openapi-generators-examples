import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LogDeliveryConfigurationRequestSchema,
  NodeGroupConfigurationSchema,
  StringSchema,
  TagSchema,
  UserGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateReplicationGroupRouter = t.router({
  getActionCreateReplicationGroup: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        ReplicationGroupDescription: z.string(),
        GlobalReplicationGroupId: z.string().exactOptional(),
        PrimaryClusterId: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.boolean().exactOptional(),
        MultiAZEnabled: z.boolean().exactOptional(),
        NumCacheClusters: z.int().exactOptional(),
        PreferredCacheClusterAZs: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        NumNodeGroups: z.int().exactOptional(),
        ReplicasPerNodeGroup: z.int().exactOptional(),
        NodeGroupConfiguration: z
          .array(z.intersection(NodeGroupConfigurationSchema, z.any()))
          .exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        CacheSubnetGroupName: z.string().exactOptional(),
        CacheSecurityGroupNames: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        SecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        SnapshotArns: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        SnapshotName: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        SnapshotRetentionLimit: z.int().exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        TransitEncryptionEnabled: z.boolean().exactOptional(),
        AtRestEncryptionEnabled: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        UserGroupIds: z.array(UserGroupIdSchema).min(1).exactOptional(),
        LogDeliveryConfigurations: z
          .array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any()))
          .exactOptional(),
        DataTieringEnabled: z.boolean().exactOptional(),
        NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
        ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
        Action: z.literal('CreateReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReplicationGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreateReplicationGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
