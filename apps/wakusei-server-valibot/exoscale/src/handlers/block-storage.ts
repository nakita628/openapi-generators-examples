import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instance: InstanceRefSchema,
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))), v.description('Volume name')),
      ),
      labels: v.optional(LabelsSchema),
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

export const postBlockStorageIdCreateSnapshot = os
  .route({
    method: 'POST',
    path: '/block-storage/{id}:create-snapshot',
    tags: ['block-storage'],
    summary: 'Create a block storage snapshot',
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
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Snapshot name'),
        ),
      ),
      labels: v.optional(LabelsSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Volume size in GiB'),
      ),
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

export const getBlockStorage = os
  .route({
    method: 'GET',
    path: '/block-storage',
    tags: ['block-storage'],
    summary: 'List block storage volumes',
    successDescription: '200',
  })
  .input(
    v.object({
      'instance-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ 'block-storage-volumes': v.array(BlockStorageVolumeSchema) })))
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
    v.partial(
      v.object({
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Volume name')),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          ),
        ),
        labels: v.pipe(LabelsSchema, v.description('Resource labels')),
        'block-storage-snapshot': v.pipe(
          BlockStorageSnapshotRefSchema,
          v.description('Block storage snapshot'),
        ),
      }),
    ),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
