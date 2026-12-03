import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListListId = os
  .route({
    method: 'GET',
    path: '/list/{list_id}',
    tags: ['List'],
    summary: 'Get List Info',
    description:
      'Returns the list-related information such as *id, name, author, description,  thumbnail image url, creation datetime, last article inserted datetime,  number of articles in the list, claps, voters, and comments/responses*.\n',
  })
  .input(type({ list_id: type('string') }))
  .output(
    type({
      'author?': type('string').describe('`user_id` of the author'),
      'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of articles in the list',
      ),
      'created_at?': 'string',
      'description?': 'string',
      'id?': 'string',
      'last_item_inserted_at?': 'string',
      'name?': 'string',
      'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'thumbnail?': type('string').describe('Image URL'),
      'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListListIdArticles = os
  .route({
    method: 'GET',
    path: '/list/{list_id}/articles',
    tags: ['List'],
    summary: 'Get List Articles',
    description: 'Returns an array of `articles_ids` present in the given Medium List.\n',
  })
  .input(type({ list_id: type('string') }))
  .output(type({ 'id?': 'string', 'list_articles?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListListIdResponses = os
  .route({
    method: 'GET',
    path: '/list/{list_id}/responses',
    tags: ['List'],
    summary: 'Get List Responses',
    description:
      'Returns an array of `response_ids` of the comments (same as `article_ids`) on the given Medium List.\n',
  })
  .input(type({ list_id: type('string') }))
  .output(type({ 'id?': 'string', 'responses?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
