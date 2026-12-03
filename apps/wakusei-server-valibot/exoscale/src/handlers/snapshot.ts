import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationSchema, SnapshotSchema } from '../components'

export const postSnapshotIdExport = os
  .route({
    method: 'POST',
    path: '/snapshot/{id}:export',
    tags: ['snapshot'],
    summary: 'Export a Snapshot',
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

export const getSnapshotId = os
  .route({
    method: 'GET',
    path: '/snapshot/{id}',
    tags: ['snapshot'],
    summary: 'Retrieve Snapshot details',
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

export const getSnapshot = os
  .route({
    method: 'GET',
    path: '/snapshot',
    tags: ['snapshot'],
    summary: 'List Snapshots',
    successDescription: '200',
  })
  .output(v.partial(v.object({ snapshots: v.array(SnapshotSchema) })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template name'),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Template description')),
      ),
      'default-user': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template default user'),
        ),
      ),
      'ssh-key-enabled': v.optional(
        v.pipe(v.boolean(), v.description('Enable SSH key-based login in the template')),
      ),
      'password-enabled': v.optional(
        v.pipe(v.boolean(), v.description('Enable password-based login in the template')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
