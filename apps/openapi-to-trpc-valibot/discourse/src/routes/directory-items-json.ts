import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const directoryItemsJsonRouter = t.router({
  getDirectoryItemsJson: t.procedure
    .input(
      v.object({
        period: v.picklist(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
        order: v.picklist([
          'likes_received',
          'likes_given',
          'topic_count',
          'post_count',
          'topics_entered',
          'posts_read',
          'days_visited',
        ]),
        asc: v.optional(v.literal('true')),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.strictObject({
        directory_items: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            likes_received: v.pipe(v.number(), v.integer()),
            likes_given: v.pipe(v.number(), v.integer()),
            topics_entered: v.pipe(v.number(), v.integer()),
            topic_count: v.pipe(v.number(), v.integer()),
            post_count: v.pipe(v.number(), v.integer()),
            posts_read: v.pipe(v.number(), v.integer()),
            days_visited: v.pipe(v.number(), v.integer()),
            user: v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              username: v.string(),
              name: v.nullable(v.string()),
              avatar_template: v.string(),
              title: v.nullable(v.string()),
            }),
          }),
        ),
        meta: v.strictObject({
          last_updated_at: v.nullable(v.string()),
          total_rows_directory_items: v.pipe(v.number(), v.integer()),
          load_more_directory_items: v.string(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
