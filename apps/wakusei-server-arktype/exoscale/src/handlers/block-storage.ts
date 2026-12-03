import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid'), instance: InstanceRefSchema }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Volume name'),
      'labels?': LabelsSchema,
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Snapshot name'),
      'labels?': LabelsSchema,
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
    type({
      id: type('string.uuid'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Volume size in GiB'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ 'instance-id?': type('string.uuid') }))
  .output(type({ 'block-storage-volumes?': type(BlockStorageVolumeSchema).array() }))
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
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Volume name'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
        ),
      'labels?': LabelsSchema.describe('Resource labels'),
      'block-storage-snapshot?': BlockStorageSnapshotRefSchema.describe('Block storage snapshot'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
