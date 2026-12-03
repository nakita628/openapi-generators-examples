import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VodStreamPreferenceSchema } from '../components'

const t = initTRPC.create()

export const vodRouter = t.router({
  getVodCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_ts: v.number(),
        end_ts: v.number(),
        force_discontinuity: v.optional(v.boolean(), false),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraName: t.procedure
    .input(
      v.object({
        year_month: v.string(),
        day: v.pipe(v.number(), v.integer()),
        hour: v.pipe(v.number(), v.integer()),
        camera_name: v.union([v.string(), v.null()]),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      v.object({
        year_month: v.string(),
        day: v.pipe(v.number(), v.integer()),
        hour: v.pipe(v.number(), v.integer()),
        camera_name: v.union([v.string(), v.null()]),
        tz_name: v.string(),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodEventEventId: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        padding: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Padding to apply to the vod.'),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodClipCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_ts: v.number(),
        end_ts: v.number(),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodCameraNameStreamStartStartTsEndEndTs: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        stream: VodStreamPreferenceSchema,
        start_ts: v.number(),
        end_ts: v.number(),
        force_discontinuity: v.optional(v.boolean(), false),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
