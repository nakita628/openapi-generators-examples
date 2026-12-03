import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LogDeliveryConfigurationRequestSchema,
  StringSchema,
  UserGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupRouter = t.router({
  getActionModifyReplicationGroup: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        ReplicationGroupDescription: v.optional(v.string()),
        PrimaryClusterId: v.optional(v.string()),
        SnapshottingClusterId: v.optional(v.string()),
        AutomaticFailoverEnabled: v.optional(v.boolean()),
        MultiAZEnabled: v.optional(v.boolean()),
        NodeGroupId: v.optional(v.string()),
        CacheSecurityGroupNames: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        PreferredMaintenanceWindow: v.optional(v.string()),
        NotificationTopicArn: v.optional(v.string()),
        CacheParameterGroupName: v.optional(v.string()),
        NotificationTopicStatus: v.optional(v.string()),
        ApplyImmediately: v.optional(v.boolean()),
        EngineVersion: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        SnapshotRetentionLimit: v.optional(v.pipe(v.number(), v.integer())),
        SnapshotWindow: v.optional(v.string()),
        CacheNodeType: v.optional(v.string()),
        AuthToken: v.optional(v.string()),
        AuthTokenUpdateStrategy: v.optional(v.picklist(['SET', 'ROTATE', 'DELETE'])),
        UserGroupIdsToAdd: v.optional(v.array(UserGroupIdSchema)),
        UserGroupIdsToRemove: v.optional(v.array(UserGroupIdSchema)),
        RemoveUserGroups: v.optional(v.boolean()),
        LogDeliveryConfigurations: v.optional(
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        TransitEncryptionEnabled: v.optional(v.boolean()),
        TransitEncryptionMode: v.optional(v.picklist(['preferred', 'required'])),
        ClusterMode: v.optional(v.picklist(['enabled', 'disabled', 'compatible'])),
        Action: v.literal('ModifyReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroup: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyReplicationGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
