import { os } from '@orpc/server'
import * as z from 'zod'
import { DiskSnapshotSchema, DiskWithCursorSchema, InstanceIdSchema } from '../components'

export const getDisks = os
  .route({
    method: 'GET',
    path: '/disks',
    tags: ['Disks'],
    summary: 'List disks',
    description:
      'List persistent disks matching the provided filters. If no filters are provided, returns all disks you have permissions to view.\n',
  })
  .input(
    z.object({
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      diskId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(Paths1disks1DiskIdParameters0Schema),
        )
        .exactOptional(),
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      serviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(DiskWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisks = os
  .route({
    method: 'POST',
    path: '/disks',
    tags: ['Disks'],
    summary: 'Add disk',
    description:
      'Attach a persistent disk to a web service, private service, or background worker.\n\nThe service must be redeployed for the disk to be attached.\n',
    successStatus: 201,
  })
  .input(
    z.object({ name: z.string(), sizeGB: z.int(), mountPath: z.string(), serviceId: z.string() }),
  )
  .output(
    z.object({
      id: Paths1disks1DiskIdParameters0Schema,
      name: z.string(),
      sizeGB: z.int(),
      mountPath: z.string(),
      serviceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisksDiskId = os
  .route({
    method: 'GET',
    path: '/disks/{diskId}',
    tags: ['Disks'],
    summary: 'Retrieve disk',
    description: 'Retrieve the persistent disk with the provided ID.\n',
  })
  .input(
    z.object({
      diskId: z
        .string()
        .regex(/^dsk-[0-9a-z]{20}$/)
        .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
    }),
  )
  .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDisksDiskId = os
  .route({
    method: 'DELETE',
    path: '/disks/{diskId}',
    tags: ['Disks'],
    summary: 'Delete disk',
    description:
      "Delete a persistent disk attached to a service.\n\n**All data on the disk will be lost.** The disk's associated service will immediately lose access to it.\n",
    successStatus: 204,
    successDescription: 'Disk deleted',
  })
  .input(
    z.object({
      diskId: z
        .string()
        .regex(/^dsk-[0-9a-z]{20}$/)
        .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDisksDiskId = os
  .route({
    method: 'PATCH',
    path: '/disks/{diskId}',
    tags: ['Disks'],
    summary: 'Update disk',
    description:
      "Update the persistent disk with the provided ID.\n\nThe disk's associated service must be deployed and active for updates to take effect.\n\nWhen resizing a disk, the new size must be greater than the current size.\n",
    successDescription: 'Updated',
  })
  .input(
    z.object({
      diskId: z
        .string()
        .regex(/^dsk-[0-9a-z]{20}$/)
        .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      name: z.string().exactOptional(),
      sizeGB: z.int().exactOptional(),
      mountPath: z.string().exactOptional(),
    }),
  )
  .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisksDiskIdSnapshots = os
  .route({
    method: 'GET',
    path: '/disks/{diskId}/snapshots',
    tags: ['Disks'],
    summary: 'List snapshots',
    description:
      "List snapshots for the persistent disk with the provided ID. Each snapshot is a point-in-time copy of the disk's data.\n",
    successStatus: 201,
  })
  .input(z.object({ diskId: z.string() }))
  .output(z.array(DiskSnapshotSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisksDiskIdSnapshotsRestore = os
  .route({
    method: 'POST',
    path: '/disks/{diskId}/snapshots/restore',
    tags: ['Disks'],
    summary: 'Restore snapshot',
    description:
      'Restore a persistent disk to an available snapshot.\n\n**This operation is irreversible.** It will overwrite the current disk data. It might also trigger a service deploy.\n\nSnapshot keys returned from the [List snapshots](https://api-docs.render.com/reference/list-snapshots) endpoint expire after 24 hours. If a snapshot key has expired, query the endpoint again for a new key.\n',
    successDescription: 'Restored',
  })
  .input(
    z.object({
      diskId: z.string(),
      snapshotKey: z.string(),
      instanceId: InstanceIdSchema.exactOptional(),
    }),
  )
  .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
