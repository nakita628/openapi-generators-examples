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
      id: v.pipe(v.number(), v.integer()),
      url: v.string(),
      original_filename: v.string(),
      filesize: v.pipe(v.number(), v.integer()),
      width: v.pipe(v.number(), v.integer()),
      height: v.pipe(v.number(), v.integer()),
      thumbnail_width: v.pipe(v.number(), v.integer()),
      thumbnail_height: v.pipe(v.number(), v.integer()),
      extension: v.string(),
      short_url: v.string(),
      short_path: v.string(),
      retain_hours: v.nullable(v.string()),
      human_filesize: v.string(),
      dominant_color: v.optional(v.nullable(v.string())),
      thumbnail: v.optional(
        v.nullable(
          v.partial(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              upload_id: v.pipe(v.number(), v.integer()),
              url: v.string(),
              extension: v.string(),
              width: v.pipe(v.number(), v.integer()),
              height: v.pipe(v.number(), v.integer()),
              filesize: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      ),
      optimized_video: v.optional(
        v.nullable(
          v.partial(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              upload_id: v.pipe(v.number(), v.integer()),
              url: v.string(),
              extension: v.string(),
              filesize: v.pipe(v.number(), v.integer()),
              sha1: v.string(),
              original_filename: v.string(),
            }),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
