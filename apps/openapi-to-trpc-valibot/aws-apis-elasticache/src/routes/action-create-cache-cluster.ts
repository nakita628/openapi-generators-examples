import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogDeliveryConfigurationRequestSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheClusterRouter = t.router({
  getActionCreateCacheCluster: t.procedure
    .input(
      v.object({
        CacheClusterId: v.string(),
        ReplicationGroupId: v.optional(v.string()),
        AZMode: v.optional(v.picklist(['single-az', 'cross-az'])),
        PreferredAvailabilityZone: v.optional(v.string()),
        PreferredAvailabilityZones: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        NumCacheNodes: v.optional(v.pipe(v.number(), v.integer())),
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
        OutpostMode: v.optional(v.picklist(['single-outpost', 'cross-outpost'])),
        PreferredOutpostArn: v.optional(v.string()),
        PreferredOutpostArns: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        LogDeliveryConfigurations: v.optional(
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
        TransitEncryptionEnabled: v.optional(v.boolean()),
        NetworkType: v.optional(v.picklist(['ipv4', 'ipv6', 'dual_stack'])),
        IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
        Action: v.literal('CreateCacheCluster'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheCluster: t.procedure
    .input(v.object({ Action: v.literal('CreateCacheCluster'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
