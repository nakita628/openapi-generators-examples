import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventCreateResponseSchema,
  EventMultiDeleteResponseSchema,
  EventResponseSchema,
  EventUploadPlusResponseSchema,
  EventsDeleteBodySchema,
  ExtensionSchema,
  GenericResponseSchema,
  RegenerateDescriptionEnumSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        camera: z.union([z.string(), z.null()]).default('all').exactOptional(),
        cameras: z.union([z.string(), z.null()]).default('all').exactOptional(),
        label: z.union([z.string(), z.null()]).default('all').exactOptional(),
        labels: z.union([z.string(), z.null()]).default('all').exactOptional(),
        sub_label: z.union([z.string(), z.null()]).default('all').exactOptional(),
        sub_labels: z.union([z.string(), z.null()]).default('all').exactOptional(),
        attributes: z.union([z.string(), z.null()]).default('all').exactOptional(),
        zone: z.union([z.string(), z.null()]).default('all').exactOptional(),
        zones: z.union([z.string(), z.null()]).default('all').exactOptional(),
        limit: z.union([z.int(), z.null()]).default(100).exactOptional(),
        offset: z
          .union([z.int().min(0), z.null()])
          .default(0)
          .exactOptional(),
        after: z.union([z.number(), z.null()]).exactOptional(),
        before: z.union([z.number(), z.null()]).exactOptional(),
        time_range: z.union([z.string(), z.null()]).default('00:00,24:00').exactOptional(),
        has_clip: z.union([z.int(), z.null()]).exactOptional(),
        has_snapshot: z.union([z.int(), z.null()]).exactOptional(),
        in_progress: z.union([z.int(), z.null()]).exactOptional(),
        include_thumbnails: z.union([z.int(), z.null()]).default(1).exactOptional(),
        min_score: z.union([z.number(), z.null()]).exactOptional(),
        max_score: z.union([z.number(), z.null()]).exactOptional(),
        min_speed: z.union([z.number(), z.null()]).exactOptional(),
        max_speed: z.union([z.number(), z.null()]).exactOptional(),
        recognized_license_plate: z.union([z.string(), z.null()]).default('all').exactOptional(),
        is_submitted: z.union([z.int(), z.null()]).exactOptional(),
        min_length: z.union([z.number(), z.null()]).exactOptional(),
        max_length: z.union([z.number(), z.null()]).exactOptional(),
        event_id: z.union([z.string(), z.null()]).exactOptional(),
        sort: z.union([z.string(), z.null()]).exactOptional(),
        timezone: z.union([z.string(), z.null()]).default('UTC').exactOptional(),
      }),
    )
    .output(z.array(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsExplore: t.procedure
    .input(z.object({ limit: z.int().default(10).exactOptional() }))
    .output(z.array(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSearch: t.procedure
    .input(
      z.object({
        query: z.union([z.string(), z.null()]).exactOptional(),
        event_id: z.union([z.string(), z.null()]).exactOptional(),
        search_type: z.union([z.string(), z.null()]).default('thumbnail').exactOptional(),
        include_thumbnails: z.union([z.int(), z.null()]).default(1).exactOptional(),
        limit: z.union([z.int(), z.null()]).default(50).exactOptional(),
        offset: z
          .union([z.int().min(0), z.null()])
          .default(0)
          .exactOptional(),
        cameras: z.union([z.string(), z.null()]).default('all').exactOptional(),
        labels: z.union([z.string(), z.null()]).default('all').exactOptional(),
        sub_labels: z.union([z.string(), z.null()]).default('all').exactOptional(),
        attributes: z.union([z.string(), z.null()]).default('all').exactOptional(),
        zones: z.union([z.string(), z.null()]).default('all').exactOptional(),
        after: z.union([z.number(), z.null()]).exactOptional(),
        before: z.union([z.number(), z.null()]).exactOptional(),
        time_range: z.union([z.string(), z.null()]).default('00:00,24:00').exactOptional(),
        has_clip: z.union([z.boolean(), z.null()]).exactOptional(),
        has_snapshot: z.union([z.boolean(), z.null()]).exactOptional(),
        is_submitted: z.union([z.boolean(), z.null()]).exactOptional(),
        timezone: z.union([z.string(), z.null()]).default('UTC').exactOptional(),
        min_score: z.union([z.number(), z.null()]).exactOptional(),
        max_score: z.union([z.number(), z.null()]).exactOptional(),
        min_speed: z.union([z.number(), z.null()]).exactOptional(),
        max_speed: z.union([z.number(), z.null()]).exactOptional(),
        recognized_license_plate: z.union([z.string(), z.null()]).default('all').exactOptional(),
        sort: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSummary: t.procedure
    .input(
      z.object({
        timezone: z.union([z.string(), z.null()]).default('UTC').exactOptional(),
        has_clip: z.union([z.int(), z.null()]).exactOptional(),
        has_snapshot: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(z.object({ event_id: z.string() }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure
    .input(z.object({ event_id: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdPlus: t.procedure
    .input(
      z.object({ event_id: z.string(), include_annotation: z.int().default(1).exactOptional() }),
    )
    .output(EventUploadPlusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdFalsePositive: t.procedure
    .input(z.object({ event_id: z.string() }))
    .output(EventUploadPlusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdSubLabel: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        subLabel: z.string().max(100),
        subLabelScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
        camera: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdRecognizedLicensePlate: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        recognizedLicensePlate: z.string().max(100),
        recognizedLicensePlateScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdAttributes: t.procedure
    .input(z.object({ event_id: z.string(), attributes: z.array(z.string()).exactOptional() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdDescription: t.procedure
    .input(z.object({ event_id: z.string(), description: z.union([z.string(), z.null()]) }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdDescriptionRegenerate: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        source: z
          .union([RegenerateDescriptionEnumSchema, z.null()])
          .default('thumbnails')
          .exactOptional(),
        force: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(EventsDeleteBodySchema)
    .output(EventMultiDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsCameraNameLabelCreate: t.procedure
    .input(
      z.object({
        camera_name: z.string(),
        label: z.string(),
        sub_label: z.union([z.string(), z.null()]).exactOptional(),
        score: z.union([z.number(), z.null()]).default(0).exactOptional(),
        duration: z.union([z.int(), z.null()]).default(30).exactOptional(),
        include_recording: z.union([z.boolean(), z.null()]).default(true).exactOptional(),
        draw: z.union([z.any(), z.null()]).default({}).exactOptional(),
        pre_capture: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(EventCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdEnd: t.procedure
    .input(
      z.object({ event_id: z.string(), end_time: z.union([z.number(), z.null()]).exactOptional() }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotJpg: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        download: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
        timestamp: z.union([z.int(), z.null()]).exactOptional(),
        bbox: z.union([z.int(), z.null()]).exactOptional(),
        crop: z.union([z.int(), z.null()]).exactOptional(),
        height: z.union([z.int(), z.null()]).exactOptional(),
        quality: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdThumbnailExtension: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        extension: ExtensionSchema,
        max_cache_age: z
          .int()
          .default(2592000)
          .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
          .exactOptional(),
        format: z.enum(['ios', 'android']).default('ios').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotCleanWebp: t.procedure
    .input(z.object({ event_id: z.string(), download: z.boolean().default(false).exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdClipMp4: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        padding: z
          .int()
          .default(0)
          .meta({ description: 'Padding to apply to clip.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdPreviewGif: t.procedure
    .input(z.object({ event_id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
