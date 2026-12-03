import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VodStreamPreferenceSchema } from '../components'

const t = initTRPC.create()

export const vodRouter = t.router({
  getVodCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_ts: z.number(),
        end_ts: z.number(),
        force_discontinuity: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraName: t.procedure
    .input(
      z.object({
        year_month: z.string(),
        day: z.int(),
        hour: z.int(),
        camera_name: z.union([z.string(), z.null()]),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      z.object({
        year_month: z.string(),
        day: z.int(),
        hour: z.int(),
        camera_name: z.union([z.string(), z.null()]),
        tz_name: z.string(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodEventEventId: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        padding: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Padding to apply to the vod.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodClipCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_ts: z.number(),
        end_ts: z.number(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodCameraNameStreamStartStartTsEndEndTs: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        stream: VodStreamPreferenceSchema,
        start_ts: z.number(),
        end_ts: z.number(),
        force_discontinuity: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
