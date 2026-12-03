import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlockStorageSnapshotRefSchema,
  BlockStorageVolumeSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

export const putBlockStorageIdAttach = os
  .route({
    method: 'PUT',
    path: '/block-storage/{id}:attach',
    tags: ['block-storage'],
    summary: 'Attach block storage volume to an instance',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), instance: InstanceRefSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockStorageId = os
  .route({
    method: 'GET',
    path: '/block-storage/{id}',
    tags: ['block-storage'],
    summary: 'Retrieve block storage volume details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(BlockStorageVolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBlockStorageId = os
  .route({
    method: 'PUT',
    path: '/block-storage/{id}',
    tags: ['block-storage'],
    summary: 'Update block storage volume',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().max(255).nullable().meta({ description: 'Volume name' }).exactOptional(),
      labels: LabelsSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlockStorageId = os
  .route({
    method: 'DELETE',
    path: '/block-storage/{id}',
    tags: ['block-storage'],
    summary: 'Delete a block storage volume, data will be unrecoverable',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlockStorageIdCreateSnapshot = os
  .route({
    method: 'POST',
    path: '/block-storage/{id}:create-snapshot',
    tags: ['block-storage'],
    summary: 'Create a block storage snapshot',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
      labels: LabelsSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBlockStorageIdResizeVolume = os
  .route({
    method: 'PUT',
    path: '/block-storage/{id}:resize-volume',
    tags: ['block-storage'],
    summary: 'Resize a block storage volume',
    description:
      'This operation resizes a Block storage volume. Note: the volume can only grow, cannot be shrunk. Only detached volumes or volumes attached to stopped instances can be resized.',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'Volume size in GiB' }),
    }),
  )
  .output(BlockStorageVolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBlockStorageIdDetach = os
  .route({
    method: 'PUT',
    path: '/block-storage/{id}:detach',
    tags: ['block-storage'],
    summary: 'Detach block storage volume',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlockStorage = os
  .route({
    method: 'GET',
    path: '/block-storage',
    tags: ['block-storage'],
    summary: 'List block storage volumes',
    successDescription: '200',
  })
  .input(z.object({ 'instance-id': z.uuid().exactOptional() }))
  .output(z.object({ 'block-storage-volumes': z.array(BlockStorageVolumeSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlockStorage = os
  .route({
    method: 'POST',
    path: '/block-storage',
    tags: ['block-storage'],
    summary: 'Create a block storage volume',
    successDescription: '200',
  })
  .input(
    z.object({
      name: z.string().max(255).meta({ description: 'Volume name' }).exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .meta({
          description:
            'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
        })
        .exactOptional(),
      labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      'block-storage-snapshot': BlockStorageSnapshotRefSchema.meta({
        description: 'Block storage snapshot',
      }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
