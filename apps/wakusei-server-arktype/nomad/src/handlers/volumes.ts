import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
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
      'node_id?': type('string'),
      'plugin_id?': type('string'),
      'type?': type('string'),
    }),
  )
  .output(type(CSIVolumeListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumes = os
  .route({ method: 'POST', path: '/volumes', tags: ['Volumes'] })
  .input(
    type({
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

export const getVolumesExternal = os
  .route({ method: 'GET', path: '/volumes/external', tags: ['Volumes'] })
  .input(
    type({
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
      'plugin_id?': type('string'),
    }),
  )
  .output(CSIVolumeListExternalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesSnapshot = os
  .route({ method: 'GET', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    type({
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
      'plugin_id?': type('string'),
    }),
  )
  .output(CSISnapshotListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumesSnapshot = os
  .route({ method: 'POST', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'Namespace?': type('string'),
      'Region?': type('string'),
      'SecretID?': type('string'),
      'Snapshots?': type(CSISnapshotSchema).array(),
    }),
  )
  .output(CSISnapshotCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumesSnapshot = os
  .route({ method: 'DELETE', path: '/volumes/snapshot', tags: ['Volumes'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'plugin_id?': type('string'),
      'snapshot_id?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
