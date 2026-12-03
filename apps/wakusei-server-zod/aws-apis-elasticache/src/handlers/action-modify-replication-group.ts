import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ReplicationGroupId: z.string(),
      ReplicationGroupDescription: z.string().exactOptional(),
      PrimaryClusterId: z.string().exactOptional(),
      SnapshottingClusterId: z.string().exactOptional(),
      AutomaticFailoverEnabled: z.stringbool().exactOptional(),
      MultiAZEnabled: z.stringbool().exactOptional(),
      NodeGroupId: z.string().exactOptional(),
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
      UserGroupIdsToAdd: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserGroupIdSchema),
        )
        .exactOptional(),
      UserGroupIdsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserGroupIdSchema),
        )
        .exactOptional(),
      RemoveUserGroups: z.stringbool().exactOptional(),
      LogDeliveryConfigurations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
        )
        .exactOptional(),
      IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
      TransitEncryptionEnabled: z.stringbool().exactOptional(),
      TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
      ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
      Action: z.literal('ModifyReplicationGroup'),
      Version: z.literal('2015-02-02'),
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
    z.object({ Action: z.literal('ModifyReplicationGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
