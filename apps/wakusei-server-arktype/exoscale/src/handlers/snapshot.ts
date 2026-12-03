import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationSchema, SnapshotSchema } from '../components'

export const postSnapshotIdExport = os
  .route({
    method: 'POST',
    path: '/snapshot/{id}:export',
    tags: ['snapshot'],
    summary: 'Export a Snapshot',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
  .output(type({ 'snapshots?': type(SnapshotSchema).array() }))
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
    type({
      id: type('string.uuid'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Template description'),
      'default-user?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template default user'),
      'ssh-key-enabled?': type('boolean').describe('Enable SSH key-based login in the template'),
      'password-enabled?': type('boolean').describe('Enable password-based login in the template'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
