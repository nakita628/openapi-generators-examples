import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      diskId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(Paths1disks1DiskIdParameters0Schema),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      serviceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(DiskWithCursorSchema))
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
    v.object({
      name: v.string(),
      sizeGB: v.pipe(v.number(), v.integer()),
      mountPath: v.string(),
      serviceId: v.string(),
    }),
  )
  .output(
    v.object({
      id: Paths1disks1DiskIdParameters0Schema,
      name: v.string(),
      sizeGB: v.pipe(v.number(), v.integer()),
      mountPath: v.string(),
      serviceId: v.optional(v.string()),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
    v.object({
      diskId: v.pipe(
        v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      ),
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
    v.object({
      diskId: v.pipe(
        v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      ),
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
    v.object({
      diskId: v.pipe(
        v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      ),
      name: v.optional(v.string()),
      sizeGB: v.optional(v.pipe(v.number(), v.integer())),
      mountPath: v.optional(v.string()),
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
  .input(v.object({ diskId: v.string() }))
  .output(v.array(DiskSnapshotSchema))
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
    v.object({
      diskId: v.string(),
      snapshotKey: v.string(),
      instanceId: v.optional(InstanceIdSchema),
    }),
  )
  .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
