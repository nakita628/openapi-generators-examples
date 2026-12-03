import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

export const getActionRestoreDBClusterFromSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreDBClusterFromSnapshot',
    description:
      '<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AvailabilityZones: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      DBClusterIdentifier: v.string(),
      SnapshotIdentifier: v.string(),
      Engine: v.string(),
      EngineVersion: v.optional(v.string()),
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
      DBSubnetGroupName: v.optional(v.string()),
      VpcSecurityGroupIds: v.optional(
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
      KmsKeyId: v.optional(v.string()),
      EnableCloudwatchLogsExports: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      DeletionProtection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DBClusterParameterGroupName: v.optional(v.string()),
      Action: v.literal('RestoreDBClusterFromSnapshot'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreDBClusterFromSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreDBClusterFromSnapshot',
    description:
      '<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('RestoreDBClusterFromSnapshot'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
