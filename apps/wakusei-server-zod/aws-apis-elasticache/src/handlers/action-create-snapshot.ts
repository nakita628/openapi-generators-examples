import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ReplicationGroupId: z.string().exactOptional(),
      CacheClusterId: z.string().exactOptional(),
      SnapshotName: z.string(),
      KmsKeyId: z.string().exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateSnapshot'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('CreateSnapshot'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
