import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ReplicationGroupId: v.string(),
        ReplicationGroupDescription: v.string(),
        GlobalReplicationGroupId: v.optional(v.string()),
        PrimaryClusterId: v.optional(v.string()),
        AutomaticFailoverEnabled: v.optional(v.boolean()),
        MultiAZEnabled: v.optional(v.boolean()),
        NumCacheClusters: v.optional(v.pipe(v.number(), v.integer())),
        PreferredCacheClusterAZs: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        NumNodeGroups: v.optional(v.pipe(v.number(), v.integer())),
        ReplicasPerNodeGroup: v.optional(v.pipe(v.number(), v.integer())),
        NodeGroupConfiguration: v.optional(
          v.array(v.intersect([NodeGroupConfigurationSchema, v.any()])),
        ),
        CacheNodeType: v.optional(v.string()),
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        CacheParameterGroupName: v.optional(v.string()),
        CacheSubnetGroupName: v.optional(v.string()),
        CacheSecurityGroupNames: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        SnapshotArns: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SnapshotName: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        NotificationTopicArn: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        SnapshotRetentionLimit: v.optional(v.pipe(v.number(), v.integer())),
        SnapshotWindow: v.optional(v.string()),
        AuthToken: v.optional(v.string()),
        TransitEncryptionEnabled: v.optional(v.boolean()),
        AtRestEncryptionEnabled: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.string()),
        UserGroupIds: v.optional(v.pipe(v.array(UserGroupIdSchema), v.minLength(1))),
        LogDeliveryConfigurations: v.optional(
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
        DataTieringEnabled: v.optional(v.boolean()),
        NetworkType: v.optional(v.picklist(['ipv4', 'ipv6', 'dual_stack'])),
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        TransitEncryptionMode: v.optional(v.picklist(['preferred', 'required'])),
        ClusterMode: v.optional(v.picklist(['enabled', 'disabled', 'compatible'])),
        Action: v.literal('CreateReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReplicationGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreateReplicationGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
