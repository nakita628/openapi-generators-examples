import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGroupsIdJson = os
  .route({
    method: 'GET',
    path: '/groups/{id}.json',
    tags: ['Groups'],
    summary: 'Get a group',
    successDescription: 'success response',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      extras: type({ visible_group_names: 'unknown[]', '+': 'reject' }),
      group: type({
        allow_membership_requests: 'boolean',
        allow_unknown_sender_topic_replies: 'boolean',
        'associated_group_ids?': 'unknown[]',
        automatic: 'boolean',
        automatic_membership_email_domains: 'string | null',
        bio_cooked: 'string | null',
        bio_excerpt: 'string | null',
        bio_raw: 'string | null',
        can_admin_group: 'boolean',
        'can_edit_group?': 'boolean',
        can_see_members: 'boolean',
        default_notification_level: 'number.integer',
        'email_from_alias?': 'string | null',
        email_password: 'string | null',
        email_username: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        flair_url: 'string | null',
        full_name: 'string | null',
        grant_trust_level: 'string | null',
        has_messages: 'boolean',
        id: 'number.integer',
        'imap_enabled?': 'boolean',
        imap_last_error: 'string | null',
        imap_mailbox_name: 'string',
        imap_mailboxes: 'unknown[]',
        imap_new_emails: 'string | null',
        imap_old_emails: 'string | null',
        imap_port: 'string | null',
        imap_server: 'string | null',
        imap_ssl: 'string | null',
        'imap_updated_at?': 'string | null',
        'imap_updated_by?': type(type({})).or('null'),
        incoming_email: 'string | null',
        is_group_owner_display: 'boolean',
        is_group_user: 'boolean',
        members_visibility_level: 'number.integer',
        membership_request_template: 'string | null',
        mentionable: 'boolean',
        mentionable_level: 'number.integer',
        message_count: 'number.integer',
        messageable: 'boolean',
        messageable_level: 'number.integer',
        muted_category_ids: 'unknown[]',
        'muted_tags?': 'unknown[]',
        name: 'string',
        primary_group: 'boolean',
        public_admission: 'boolean',
        public_exit: 'boolean',
        publish_read_state: 'boolean',
        regular_category_ids: 'unknown[]',
        'regular_tags?': 'unknown[]',
        'smtp_enabled?': 'boolean',
        smtp_port: 'string | null',
        smtp_server: 'string | null',
        smtp_ssl: 'string | null',
        'smtp_updated_at?': 'string | null',
        'smtp_updated_by?': type(type({})).or('null'),
        title: 'string | null',
        tracking_category_ids: 'unknown[]',
        'tracking_tags?': 'unknown[]',
        user_count: 'number.integer',
        visibility_level: 'number.integer',
        watching_category_ids: 'unknown[]',
        watching_first_post_category_ids: 'unknown[]',
        'watching_first_post_tags?': 'unknown[]',
        'watching_tags?': 'unknown[]',
        '+': 'reject',
      }),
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
        'automatic_membership_email_domains?': type('string').describe('pipe|separated'),
        'bio_raw?': type('string').describe('About Group'),
        'default_notification_level?': 'number.integer',
        'flair_bg_color?': 'string',
        'flair_icon?': 'string',
        'flair_upload_id?': 'number.integer',
        'full_name?': 'string',
        'muted_category_ids?': 'number.integer[]',
        name: 'string',
        'owner_usernames?': type('string').describe('comma,separated'),
        'primary_group?': 'boolean',
        'public_admission?': 'boolean',
        'public_exit?': 'boolean',
        'regular_category_ids?': 'number.integer[]',
        'tracking_category_ids?': 'number.integer[]',
        'usernames?': type('string').describe('comma,separated'),
        'visibility_level?': 'number.integer',
        'watching_category_ids?': 'number.integer[]',
        'watching_first_post_category_ids?': 'number.integer[]',
        '+': 'reject',
      }),
    }),
  )
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsIdMembersJson = os
  .route({
    method: 'GET',
    path: '/groups/{id}/members.json',
    tags: ['Groups'],
    summary: 'List group members',
    successDescription: 'success response',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      members: type(
        type({
          added_at: 'string',
          avatar_template: 'string',
          id: 'number.integer',
          last_posted_at: 'string',
          last_seen_at: 'string',
          name: 'string | null',
          timezone: 'string',
          title: 'string | null',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      meta: type({
        limit: 'number.integer',
        offset: 'number.integer',
        total: 'number.integer',
        '+': 'reject',
      }),
      owners: type(
        type({
          added_at: 'string',
          avatar_template: 'string',
          id: 'number.integer',
          last_posted_at: 'string',
          last_seen_at: 'string',
          name: 'string | null',
          timezone: 'string',
          title: 'string | null',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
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
  .output(type({ emails: 'unknown[]', success: 'string', usernames: 'unknown[]', '+': 'reject' }))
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
      skipped_usernames: 'unknown[]',
      success: 'string',
      usernames: 'unknown[]',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
