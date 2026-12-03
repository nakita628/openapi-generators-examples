import { os } from '@orpc/server'
import { type } from 'arktype'
import { MediaSchema, MediaUploadCreateRequestSchema, MediaUploadSchema } from '../components'

export const getMedia = os
  .route({
    method: 'GET',
    path: '/media',
    tags: ['media'],
    summary: 'List media uploads',
    description:
      'List media uploads filtered by given parameters.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(MediaSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedia = os
  .route({
    method: 'POST',
    path: '/media',
    tags: ['media'],
    summary: 'Register media upload',
    description:
      "Register your intent to upload media.\n\nThe response includes all of the information needed to upload the media to Pinterest.\n\nTo upload the media, make an HTTP POST request (using `curl`, for example) to `upload_url` using the `Content-Type` header value. Send the media file's contents as the request's `file` parameter and also include all of the parameters from `upload_parameters`.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.",
    successDescription: 'The request has succeeded.',
  })
  .input(MediaUploadCreateRequestSchema)
  .output(MediaUploadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaMediaId = os
  .route({
    method: 'GET',
    path: '/media/{media_id}',
    tags: ['media'],
    summary: 'Get media upload details',
    description:
      'Get details for a registered media upload, including its current status.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ media_id: type('string').and(/^\d+$/) }))
  .output(MediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
