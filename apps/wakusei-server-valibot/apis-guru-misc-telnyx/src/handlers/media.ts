import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: v.array(MediaResourceSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: MediaResourceSchema })))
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
  .input(v.object({ media_name: v.string() }))
  .output(v.partial(v.object({ data: MediaResourceSchema })))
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
    v.object({
      media_name: v.string(),
      media_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
          ),
          v.metadata({ examples: ['http://www.example.com/audio.mp3'] }),
        ),
      ),
      ttl_secs: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
          ),
          v.metadata({ examples: [86400] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: MediaResourceSchema })))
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
  .input(v.object({ media_name: v.string() }))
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
  .input(v.object({ media_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
