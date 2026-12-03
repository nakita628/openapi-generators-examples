import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CSISnapshotCreateResponseSchema,
  CSISnapshotListResponseSchema,
  CSISnapshotSchema,
  CSIVolumeListExternalResponseSchema,
  CSIVolumeListStubSchema,
  CSIVolumeSchema,
} from '../components'

export const getVolumes = os
  .route({ method: 'GET', path: '/volumes', tags: ['Volumes'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      node_id: v.optional(v.string()),
      plugin_id: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(v.array(CSIVolumeListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumes = os
  .route({ method: 'POST', path: '/volumes', tags: ['Volumes'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
      Volumes: v.optional(v.array(CSIVolumeSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesExternal = os
  .route({ method: 'GET', path: '/volumes/external', tags: ['Volumes'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      plugin_id: v.optional(v.string()),
    }),
  )
  .output(CSIVolumeListExternalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesSnapshot = os
  .route({ method: 'GET', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      plugin_id: v.optional(v.string()),
    }),
  )
  .output(CSISnapshotListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumesSnapshot = os
  .route({ method: 'POST', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      Region: v.optional(v.string()),
      SecretID: v.optional(v.string()),
      Snapshots: v.optional(v.array(CSISnapshotSchema)),
    }),
  )
  .output(CSISnapshotCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumesSnapshot = os
  .route({ method: 'DELETE', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      plugin_id: v.optional(v.string()),
      snapshot_id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
