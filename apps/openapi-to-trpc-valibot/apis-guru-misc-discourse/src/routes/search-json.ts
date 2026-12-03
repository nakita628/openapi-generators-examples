import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(v.partial(v.object({ q: v.string(), page: v.pipe(v.number(), v.integer()) })))
    .output(
      v.strictObject({
        categories: v.array(v.any()),
        grouped_search_result: v.strictObject({
          can_create_topic: v.boolean(),
          category_ids: v.array(v.any()),
          error: v.nullable(v.string()),
          group_ids: v.array(v.any()),
          more_categories: v.nullable(v.string()),
          more_full_page_results: v.nullable(v.string()),
          more_posts: v.nullable(v.string()),
          more_users: v.nullable(v.string()),
          post_ids: v.array(v.any()),
          search_log_id: v.pipe(v.number(), v.integer()),
          tag_ids: v.array(v.any()),
          term: v.string(),
          user_ids: v.array(v.any()),
        }),
        groups: v.array(v.any()),
        posts: v.array(v.any()),
        tags: v.array(v.any()),
        users: v.array(v.any()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
