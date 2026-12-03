import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ReplicationGroupId?': type('string'),
      'CacheClusterId?': type('string'),
      SnapshotName: type('string'),
      'KmsKeyId?': type('string'),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CreateSnapshot'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'CreateSnapshot'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
