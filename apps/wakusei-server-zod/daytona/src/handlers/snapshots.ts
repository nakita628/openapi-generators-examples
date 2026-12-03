import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['abc123'] })
        .exactOptional(),
      sort: z
        .enum(['name', 'state', 'lastUsedAt', 'createdAt'])
        .default('lastUsedAt')
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), follow: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsIdBuildLogsUrl = os
  .route({
    method: 'GET',
    path: '/snapshots/{id}/build-logs-url',
    tags: ['snapshots'],
    summary: 'Get snapshot build logs URL',
    successDescription: 'The snapshot build logs URL',
  })
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
