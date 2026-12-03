import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PreviewModelSchema } from '../components'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          start_ts: Schema.Number,
          end_ts: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PreviewModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year_month: Schema.String,
          day: Schema.Number.check(Schema.isInt()),
          hour: Schema.Number.check(Schema.isInt()),
          camera_name: Schema.String,
          tz_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PreviewModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewCameraNameStartStartTsEndEndTsFrames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_ts: Schema.Number,
          end_ts: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailWebp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailJpg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
