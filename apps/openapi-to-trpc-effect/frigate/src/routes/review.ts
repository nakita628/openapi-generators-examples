import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GenericResponseSchema,
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
} from '../components'

const t = initTRPC.create()

export const reviewRouter = t.router({
  getReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          zones: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          reviewed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          severity: Schema.optionalKey(SeverityEnumSchema),
          before: Schema.optionalKey(Schema.Number),
          after: Schema.optionalKey(Schema.Number),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReviewSegmentResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          zones: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReviewSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewActivityMotion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          before: Schema.optionalKey(Schema.Number),
          after: Schema.optionalKey(Schema.Number),
          scale: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReviewActivityMotionResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReviewSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReviewSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReviewReviewIdRegenerateDescription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewReviewIdViewed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewSummarizeStartStartTsEndEndTs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ start_ts: Schema.Number, end_ts: Schema.Number })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewIdClipMp4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          review_id: Schema.String,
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
  getReviewEventIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          format: Schema.Literals(['gif', 'mp4']).pipe(
            Schema.withDecodingDefault(Effect.succeed('gif')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
