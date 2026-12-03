import { os } from '@orpc/server'
import { type } from 'arktype'
import { MediaFileObjectSchema } from '../components'

export const getMedia = os
  .route({
    method: 'GET',
    path: '/media',
    tags: ['Media'],
    description: 'handles retrieval of uploaded media.',
    successDescription: 'response',
  })
  .output(type({ 'data?': type(MediaFileObjectSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedia = os
  .route({
    method: 'POST',
    path: '/media',
    tags: ['Media'],
    description: 'handles media file uploads.',
    successDescription: 'response',
  })
  .output(type({ 'data?': MediaFileObjectSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': MediaFileObjectSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
