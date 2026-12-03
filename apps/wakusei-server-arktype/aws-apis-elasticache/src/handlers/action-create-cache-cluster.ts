import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      CacheClusterId: type('string'),
      'ReplicationGroupId?': type('string'),
      'AZMode?': type("'single-az' | 'cross-az'"),
      'PreferredAvailabilityZone?': type('string'),
      'PreferredAvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'NumCacheNodes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CacheNodeType?': type('string'),
      'Engine?': type('string'),
      'EngineVersion?': type('string'),
      'CacheParameterGroupName?': type('string'),
      'CacheSubnetGroupName?': type('string'),
      'CacheSecurityGroupNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'SecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      'SnapshotArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'SnapshotName?': type('string'),
      'PreferredMaintenanceWindow?': type('string'),
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NotificationTopicArn?': type('string'),
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'SnapshotWindow?': type('string'),
      'AuthToken?': type('string'),
      'OutpostMode?': type("'single-outpost' | 'cross-outpost'"),
      'PreferredOutpostArn?': type('string'),
      'PreferredOutpostArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'LogDeliveryConfigurations?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
      ),
      'TransitEncryptionEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NetworkType?': type("'ipv4' | 'ipv6' | 'dual_stack'"),
      'IpDiscovery?': type("'ipv4' | 'ipv6'"),
      Action: type("'CreateCacheCluster'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'CreateCacheCluster'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
