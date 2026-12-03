import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PreviewModelSchema } from '../components'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewCameraNameStartStartTsEndEndTs: t.procedure
    .input(v.object({ camera_name: v.string(), start_ts: v.number(), end_ts: v.number() }))
    .output(v.array(PreviewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      v.object({
        year_month: v.string(),
        day: v.pipe(v.number(), v.integer()),
        hour: v.pipe(v.number(), v.integer()),
        camera_name: v.string(),
        tz_name: v.string(),
      }),
    )
    .output(v.array(PreviewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewCameraNameStartStartTsEndEndTsFrames: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_ts: v.number(),
        end_ts: v.number(),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailWebp: t.procedure
    .input(v.object({ file_name: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailJpg: t.procedure
    .input(v.object({ file_name: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
