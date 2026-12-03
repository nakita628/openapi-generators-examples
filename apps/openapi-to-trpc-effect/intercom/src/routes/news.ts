import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DeletedObjectSchema,
  NewsItemRequestSchema,
  NewsItemSchema,
  NewsfeedAssignmentSchema,
  NewsfeedSchema,
  PaginatedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const newsRouter = t.router({
  getNewsNewsItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNewsNewsItems: t.procedure
    .input(Schema.toStandardSchemaV1(NewsItemRequestSchema))
    .output(Schema.toStandardSchemaV1(NewsItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsItemsNewsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ news_item_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewsItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNewsNewsItemsNewsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          news_item_id: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the news item.',
              jsonSchemaExamples: ['Halloween is here!'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The news item body, which may contain HTML.',
              jsonSchemaExamples: ['<p>New costumes in store for this spooky season</p>'],
            }),
          ),
          sender_id: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The id of the sender of the news item. Must be a teammate on the workspace.',
            jsonSchemaExamples: [123],
          }),
          state: Schema.optionalKey(
            Schema.Literals(['draft', 'live']).annotate({
              description:
                'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
              jsonSchemaExamples: ['live'],
            }),
          ),
          deliver_silently: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
              jsonSchemaExamples: [true],
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
              jsonSchemaExamples: [['Product', 'Update', 'New']],
            }),
          ),
          cover_image_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
              jsonSchemaExamples: ['https://example.com/cover.jpg'],
            }),
          ),
          reactions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
              jsonSchemaExamples: [['😆', '😅']],
            }),
          ),
          newsfeed_assignments: Schema.optionalKey(
            Schema.Array(NewsfeedAssignmentSchema).annotate({
              description:
                'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewsItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNewsNewsItemsNewsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ news_item_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeedsNewsfeedIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newsfeed_id: Schema.String,
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeedsNewsfeedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ newsfeed_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NewsfeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
