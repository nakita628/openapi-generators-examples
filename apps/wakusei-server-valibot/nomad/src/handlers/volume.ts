import { os } from '@orpc/server'
import * as v from 'valibot'
import { CSIVolumeSchema } from '../components'

export const getVolumeCsiVolumeId = os
  .route({ method: 'GET', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    v.object({
      volumeId: v.string(),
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
    }),
  )
  .output(CSIVolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumeCsiVolumeId = os
  .route({ method: 'POST', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    v.object({
      volumeId: v.string(),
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

export const deleteVolumeCsiVolumeId = os
  .route({ method: 'DELETE', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    v.object({
      volumeId: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      force: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumeCsiVolumeIdAction = os
  .route({ method: 'POST', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
  .input(
    v.object({
      volumeId: v.string(),
      action: v.string(),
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

export const deleteVolumeCsiVolumeIdAction = os
  .route({ method: 'DELETE', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
  .input(
    v.object({
      volumeId: v.string(),
      action: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      node: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
