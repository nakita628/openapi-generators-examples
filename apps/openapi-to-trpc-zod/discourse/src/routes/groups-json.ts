import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const groupsJsonRouter = t.router({
  getGroupsJson: t.procedure
    .output(
      z.strictObject({
        groups: z.array(
          z.strictObject({
            id: z.int(),
            automatic: z.boolean(),
            name: z.string(),
            display_name: z.string(),
            user_count: z.int().exactOptional(),
            mentionable_level: z.int(),
            messageable_level: z.int(),
            visibility_level: z.int(),
            primary_group: z.boolean(),
            title: z.string().nullable(),
            grant_trust_level: z.string().nullable(),
            incoming_email: z.string().nullable(),
            has_messages: z.boolean(),
            flair_url: z.string().nullable(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            bio_raw: z.string().nullable(),
            bio_cooked: z.string().nullable(),
            bio_excerpt: z.string().nullable(),
            public_admission: z.boolean(),
            public_exit: z.boolean(),
            allow_membership_requests: z.boolean(),
            full_name: z.string().nullable(),
            default_notification_level: z.int(),
            membership_request_template: z.string().nullable(),
            is_group_user: z.boolean().exactOptional(),
            is_group_owner: z.boolean().exactOptional(),
            members_visibility_level: z.int(),
            can_see_members: z.boolean(),
            can_admin_group: z.boolean(),
            can_edit_group: z.boolean().exactOptional(),
            publish_read_state: z.boolean(),
          }),
        ),
        extras: z.strictObject({ type_filters: z.array(z.any()) }),
        total_rows_groups: z.int(),
        load_more_groups: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
