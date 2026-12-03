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
          size: v.pipe(v.number(), v.integer()),
          last_modified: v.string(),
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
      badges: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          description: v.string(),
          grant_count: v.pipe(v.number(), v.integer()),
          allow_title: v.boolean(),
          multiple_grant: v.boolean(),
          icon: v.string(),
          image_url: v.nullable(v.string()),
          listable: v.boolean(),
          enabled: v.boolean(),
          badge_grouping_id: v.pipe(v.number(), v.integer()),
          system: v.boolean(),
          long_description: v.string(),
          slug: v.string(),
          manually_grantable: v.boolean(),
          query: v.nullable(v.string()),
          trigger: v.nullable(v.pipe(v.number(), v.integer())),
          target_posts: v.boolean(),
          auto_revoke: v.boolean(),
          show_posts: v.boolean(),
          i18n_name: v.optional(v.nullable(v.string())),
          image_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
          badge_type_id: v.pipe(v.number(), v.integer()),
          show_in_post_header: v.boolean(),
        }),
      ),
      badge_types: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort_order: v.pipe(v.number(), v.integer()),
        }),
      ),
      badge_groupings: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          description: v.nullable(v.string()),
          position: v.pipe(v.number(), v.integer()),
          system: v.boolean(),
        }),
      ),
      admin_badges: v.strictObject({
        protected_system_fields: v.array(v.any()),
        triggers: v.strictObject({
          user_change: v.pipe(v.number(), v.integer()),
          none: v.pipe(v.number(), v.integer()),
          post_revision: v.pipe(v.number(), v.integer()),
          trust_level_change: v.pipe(v.number(), v.integer()),
          post_action: v.pipe(v.number(), v.integer()),
        }),
        badge_ids: v.array(v.any()),
        badge_grouping_ids: v.array(v.any()),
        badge_type_ids: v.array(v.any()),
      }),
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
      name: v.pipe(v.string(), v.description('The name for the new badge.')),
      badge_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.'),
      ),
    }),
  )
  .output(
    v.strictObject({
      badge_types: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort_order: v.pipe(v.number(), v.integer()),
        }),
      ),
      badge: v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        description: v.string(),
        grant_count: v.pipe(v.number(), v.integer()),
        allow_title: v.boolean(),
        multiple_grant: v.boolean(),
        icon: v.string(),
        image_url: v.nullable(v.string()),
        image_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
        listable: v.boolean(),
        enabled: v.boolean(),
        badge_grouping_id: v.pipe(v.number(), v.integer()),
        system: v.boolean(),
        long_description: v.string(),
        slug: v.string(),
        manually_grantable: v.boolean(),
        query: v.nullable(v.string()),
        trigger: v.nullable(v.string()),
        target_posts: v.boolean(),
        auto_revoke: v.boolean(),
        show_posts: v.boolean(),
        badge_type_id: v.pipe(v.number(), v.integer()),
        show_in_post_header: v.boolean(),
      }),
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
      name: v.pipe(v.string(), v.description('The name for the new badge.')),
      badge_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.'),
      ),
    }),
  )
  .output(
    v.strictObject({
      badge_types: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          sort_order: v.pipe(v.number(), v.integer()),
        }),
      ),
      badge: v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        description: v.string(),
        grant_count: v.pipe(v.number(), v.integer()),
        allow_title: v.boolean(),
        multiple_grant: v.boolean(),
        icon: v.string(),
        image_url: v.nullable(v.string()),
        image_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
        listable: v.boolean(),
        enabled: v.boolean(),
        badge_grouping_id: v.pipe(v.number(), v.integer()),
        system: v.boolean(),
        long_description: v.string(),
        slug: v.string(),
        manually_grantable: v.boolean(),
        query: v.nullable(v.string()),
        trigger: v.nullable(v.string()),
        target_posts: v.boolean(),
        auto_revoke: v.boolean(),
        show_posts: v.boolean(),
        badge_type_id: v.pipe(v.number(), v.integer()),
        show_in_post_header: v.boolean(),
      }),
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
        name: v.string(),
        full_name: v.optional(v.string()),
        bio_raw: v.optional(v.pipe(v.string(), v.description('About Group'))),
        usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
        owner_usernames: v.optional(v.pipe(v.string(), v.description('comma,separated'))),
        automatic_membership_email_domains: v.optional(
          v.pipe(v.string(), v.description('pipe|separated')),
        ),
        visibility_level: v.optional(v.pipe(v.number(), v.integer())),
        primary_group: v.optional(v.boolean()),
        flair_icon: v.optional(v.string()),
        flair_upload_id: v.optional(v.pipe(v.number(), v.integer())),
        flair_bg_color: v.optional(v.string()),
        public_admission: v.optional(v.boolean()),
        public_exit: v.optional(v.boolean()),
        default_notification_level: v.optional(v.pipe(v.number(), v.integer())),
        muted_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        regular_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        watching_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        tracking_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        watching_first_post_category_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    }),
  )
  .output(
    v.strictObject({
      basic_group: v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        automatic: v.boolean(),
        name: v.string(),
        user_count: v.pipe(v.number(), v.integer()),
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
        members_visibility_level: v.pipe(v.number(), v.integer()),
        can_see_members: v.boolean(),
        can_admin_group: v.boolean(),
        can_edit_group: v.optional(v.boolean()),
        publish_read_state: v.boolean(),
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
      id: v.pipe(v.number(), v.integer()),
      username: v.string(),
      name: v.nullable(v.string()),
      avatar_template: v.string(),
      active: v.boolean(),
      admin: v.boolean(),
      interactive_bot: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the bot is interactive. Only present for\nbot users.'),
        ),
      ),
      moderator: v.boolean(),
      last_seen_at: v.nullable(v.string()),
      last_emailed_at: v.nullable(v.string()),
      created_at: v.string(),
      last_seen_age: v.nullable(v.number()),
      last_emailed_age: v.nullable(v.number()),
      created_at_age: v.nullable(v.number()),
      trust_level: v.pipe(v.number(), v.integer()),
      manual_locked_trust_level: v.nullable(v.string()),
      title: v.nullable(v.string()),
      time_read: v.pipe(v.number(), v.integer()),
      staged: v.boolean(),
      days_visited: v.pipe(v.number(), v.integer()),
      posts_read_count: v.pipe(v.number(), v.integer()),
      topics_entered: v.pipe(v.number(), v.integer()),
      post_count: v.pipe(v.number(), v.integer()),
      associated_accounts: v.optional(v.array(v.any())),
      can_send_activation_email: v.boolean(),
      can_activate: v.boolean(),
      can_deactivate: v.boolean(),
      can_change_trust_level: v.optional(v.boolean()),
      ip_address: v.string(),
      registration_ip_address: v.nullable(v.string()),
      can_grant_admin: v.boolean(),
      can_revoke_admin: v.boolean(),
      can_grant_moderation: v.boolean(),
      can_revoke_moderation: v.boolean(),
      can_impersonate: v.boolean(),
      like_count: v.pipe(v.number(), v.integer()),
      like_given_count: v.pipe(v.number(), v.integer()),
      topic_count: v.pipe(v.number(), v.integer()),
      flags_given_count: v.pipe(v.number(), v.integer()),
      flags_received_count: v.pipe(v.number(), v.integer()),
      private_topics_count: v.pipe(v.number(), v.integer()),
      can_delete_all_posts: v.boolean(),
      can_be_deleted: v.optional(v.boolean()),
      can_be_anonymized: v.boolean(),
      can_be_merged: v.boolean(),
      full_suspend_reason: v.nullable(v.string()),
      latest_export: v.optional(v.nullable(v.object({}))),
      full_silence_reason: v.optional(v.nullable(v.string())),
      silence_reason: v.optional(v.nullable(v.string())),
      post_edits_count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
      badge_count: v.pipe(v.number(), v.integer()),
      warnings_received_count: v.pipe(v.number(), v.integer()),
      bounce_score: v.nullable(v.pipe(v.number(), v.integer())),
      reset_bounce_score_after: v.nullable(v.string()),
      can_view_action_logs: v.boolean(),
      can_disable_second_factor: v.boolean(),
      can_delete_sso_record: v.boolean(),
      api_key_count: v.pipe(v.number(), v.integer()),
      similar_users_count: v.optional(v.pipe(v.number(), v.integer())),
      single_sign_on_record: v.nullable(v.string()),
      approved_by: v.nullable(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          avatar_template: v.string(),
        }),
      ),
      suspended_by: v.nullable(v.string()),
      silenced_by: v.nullable(v.string()),
      penalty_counts: v.optional(
        v.strictObject({
          silenced: v.pipe(v.number(), v.integer()),
          suspended: v.pipe(v.number(), v.integer()),
        }),
      ),
      next_penalty: v.optional(v.string()),
      tl3_requirements: v.optional(
        v.strictObject({
          time_period: v.pipe(v.number(), v.integer()),
          requirements_met: v.boolean(),
          requirements_lost: v.boolean(),
          trust_level_locked: v.boolean(),
          on_grace_period: v.boolean(),
          days_visited: v.pipe(v.number(), v.integer()),
          min_days_visited: v.pipe(v.number(), v.integer()),
          num_topics_replied_to: v.pipe(v.number(), v.integer()),
          min_topics_replied_to: v.pipe(v.number(), v.integer()),
          topics_viewed: v.pipe(v.number(), v.integer()),
          min_topics_viewed: v.pipe(v.number(), v.integer()),
          posts_read: v.pipe(v.number(), v.integer()),
          min_posts_read: v.pipe(v.number(), v.integer()),
          topics_viewed_all_time: v.pipe(v.number(), v.integer()),
          min_topics_viewed_all_time: v.pipe(v.number(), v.integer()),
          posts_read_all_time: v.pipe(v.number(), v.integer()),
          min_posts_read_all_time: v.pipe(v.number(), v.integer()),
          num_flagged_posts: v.pipe(v.number(), v.integer()),
          max_flagged_posts: v.pipe(v.number(), v.integer()),
          num_flagged_by_users: v.pipe(v.number(), v.integer()),
          max_flagged_by_users: v.pipe(v.number(), v.integer()),
          num_likes_given: v.pipe(v.number(), v.integer()),
          min_likes_given: v.pipe(v.number(), v.integer()),
          num_likes_received: v.pipe(v.number(), v.integer()),
          min_likes_received: v.pipe(v.number(), v.integer()),
          num_likes_received_days: v.pipe(v.number(), v.integer()),
          min_likes_received_days: v.pipe(v.number(), v.integer()),
          num_likes_received_users: v.pipe(v.number(), v.integer()),
          min_likes_received_users: v.pipe(v.number(), v.integer()),
          penalty_counts: v.strictObject({
            silenced: v.pipe(v.number(), v.integer()),
            suspended: v.pipe(v.number(), v.integer()),
            total: v.pipe(v.number(), v.integer()),
          }),
        }),
      ),
      groups: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          automatic: v.boolean(),
          name: v.string(),
          display_name: v.string(),
          user_count: v.pipe(v.number(), v.integer()),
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
          flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          bio_raw: v.nullable(v.string()),
          bio_cooked: v.nullable(v.string()),
          bio_excerpt: v.nullable(v.string()),
          public_admission: v.boolean(),
          public_exit: v.boolean(),
          allow_membership_requests: v.boolean(),
          full_name: v.nullable(v.string()),
          default_notification_level: v.pipe(v.number(), v.integer()),
          membership_request_template: v.nullable(v.string()),
          members_visibility_level: v.pipe(v.number(), v.integer()),
          can_see_members: v.boolean(),
          can_admin_group: v.boolean(),
          publish_read_state: v.boolean(),
        }),
      ),
      external_ids: v.object({}),
      include_ip: v.boolean(),
      upcoming_changes_stats: v.optional(
        v.array(
          v.strictObject({
            name: v.string(),
            humanized_name: v.string(),
            description: v.string(),
            enabled: v.boolean(),
            specific_groups: v.array(v.string()),
            reason: v.picklist([
              'enabled_for_everyone',
              'enabled_for_no_one',
              'in_specific_groups',
              'not_in_specific_groups',
            ]),
          }),
        ),
      ),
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
      delete_posts: v.optional(v.boolean()),
      block_email: v.optional(v.boolean()),
      block_urls: v.optional(v.boolean()),
      block_ip: v.optional(v.boolean()),
    }),
  )
  .output(v.strictObject({ deleted: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersIdActivateJson = os
  .route({
    method: 'PUT',
    path: '/admin/users/{id}/activate.json',
    tags: ['Users', 'Admin'],
    summary: 'Activate a user',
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

export const putAdminUsersIdDeactivateJson = os
  .route({
    method: 'PUT',
    path: '/admin/users/{id}/deactivate.json',
    tags: ['Users', 'Admin'],
    summary: 'Deactivate a user',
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
      suspend_until: v.pipe(v.string(), v.metadata({ examples: ['2121-02-22'] })),
      reason: v.string(),
      message: v.optional(
        v.pipe(v.string(), v.description('Will send an email with this message when present')),
      ),
      post_action: v.optional(v.pipe(v.string(), v.metadata({ examples: ['delete'] }))),
    }),
  )
  .output(
    v.strictObject({
      suspension: v.strictObject({
        suspend_reason: v.string(),
        full_suspend_reason: v.string(),
        suspended_till: v.string(),
        suspended_at: v.string(),
        suspended_by: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          avatar_template: v.string(),
        }),
      }),
    }),
  )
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
      silenced_till: v.pipe(v.string(), v.metadata({ examples: ['2022-06-01T08:00:00.000Z'] })),
      reason: v.string(),
      message: v.optional(
        v.pipe(v.string(), v.description('Will send an email with this message when present')),
      ),
      post_action: v.optional(v.pipe(v.string(), v.metadata({ examples: ['delete'] }))),
    }),
  )
  .output(
    v.strictObject({
      silence: v.strictObject({
        silenced: v.boolean(),
        silence_reason: v.string(),
        full_silence_reason: v.string(),
        silenced_till: v.string(),
        silenced_at: v.string(),
        silenced_by: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          avatar_template: v.string(),
        }),
      }),
    }),
  )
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

