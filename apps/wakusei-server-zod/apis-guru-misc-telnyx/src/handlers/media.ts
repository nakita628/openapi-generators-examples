import { os } from '@orpc/server'
import * as z from 'zod'
import { MediaResourceSchema, PaginationMetaSchema, UploadMediaRequestSchema } from '../components'

export const getMedia = os
  .route({
    method: 'GET',
    path: '/media',
    tags: ['Media Storage API'],
    summary: 'List uploaded media',
    description: 'Returns a list of stored media files.',
    successDescription: 'A response with a list of media resources',
  })
  .output(
    z.object({
      data: z.array(MediaResourceSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedia = os
  .route({
    method: 'POST',
    path: '/media',
    tags: ['Media Storage API'],
    summary: 'Upload media',
    description: 'Upload media file to Telnyx so it can be used with other Telnyx services',
    successStatus: 201,
    successDescription: 'A response describing a media resource',
  })
  .input(UploadMediaRequestSchema)
  .output(z.object({ data: MediaResourceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaMediaName = os
  .route({
    method: 'GET',
    path: '/media/{media_name}',
    tags: ['Media Storage API'],
    summary: 'Retrieve stored media',
    description: 'Returns the information about a stored media file.',
    successDescription: 'A response describing a media resource',
  })
  .input(z.object({ media_name: z.string() }))
  .output(z.object({ data: MediaResourceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMediaMediaName = os
  .route({
    method: 'PUT',
    path: '/media/{media_name}',
    tags: ['Media Storage API'],
    summary: 'Update stored media',
    description: 'Updates a stored media file.',
    successDescription: 'A response describing a media resource',
  })
  .input(
    z.object({
      media_name: z.string(),
      media_url: z
        .string()
        .meta({
          description:
            'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
          examples: ['http://www.example.com/audio.mp3'],
        })
        .exactOptional(),
      ttl_secs: z
        .int()
        .meta({
          description:
            'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
          examples: [86400],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: MediaResourceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaMediaName = os
  .route({
    method: 'DELETE',
    path: '/media/{media_name}',
    tags: ['Media Storage API'],
    summary: 'Deletes stored media',
    description: 'Deletes a stored media file.',
    successStatus: 204,
    successDescription: 'The media was deleted successfully.',
  })
  .input(z.object({ media_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaMediaNameDownload = os
  .route({
    method: 'GET',
    path: '/media/{media_name}/download',
    tags: ['Media Storage API'],
    summary: 'Download stored media',
    description: 'Downloads a stored media file.',
    successDescription: 'A response describing a media resource',
  })
  .input(z.object({ media_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
