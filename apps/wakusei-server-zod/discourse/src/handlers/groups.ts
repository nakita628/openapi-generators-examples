import { os } from '@orpc/server'
import * as z from 'zod'

export const getGroupsNameJson = os
  .route({
    method: 'GET',
    path: '/groups/{name}.json',
    tags: ['Groups'],
    summary: 'Get a group',
    successDescription: 'success response',
  })
  .input(z.object({ name: z.string() }))
  .output(
    z.strictObject({
      group: z.strictObject({
        id: z.int(),
        automatic: z.boolean(),
        name: z.string(),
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
        is_group_user: z.boolean(),
        members_visibility_level: z.int(),
        can_see_members: z.boolean(),
        can_admin_group: z.boolean(),
        can_edit_group: z.boolean().exactOptional(),
        publish_read_state: z.boolean(),
        is_group_owner_display: z.boolean(),
        mentionable: z.boolean(),
        messageable: z.boolean(),
        automatic_membership_email_domains: z.string().nullable(),
        smtp_updated_at: z.string().nullable().exactOptional(),
        smtp_updated_by: z.object({}).nullable().exactOptional(),
        smtp_enabled: z.boolean().exactOptional(),
        smtp_server: z.string().nullable(),
        smtp_port: z.string().nullable(),
        smtp_ssl_mode: z.int().nullable(),
        email_username: z.string().nullable(),
        email_from_alias: z.string().nullable().exactOptional(),
        email_password: z.string().nullable(),
        message_count: z.int(),
        allow_unknown_sender_topic_replies: z.boolean(),
        associated_group_ids: z.array(z.any()).exactOptional(),
        watching_category_ids: z.array(z.any()),
        tracking_category_ids: z.array(z.any()),
        watching_first_post_category_ids: z.array(z.any()),
        regular_category_ids: z.array(z.any()),
        muted_category_ids: z.array(z.any()),
        watching_tags: z.array(z.any()).exactOptional(),
        watching_first_post_tags: z.array(z.any()).exactOptional(),
        tracking_tags: z.array(z.any()).exactOptional(),
        regular_tags: z.array(z.any()).exactOptional(),
        muted_tags: z.array(z.any()).exactOptional(),
      }),
      extras: z.strictObject({ visible_group_names: z.array(z.any()) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsIdJson = os
  .route({
    method: 'PUT',
    path: '/groups/{id}.json',
    tags: ['Groups'],
    summary: 'Update a group',
    successDescription: 'success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      group: z.strictObject({
        name: z.string(),
        full_name: z.string().exactOptional(),
        bio_raw: z.string().meta({ description: 'About Group' }).exactOptional(),
        usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
        owner_usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
        automatic_membership_email_domains: z
          .string()
          .meta({ description: 'pipe|separated' })
          .exactOptional(),
        visibility_level: z.int().exactOptional(),
        primary_group: z.boolean().exactOptional(),
        flair_icon: z.string().exactOptional(),
        flair_upload_id: z.int().exactOptional(),
        flair_bg_color: z.string().exactOptional(),
        public_admission: z.boolean().exactOptional(),
        public_exit: z.boolean().exactOptional(),
        default_notification_level: z.int().exactOptional(),
        muted_category_ids: z.array(z.int()).exactOptional(),
        regular_category_ids: z.array(z.int()).exactOptional(),
        watching_category_ids: z.array(z.int()).exactOptional(),
        tracking_category_ids: z.array(z.int()).exactOptional(),
        watching_first_post_category_ids: z.array(z.int()).exactOptional(),
      }),
    }),
  )
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsByIdIdJson = os
  .route({
    method: 'GET',
    path: '/groups/by-id/{id}.json',
    tags: ['Groups'],
    summary: 'Get a group by id',
    successDescription: 'success response (by id)',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.strictObject({
      group: z.strictObject({
        id: z.int(),
        automatic: z.boolean(),
        name: z.string(),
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
        is_group_user: z.boolean(),
        members_visibility_level: z.int(),
        can_see_members: z.boolean(),
        can_admin_group: z.boolean(),
        can_edit_group: z.boolean().exactOptional(),
        publish_read_state: z.boolean(),
        is_group_owner_display: z.boolean(),
        mentionable: z.boolean(),
        messageable: z.boolean(),
        automatic_membership_email_domains: z.string().nullable(),
        smtp_updated_at: z.string().nullable().exactOptional(),
        smtp_updated_by: z.object({}).nullable().exactOptional(),
        smtp_enabled: z.boolean().exactOptional(),
        smtp_server: z.string().nullable(),
        smtp_port: z.string().nullable(),
        smtp_ssl_mode: z.int().nullable(),
        email_username: z.string().nullable(),
        email_from_alias: z.string().nullable().exactOptional(),
        email_password: z.string().nullable(),
        message_count: z.int(),
        allow_unknown_sender_topic_replies: z.boolean(),
        associated_group_ids: z.array(z.any()).exactOptional(),
        watching_category_ids: z.array(z.any()),
        tracking_category_ids: z.array(z.any()),
        watching_first_post_category_ids: z.array(z.any()),
        regular_category_ids: z.array(z.any()),
        muted_category_ids: z.array(z.any()),
        watching_tags: z.array(z.any()).exactOptional(),
        watching_first_post_tags: z.array(z.any()).exactOptional(),
        tracking_tags: z.array(z.any()).exactOptional(),
        regular_tags: z.array(z.any()).exactOptional(),
        muted_tags: z.array(z.any()).exactOptional(),
      }),
      extras: z.strictObject({ visible_group_names: z.array(z.any()) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsNameMembersJson = os
  .route({
    method: 'GET',
    path: '/groups/{name}/members.json',
    tags: ['Groups'],
    summary: 'List group members',
    successDescription: 'success response',
  })
  .input(z.object({ name: z.string() }))
  .output(
    z.strictObject({
      members: z.array(
        z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string().nullable(),
          avatar_template: z.string(),
          title: z.string().nullable(),
          last_posted_at: z.string(),
          last_seen_at: z.string(),
          added_at: z.string(),
          timezone: z.string(),
        }),
      ),
      owners: z.array(
        z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string().nullable(),
          avatar_template: z.string(),
          title: z.string().nullable(),
          last_posted_at: z.string(),
          last_seen_at: z.string(),
          added_at: z.string(),
          timezone: z.string(),
        }),
      ),
      meta: z.strictObject({ total: z.int(), limit: z.int(), offset: z.int() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsIdMembersJson = os
  .route({
    method: 'PUT',
    path: '/groups/{id}/members.json',
    tags: ['Groups'],
    summary: 'Add group members',
    successDescription: 'success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      usernames: z
        .string()
        .meta({ description: 'comma separated list', examples: ['username1,username2'] })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({ success: z.string(), usernames: z.array(z.any()), emails: z.array(z.any()) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsIdMembersJson = os
  .route({
    method: 'DELETE',
    path: '/groups/{id}/members.json',
    tags: ['Groups'],
    summary: 'Remove group members',
    successDescription: 'success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      usernames: z
        .string()
        .meta({ description: 'comma separated list', examples: ['username1,username2'] })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      success: z.string(),
      usernames: z.array(z.any()),
      skipped_usernames: z.array(z.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
