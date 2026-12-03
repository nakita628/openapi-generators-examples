import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      node_id: z.string().exactOptional(),
      plugin_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(z.array(CSIVolumeListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumes = os
  .route({ method: 'POST', path: '/volumes', tags: ['Volumes'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
      Volumes: z.array(CSIVolumeSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesExternal = os
  .route({ method: 'GET', path: '/volumes/external', tags: ['Volumes'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      plugin_id: z.string().exactOptional(),
    }),
  )
  .output(CSIVolumeListExternalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesSnapshot = os
  .route({ method: 'GET', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      plugin_id: z.string().exactOptional(),
    }),
  )
  .output(CSISnapshotListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumesSnapshot = os
  .route({ method: 'POST', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      Region: z.string().exactOptional(),
      SecretID: z.string().exactOptional(),
      Snapshots: z.array(CSISnapshotSchema).exactOptional(),
    }),
  )
  .output(CSISnapshotCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumesSnapshot = os
  .route({ method: 'DELETE', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      plugin_id: z.string().exactOptional(),
      snapshot_id: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
