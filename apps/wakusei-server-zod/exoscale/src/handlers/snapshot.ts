import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationSchema, SnapshotSchema } from '../components'

export const postSnapshotIdExport = os
  .route({
    method: 'POST',
    path: '/snapshot/{id}:export',
    tags: ['snapshot'],
    summary: 'Export a Snapshot',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotId = os
  .route({
    method: 'GET',
    path: '/snapshot/{id}',
    tags: ['snapshot'],
    summary: 'Retrieve Snapshot details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/snapshot/{id}',
    tags: ['snapshot'],
    summary: 'Delete a Snapshot',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshot = os
  .route({
    method: 'GET',
    path: '/snapshot',
    tags: ['snapshot'],
    summary: 'List Snapshots',
    successDescription: '200',
  })
  .output(z.object({ snapshots: z.array(SnapshotSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotIdPromote = os
  .route({
    method: 'POST',
    path: '/snapshot/{id}:promote',
    tags: ['snapshot', 'template'],
    summary: 'Promote a Snapshot to a Template',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().min(1).max(255).meta({ description: 'Template name' }),
      description: z
        .string()
        .max(4096)
        .meta({ description: 'Template description' })
        .exactOptional(),
      'default-user': z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Template default user' })
        .exactOptional(),
      'ssh-key-enabled': z
        .boolean()
        .meta({ description: 'Enable SSH key-based login in the template' })
        .exactOptional(),
      'password-enabled': z
        .boolean()
        .meta({ description: 'Enable password-based login in the template' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
