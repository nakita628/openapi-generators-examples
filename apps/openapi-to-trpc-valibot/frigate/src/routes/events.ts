import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        camera: v.optional(v.union([v.string(), v.null()]), 'all'),
        cameras: v.optional(v.union([v.string(), v.null()]), 'all'),
        label: v.optional(v.union([v.string(), v.null()]), 'all'),
        labels: v.optional(v.union([v.string(), v.null()]), 'all'),
        sub_label: v.optional(v.union([v.string(), v.null()]), 'all'),
        sub_labels: v.optional(v.union([v.string(), v.null()]), 'all'),
        attributes: v.optional(v.union([v.string(), v.null()]), 'all'),
        zone: v.optional(v.union([v.string(), v.null()]), 'all'),
        zones: v.optional(v.union([v.string(), v.null()]), 'all'),
        limit: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 100),
        offset: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]), 0),
        after: v.optional(v.union([v.number(), v.null()])),
        before: v.optional(v.union([v.number(), v.null()])),
        time_range: v.optional(v.union([v.string(), v.null()]), '00:00,24:00'),
        has_clip: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        has_snapshot: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        in_progress: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        include_thumbnails: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 1),
        min_score: v.optional(v.union([v.number(), v.null()])),
        max_score: v.optional(v.union([v.number(), v.null()])),
        min_speed: v.optional(v.union([v.number(), v.null()])),
        max_speed: v.optional(v.union([v.number(), v.null()])),
        recognized_license_plate: v.optional(v.union([v.string(), v.null()]), 'all'),
        is_submitted: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        min_length: v.optional(v.union([v.number(), v.null()])),
        max_length: v.optional(v.union([v.number(), v.null()])),
        event_id: v.optional(v.union([v.string(), v.null()])),
        sort: v.optional(v.union([v.string(), v.null()])),
        timezone: v.optional(v.union([v.string(), v.null()]), 'UTC'),
      }),
    )
    .output(v.array(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsExplore: t.procedure
    .input(v.object({ limit: v.optional(v.pipe(v.number(), v.integer()), 10) }))
    .output(v.array(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.union([v.string(), v.null()])),
        event_id: v.optional(v.union([v.string(), v.null()])),
        search_type: v.optional(v.union([v.string(), v.null()]), 'thumbnail'),
        include_thumbnails: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 1),
        limit: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 50),
        offset: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]), 0),
        cameras: v.optional(v.union([v.string(), v.null()]), 'all'),
        labels: v.optional(v.union([v.string(), v.null()]), 'all'),
        sub_labels: v.optional(v.union([v.string(), v.null()]), 'all'),
        attributes: v.optional(v.union([v.string(), v.null()]), 'all'),
        zones: v.optional(v.union([v.string(), v.null()]), 'all'),
        after: v.optional(v.union([v.number(), v.null()])),
        before: v.optional(v.union([v.number(), v.null()])),
        time_range: v.optional(v.union([v.string(), v.null()]), '00:00,24:00'),
        has_clip: v.optional(v.union([v.boolean(), v.null()])),
        has_snapshot: v.optional(v.union([v.boolean(), v.null()])),
        is_submitted: v.optional(v.union([v.boolean(), v.null()])),
        timezone: v.optional(v.union([v.string(), v.null()]), 'UTC'),
        min_score: v.optional(v.union([v.number(), v.null()])),
        max_score: v.optional(v.union([v.number(), v.null()])),
        min_speed: v.optional(v.union([v.number(), v.null()])),
        max_speed: v.optional(v.union([v.number(), v.null()])),
        recognized_license_plate: v.optional(v.union([v.string(), v.null()]), 'all'),
        sort: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSummary: t.procedure
    .input(
      v.object({
        timezone: v.optional(v.union([v.string(), v.null()]), 'UTC'),
        has_clip: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        has_snapshot: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(v.object({ event_id: v.string() }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure
    .input(v.object({ event_id: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdPlus: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        include_annotation: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(EventUploadPlusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdFalsePositive: t.procedure
    .input(v.object({ event_id: v.string() }))
    .output(EventUploadPlusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdSubLabel: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        subLabel: v.pipe(v.string(), v.maxCodePoints(100)),
        subLabelScore: v.optional(
          v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
        ),
        camera: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdRecognizedLicensePlate: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        recognizedLicensePlate: v.pipe(v.string(), v.maxCodePoints(100)),
        recognizedLicensePlateScore: v.optional(
          v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
        ),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdAttributes: t.procedure
    .input(v.object({ event_id: v.string(), attributes: v.optional(v.array(v.string())) }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdDescription: t.procedure
    .input(v.object({ event_id: v.string(), description: v.union([v.string(), v.null()]) }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdDescriptionRegenerate: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        source: v.optional(v.union([RegenerateDescriptionEnumSchema, v.null()]), 'thumbnails'),
        force: v.optional(v.union([v.boolean(), v.null()]), false),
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
      v.object({
        camera_name: v.string(),
        label: v.string(),
        sub_label: v.optional(v.union([v.string(), v.null()])),
        score: v.optional(v.union([v.number(), v.null()]), 0),
        duration: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), 30),
        include_recording: v.optional(v.union([v.boolean(), v.null()]), true),
        draw: v.optional(v.union([v.any(), v.null()]), {}),
        pre_capture: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(EventCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdEnd: t.procedure
    .input(
      v.object({ event_id: v.string(), end_time: v.optional(v.union([v.number(), v.null()])) }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotJpg: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        download: v.optional(v.union([v.boolean(), v.null()]), false),
        timestamp: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        bbox: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        crop: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        height: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        quality: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdThumbnailExtension: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        extension: ExtensionSchema,
        max_cache_age: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2592000),
          v.description('Max cache age in seconds. Default 30 days in seconds.'),
        ),
        format: v.optional(v.picklist(['ios', 'android']), 'ios'),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotCleanWebp: t.procedure
    .input(v.object({ event_id: v.string(), download: v.optional(v.boolean(), false) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdClipMp4: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        padding: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Padding to apply to clip.'),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdPreviewGif: t.procedure
    .input(v.object({ event_id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
