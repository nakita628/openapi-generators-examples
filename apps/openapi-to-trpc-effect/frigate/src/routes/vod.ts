import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { VodStreamPreferenceSchema } from '../components'

const t = initTRPC.create()

export const vodRouter = t.router({
  getVodCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_ts: Schema.Number,
          end_ts: Schema.Number,
          force_discontinuity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year_month: Schema.String,
          day: Schema.Number.check(Schema.isInt()),
          hour: Schema.Number.check(Schema.isInt()),
          camera_name: Schema.Union([Schema.String, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year_month: Schema.String,
          day: Schema.Number.check(Schema.isInt()),
          hour: Schema.Number.check(Schema.isInt()),
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          tz_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodEventEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          padding: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Padding to apply to the vod.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodClipCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_ts: Schema.Number,
          end_ts: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodCameraNameStreamStartStartTsEndEndTs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          stream: VodStreamPreferenceSchema,
          start_ts: Schema.Number,
          end_ts: Schema.Number,
          force_discontinuity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
