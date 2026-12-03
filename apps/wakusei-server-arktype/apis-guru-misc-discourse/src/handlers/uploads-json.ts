import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUploadsJson = os
  .route({
    method: 'POST',
    path: '/uploads.json',
    tags: ['Uploads'],
    summary: 'Creates an upload',
    successDescription: 'file uploaded',
  })
  .output(
    type({
      'dominant_color?': 'string | null',
      extension: 'string',
      filesize: 'number.integer',
      height: 'number.integer',
      human_filesize: 'string',
      id: 'number.integer',
      original_filename: 'string',
      retain_hours: 'string | null',
      short_path: 'string',
      short_url: 'string',
      thumbnail_height: 'number.integer',
      thumbnail_width: 'number.integer',
      url: 'string',
      width: 'number.integer',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
