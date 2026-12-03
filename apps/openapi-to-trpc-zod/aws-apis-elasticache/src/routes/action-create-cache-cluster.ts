import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogDeliveryConfigurationRequestSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheClusterRouter = t.router({
  getActionCreateCacheCluster: t.procedure
    .input(
      z.object({
        CacheClusterId: z.string(),
        ReplicationGroupId: z.string().exactOptional(),
        AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
        PreferredAvailabilityZone: z.string().exactOptional(),
        PreferredAvailabilityZones: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        NumCacheNodes: z.int().exactOptional(),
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
        OutpostMode: z.enum(['single-outpost', 'cross-outpost']).exactOptional(),
        PreferredOutpostArn: z.string().exactOptional(),
        PreferredOutpostArns: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        LogDeliveryConfigurations: z
          .array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any()))
          .exactOptional(),
        TransitEncryptionEnabled: z.boolean().exactOptional(),
        NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        Action: z.literal('CreateCacheCluster'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheCluster: t.procedure
    .input(z.object({ Action: z.literal('CreateCacheCluster'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
