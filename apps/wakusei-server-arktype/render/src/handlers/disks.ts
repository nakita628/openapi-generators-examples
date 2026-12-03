import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'diskId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(Paths1disks1DiskIdParameters0Schema).array(),
      ),
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'serviceId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(DiskWithCursorSchema).array())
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
    type({ name: 'string', sizeGB: 'number.integer', mountPath: 'string', serviceId: 'string' }),
  )
  .output(
    type({
      id: Paths1disks1DiskIdParameters0Schema,
      name: 'string',
      sizeGB: 'number.integer',
      mountPath: 'string',
      'serviceId?': 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) }))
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
  .input(type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) }))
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
    type({
      diskId: type('string').and(/^dsk-[0-9a-z]{20}$/),
      'name?': type('string'),
      'sizeGB?': type('number.integer'),
      'mountPath?': type('string'),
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
  .input(type({ diskId: type('string') }))
  .output(type(DiskSnapshotSchema).array())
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
    type({ diskId: type('string'), snapshotKey: type('string'), 'instanceId?': InstanceIdSchema }),
  )
  .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
