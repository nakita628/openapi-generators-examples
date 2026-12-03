import { os } from '@orpc/server'
import { type } from 'arktype'
import { UploadMediaResponseSchema } from '../components'

export const postMedia = os
  .route({ method: 'POST', path: '/media', tags: ['Media'], summary: 'Upload-Media' })
  .output(UploadMediaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaMediaId = os
  .route({ method: 'GET', path: '/media/{MediaId}', tags: ['Media'], summary: 'Download-Media' })
  .input(type({ MediaId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaMediaId = os
  .route({ method: 'DELETE', path: '/media/{MediaId}', tags: ['Media'], summary: 'Delete-Media' })
  .input(type({ MediaId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
