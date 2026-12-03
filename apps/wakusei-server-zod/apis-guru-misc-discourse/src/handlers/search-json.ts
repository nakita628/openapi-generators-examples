import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearchJson = os
  .route({
    method: 'GET',
    path: '/search.json',
    tags: ['Search'],
    summary: 'Search for a term',
    successDescription: 'success response',
  })
  .input(
    z.object({
      q: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      categories: z.array(z.any()),
      grouped_search_result: z.strictObject({
        can_create_topic: z.boolean(),
        category_ids: z.array(z.any()),
        error: z.string().nullable(),
        group_ids: z.array(z.any()),
        more_categories: z.string().nullable(),
        more_full_page_results: z.string().nullable(),
        more_posts: z.string().nullable(),
        more_users: z.string().nullable(),
        post_ids: z.array(z.any()),
        search_log_id: z.int(),
        tag_ids: z.array(z.any()),
        term: z.string(),
        user_ids: z.array(z.any()),
      }),
      groups: z.array(z.any()),
      posts: z.array(z.any()),
      tags: z.array(z.any()),
      users: z.array(z.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
