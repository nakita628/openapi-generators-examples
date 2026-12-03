import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LogDeliveryConfigurationRequestSchema,
  StringSchema,
  UserGroupIdSchema,
} from '../components'

export const getActionModifyReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyReplicationGroup',
    description:
      '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ReplicationGroupId: type('string'),
      'ReplicationGroupDescription?': type('string'),
      'PrimaryClusterId?': type('string'),
      'SnapshottingClusterId?': type('string'),
      'AutomaticFailoverEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'MultiAZEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NodeGroupId?': type('string'),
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
      'UserGroupIdsToAdd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserGroupIdSchema).array(),
      ),
      'UserGroupIdsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserGroupIdSchema).array(),
      ),
      'RemoveUserGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LogDeliveryConfigurations?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
      ),
      'IpDiscovery?': type("'ipv4' | 'ipv6'"),
      'TransitEncryptionEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'TransitEncryptionMode?': type("'preferred' | 'required'"),
      'ClusterMode?': type("'enabled' | 'disabled' | 'compatible'"),
      Action: type("'ModifyReplicationGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyReplicationGroup',
    description:
      '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyReplicationGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
