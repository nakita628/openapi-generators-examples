import { os } from '@orpc/server'
import * as v from 'valibot'
import { MediaFileObjectSchema } from '../components'

export const getMedia = os
  .route({
    method: 'GET',
    path: '/media',
    tags: ['Media'],
    description: 'handles retrieval of uploaded media.',
    successDescription: 'response',
  })
  .output(v.partial(v.object({ data: v.array(MediaFileObjectSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedia = os
  .route({
    method: 'POST',
    path: '/media',
    tags: ['Media'],
    description: 'handles media file uploads.',
    successDescription: 'response',
  })
  .output(v.partial(v.object({ data: MediaFileObjectSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: MediaFileObjectSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
