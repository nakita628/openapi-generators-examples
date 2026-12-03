import { os } from '@orpc/server'
import { type } from 'arktype'
import { CSIVolumeSchema } from '../components'

export const getVolumeCsiVolumeId = os
  .route({ method: 'GET', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    type({
      volumeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(CSIVolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumeCsiVolumeId = os
  .route({ method: 'POST', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    type({
      volumeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'Volumes?': type(CSIVolumeSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumeCsiVolumeId = os
  .route({ method: 'DELETE', path: '/volume/csi/{volumeId}', tags: ['Volumes'] })
  .input(
    type({
      volumeId: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'force?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumeCsiVolumeIdAction = os
  .route({ method: 'POST', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
  .input(
    type({
      volumeId: type('string'),
      action: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'Volumes?': type(CSIVolumeSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumeCsiVolumeIdAction = os
  .route({ method: 'DELETE', path: '/volume/csi/{volumeId}/{action}', tags: ['Volumes'] })
  .input(
    type({
      volumeId: type('string'),
      action: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'node?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
