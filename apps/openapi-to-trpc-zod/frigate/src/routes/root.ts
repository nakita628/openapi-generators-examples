import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        fps: z.int().default(3).exactOptional(),
        height: z.int().default(360).exactOptional(),
        bbox: z.union([z.int(), z.null()]).exactOptional(),
        timestamp: z.union([z.int(), z.null()]).exactOptional(),
        zones: z.union([z.int(), z.null()]).exactOptional(),
        mask: z.union([z.int(), z.null()]).exactOptional(),
        motion: z.union([z.int(), z.null()]).exactOptional(),
        regions: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNamePtzInfo: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]) }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLatestExtension: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        extension: ExtensionSchema,
        bbox: z.union([z.int(), z.null()]).exactOptional(),
        timestamp: z.union([z.int(), z.null()]).exactOptional(),
        zones: z.union([z.int(), z.null()]).exactOptional(),
        mask: z.union([z.int(), z.null()]).exactOptional(),
        motion: z.union([z.int(), z.null()]).exactOptional(),
        paths: z.union([z.int(), z.null()]).exactOptional(),
        regions: z.union([z.int(), z.null()]).exactOptional(),
        quality: z.union([z.int(), z.null()]).default(70).exactOptional(),
        height: z.union([z.int(), z.null()]).exactOptional(),
        store: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsFrameTimeSnapshotFormat: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        frame_time: z.number(),
        format: z.enum(['png', 'jpg']),
        height: z.int().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNamePlusFrameTime: t.procedure
    .input(z.object({ camera_name: z.string(), frame_time: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsClipMp4: t.procedure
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
  getCameraNameGridJpg: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        color: z.string().default('green').exactOptional(),
        font_scale: z.number().default(0.5).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCameraNameRegionGrid: t.procedure
    .input(z.object({ camera_name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewGif: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_ts: z.number(),
        end_ts: z.number(),
        max_cache_age: z
          .int()
          .default(2592000)
          .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewMp4: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_ts: z.number(),
        end_ts: z.number(),
        max_cache_age: z
          .int()
          .default(604800)
          .meta({ description: 'Max cache age in seconds. Default 7 days in seconds.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelThumbnailJpg: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]), label: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelBestJpg: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]), label: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelClipMp4: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]), label: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelSnapshotJpg: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]), label: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotion: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_time: z.number().meta({ description: 'Start timestamp for the search range' }),
        end_time: z.number().meta({ description: 'End timestamp for the search range' }),
        polygon_points: z
          .array(z.array(z.number()))
          .meta({
            description: 'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
          }),
        threshold: z
          .int()
          .min(1)
          .max(255)
          .default(30)
          .meta({ description: 'Pixel difference threshold (1-255)' })
          .exactOptional(),
        min_area: z
          .number()
          .min(0.1)
          .max(100)
          .default(5)
          .meta({ description: 'Minimum change area as a percentage of the ROI' })
          .exactOptional(),
        parallel: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable parallel scanning across segments' })
          .exactOptional(),
        max_results: z
          .int()
          .min(1)
          .max(200)
          .default(25)
          .meta({ description: 'Maximum number of search results to return' })
          .exactOptional(),
      }),
    )
    .output(MotionSearchStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameSearchMotionJobId: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]), job_id: z.string() }))
    .output(MotionSearchStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotionJobIdCancel: t.procedure
    .input(z.object({ camera_name: z.union([z.string(), z.null()]), job_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsSummary: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsCoverage: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        after: z.number(),
        before: z.number(),
        timelines: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordings: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        after: z.union([z.number(), z.null()]).exactOptional(),
        before: z.union([z.number(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
