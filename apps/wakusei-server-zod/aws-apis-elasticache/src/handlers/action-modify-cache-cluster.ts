import { os } from '@orpc/server'
import * as z from 'zod'
import { LogDeliveryConfigurationRequestSchema, StringSchema } from '../components'

export const getActionModifyCacheCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCacheCluster',
    description:
      'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheClusterId: z.string(),
      NumCacheNodes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CacheNodeIdsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
      NewAvailabilityZones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      CacheSecurityGroupNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      SecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      NotificationTopicArn: z.string().exactOptional(),
      CacheParameterGroupName: z.string().exactOptional(),
      NotificationTopicStatus: z.string().exactOptional(),
      ApplyImmediately: z.stringbool().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      SnapshotRetentionLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      SnapshotWindow: z.string().exactOptional(),
      CacheNodeType: z.string().exactOptional(),
      AuthToken: z.string().exactOptional(),
      AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
      LogDeliveryConfigurations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
        )
        .exactOptional(),
      IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
      Action: z.literal('ModifyCacheCluster'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCacheCluster = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCacheCluster',
    description:
      'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyCacheCluster'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
