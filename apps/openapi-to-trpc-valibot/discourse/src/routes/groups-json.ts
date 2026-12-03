import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const groupsJsonRouter = t.router({
  getGroupsJson: t.procedure
    .output(
      v.strictObject({
        groups: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            automatic: v.boolean(),
            name: v.string(),
            display_name: v.string(),
            user_count: v.optional(v.pipe(v.number(), v.integer())),
            mentionable_level: v.pipe(v.number(), v.integer()),
            messageable_level: v.pipe(v.number(), v.integer()),
            visibility_level: v.pipe(v.number(), v.integer()),
            primary_group: v.boolean(),
            title: v.nullable(v.string()),
            grant_trust_level: v.nullable(v.string()),
            incoming_email: v.nullable(v.string()),
            has_messages: v.boolean(),
            flair_url: v.nullable(v.string()),
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            bio_raw: v.nullable(v.string()),
            bio_cooked: v.nullable(v.string()),
            bio_excerpt: v.nullable(v.string()),
            public_admission: v.boolean(),
            public_exit: v.boolean(),
            allow_membership_requests: v.boolean(),
            full_name: v.nullable(v.string()),
            default_notification_level: v.pipe(v.number(), v.integer()),
            membership_request_template: v.nullable(v.string()),
            is_group_user: v.optional(v.boolean()),
            is_group_owner: v.optional(v.boolean()),
            members_visibility_level: v.pipe(v.number(), v.integer()),
            can_see_members: v.boolean(),
            can_admin_group: v.boolean(),
            can_edit_group: v.optional(v.boolean()),
            publish_read_state: v.boolean(),
          }),
        ),
        extras: v.strictObject({ type_filters: v.array(v.any()) }),
        total_rows_groups: v.pipe(v.number(), v.integer()),
        load_more_groups: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
