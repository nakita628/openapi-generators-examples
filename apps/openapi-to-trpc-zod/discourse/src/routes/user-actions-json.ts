import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userActionsJsonRouter = t.router({
  getUserActionsJson: t.procedure
    .input(z.object({ offset: z.int(), username: z.string(), filter: z.string() }))
    .output(
      z.strictObject({
        user_actions: z.array(
          z.strictObject({
            excerpt: z.string(),
            action_type: z.int(),
            created_at: z.string(),
            avatar_template: z.string(),
            acting_avatar_template: z.string(),
            slug: z.string(),
            topic_id: z.int(),
            target_user_id: z.int(),
            target_name: z.string().nullable(),
            target_username: z.string(),
            post_number: z.int(),
            post_id: z.string().nullable(),
            username: z.string(),
            name: z.string().nullable(),
            user_id: z.int(),
            acting_username: z.string(),
            acting_name: z.string().nullable(),
            acting_user_id: z.int(),
            title: z.string(),
            deleted: z.boolean(),
            hidden: z.string().nullable(),
            post_type: z.string().nullable(),
            action_code: z.string().nullable(),
            category_id: z.int(),
            closed: z.boolean(),
            archived: z.boolean(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
