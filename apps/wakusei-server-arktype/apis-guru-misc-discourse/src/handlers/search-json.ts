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
      categories: 'unknown[]',
      grouped_search_result: type({
        can_create_topic: 'boolean',
        category_ids: 'unknown[]',
        error: 'string | null',
        group_ids: 'unknown[]',
        more_categories: 'string | null',
        more_full_page_results: 'string | null',
        more_posts: 'string | null',
        more_users: 'string | null',
        post_ids: 'unknown[]',
        search_log_id: 'number.integer',
        tag_ids: 'unknown[]',
        term: 'string',
        user_ids: 'unknown[]',
        '+': 'reject',
      }),
      groups: 'unknown[]',
      posts: 'unknown[]',
      tags: 'unknown[]',
      users: 'unknown[]',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
