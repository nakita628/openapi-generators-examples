import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PreviewModelSchema } from '../components'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewCameraNameStartStartTsEndEndTs: t.procedure
    .input(z.object({ camera_name: z.string(), start_ts: z.number(), end_ts: z.number() }))
    .output(z.array(PreviewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      z.object({
        year_month: z.string(),
        day: z.int(),
        hour: z.int(),
        camera_name: z.string(),
        tz_name: z.string(),
      }),
    )
    .output(z.array(PreviewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewCameraNameStartStartTsEndEndTsFrames: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_ts: z.number(),
        end_ts: z.number(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailWebp: t.procedure
    .input(z.object({ file_name: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailJpg: t.procedure
    .input(z.object({ file_name: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
