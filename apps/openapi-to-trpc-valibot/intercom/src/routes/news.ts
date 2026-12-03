import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(20)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNewsNewsItems: t.procedure
    .input(NewsItemRequestSchema)
    .output(NewsItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsItemsNewsItemId: t.procedure
    .input(v.object({ news_item_id: v.pipe(v.number(), v.integer()) }))
    .output(NewsItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNewsNewsItemsNewsItemId: t.procedure
    .input(
      v.object({
        news_item_id: v.pipe(v.number(), v.integer()),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the news item.'),
            v.metadata({ examples: ['Halloween is here!'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('The news item body, which may contain HTML.'),
            v.metadata({ examples: ['<p>New costumes in store for this spooky season</p>'] }),
          ),
        ),
        sender_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The id of the sender of the news item. Must be a teammate on the workspace.',
          ),
          v.metadata({ examples: [123] }),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['draft', 'live']),
            v.description(
              'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
            ),
            v.metadata({ examples: ['live'] }),
          ),
        ),
        deliver_silently: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
            ),
            v.metadata({ examples: [['Product', 'Update', 'New']] }),
          ),
        ),
        cover_image_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
            ),
            v.metadata({ examples: ['https://example.com/cover.jpg'] }),
          ),
        ),
        reactions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
            ),
            v.metadata({ examples: [['😆', '😅']] }),
          ),
        ),
        newsfeed_assignments: v.optional(
          v.pipe(
            v.array(NewsfeedAssignmentSchema),
            v.description(
              'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
            ),
          ),
        ),
      }),
    )
    .output(NewsItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNewsNewsItemsNewsItemId: t.procedure
    .input(v.object({ news_item_id: v.pipe(v.number(), v.integer()) }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeedsNewsfeedIdItems: t.procedure
    .input(
      v.object({
        newsfeed_id: v.string(),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(20)), 20),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .output(PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeeds: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(20)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNewsNewsfeedsNewsfeedId: t.procedure
    .input(v.object({ newsfeed_id: v.string() }))
    .output(NewsfeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
