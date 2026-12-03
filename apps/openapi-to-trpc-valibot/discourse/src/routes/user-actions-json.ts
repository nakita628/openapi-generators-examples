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
            excerpt: v.string(),
            action_type: v.pipe(v.number(), v.integer()),
            created_at: v.string(),
            avatar_template: v.string(),
            acting_avatar_template: v.string(),
            slug: v.string(),
            topic_id: v.pipe(v.number(), v.integer()),
            target_user_id: v.pipe(v.number(), v.integer()),
            target_name: v.nullable(v.string()),
            target_username: v.string(),
            post_number: v.pipe(v.number(), v.integer()),
            post_id: v.nullable(v.string()),
            username: v.string(),
            name: v.nullable(v.string()),
            user_id: v.pipe(v.number(), v.integer()),
            acting_username: v.string(),
            acting_name: v.nullable(v.string()),
            acting_user_id: v.pipe(v.number(), v.integer()),
            title: v.string(),
            deleted: v.boolean(),
            hidden: v.nullable(v.string()),
            post_type: v.nullable(v.string()),
            action_code: v.nullable(v.string()),
            category_id: v.pipe(v.number(), v.integer()),
            closed: v.boolean(),
            archived: v.boolean(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
