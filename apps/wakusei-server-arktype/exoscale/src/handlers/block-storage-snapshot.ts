import { os } from '@orpc/server'
import { type } from 'arktype'
import { BlockStorageSnapshotSchema, LabelsSchema, OperationSchema } from '../components'

export const getBlockStorageSnapshotId = os
  .route({
    method: 'GET',
    path: '/block-storage-snapshot/{id}',
    tags: ['block-storage'],
    summary: 'Retrieve block storage snapshot details',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Snapshot name'),
      'labels?': LabelsSchema,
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
  .input(type({ id: type('string.uuid') }))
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
  .output(type({ 'block-storage-snapshots?': type(BlockStorageSnapshotSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
