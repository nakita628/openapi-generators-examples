import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGroupsNameJson = os
  .route({
    method: 'GET',
    path: '/groups/{name}.json',
    tags: ['Groups'],
    summary: 'Get a group',
    successDescription: 'success response',
  })
  .input(type({ name: type('string') }))
  .output(
    type({
      group: type({
        id: 'number.integer',
        automatic: 'boolean',
        name: 'string',
        'user_count?': 'number.integer',
        mentionable_level: 'number.integer',
        messageable_level: 'number.integer',
        visibility_level: 'number.integer',
        primary_group: 'boolean',
        title: 'string | null',
        grant_trust_level: 'string | null',
        incoming_email: 'string | null',
        has_messages: 'boolean',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        bio_raw: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        public_admission: 'boolean',
        public_exit: 'boolean',
        allow_membership_requests: 'boolean',
        full_name: 'string | null',
        default_notification_level: 'number.integer',
        membership_request_template: 'string | null',
        is_group_user: 'boolean',
        members_visibility_level: 'number.integer',
        can_see_members: 'boolean',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        publish_read_state: 'boolean',
        is_group_owner_display: 'boolean',
        mentionable: 'boolean',
        messageable: 'boolean',
        automatic_membership_email_domains: 'string | null',
        'smtp_updated_at?': 'string | null',
        'smtp_updated_by?': type(type({})).or('null'),
        'smtp_enabled?': 'boolean',
        smtp_server: 'string | null',
        smtp_port: 'string | null',
        smtp_ssl_mode: 'number.integer | null',
        email_username: 'string | null',
        'email_from_alias?': 'string | null',
        email_password: 'string | null',
        message_count: 'number.integer',
        allow_unknown_sender_topic_replies: 'boolean',
        'associated_group_ids?': 'unknown[]',
        watching_category_ids: 'unknown[]',
        tracking_category_ids: 'unknown[]',
        watching_first_post_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        muted_category_ids: 'unknown[]',
        'watching_tags?': 'unknown[]',
        'watching_first_post_tags?': 'unknown[]',
        'tracking_tags?': 'unknown[]',
        'regular_tags?': 'unknown[]',
        'muted_tags?': 'unknown[]',
        '+': 'reject',
      }),
      extras: type({ visible_group_names: 'unknown[]', '+': 'reject' }),
      '+': 'reject',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      group: type({
        name: 'string',
        'full_name?': 'string',
        'bio_raw?': type('string').describe('About Group'),
        'usernames?': type('string').describe('comma,separated'),
        'owner_usernames?': type('string').describe('comma,separated'),
        'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
        'visibility_level?': 'number.integer',
        'primary_group?': 'boolean',
        'flair_icon?': 'string',
        'flair_upload_id?': 'number.integer',
        'flair_bg_color?': 'string',
        'public_admission?': 'boolean',
        'public_exit?': 'boolean',
        'default_notification_level?': 'number.integer',
        'muted_category_ids?': 'number.integer[]',
        'regular_category_ids?': 'number.integer[]',
        'watching_category_ids?': 'number.integer[]',
        'tracking_category_ids?': 'number.integer[]',
        'watching_first_post_category_ids?': 'number.integer[]',
        '+': 'reject',
      }),
    }),
  )
  .output(type({ success: 'string', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsByIdIdJson = os
  .route({
    method: 'GET',
    path: '/groups/by-id/{id}.json',
    tags: ['Groups'],
    summary: 'Get a group by id',
    successDescription: 'success response (by id)',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      group: type({
        id: 'number.integer',
        automatic: 'boolean',
        name: 'string',
        'user_count?': 'number.integer',
        mentionable_level: 'number.integer',
        messageable_level: 'number.integer',
        visibility_level: 'number.integer',
        primary_group: 'boolean',
        title: 'string | null',
        grant_trust_level: 'string | null',
        incoming_email: 'string | null',
        has_messages: 'boolean',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        bio_raw: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        public_admission: 'boolean',
        public_exit: 'boolean',
        allow_membership_requests: 'boolean',
        full_name: 'string | null',
        default_notification_level: 'number.integer',
        membership_request_template: 'string | null',
        is_group_user: 'boolean',
        members_visibility_level: 'number.integer',
        can_see_members: 'boolean',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        publish_read_state: 'boolean',
        is_group_owner_display: 'boolean',
        mentionable: 'boolean',
        messageable: 'boolean',
        automatic_membership_email_domains: 'string | null',
        'smtp_updated_at?': 'string | null',
        'smtp_updated_by?': type(type({})).or('null'),
        'smtp_enabled?': 'boolean',
        smtp_server: 'string | null',
        smtp_port: 'string | null',
        smtp_ssl_mode: 'number.integer | null',
        email_username: 'string | null',
        'email_from_alias?': 'string | null',
        email_password: 'string | null',
        message_count: 'number.integer',
        allow_unknown_sender_topic_replies: 'boolean',
        'associated_group_ids?': 'unknown[]',
        watching_category_ids: 'unknown[]',
        tracking_category_ids: 'unknown[]',
        watching_first_post_category_ids: 'unknown[]',
        regular_category_ids: 'unknown[]',
        muted_category_ids: 'unknown[]',
        'watching_tags?': 'unknown[]',
        'watching_first_post_tags?': 'unknown[]',
        'tracking_tags?': 'unknown[]',
        'regular_tags?': 'unknown[]',
        'muted_tags?': 'unknown[]',
        '+': 'reject',
      }),
      extras: type({ visible_group_names: 'unknown[]', '+': 'reject' }),
      '+': 'reject',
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
  .input(type({ name: type('string') }))
  .output(
    type({
      members: type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string | null',
          avatar_template: 'string',
          title: 'string | null',
          last_posted_at: 'string',
          last_seen_at: 'string',
          added_at: 'string',
          timezone: 'string',
          '+': 'reject',
        }),
      ).array(),
      owners: type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string | null',
          avatar_template: 'string',
          title: 'string | null',
          last_posted_at: 'string',
          last_seen_at: 'string',
          added_at: 'string',
          timezone: 'string',
          '+': 'reject',
        }),
      ).array(),
      meta: type({
        total: 'number.integer',
        limit: 'number.integer',
        offset: 'number.integer',
        '+': 'reject',
      }),
      '+': 'reject',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'usernames?': type('string').describe('comma separated list'),
    }),
  )
  .output(type({ success: 'string', usernames: 'unknown[]', emails: 'unknown[]', '+': 'reject' }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'usernames?': type('string').describe('comma separated list'),
    }),
  )
  .output(
    type({
      success: 'string',
      usernames: 'unknown[]',
      skipped_usernames: 'unknown[]',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
