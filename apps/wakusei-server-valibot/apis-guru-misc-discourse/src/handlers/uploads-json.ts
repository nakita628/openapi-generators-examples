import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUploadsJson = os
  .route({
    method: 'POST',
    path: '/uploads.json',
    tags: ['Uploads'],
    summary: 'Creates an upload',
    successDescription: 'file uploaded',
  })
  .output(
    v.strictObject({
      dominant_color: v.optional(v.nullable(v.string())),
      extension: v.string(),
      filesize: v.pipe(v.number(), v.integer()),
      height: v.pipe(v.number(), v.integer()),
      human_filesize: v.string(),
      id: v.pipe(v.number(), v.integer()),
      original_filename: v.string(),
      retain_hours: v.nullable(v.string()),
      short_path: v.string(),
      short_url: v.string(),
      thumbnail_height: v.pipe(v.number(), v.integer()),
      thumbnail_width: v.pipe(v.number(), v.integer()),
      url: v.string(),
      width: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
