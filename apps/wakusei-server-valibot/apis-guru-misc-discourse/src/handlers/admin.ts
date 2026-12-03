import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAdminBackupsJson = os
  .route({
    method: 'GET',
    path: '/admin/backups.json',
    tags: ['Backups'],
    summary: 'List backups',
    successDescription: 'success response',
  })
  .output(
    v.pipe(
      v.array(
        v.object({
          filename: v.string(),
          last_modified: v.string(),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminBackupsJson = os
  .route({
    method: 'POST',
    path: '/admin/backups.json',
    tags: ['Backups'],
    summary: 'Create backup',
    successDescription: 'success response',
  })
  .input(v.strictObject({ with_uploads: v.boolean() }))
  .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminBackupsFilename = os
  .route({
    method: 'GET',
    path: '/admin/backups/{filename}',
    tags: ['Backups'],
    summary: 'Download backup',
    successDescription: 'success response',
  })
  .input(v.object({ filename: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminBackupsFilename = os
  .route({
    method: 'PUT',
    path: '/admin/backups/{filename}',
    tags: ['Backups'],
    summary: 'Send download backup email',
    successDescription: 'success response',
  })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminBadgesJson = os
  .route({
    method: 'GET',
    path: '/admin/badges.json',
    tags: ['Badges'],
    summary: 'List badges',
    successDescription: 'success response',
  })
  .output(
    v.strictObject({
      admin_badges: v.strictObject({
        badge_grouping_ids: v.array(v.any()),
        badge_ids: v.array(v.any()),
        badge_type_ids: v.array(v.any()),
        protected_system_fields: v.array(v.any()),
        triggers: v.strictObject({
          none: v.pipe(v.number(), v.integer()),
          post_action: v.pipe(v.number(), v.integer()),
          post_revision: v.pipe(v.number(), v.integer()),
          trust_level_change: v.pipe(v.number(), v.integer()),
          user_change: v.pipe(v.number(), v.integer()),
        }),
      }),
      badge_groupings: v.array(
        v.strictObject({
          description: v.nullable(v.string()),
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          position: v.pipe(v.number(), v.integer()),
          system: v.boolean(),
        }),
      ),
      badge_types: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort_order: v.pipe(v.number(), v.integer()),
        }),
      ),
      badges: v.array(
        v.strictObject({
          allow_title: v.boolean(),
          auto_revoke: v.boolean(),
          badge_grouping_id: v.pipe(v.number(), v.integer()),
          badge_type_id: v.pipe(v.number(), v.integer()),
          description: v.string(),
          enabled: v.boolean(),
          grant_count: v.pipe(v.number(), v.integer()),
          i18n_name: v.optional(v.nullable(v.string())),
          icon: v.string(),
          id: v.pipe(v.number(), v.integer()),
          image_url: v.nullable(v.string()),
          listable: v.boolean(),
          long_description: v.string(),
          manually_grantable: v.boolean(),
          multiple_grant: v.boolean(),
          name: v.string(),
          query: v.nullable(v.string()),
          show_posts: v.boolean(),
          slug: v.string(),
          system: v.boolean(),
          target_posts: v.boolean(),
          trigger: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminBadgesJson = os
  .route({
    method: 'POST',
    path: '/admin/badges.json',
    tags: ['Badges'],
    summary: 'Create badge',
    successDescription: 'success response',
  })
  .input(
    v.strictObject({
      badge_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.'),
      ),
      name: v.pipe(v.string(), v.description('The name for the new badge.')),
    }),
  )
  .output(
    v.strictObject({
      badge: v.strictObject({
        allow_title: v.boolean(),
        auto_revoke: v.boolean(),
        badge_grouping_id: v.pipe(v.number(), v.integer()),
        badge_type_id: v.pipe(v.number(), v.integer()),
        description: v.string(),
        enabled: v.boolean(),
        grant_count: v.pipe(v.number(), v.integer()),
        icon: v.string(),
        id: v.pipe(v.number(), v.integer()),
        image_url: v.nullable(v.string()),
        listable: v.boolean(),
        long_description: v.string(),
        manually_grantable: v.boolean(),
        multiple_grant: v.boolean(),
        name: v.string(),
        query: v.nullable(v.string()),
        show_posts: v.boolean(),
        slug: v.string(),
        system: v.boolean(),
        target_posts: v.boolean(),
        trigger: v.nullable(v.string()),
      }),
      badge_types: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort_order: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminBadgesIdJson = os
  .route({
    method: 'PUT',
    path: '/admin/badges/{id}.json',
    tags: ['Badges'],
    summary: 'Update badge',
    successDescription: 'success response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      badge_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.'),
      ),
      name: v.pipe(v.string(), v.description('The name for the new badge.')),
    }),
  )
  .output(
    v.strictObject({
      badge: v.strictObject({
        allow_title: v.boolean(),
        auto_revoke: v.boolean(),
        badge_grouping_id: v.pipe(v.number(), v.integer()),
        badge_type_id: v.pipe(v.number(), v.integer()),
        description: v.string(),
        enabled: v.boolean(),
        grant_count: v.pipe(v.number(), v.integer()),
        icon: v.string(),
        id: v.pipe(v.number(), v.integer()),
        image_url: v.nullable(v.string()),
        listable: v.boolean(),
        long_description: v.string(),
        manually_grantable: v.boolean(),
        multiple_grant: v.boolean(),
        name: v.string(),
        query: v.nullable(v.string()),
        show_posts: v.boolean(),
        slug: v.string(),
        system: v.boolean(),
        target_posts: v.boolean(),
        trigger: v.nullable(v.string()),
      }),
      badge_types: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort_order: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminBadgesIdJson = os
  .route({
    method: 'DELETE',
    path: '/admin/badges/{id}.json',
    tags: ['Badges'],
    summary: 'Delete badge',
    successDescription: 'success response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminGroupsJson = os
  .route({
    method: 'POST',
    path: '/admin/groups.json',
    tags: ['Groups'],
    summary: 'Create a group',
    successDescription: 'group created',
  })
  .input(
    v.strictObject({
      group: v.strictObject({
        automatic_membership_email_domains: v.optional(
          v.pipe(v.string(), v.description('pipe|separated')),
        ),
        bio_raw: v.optional(v.pipe(v.string(), v.description('About Group'))),
        default_notification_level: v.optional(v.pipe(v.number(), v.integer())),
        flair_bg_color: v.optional(v.string()),
        flair_icon: v.optional(v.string()),
        flair_upload_id: v.optional(v.pipe(v.number(), v.integer())),
        full_name: v.optional(v.string()),
        muted_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        name: v.string(),
        owner_usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
        primary_group: v.optional(v.boolean()),
        public_admission: v.optional(v.boolean()),
        public_exit: v.optional(v.boolean()),
        regular_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        tracking_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
        visibility_level: v.optional(v.pipe(v.number(), v.integer())),
        watching_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        watching_first_post_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    }),
  )
  .output(
    v.strictObject({
      basic_group: v.strictObject({
        allow_membership_requests: v.boolean(),
        automatic: v.boolean(),
        bio_cooked: v.nullable(v.string()),
        bio_excerpt: v.nullable(v.string()),
        bio_raw: v.nullable(v.string()),
        can_admin_group: v.boolean(),
        can_edit_group: v.optional(v.boolean()),
        can_see_members: v.boolean(),
        default_notification_level: v.pipe(v.number(), v.integer()),
        flair_bg_color: v.nullable(v.string()),
        flair_color: v.nullable(v.string()),
        flair_url: v.nullable(v.string()),
        full_name: v.nullable(v.string()),
        grant_trust_level: v.nullable(v.string()),
        has_messages: v.boolean(),
        id: v.pipe(v.number(), v.integer()),
        incoming_email: v.nullable(v.string()),
        members_visibility_level: v.pipe(v.number(), v.integer()),
        membership_request_template: v.nullable(v.string()),
        mentionable_level: v.pipe(v.number(), v.integer()),
        messageable_level: v.pipe(v.number(), v.integer()),
        name: v.string(),
        primary_group: v.boolean(),
        public_admission: v.boolean(),
        public_exit: v.boolean(),
        publish_read_state: v.boolean(),
        title: v.nullable(v.string()),
        user_count: v.pipe(v.number(), v.integer()),
        visibility_level: v.pipe(v.number(), v.integer()),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminGroupsIdJson = os
  .route({
    method: 'DELETE',
    path: '/admin/groups/{id}.json',
    tags: ['Groups'],
    summary: 'Delete a group',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersListFlagJson = os
  .route({
    method: 'GET',
    path: '/admin/users/list/{flag}.json',
    tags: ['Users', 'Admin'],
    summary: 'Get a list of users',
    successDescription: 'response',
  })
  .input(
    v.object({
      flag: v.picklist(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
      order: v.optional(
        v.picklist([
          'created',
          'last_emailed',
          'seen',
          'username',
          'email',
          'trust_level',
          'days_visited',
          'posts_read',
          'topics_viewed',
          'posts',
          'read_time',
        ]),
      ),
      asc: v.optional(v.literal('true')),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      show_emails: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(
        v.object({
          active: v.boolean(),
          admin: v.boolean(),
          avatar_template: v.string(),
          created_at: v.string(),
          created_at_age: v.nullable(v.number()),
          days_visited: v.pipe(v.number(), v.integer()),
          email: v.optional(v.string()),
          flag_level: v.pipe(v.number(), v.integer()),
          id: v.pipe(v.number(), v.integer()),
          last_emailed_age: v.nullable(v.number()),
          last_emailed_at: v.nullable(v.string()),
          last_seen_age: v.nullable(v.number()),
          last_seen_at: v.nullable(v.string()),
          manual_locked_trust_level: v.nullable(v.string()),
          moderator: v.boolean(),
          name: v.nullable(v.string()),
          post_count: v.pipe(v.number(), v.integer()),
          posts_read_count: v.pipe(v.number(), v.integer()),
          secondary_emails: v.optional(v.array(v.any())),
          staged: v.boolean(),
          time_read: v.pipe(v.number(), v.integer()),
          title: v.nullable(v.string()),
          topics_entered: v.pipe(v.number(), v.integer()),
          trust_level: v.pipe(v.number(), v.integer()),
          username: v.string(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersIdJson = os
  .route({
    method: 'GET',
    path: '/admin/users/{id}.json',
    tags: ['Users', 'Admin'],
    summary: 'Get a user by id',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.strictObject({
      active: v.boolean(),
      admin: v.boolean(),
      api_key_count: v.pipe(v.number(), v.integer()),
      approved_by: v.nullable(
        v.strictObject({
          avatar_template: v.string(),
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          username: v.string(),
        }),
      ),
      associated_accounts: v.optional(v.array(v.any())),
      avatar_template: v.string(),
      badge_count: v.pipe(v.number(), v.integer()),
      bounce_score: v.nullable(v.pipe(v.number(), v.integer())),
      can_activate: v.boolean(),
      can_be_anonymized: v.boolean(),
      can_be_deleted: v.boolean(),
      can_be_merged: v.boolean(),
      can_deactivate: v.boolean(),
      can_delete_all_posts: v.boolean(),
      can_delete_sso_record: v.boolean(),
      can_disable_second_factor: v.boolean(),
      can_grant_admin: v.boolean(),
      can_grant_moderation: v.boolean(),
      can_impersonate: v.boolean(),
      can_revoke_admin: v.boolean(),
      can_revoke_moderation: v.boolean(),
      can_send_activation_email: v.boolean(),
      can_view_action_logs: v.boolean(),
      created_at: v.string(),
      created_at_age: v.nullable(v.number()),
      days_visited: v.pipe(v.number(), v.integer()),
      external_ids: v.object({}),
      flag_level: v.pipe(v.number(), v.integer()),
      flags_given_count: v.pipe(v.number(), v.integer()),
      flags_received_count: v.pipe(v.number(), v.integer()),
      full_suspend_reason: v.nullable(v.string()),
      groups: v.array(
        v.strictObject({
          allow_membership_requests: v.boolean(),
          automatic: v.boolean(),
          bio_cooked: v.nullable(v.string()),
          bio_excerpt: v.nullable(v.string()),
          bio_raw: v.nullable(v.string()),
          can_admin_group: v.boolean(),
          can_see_members: v.boolean(),
          default_notification_level: v.pipe(v.number(), v.integer()),
          display_name: v.string(),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          full_name: v.nullable(v.string()),
          grant_trust_level: v.nullable(v.string()),
          has_messages: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          incoming_email: v.nullable(v.string()),
          members_visibility_level: v.pipe(v.number(), v.integer()),
          membership_request_template: v.nullable(v.string()),
          mentionable_level: v.pipe(v.number(), v.integer()),
          messageable_level: v.pipe(v.number(), v.integer()),
          name: v.string(),
          primary_group: v.boolean(),
          public_admission: v.boolean(),
          public_exit: v.boolean(),
          publish_read_state: v.boolean(),
          title: v.nullable(v.string()),
          user_count: v.pipe(v.number(), v.integer()),
          visibility_level: v.pipe(v.number(), v.integer()),
        }),
      ),
      id: v.pipe(v.number(), v.integer()),
      ip_address: v.string(),
      last_emailed_age: v.nullable(v.number()),
      last_emailed_at: v.nullable(v.string()),
      last_seen_age: v.nullable(v.number()),
      last_seen_at: v.nullable(v.string()),
      like_count: v.pipe(v.number(), v.integer()),
      like_given_count: v.pipe(v.number(), v.integer()),
      manual_locked_trust_level: v.nullable(v.string()),
      moderator: v.boolean(),
      name: v.nullable(v.string()),
      next_penalty: v.optional(v.string()),
      penalty_counts: v.optional(
        v.strictObject({
          silenced: v.pipe(v.number(), v.integer()),
          suspended: v.pipe(v.number(), v.integer()),
        }),
      ),
      post_count: v.pipe(v.number(), v.integer()),
      post_edits_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      posts_read_count: v.pipe(v.number(), v.integer()),
      primary_group_id: v.nullable(v.string()),
      private_topics_count: v.pipe(v.number(), v.integer()),
      registration_ip_address: v.nullable(v.string()),
      reset_bounce_score_after: v.nullable(v.string()),
      silence_reason: v.nullable(v.string()),
      silenced_by: v.nullable(v.string()),
      single_sign_on_record: v.nullable(v.string()),
      staged: v.boolean(),
      suspended_by: v.nullable(v.string()),
      time_read: v.pipe(v.number(), v.integer()),
      title: v.nullable(v.string()),
      tl3_requirements: v.optional(
        v.strictObject({
          days_visited: v.pipe(v.number(), v.integer()),
          max_flagged_by_users: v.pipe(v.number(), v.integer()),
          max_flagged_posts: v.pipe(v.number(), v.integer()),
          min_days_visited: v.pipe(v.number(), v.integer()),
          min_likes_given: v.pipe(v.number(), v.integer()),
          min_likes_received: v.pipe(v.number(), v.integer()),
          min_likes_received_days: v.pipe(v.number(), v.integer()),
          min_likes_received_users: v.pipe(v.number(), v.integer()),
          min_posts_read: v.pipe(v.number(), v.integer()),
          min_posts_read_all_time: v.pipe(v.number(), v.integer()),
          min_topics_replied_to: v.pipe(v.number(), v.integer()),
          min_topics_viewed: v.pipe(v.number(), v.integer()),
          min_topics_viewed_all_time: v.pipe(v.number(), v.integer()),
          num_flagged_by_users: v.pipe(v.number(), v.integer()),
          num_flagged_posts: v.pipe(v.number(), v.integer()),
          num_likes_given: v.pipe(v.number(), v.integer()),
          num_likes_received: v.pipe(v.number(), v.integer()),
          num_likes_received_days: v.pipe(v.number(), v.integer()),
          num_likes_received_users: v.pipe(v.number(), v.integer()),
          num_topics_replied_to: v.pipe(v.number(), v.integer()),
          on_grace_period: v.boolean(),
          penalty_counts: v.strictObject({
            silenced: v.pipe(v.number(), v.integer()),
            suspended: v.pipe(v.number(), v.integer()),
            total: v.pipe(v.number(), v.integer()),
          }),
          posts_read: v.pipe(v.number(), v.integer()),
          posts_read_all_time: v.pipe(v.number(), v.integer()),
          requirements_lost: v.boolean(),
          requirements_met: v.boolean(),
          time_period: v.pipe(v.number(), v.integer()),
          topics_viewed: v.pipe(v.number(), v.integer()),
          topics_viewed_all_time: v.pipe(v.number(), v.integer()),
          trust_level_locked: v.boolean(),
        }),
      ),
      topic_count: v.pipe(v.number(), v.integer()),
      topics_entered: v.pipe(v.number(), v.integer()),
      trust_level: v.pipe(v.number(), v.integer()),
      username: v.string(),
      warnings_received_count: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersIdJson = os
  .route({
    method: 'DELETE',
    path: '/admin/users/{id}.json',
    tags: ['Users', 'Admin'],
    summary: 'Delete a user',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      block_email: v.optional(v.boolean()),
      block_ip: v.optional(v.boolean()),
      block_urls: v.optional(v.boolean()),
      delete_posts: v.optional(v.boolean()),
    }),
  )
  .output(v.strictObject({ deleted: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersIdAnonymizeJson = os
  .route({
    method: 'PUT',
    path: '/admin/users/{id}/anonymize.json',
    tags: ['Users', 'Admin'],
    summary: 'Anonymize a user',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.strictObject({ success: v.string(), username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersIdLogOutJson = os
  .route({
    method: 'POST',
    path: '/admin/users/{id}/log_out.json',
    tags: ['Users', 'Admin'],
    summary: 'Log a user out',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersIdSilenceJson = os
  .route({
    method: 'PUT',
    path: '/admin/users/{id}/silence.json',
    tags: ['Users', 'Admin'],
    summary: 'Silence a user',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      message: v.optional(
        v.pipe(v.string(), v.description('Will send an email with this message when present')),
      ),
      post_action: v.optional(v.pipe(v.string(), v.metadata({ examples: ['delete'] }))),
      reason: v.optional(v.string()),
      silenced_till: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2022-06-01T08:00:00.000Z'] })),
      ),
    }),
  )
  .output(
    v.strictObject({
      silence: v.strictObject({
        silence_reason: v.string(),
        silenced: v.boolean(),
        silenced_at: v.string(),
        silenced_by: v.strictObject({
          avatar_template: v.string(),
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          username: v.string(),
        }),
        silenced_till: v.string(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersIdSuspendJson = os
  .route({
    method: 'PUT',
    path: '/admin/users/{id}/suspend.json',
    tags: ['Users', 'Admin'],
    summary: 'Suspend a user',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      message: v.optional(
        v.pipe(v.string(), v.description('Will send an email with this message when present')),
      ),
      post_action: v.optional(v.pipe(v.string(), v.metadata({ examples: ['delete'] }))),
      reason: v.string(),
      suspend_until: v.pipe(v.string(), v.metadata({ examples: ['2121-02-22'] })),
    }),
  )
  .output(
    v.strictObject({
      suspension: v.strictObject({
        full_suspend_reason: v.string(),
        suspend_reason: v.string(),
        suspended_at: v.string(),
        suspended_by: v.strictObject({
          avatar_template: v.string(),
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          username: v.string(),
        }),
        suspended_till: v.string(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
