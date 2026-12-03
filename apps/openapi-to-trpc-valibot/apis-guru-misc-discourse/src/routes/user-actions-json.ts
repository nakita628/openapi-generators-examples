import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const userActionsJsonRouter = t.router({
  getUserActionsJson: t.procedure
    .input(
      v.object({
        offset: v.pipe(v.number(), v.integer()),
        username: v.string(),
        filter: v.string(),
      }),
    )
    .output(
      v.strictObject({
        user_actions: v.array(
          v.strictObject({
            acting_avatar_template: v.string(),
            acting_name: v.nullable(v.string()),
            acting_user_id: v.pipe(v.number(), v.integer()),
            acting_username: v.string(),
            action_code: v.nullable(v.string()),
            action_type: v.pipe(v.number(), v.integer()),
            archived: v.boolean(),
            avatar_template: v.string(),
            category_id: v.pipe(v.number(), v.integer()),
            closed: v.boolean(),
            created_at: v.string(),
            deleted: v.boolean(),
            excerpt: v.string(),
            hidden: v.nullable(v.string()),
            name: v.nullable(v.string()),
            post_id: v.nullable(v.string()),
            post_number: v.pipe(v.number(), v.integer()),
            post_type: v.nullable(v.string()),
            slug: v.string(),
            target_name: v.nullable(v.string()),
            target_user_id: v.pipe(v.number(), v.integer()),
            target_username: v.string(),
            title: v.string(),
            topic_id: v.pipe(v.number(), v.integer()),
            user_id: v.pipe(v.number(), v.integer()),
            username: v.string(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
