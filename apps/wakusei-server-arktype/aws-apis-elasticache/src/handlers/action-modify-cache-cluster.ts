import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      CacheClusterId: type('string'),
      'NumCacheNodes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CacheNodeIdsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'AZMode?': type("'single-az' | 'cross-az'"),
      'NewAvailabilityZones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'CacheSecurityGroupNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'SecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'PreferredMaintenanceWindow?': type('string'),
      'NotificationTopicArn?': type('string'),
      'CacheParameterGroupName?': type('string'),
      'NotificationTopicStatus?': type('string'),
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'EngineVersion?': type('string'),
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'SnapshotWindow?': type('string'),
      'CacheNodeType?': type('string'),
      'AuthToken?': type('string'),
      'AuthTokenUpdateStrategy?': type("'SET' | 'ROTATE' | 'DELETE'"),
      'LogDeliveryConfigurations?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
      ),
      'IpDiscovery?': type("'ipv4' | 'ipv6'"),
      Action: type("'ModifyCacheCluster'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'ModifyCacheCluster'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
