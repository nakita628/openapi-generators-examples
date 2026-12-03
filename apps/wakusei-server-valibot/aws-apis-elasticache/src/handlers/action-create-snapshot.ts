import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionCreateSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CreateSnapshot',
    description:
      '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReplicationGroupId: v.optional(v.string()),
      CacheClusterId: v.optional(v.string()),
      SnapshotName: v.string(),
      KmsKeyId: v.optional(v.string()),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateSnapshot'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=CreateSnapshot',
    description:
      '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateSnapshot'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
