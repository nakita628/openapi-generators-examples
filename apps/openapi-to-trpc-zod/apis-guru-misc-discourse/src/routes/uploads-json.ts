import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
