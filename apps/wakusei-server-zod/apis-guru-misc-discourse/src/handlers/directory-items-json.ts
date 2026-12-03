import { os } from '@orpc/server'
import * as z from 'zod'

export const getDirectoryItemsJson = os
  .route({
    method: 'GET',
    path: '/directory_items.json',
    tags: ['Users'],
    summary: 'Get a public list of users',
    successDescription: 'directory items response',
  })
  .input(
    z.object({
      period: z.enum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
      order: z.enum([
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ]),
      asc: z.literal('true').exactOptional(),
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
      directory_items: z.array(
        z.strictObject({
          days_visited: z.int(),
          id: z.int(),
          likes_given: z.int(),
          likes_received: z.int(),
          post_count: z.int(),
          posts_read: z.int(),
          topic_count: z.int(),
          topics_entered: z.int(),
          user: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string().nullable(),
            title: z.string().nullable(),
            username: z.string(),
          }),
        }),
      ),
      meta: z.strictObject({
        last_updated_at: z.string().nullable(),
        load_more_directory_items: z.string(),
        total_rows_directory_items: z.int(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
