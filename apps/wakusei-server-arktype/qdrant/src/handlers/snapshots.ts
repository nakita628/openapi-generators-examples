import { os } from '@orpc/server'
import { type } from 'arktype'
import { SnapshotDescriptionSchema, UsageSchema } from '../components'

export const getSnapshots = os
  .route({
    method: 'GET',
    path: '/snapshots',
    tags: ['Snapshots'],
    summary: 'List of storage snapshots',
    description: 'Get list of snapshots of the whole storage',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(SnapshotDescriptionSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshots = os
  .route({
    method: 'POST',
    path: '/snapshots',
    tags: ['Snapshots'],
    summary: 'Create storage snapshot',
    description: 'Create new snapshot of the whole storage',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': SnapshotDescriptionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsSnapshotName = os
  .route({
    method: 'GET',
    path: '/snapshots/{snapshot_name}',
    tags: ['Snapshots'],
    summary: 'Download storage snapshot',
    description: 'Download specified snapshot of the whole storage as a file',
    successDescription: 'Snapshot file',
  })
  .input(type({ snapshot_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapshotsSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/snapshots/{snapshot_name}',
    tags: ['Snapshots'],
    summary: 'Delete storage snapshot',
    description: 'Delete snapshot of the whole storage',
    successDescription: 'successful operation',
  })
  .input(
    type({
      snapshot_name: type('string'),
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
