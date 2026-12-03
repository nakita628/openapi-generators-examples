import { os } from '@orpc/server'
import * as z from 'zod'
import { CSIVolumeSchema } from '../components'

export const getVolumeCsiVolumeId = os
  .route({ method: 'GET', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    z.object({
      volumeId: z.string(),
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
    }),
  )
  .output(CSIVolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumeCsiVolumeId = os
  .route({ method: 'POST', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    z.object({
      volumeId: z.string(),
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

export const deleteVolumeCsiVolumeId = os
  .route({ method: 'DELETE', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    z.object({
      volumeId: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      force: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumeCsiVolumeIdAction = os
  .route({ method: 'POST', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
  .input(
    z.object({
      volumeId: z.string(),
      action: z.string(),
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

export const deleteVolumeCsiVolumeIdAction = os
  .route({ method: 'DELETE', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
  .input(
    z.object({
      volumeId: z.string(),
      action: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      node: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