export const postAdminUsersIdMergeJson = os
  .route({
    method: 'POST',
    path: '/admin/users/{id}/merge.json',
    tags: ['Users', 'Admin'],
    summary: 'Merge a user',
    description:
      'Merge a user into another user. Requires admin permissions. The\nsource user cannot be a staff member. The merge runs in the background and\ndeletes the source user when complete.',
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
      target_username: v.pipe(v.string(), v.description('Username of the user to merge into')),
    }),
  )
  .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))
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

export const getAdminUsersJson = os
  .route({
    method: 'GET',
    path: '/admin/users.json',
    tags: ['Users', 'Admin'],
    summary: 'List users',
    successDescription: 'users response',
  })
  .input(
    v.object({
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
      stats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      email: v.optional(v.string()),
      ip: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.nullable(v.string()),
          avatar_template: v.string(),
          email: v.optional(v.string()),
          secondary_emails: v.optional(v.array(v.any())),
          active: v.boolean(),
          admin: v.boolean(),
          moderator: v.boolean(),
          last_seen_at: v.nullable(v.string()),
          last_emailed_at: v.nullable(v.string()),
          created_at: v.string(),
          last_seen_age: v.nullable(v.number()),
          last_emailed_age: v.nullable(v.number()),
          created_at_age: v.nullable(v.number()),
          trust_level: v.pipe(v.number(), v.integer()),
          manual_locked_trust_level: v.nullable(v.string()),
          title: v.nullable(v.string()),
          time_read: v.pipe(v.number(), v.integer()),
          staged: v.boolean(),
          days_visited: v.pipe(v.number(), v.integer()),
          posts_read_count: v.pipe(v.number(), v.integer()),
          topics_entered: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersListFlagJson = os
  .route({
    method: 'GET',
    path: '/admin/users/list/{flag}.json',
    tags: ['Users', 'Admin'],
    summary: 'List users by flag',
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
      stats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      email: v.optional(v.string()),
      ip: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.nullable(v.string()),
          avatar_template: v.string(),
          email: v.optional(v.string()),
          secondary_emails: v.optional(v.array(v.any())),
          active: v.boolean(),
          admin: v.boolean(),
          moderator: v.boolean(),
          last_seen_at: v.nullable(v.string()),
          last_emailed_at: v.nullable(v.string()),
          created_at: v.string(),
          last_seen_age: v.nullable(v.number()),
          last_emailed_age: v.nullable(v.number()),
          created_at_age: v.nullable(v.number()),
          trust_level: v.pipe(v.number(), v.integer()),
          manual_locked_trust_level: v.nullable(v.string()),
          title: v.nullable(v.string()),
          time_read: v.pipe(v.number(), v.integer()),
          staged: v.boolean(),
          days_visited: v.pipe(v.number(), v.integer()),
          posts_read_count: v.pipe(v.number(), v.integer()),
          topics_entered: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
