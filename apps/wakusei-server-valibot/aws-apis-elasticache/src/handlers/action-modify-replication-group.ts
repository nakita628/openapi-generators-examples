import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ReplicationGroupId: v.string(),
      ReplicationGroupDescription: v.optional(v.string()),
      PrimaryClusterId: v.optional(v.string()),
      SnapshottingClusterId: v.optional(v.string()),
      AutomaticFailoverEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      MultiAZEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NodeGroupId: v.optional(v.string()),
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
      UserGroupIdsToAdd: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserGroupIdSchema),
        ),
      ),
      UserGroupIdsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserGroupIdSchema),
        ),
      ),
      RemoveUserGroups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      LogDeliveryConfigurations: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([LogDeliveryConfigurationRequestSchema, v.any()])),
        ),
      ),
      IpDiscovery: v.optional(v.picklist(['ipv4', 'ipv6'])),
      TransitEncryptionEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      TransitEncryptionMode: v.optional(v.picklist(['preferred', 'required'])),
      ClusterMode: v.optional(v.picklist(['enabled', 'disabled', 'compatible'])),
      Action: v.literal('ModifyReplicationGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(
    v.object({ Action: v.literal('ModifyReplicationGroup'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
