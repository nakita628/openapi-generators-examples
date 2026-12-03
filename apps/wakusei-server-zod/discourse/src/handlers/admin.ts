import { os } from '@orpc/server'
import * as z from 'zod'

export const getAdminBackupsJson = os
  .route({
    method: 'GET',
    path: '/admin/backups.json',
    tags: ['Backups'],
    summary: 'List backups',
    successDescription: 'success response',
  })
  .output(
    z
      .array(z.object({ filename: z.string(), size: z.int(), last_modified: z.string() }))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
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
  .input(z.strictObject({ with_uploads: z.boolean() }))
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminBackupsFilename = os
  .route({
    method: 'GET',
    path: '/admin/backups/{filename}',
    tags: ['Backups'],
    summary: 'Download backup',
    successDescription: 'success response',
  })
  .input(z.object({ filename: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminBackupsFilename = os
  .route({
    method: 'PUT',
    path: '/admin/backups/{filename}',
    tags: ['Backups'],
    summary: 'Send download backup email',
    successDescription: 'success response',
  })
  .input(z.object({ filename: z.string() }))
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
    z.strictObject({
      badges: z.array(
        z.strictObject({
          id: z.int(),
          name: z.string(),
          description: z.string(),
          grant_count: z.int(),
          allow_title: z.boolean(),
          multiple_grant: z.boolean(),
          icon: z.string(),
          image_url: z.string().nullable(),
          listable: z.boolean(),
          enabled: z.boolean(),
          badge_grouping_id: z.int(),
          system: z.boolean(),
          long_description: z.string(),
          slug: z.string(),
          manually_grantable: z.boolean(),
          query: z.string().nullable(),
          trigger: z.int().nullable(),
          target_posts: z.boolean(),
          auto_revoke: z.boolean(),
          show_posts: z.boolean(),
          i18n_name: z.string().nullable().exactOptional(),
          image_upload_id: z.int().nullable(),
          badge_type_id: z.int(),
          show_in_post_header: z.boolean(),
        }),
      ),
      badge_types: z.array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() })),
      badge_groupings: z.array(
        z.strictObject({
          id: z.int(),
          name: z.string(),
          description: z.string().nullable(),
          position: z.int(),
          system: z.boolean(),
        }),
      ),
      admin_badges: z.strictObject({
        protected_system_fields: z.array(z.any()),
        triggers: z.strictObject({
          user_change: z.int(),
          none: z.int(),
          post_revision: z.int(),
          trust_level_change: z.int(),
          post_action: z.int(),
        }),
        badge_ids: z.array(z.any()),
        badge_grouping_ids: z.array(z.any()),
        badge_type_ids: z.array(z.any()),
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
    z.strictObject({
      name: z.string().meta({ description: 'The name for the new badge.' }),
      badge_type_id: z
        .int()
        .meta({
          description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        }),
    }),
  )
  .output(
    z.strictObject({
      badge_types: z.array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() })),
      badge: z.strictObject({
        id: z.int(),
        name: z.string(),
        description: z.string(),
        grant_count: z.int(),
        allow_title: z.boolean(),
        multiple_grant: z.boolean(),
        icon: z.string(),
        image_url: z.string().nullable(),
        image_upload_id: z.int().nullable(),
        listable: z.boolean(),
        enabled: z.boolean(),
        badge_grouping_id: z.int(),
        system: z.boolean(),
        long_description: z.string(),
        slug: z.string(),
        manually_grantable: z.boolean(),
        query: z.string().nullable(),
        trigger: z.string().nullable(),
        target_posts: z.boolean(),
        auto_revoke: z.boolean(),
        show_posts: z.boolean(),
        badge_type_id: z.int(),
        show_in_post_header: z.boolean(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().meta({ description: 'The name for the new badge.' }),
      badge_type_id: z
        .int()
        .meta({
          description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        }),
    }),
  )
  .output(
    z.strictObject({
      badge_types: z.array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() })),
      badge: z.strictObject({
        id: z.int(),
        name: z.string(),
        description: z.string(),
        grant_count: z.int(),
        allow_title: z.boolean(),
        multiple_grant: z.boolean(),
        icon: z.string(),
        image_url: z.string().nullable(),
        image_upload_id: z.int().nullable(),
        listable: z.boolean(),
        enabled: z.boolean(),
        badge_grouping_id: z.int(),
        system: z.boolean(),
        long_description: z.string(),
        slug: z.string(),
        manually_grantable: z.boolean(),
        query: z.string().nullable(),
        trigger: z.string().nullable(),
        target_posts: z.boolean(),
        auto_revoke: z.boolean(),
        show_posts: z.boolean(),
        badge_type_id: z.int(),
        show_in_post_header: z.boolean(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.strictObject({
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
  .output(
    z.strictObject({
      basic_group: z.strictObject({
        id: z.int(),
        automatic: z.boolean(),
        name: z.string(),
        user_count: z.int(),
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
        members_visibility_level: z.int(),
        can_see_members: z.boolean(),
        can_admin_group: z.boolean(),
        can_edit_group: z.boolean().exactOptional(),
        publish_read_state: z.boolean(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.strictObject({
      id: z.int(),
      username: z.string(),
      name: z.string().nullable(),
      avatar_template: z.string(),
      active: z.boolean(),
      admin: z.boolean(),
      interactive_bot: z
        .boolean()
        .meta({ description: 'Whether the bot is interactive. Only present for\nbot users.' })
        .exactOptional(),
      moderator: z.boolean(),
      last_seen_at: z.string().nullable(),
      last_emailed_at: z.string().nullable(),
      created_at: z.string(),
      last_seen_age: z.number().nullable(),
      last_emailed_age: z.number().nullable(),
      created_at_age: z.number().nullable(),
      trust_level: z.int(),
      manual_locked_trust_level: z.string().nullable(),
      title: z.string().nullable(),
      time_read: z.int(),
      staged: z.boolean(),
      days_visited: z.int(),
      posts_read_count: z.int(),
      topics_entered: z.int(),
      post_count: z.int(),
      associated_accounts: z.array(z.any()).exactOptional(),
      can_send_activation_email: z.boolean(),
      can_activate: z.boolean(),
      can_deactivate: z.boolean(),
      can_change_trust_level: z.boolean().exactOptional(),
      ip_address: z.string(),
      registration_ip_address: z.string().nullable(),
      can_grant_admin: z.boolean(),
      can_revoke_admin: z.boolean(),
      can_grant_moderation: z.boolean(),
      can_revoke_moderation: z.boolean(),
      can_impersonate: z.boolean(),
      like_count: z.int(),
      like_given_count: z.int(),
      topic_count: z.int(),
      flags_given_count: z.int(),
      flags_received_count: z.int(),
      private_topics_count: z.int(),
      can_delete_all_posts: z.boolean(),
      can_be_deleted: z.boolean().exactOptional(),
      can_be_anonymized: z.boolean(),
      can_be_merged: z.boolean(),
      full_suspend_reason: z.string().nullable(),
      latest_export: z.object({}).nullable().exactOptional(),
      full_silence_reason: z.string().nullable().exactOptional(),
      silence_reason: z.string().nullable().exactOptional(),
      post_edits_count: z.int().nullable().exactOptional(),
      primary_group_id: z.int().nullable(),
      badge_count: z.int(),
      warnings_received_count: z.int(),
      bounce_score: z.int().nullable(),
      reset_bounce_score_after: z.string().nullable(),
      can_view_action_logs: z.boolean(),
      can_disable_second_factor: z.boolean(),
      can_delete_sso_record: z.boolean(),
      api_key_count: z.int(),
      similar_users_count: z.int().exactOptional(),
      single_sign_on_record: z.string().nullable(),
      approved_by: z
        .strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string(),
          avatar_template: z.string(),
        })
        .nullable(),
      suspended_by: z.string().nullable(),
      silenced_by: z.string().nullable(),
      penalty_counts: z.strictObject({ silenced: z.int(), suspended: z.int() }).exactOptional(),
      next_penalty: z.string().exactOptional(),
      tl3_requirements: z
        .strictObject({
          time_period: z.int(),
          requirements_met: z.boolean(),
          requirements_lost: z.boolean(),
          trust_level_locked: z.boolean(),
          on_grace_period: z.boolean(),
          days_visited: z.int(),
          min_days_visited: z.int(),
          num_topics_replied_to: z.int(),
          min_topics_replied_to: z.int(),
          topics_viewed: z.int(),
          min_topics_viewed: z.int(),
          posts_read: z.int(),
          min_posts_read: z.int(),
          topics_viewed_all_time: z.int(),
          min_topics_viewed_all_time: z.int(),
          posts_read_all_time: z.int(),
          min_posts_read_all_time: z.int(),
          num_flagged_posts: z.int(),
          max_flagged_posts: z.int(),
          num_flagged_by_users: z.int(),
          max_flagged_by_users: z.int(),
          num_likes_given: z.int(),
          min_likes_given: z.int(),
          num_likes_received: z.int(),
          min_likes_received: z.int(),
          num_likes_received_days: z.int(),
          min_likes_received_days: z.int(),
          num_likes_received_users: z.int(),
          min_likes_received_users: z.int(),
          penalty_counts: z.strictObject({ silenced: z.int(), suspended: z.int(), total: z.int() }),
        })
        .exactOptional(),
      groups: z.array(
        z.strictObject({
          id: z.int(),
          automatic: z.boolean(),
          name: z.string(),
          display_name: z.string(),
          user_count: z.int(),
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
          flair_group_id: z.int().nullable().exactOptional(),
          bio_raw: z.string().nullable(),
          bio_cooked: z.string().nullable(),
          bio_excerpt: z.string().nullable(),
          public_admission: z.boolean(),
          public_exit: z.boolean(),
          allow_membership_requests: z.boolean(),
          full_name: z.string().nullable(),
          default_notification_level: z.int(),
          membership_request_template: z.string().nullable(),
          members_visibility_level: z.int(),
          can_see_members: z.boolean(),
          can_admin_group: z.boolean(),
          publish_read_state: z.boolean(),
        }),
      ),
      external_ids: z.object({}),
      include_ip: z.boolean(),
      upcoming_changes_stats: z
        .array(
          z.strictObject({
            name: z.string(),
            humanized_name: z.string(),
            description: z.string(),
            enabled: z.boolean(),
            specific_groups: z.array(z.string()),
            reason: z.enum([
              'enabled_for_everyone',
              'enabled_for_no_one',
              'in_specific_groups',
              'not_in_specific_groups',
            ]),
          }),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      delete_posts: z.boolean().exactOptional(),
      block_email: z.boolean().exactOptional(),
      block_urls: z.boolean().exactOptional(),
      block_ip: z.boolean().exactOptional(),
    }),
  )
  .output(z.strictObject({ deleted: z.boolean() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      suspend_until: z.string().meta({ examples: ['2121-02-22'] }),
      reason: z.string(),
      message: z
        .string()
        .meta({ description: 'Will send an email with this message when present' })
        .exactOptional(),
      post_action: z
        .string()
        .meta({ examples: ['delete'] })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      suspension: z.strictObject({
        suspend_reason: z.string(),
        full_suspend_reason: z.string(),
        suspended_till: z.string(),
        suspended_at: z.string(),
        suspended_by: z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string(),
          avatar_template: z.string(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      silenced_till: z.string().meta({ examples: ['2022-06-01T08:00:00.000Z'] }),
      reason: z.string(),
      message: z
        .string()
        .meta({ description: 'Will send an email with this message when present' })
        .exactOptional(),
      post_action: z
        .string()
        .meta({ examples: ['delete'] })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      silence: z.strictObject({
        silenced: z.boolean(),
        silence_reason: z.string(),
        full_silence_reason: z.string(),
        silenced_till: z.string(),
        silenced_at: z.string(),
        silenced_by: z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string(),
          avatar_template: z.string(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.strictObject({ success: z.string(), username: z.string() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      target_username: z.string().meta({ description: 'Username of the user to merge into' }),
    }),
  )
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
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
    z.object({
      order: z
        .enum([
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
        ])
        .exactOptional(),
      asc: z.literal('true').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      show_emails: z.stringbool().exactOptional(),
      stats: z.stringbool().exactOptional(),
      email: z.string().exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          id: z.int(),
          username: z.string(),
          name: z.string().nullable(),
          avatar_template: z.string(),
          email: z.string().exactOptional(),
          secondary_emails: z.array(z.any()).exactOptional(),
          active: z.boolean(),
          admin: z.boolean(),
          moderator: z.boolean(),
          last_seen_at: z.string().nullable(),
          last_emailed_at: z.string().nullable(),
          created_at: z.string(),
          last_seen_age: z.number().nullable(),
          last_emailed_age: z.number().nullable(),
          created_at_age: z.number().nullable(),
          trust_level: z.int(),
          manual_locked_trust_level: z.string().nullable(),
          title: z.string().nullable(),
          time_read: z.int(),
          staged: z.boolean(),
          days_visited: z.int(),
          posts_read_count: z.int(),
          topics_entered: z.int(),
          post_count: z.int(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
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
    z.object({
      flag: z.enum(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
      order: z
        .enum([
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
        ])
        .exactOptional(),
      asc: z.literal('true').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      show_emails: z.stringbool().exactOptional(),
      stats: z.stringbool().exactOptional(),
      email: z.string().exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          id: z.int(),
          username: z.string(),
          name: z.string().nullable(),
          avatar_template: z.string(),
          email: z.string().exactOptional(),
          secondary_emails: z.array(z.any()).exactOptional(),
          active: z.boolean(),
          admin: z.boolean(),
          moderator: z.boolean(),
          last_seen_at: z.string().nullable(),
          last_emailed_at: z.string().nullable(),
          created_at: z.string(),
          last_seen_age: z.number().nullable(),
          last_emailed_age: z.number().nullable(),
          created_at_age: z.number().nullable(),
          trust_level: z.int(),
          manual_locked_trust_level: z.string().nullable(),
          title: z.string().nullable(),
          time_read: z.int(),
          staged: z.boolean(),
          days_visited: z.int(),
          posts_read_count: z.int(),
          topics_entered: z.int(),
          post_count: z.int(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
