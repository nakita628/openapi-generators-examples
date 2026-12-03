import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeletedObjectSchema,
  NewsItemRequestSchema,
  NewsItemSchema,
  NewsfeedAssignmentSchema,
  NewsfeedSchema,
  PaginatedResponseSchema,
} from '../components'

export const getNewsNewsItems = os
  .route({
    method: 'GET',
    path: '/news/news_items',
    tags: ['News'],
    summary: 'List all news items',
    description:
      'You can fetch a list of all news items\n\nNews items are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 20'),
    }),
  )
  .output(PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNewsNewsItems = os
  .route({
    method: 'POST',
    path: '/news/news_items',
    tags: ['News'],
    summary: 'Create a news item',
    description:
      'You can create a news item\n\nRequires the `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(NewsItemRequestSchema)
  .output(NewsItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewsNewsItemsNewsItemId = os
  .route({
    method: 'GET',
    path: '/news/news_items/{news_item_id}',
    tags: ['News'],
    summary: 'Retrieve a news item',
    description:
      'You can fetch the details of a single news item.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      news_item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(NewsItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNewsNewsItemsNewsItemId = os
  .route({
    method: 'PUT',
    path: '/news/news_items/{news_item_id}',
    tags: ['News'],
    summary: 'Update a news item',
    description:
      'You can update a news item.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n`title`, `body`, `state`, `deliver_silently` and `cover_image_url` keep their current values when you leave them out. `labels` and `newsfeed_assignments` do not: leaving either out clears it, so send the full list on every update. Leaving `reactions` out disables reactions, although the list in the response does not change.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      news_item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'title?': type('string').describe('The title of the news item.'),
      'body?': type('string').describe('The news item body, which may contain HTML.'),
      sender_id: type('number.integer').describe(
        'The id of the sender of the news item. Must be a teammate on the workspace.',
      ),
      'state?': type("'draft' | 'live'").describe(
        'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
      ),
      'deliver_silently?': type('boolean').describe(
        'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
      ),
      'labels?': type('string[]').describe(
        'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
      ),
      'cover_image_url?': type('string.url').describe(
        'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
      ),
      'reactions?': type('string[]').describe(
        'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
      ),
      'newsfeed_assignments?': type(NewsfeedAssignmentSchema)
        .array()
        .describe(
          'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
        ),
    }),
  )
  .output(NewsItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNewsNewsItemsNewsItemId = os
  .route({
    method: 'DELETE',
    path: '/news/news_items/{news_item_id}',
    tags: ['News'],
    summary: 'Delete a news item',
    description:
      'You can delete a single news item.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      news_item_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewsNewsfeedsNewsfeedIdItems = os
  .route({
    method: 'GET',
    path: '/news/newsfeeds/{newsfeed_id}/items',
    tags: ['News'],
    summary: 'List all live newsfeed items',
    description:
      'You can fetch a list of all news items that are live on a given newsfeed\n\nNews items are returned most recently published first.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      newsfeed_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 20'),
    }),
  )
  .output(PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewsNewsfeeds = os
  .route({
    method: 'GET',
    path: '/news/newsfeeds',
    tags: ['News'],
    summary: 'List all newsfeeds',
    description:
      'You can fetch a list of all newsfeeds\n\nNewsfeeds are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 20'),
    }),
  )
  .output(PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewsNewsfeedsNewsfeedId = os
  .route({
    method: 'GET',
    path: '/news/newsfeeds/{newsfeed_id}',
    tags: ['News'],
    summary: 'Retrieve a newsfeed',
    description:
      'You can fetch the details of a single newsfeed\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(type({ newsfeed_id: type('string') }))
  .output(NewsfeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
