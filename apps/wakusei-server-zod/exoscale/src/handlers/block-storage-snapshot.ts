import { os } from '@orpc/server'
import * as z from 'zod'
import { BlockStorageSnapshotSchema, LabelsSchema, OperationSchema } from '../components'

export const getBlockStorageSnapshotId = os
  .route({
    method: 'GET',
    path: '/block-storage-snapshot/{id}',
    tags: ['block-storage'],
    summary: 'Retrieve block storage snapshot details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      name: z.string().max(255).nullable().meta({ description: 'Snapshot name' }).exactOptional(),
      labels: LabelsSchema.exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .output(
    z.object({ 'block-storage-snapshots': z.array(BlockStorageSnapshotSchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
