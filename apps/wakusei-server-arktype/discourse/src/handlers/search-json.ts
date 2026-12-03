import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSearchJson = os
  .route({
    method: 'GET',
    path: '/search.json',
    tags: ['Search'],
    summary: 'Search for a term',
    successDescription: 'success response',
  })
  .input(
    type({
      'q?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      posts: 'unknown[]',
      users: 'unknown[]',
      categories: 'unknown[]',
      tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
      groups: 'unknown[]',
      grouped_search_result: type({
        more_posts: 'string | null',
        more_users: 'string | null',
        more_categories: 'string | null',
        term: 'string',
        search_log_id: 'number.integer',
        more_full_page_results: 'string | null',
        can_create_topic: 'boolean',
        error: 'string | null',
        'extra?': type({ 'categories?': 'unknown[] | null' }),
        post_ids: 'unknown[]',
        user_ids: 'unknown[]',
        category_ids: 'unknown[]',
        tag_ids: 'unknown[]',
        group_ids: 'unknown[]',
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
