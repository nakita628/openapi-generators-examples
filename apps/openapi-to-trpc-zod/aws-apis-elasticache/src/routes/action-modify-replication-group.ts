import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LogDeliveryConfigurationRequestSchema,
  StringSchema,
  UserGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupRouter = t.router({
  getActionModifyReplicationGroup: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        ReplicationGroupDescription: z.string().exactOptional(),
        PrimaryClusterId: z.string().exactOptional(),
        SnapshottingClusterId: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.boolean().exactOptional(),
        MultiAZEnabled: z.boolean().exactOptional(),
        NodeGroupId: z.string().exactOptional(),
        CacheSecurityGroupNames: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        SecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        NotificationTopicStatus: z.string().exactOptional(),
        ApplyImmediately: z.boolean().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        SnapshotRetentionLimit: z.int().exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
        UserGroupIdsToAdd: z.array(UserGroupIdSchema).exactOptional(),
        UserGroupIdsToRemove: z.array(UserGroupIdSchema).exactOptional(),
        RemoveUserGroups: z.boolean().exactOptional(),
        LogDeliveryConfigurations: z
          .array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any()))
          .exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        TransitEncryptionEnabled: z.boolean().exactOptional(),
        TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
        ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
        Action: z.literal('ModifyReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroup: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyReplicationGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
