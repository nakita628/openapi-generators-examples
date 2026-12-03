import { os } from '@orpc/server'
import * as z from 'zod'

export const postUploadsJson = os
  .route({
    method: 'POST',
    path: '/uploads.json',
    tags: ['Uploads'],
    summary: 'Creates an upload',
    successDescription: 'file uploaded',
  })
  .output(
    z.strictObject({
      dominant_color: z.string().nullable().exactOptional(),
      extension: z.string(),
      filesize: z.int(),
      height: z.int(),
      human_filesize: z.string(),
      id: z.int(),
      original_filename: z.string(),
      retain_hours: z.string().nullable(),
      short_path: z.string(),
      short_url: z.string(),
      thumbnail_height: z.int(),
      thumbnail_width: z.int(),
      url: z.string(),
      width: z.int(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
