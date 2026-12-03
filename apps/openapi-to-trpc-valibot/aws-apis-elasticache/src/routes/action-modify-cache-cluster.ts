import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogDeliveryConfigurationRequestSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheClusterRouter = t.router({
  getActionModifyCacheCluster: t.procedure
    .input(
      v.object({
        CacheClusterId: v.string(),
        NumCacheNodes: v.optional(v.pipe(v.number(), v.integer())),
        CacheNodeIdsToRemove: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        AZMode: v.optional(v.picklist(['single-az', 'cross-az'])),
        NewAvailabilityZones: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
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
        LogDeliveryConfigurations: v.optional(
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        Action: v.literal('ModifyCacheCluster'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheCluster: t.procedure
    .input(v.object({ Action: v.literal('ModifyCacheCluster'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
