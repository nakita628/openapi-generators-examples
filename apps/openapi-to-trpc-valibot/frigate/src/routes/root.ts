import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        fps: v.optional(v.pipe(v.number(), v.integer()), 3),
        height: v.optional(v.pipe(v.number(), v.integer()), 360),
        bbox: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        timestamp: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        zones: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        mask: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        motion: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        regions: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNamePtzInfo: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLatestExtension: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        extension: ExtensionSchema,
        bbox: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        timestamp: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        zones: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        mask: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        motion: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        paths: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        regions: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        quality: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 70),
        height: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        store: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsFrameTimeSnapshotFormat: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        frame_time: v.number(),
        format: v.picklist(['png', 'jpg']),
        height: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNamePlusFrameTime: t.procedure
    .input(v.object({ camera_name: v.string(), frame_time: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsClipMp4: t.procedure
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
  getCameraNameGridJpg: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        color: v.optional(v.string(), 'green'),
        font_scale: v.optional(v.number(), 0.5),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCameraNameRegionGrid: t.procedure
    .input(v.object({ camera_name: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewGif: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_ts: v.number(),
        end_ts: v.number(),
        max_cache_age: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2592000),
          v.description('Max cache age in seconds. Default 30 days in seconds.'),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewMp4: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_ts: v.number(),
        end_ts: v.number(),
        max_cache_age: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 604800),
          v.description('Max cache age in seconds. Default 7 days in seconds.'),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelThumbnailJpg: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]), label: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelBestJpg: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]), label: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelClipMp4: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]), label: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelSnapshotJpg: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]), label: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotion: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_time: v.pipe(v.number(), v.description('Start timestamp for the search range')),
        end_time: v.pipe(v.number(), v.description('End timestamp for the search range')),
        polygon_points: v.pipe(
          v.array(v.array(v.number())),
          v.description('List of [x, y] normalized coordinates (0-1) defining the ROI polygon'),
        ),
        threshold: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)), 30),
          v.description('Pixel difference threshold (1-255)'),
        ),
        min_area: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0.1), v.maxValue(100)), 5),
          v.description('Minimum change area as a percentage of the ROI'),
        ),
        parallel: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enable parallel scanning across segments'),
        ),
        max_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 25),
          v.description('Maximum number of search results to return'),
        ),
      }),
    )
    .output(MotionSearchStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameSearchMotionJobId: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]), job_id: v.string() }))
    .output(MotionSearchStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotionJobIdCancel: t.procedure
    .input(v.object({ camera_name: v.union([v.string(), v.null()]), job_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsSummary: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsCoverage: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        after: v.number(),
        before: v.number(),
        timelines: v.optional(v.boolean(), false),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordings: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        after: v.optional(v.union([v.number(), v.null()])),
        before: v.optional(v.union([v.number(), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
