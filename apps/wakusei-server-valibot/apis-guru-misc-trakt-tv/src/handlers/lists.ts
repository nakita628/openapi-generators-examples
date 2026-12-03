import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListsPopular = os
  .route({
    method: 'GET',
    path: '/lists/popular',
    tags: ['Lists'],
    summary: 'Get popular lists',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns the most popular lists. Popularity is calculated using total number of likes and comments.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsTrending = os
  .route({
    method: 'GET',
    path: '/lists/trending',
    tags: ['Lists'],
    summary: 'Get trending lists',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists with the most likes and comments over the last 7 days.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsId = os
  .route({
    method: 'GET',
    path: '/lists/{id}',
    tags: ['Lists'],
    summary: 'Get list',
    description:
      '#### &#128513; Emojis\n\nReturns a single list. Use the [**/lists/:id/items**](#reference/lists/list-items) method to get the actual items this list contains.\n\n**Note:** You must use an integer `id`, and only public lists will return data.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdCommentsSort = os
  .route({
    method: 'GET',
    path: '/lists/{id}/comments/{sort}',
    tags: ['Lists'],
    summary: 'Get all list comments',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a list. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, and most `replies`.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist(['newest', 'oldest', 'likes', 'replies']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdItemsType = os
  .route({
    method: 'GET',
    path: '/lists/{id}/items/{type}',
    tags: ['Lists'],
    summary: 'Get items on a list',
    description:
      "#### &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nGet all items on a personal list. Items can be a `movie`, `show`, `season`, `episode`, or `person`. You can optionally specify the `type` parameter with a single value or comma delimited string for multiple item types.\n\n#### Notes\n\nEach list item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nAll list items are sorted by ascending `rank`. We also send `X-Sort-By` and `X-Sort-How` headers which can be used to custom sort the list _**in your app**_ based on the user's preference. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, and `collected`. Values for `X-Sort-How` include `asc` and `desc`.",
  })
  .input(
    v.object({
      id: v.string(),
      type: v.picklist(['movie', 'show', 'season', 'episode', 'person']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdLikes = os
  .route({
    method: 'GET',
    path: '/lists/{id}/likes',
    tags: ['Lists'],
    summary: 'Get all users who liked a list',
    description: '#### &#128196; Pagination\n\nReturns all users who liked a list.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
