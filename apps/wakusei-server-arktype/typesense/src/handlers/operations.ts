import { os } from '@orpc/server'
import { type } from 'arktype'
import { SchemaChangeStatusSchema, SuccessStatusSchema } from '../components'

export const getOperationsSchemaChanges = os
  .route({
    method: 'GET',
    path: '/operations/schema_changes',
    tags: ['operations'],
    summary: 'Get the status of in-progress schema change operations',
    description:
      'Returns the status of any ongoing schema change operations. If no schema changes are in progress, returns an empty response.',
    successDescription: 'List of schema changes in progress',
  })
  .output(type(SchemaChangeStatusSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationsSnapshot = os
  .route({
    method: 'POST',
    path: '/operations/snapshot',
    tags: ['operations'],
    summary:
      "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory.",
    description:
      "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory. You can then backup the snapshot directory that gets created and later restore it as a data directory, as needed.",
    successStatus: 201,
    successDescription: 'Snapshot is created.',
  })
  .input(type({ snapshot_path: type('string') }))
  .output(SuccessStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationsVote = os
  .route({
    method: 'POST',
    path: '/operations/vote',
    tags: ['operations'],
    summary:
      'Triggers a follower node to initiate the raft voting process, which triggers leader re-election.',
    description:
      'Triggers a follower node to initiate the raft voting process, which triggers leader re-election. The follower node that you run this operation against will become the new leader, once this command succeeds.',
    successDescription: 'Re-election is performed.',
  })
  .output(SuccessStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationsCacheClear = os
  .route({
    method: 'POST',
    path: '/operations/cache/clear',
    tags: ['operations'],
    summary: 'Clear the cached responses of search requests in the LRU cache.',
    description:
      'Clear the cached responses of search requests that are sent with `use_cache` parameter in the LRU cache.',
    successDescription: 'Clear cache succeeded.',
  })
  .output(SuccessStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationsDbCompact = os
  .route({
    method: 'POST',
    path: '/operations/db/compact',
    tags: ['operations'],
    summary: 'Compacting the on-disk database',
    description:
      'Typesense uses RocksDB to store your documents on the disk. If you do frequent writes or updates, you could benefit from running a compaction of the underlying RocksDB database. This could reduce the size of the database and decrease read latency. While the database will not block during this operation, we recommend running it during off-peak hours.',
    successDescription: 'Compacting the on-disk database succeeded.',
  })
  .output(SuccessStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
