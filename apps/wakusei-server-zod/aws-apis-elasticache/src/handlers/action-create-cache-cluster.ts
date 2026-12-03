import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CacheClusterId: z.string(),
      ReplicationGroupId: z.string().exactOptional(),
      AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
      PreferredAvailabilityZone: z.string().exactOptional(),
      PreferredAvailabilityZones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      NumCacheNodes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CacheNodeType: z.string().exactOptional(),
      Engine: z.string().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      CacheParameterGroupName: z.string().exactOptional(),
      CacheSubnetGroupName: z.string().exactOptional(),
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
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      SnapshotArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      SnapshotName: z.string().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NotificationTopicArn: z.string().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      SnapshotRetentionLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      SnapshotWindow: z.string().exactOptional(),
      AuthToken: z.string().exactOptional(),
      OutpostMode: z.enum(['single-outpost', 'cross-outpost']).exactOptional(),
      PreferredOutpostArn: z.string().exactOptional(),
      PreferredOutpostArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      LogDeliveryConfigurations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
        )
        .exactOptional(),
      TransitEncryptionEnabled: z.stringbool().exactOptional(),
      NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
      IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
      Action: z.literal('CreateCacheCluster'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('CreateCacheCluster'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
