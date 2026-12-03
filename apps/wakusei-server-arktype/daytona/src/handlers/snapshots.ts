import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateSnapshotSchema,
  PaginatedSnapshotsSchema,
  SnapshotDtoSchema,
  UrlSchema,
} from '../components'

export const getSnapshots = os
  .route({
    method: 'GET',
    path: '/snapshots',
    tags: ['snapshots'],
    summary: 'List all snapshots',
    successDescription: 'Paginated list of all snapshots',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'name?': type('string'),
      'sort?': type("'name' | 'state' | 'lastUsedAt' | 'createdAt'"),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(PaginatedSnapshotsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshots = os
  .route({
    method: 'POST',
    path: '/snapshots',
    tags: ['snapshots'],
    summary: 'Create a new snapshot',
    successDescription: 'The snapshot has been successfully created.',
  })
  .input(CreateSnapshotSchema)
  .output(SnapshotDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsId = os
  .route({
    method: 'GET',
    path: '/snapshots/{id}',
    tags: ['snapshots'],
    summary: 'Get snapshot by ID or name',
    successDescription: 'The snapshot',
  })
  .input(type({ id: type('string') }))
  .output(SnapshotDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapshotsId = os
  .route({
    method: 'DELETE',
    path: '/snapshots/{id}',
    tags: ['snapshots'],
    summary: 'Delete snapshot',
    successDescription: 'Snapshot has been deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsIdBuildLogs = os
  .route({
    method: 'GET',
    path: '/snapshots/{id}/build-logs',
    tags: ['snapshots'],
    summary: 'Get snapshot build logs',
    description: 'This endpoint is deprecated. Use `getSnapshotBuildLogsUrl` instead.',
    deprecated: true,
  })
  .input(
    type({
      id: type('string'),
      'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsIdBuildLogsUrl = os
  .route({
    method: 'GET',
    path: '/snapshots/{id}/build-logs-url',
    tags: ['snapshots'],
    summary: 'Get snapshot build logs URL',
    successDescription: 'The snapshot build logs URL',
  })
  .input(type({ id: type('string') }))
  .output(UrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotsIdActivate = os
  .route({
    method: 'POST',
    path: '/snapshots/{id}/activate',
    tags: ['snapshots'],
    summary: 'Activate a snapshot',
    successDescription: 'The snapshot has been successfully activated.',
  })
  .input(type({ id: type('string') }))
  .output(SnapshotDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshotsIdDeactivate = os
  .route({
    method: 'POST',
    path: '/snapshots/{id}/deactivate',
    tags: ['snapshots'],
    summary: 'Deactivate a snapshot',
    successStatus: 204,
    successDescription: 'The snapshot has been successfully deactivated.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
