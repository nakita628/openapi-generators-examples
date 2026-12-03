import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
