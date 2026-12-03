import { os } from '@orpc/server'
import * as z from 'zod'
import { MediaFileObjectSchema } from '../components'

export const getMedia = os
  .route({
    method: 'GET',
    path: '/media',
    tags: ['Media'],
    description: 'handles retrieval of uploaded media.',
    successDescription: 'response',
  })
  .output(z.object({ data: z.array(MediaFileObjectSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedia = os
  .route({
    method: 'POST',
    path: '/media',
    tags: ['Media'],
    description: 'handles media file uploads.',
    successDescription: 'response',
  })
  .output(z.object({ data: MediaFileObjectSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaId = os
  .route({
    method: 'GET',
    path: '/media/{id}',
    tags: ['Media'],
    description: 'handles retrieval of uploaded media.',
    successDescription: 'response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: MediaFileObjectSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaId = os
  .route({
    method: 'DELETE',
    path: '/media/{id}',
    tags: ['Media'],
    description: 'handles deletion of uploaded media.',
    successDescription: 'response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
