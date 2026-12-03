import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CacheClusterId: v.string(),
      NumCacheNodes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      CacheNodeIdsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      AZMode: v.optional(v.picklist(['single-az', 'cross-az'])),
      NewAvailabilityZones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      CacheSecurityGroupNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      SecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      PreferredMaintenanceWindow: v.optional(v.string()),
      NotificationTopicArn: v.optional(v.string()),
      CacheParameterGroupName: v.optional(v.string()),
      NotificationTopicStatus: v.optional(v.string()),
      ApplyImmediately: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      EngineVersion: v.optional(v.string()),
      AutoMinorVersionUpgrade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      SnapshotRetentionLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      SnapshotWindow: v.optional(v.string()),
      CacheNodeType: v.optional(v.string()),
      AuthToken: v.optional(v.string()),
      AuthTokenUpdateStrategy: v.optional(v.picklist(['SET', 'ROTATE', 'DELETE'])),
      LogDeliveryConfigurations: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
      ),
      IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
      Action: v.literal('ModifyCacheCluster'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('ModifyCacheCluster'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
