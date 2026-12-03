import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(MediaSchema) }),
  )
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
  .input(z.object({ media_id: z.string().regex(/^\d+$/) }))
  .output(MediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
