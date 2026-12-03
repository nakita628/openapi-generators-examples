import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(v.partial(v.object({ q: v.string(), page: v.pipe(v.number(), v.integer()) })))
    .output(
      v.strictObject({
        posts: v.array(v.any()),
        users: v.array(v.any()),
        categories: v.array(v.any()),
        tags: v.array(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
        ),
        groups: v.array(v.any()),
        grouped_search_result: v.strictObject({
          more_posts: v.nullable(v.string()),
          more_users: v.nullable(v.string()),
          more_categories: v.nullable(v.string()),
          term: v.string(),
          search_log_id: v.pipe(v.number(), v.integer()),
          more_full_page_results: v.nullable(v.string()),
          can_create_topic: v.boolean(),
          error: v.nullable(v.string()),
          extra: v.optional(v.partial(v.object({ categories: v.nullable(v.array(v.any())) }))),
          post_ids: v.array(v.any()),
          user_ids: v.array(v.any()),
          category_ids: v.array(v.any()),
          tag_ids: v.array(v.any()),
          group_ids: v.array(v.any()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
