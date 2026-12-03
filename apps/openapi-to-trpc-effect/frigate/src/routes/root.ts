import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ExtensionSchema,
  MotionSearchStartResponseSchema,
  MotionSearchStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCameraName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          fps: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(3)),
          ),
          height: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(360)),
          ),
          bbox: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          timestamp: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          zones: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          mask: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          motion: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          regions: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNamePtzInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ camera_name: Schema.Union([Schema.String, Schema.Null]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLatestExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          extension: ExtensionSchema,
          bbox: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          timestamp: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          zones: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          mask: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          motion: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          paths: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          regions: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          quality: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(70)),
          ),
          height: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          store: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsFrameTimeSnapshotFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          frame_time: Schema.Number,
          format: Schema.Literals(['png', 'jpg']),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNamePlusFrameTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ camera_name: Schema.String, frame_time: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsClipMp4: t.procedure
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
  getCameraNameGridJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('green'))),
          font_scale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.5))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCameraNameRegionGrid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewGif: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_ts: Schema.Number,
          end_ts: Schema.Number,
          max_cache_age: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2592000)))
            .annotate({ description: 'Max cache age in seconds. Default 30 days in seconds.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewMp4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_ts: Schema.Number,
          end_ts: Schema.Number,
          max_cache_age: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(604800)))
            .annotate({ description: 'Max cache age in seconds. Default 7 days in seconds.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelThumbnailJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          label: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelBestJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          label: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelClipMp4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          label: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelSnapshotJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          label: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_time: Schema.Number.annotate({
            description: 'Start timestamp for the search range',
          }),
          end_time: Schema.Number.annotate({ description: 'End timestamp for the search range' }),
          polygon_points: Schema.Array(Schema.Array(Schema.Number)).annotate({
            description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
          }),
          threshold: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(255),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'Pixel difference threshold (1-255)' }),
          min_area: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0.1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({ description: 'Minimum change area as a percentage of the ROI' }),
          parallel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Enable parallel scanning across segments' },
          ),
          max_results: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'Maximum number of search results to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MotionSearchStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameSearchMotionJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          job_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MotionSearchStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotionJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          job_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsCoverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          after: Schema.Number,
          before: Schema.Number,
          timelines: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          after: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          before: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
