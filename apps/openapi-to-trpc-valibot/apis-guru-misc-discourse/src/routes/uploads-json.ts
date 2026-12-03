import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
