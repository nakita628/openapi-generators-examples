import { os } from '@orpc/server'
import * as v from 'valibot'
import { LogDeliveryConfigurationRequestSchema, StringSchema, TagSchema } from '../components'

export const getActionCreateCacheCluster = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCacheCluster',
    description:
      '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheClusterId: v.string(),
      ReplicationGroupId: v.optional(v.string()),
      AZMode: v.optional(v.picklist(['single-az', 'cross-az'])),
      PreferredAvailabilityZone: v.optional(v.string()),
      PreferredAvailabilityZones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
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
      CacheNodeType: v.optional(v.string()),
      Engine: v.optional(v.string()),
      EngineVersion: v.optional(v.string()),
      CacheParameterGroupName: v.optional(v.string()),
      CacheSubnetGroupName: v.optional(v.string()),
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
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      SnapshotArns: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      SnapshotName: v.optional(v.string()),
      PreferredMaintenanceWindow: v.optional(v.string()),
      Port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      NotificationTopicArn: v.optional(v.string()),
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
      AuthToken: v.optional(v.string()),
      OutpostMode: v.optional(v.picklist(['single-outpost', 'cross-outpost'])),
      PreferredOutpostArn: v.optional(v.string()),
      PreferredOutpostArns: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      LogDeliveryConfigurations: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
      ),
      TransitEncryptionEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NetworkType: v.optional(v.picklist(['ipv4', 'ipv6', 'dual_stack'])),
      IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
      Action: v.literal('CreateCacheCluster'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCacheCluster = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCacheCluster',
    description:
      '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateCacheCluster'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
