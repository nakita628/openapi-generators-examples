import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogDeliveryConfigurationRequestSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheClusterRouter = t.router({
  getActionModifyCacheCluster: t.procedure
    .input(
      z.object({
        CacheClusterId: z.string(),
        NumCacheNodes: z.int().exactOptional(),
        CacheNodeIdsToRemove: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
        NewAvailabilityZones: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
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
        LogDeliveryConfigurations: z
          .array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any()))
          .exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        Action: z.literal('ModifyCacheCluster'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheCluster: t.procedure
    .input(z.object({ Action: z.literal('ModifyCacheCluster'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
