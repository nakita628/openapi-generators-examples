import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
    .output(
      z.strictObject({
        id: z.int(),
        url: z.string(),
        original_filename: z.string(),
        filesize: z.int(),
        width: z.int(),
        height: z.int(),
        thumbnail_width: z.int(),
        thumbnail_height: z.int(),
        extension: z.string(),
        short_url: z.string(),
        short_path: z.string(),
        retain_hours: z.string().nullable(),
        human_filesize: z.string(),
        dominant_color: z.string().nullable().exactOptional(),
        thumbnail: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            width: z.int().exactOptional(),
            height: z.int().exactOptional(),
            filesize: z.int().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        optimized_video: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            filesize: z.int().exactOptional(),
            sha1: z.string().exactOptional(),
            original_filename: z.string().exactOptional(),
          })
          .nullable()
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
