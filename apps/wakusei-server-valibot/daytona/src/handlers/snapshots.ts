import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
      sort: v.optional(
        v.optional(v.picklist(['name', 'state', 'lastUsedAt', 'createdAt']), 'lastUsedAt'),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      follow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
