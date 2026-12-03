import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date'))),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stories: Schema.optionalKey(Schema.Array(StorySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStories: t.procedure.output(Schema.toStandardSchemaV1(StorySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStoriesStoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          story_id: Schema.String,
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdLike: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          story_id: Schema.String,
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdUnlike: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          story_id: Schema.String,
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoriesStoryIdViewed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ story_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
