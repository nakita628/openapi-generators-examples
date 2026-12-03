import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteClusterSnapshotMessageSchema } from '../components'

export const getActionBatchDeleteClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDeleteClusterSnapshots',
    description: 'Deletes a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifiers: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(DeleteClusterSnapshotMessageSchema).and('unknown')).array(),
      ),
      Action: type("'BatchDeleteClusterSnapshots'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchDeleteClusterSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=BatchDeleteClusterSnapshots',
    description: 'Deletes a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'BatchDeleteClusterSnapshots'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
