import { os } from '@orpc/server'
import * as v from 'valibot'
import { BlockStorageSnapshotSchema, LabelsSchema, OperationSchema } from '../components'

export const getBlockStorageSnapshotId = os
  .route({
    method: 'GET',
    path: '/block-storage-snapshot/{id}',
    tags: ['block-storage'],
    summary: 'Retrieve block storage snapshot details',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BlockStorageSnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBlockStorageSnapshotId = os
  .route({
    method: 'PUT',
    path: '/block-storage-snapshot/{id}',
    tags: ['block-storage'],
    summary: 'Update block storage volume snapshot',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('Snapshot name'),
        ),
      ),
      labels: v.optional(LabelsSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlockStorageSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/block-storage-snapshot/{id}',
    tags: ['block-storage'],
    summary: 'Delete a block storage snapshot, data will be unrecoverable',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockStorageSnapshot = os
  .route({
    method: 'GET',
    path: '/block-storage-snapshot',
    tags: ['block-storage'],
    summary: 'List block storage snapshots',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'block-storage-snapshots': v.array(BlockStorageSnapshotSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
