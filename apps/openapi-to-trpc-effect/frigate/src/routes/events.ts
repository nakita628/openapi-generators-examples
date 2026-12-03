import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          cameras: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          label: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          labels: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          sub_label: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          sub_labels: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          attributes: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          zone: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          zones: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          limit: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            Schema.Null,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          after: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          before: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          time_range: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('00:00,24:00')),
          ),
          has_clip: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          has_snapshot: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          in_progress: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          include_thumbnails: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          min_score: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          max_score: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          min_speed: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          max_speed: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          recognized_license_plate: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          is_submitted: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          min_length: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          max_length: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          event_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          timezone: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('UTC')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsExplore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          event_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          search_type: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('thumbnail')),
          ),
          include_thumbnails: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            Schema.Null,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          cameras: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          labels: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          sub_labels: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          attributes: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          zones: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          after: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          before: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          time_range: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('00:00,24:00')),
          ),
          has_clip: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          has_snapshot: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          is_submitted: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          timezone: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('UTC')),
          ),
          min_score: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          max_score: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          min_speed: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          max_speed: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          recognized_license_plate: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timezone: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('UTC')),
          ),
          has_clip: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          has_snapshot: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdPlus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          include_annotation: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventUploadPlusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdFalsePositive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventUploadPlusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdSubLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          subLabel: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          subLabelScore: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1)),
              Schema.Null,
            ]),
          ),
          camera: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdRecognizedLicensePlate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          recognizedLicensePlate: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          recognizedLicensePlateScore: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1)),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          attributes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          description: Schema.Union([Schema.String, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdDescriptionRegenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          source: Schema.Union([RegenerateDescriptionEnumSchema, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('thumbnails')),
          ),
          force: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(Schema.toStandardSchemaV1(EventsDeleteBodySchema))
    .output(Schema.toStandardSchemaV1(EventMultiDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsCameraNameLabelCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          label: Schema.String,
          sub_label: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          score: Schema.Union([Schema.Number, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          duration: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          include_recording: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          draw: Schema.Union([Schema.Unknown, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed({})),
          ),
          pre_capture: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdEnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          end_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          download: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timestamp: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          bbox: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          crop: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          height: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          quality: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdThumbnailExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          extension: ExtensionSchema,
          max_cache_age: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2592000)))
            .annotate({ description: 'Max cache age in seconds. Default 30 days in seconds.' }),
          format: Schema.Literals(['ios', 'android']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ios')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotCleanWebp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          download: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdClipMp4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          padding: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Padding to apply to clip.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdPreviewGif: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
