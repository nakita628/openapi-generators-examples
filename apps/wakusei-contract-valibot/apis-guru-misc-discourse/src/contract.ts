import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAdminBackupsJson: oc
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
    ),
  postAdminBackupsJson: oc
    .route({
      method: 'POST',
      path: '/admin/backups.json',
      tags: ['Backups'],
      summary: 'Create backup',
      successDescription: 'success response',
    })
    .input(v.strictObject({ with_uploads: v.boolean() }))
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  getAdminBackupsFilename: oc
    .route({
      method: 'GET',
      path: '/admin/backups/{filename}',
      tags: ['Backups'],
      summary: 'Download backup',
      successDescription: 'success response',
    })
    .input(v.object({ filename: v.string(), token: v.string() })),
  putAdminBackupsFilename: oc
    .route({
      method: 'PUT',
      path: '/admin/backups/{filename}',
      tags: ['Backups'],
      summary: 'Send download backup email',
      successDescription: 'success response',
    })
    .input(v.object({ filename: v.string() })),
  getAdminBadgesJson: oc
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
    ),
  postAdminBadgesJson: oc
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
    ),
  putAdminBadgesIdJson: oc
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
    ),
  deleteAdminBadgesIdJson: oc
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
    ),
  postAdminGroupsJson: oc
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
    ),
  deleteAdminGroupsIdJson: oc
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
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  getAdminUsersListFlagJson: oc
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
    ),
  getAdminUsersIdJson: oc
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
    ),
  deleteAdminUsersIdJson: oc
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
    .output(v.strictObject({ deleted: v.boolean() })),
  putAdminUsersIdAnonymizeJson: oc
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
    .output(v.strictObject({ success: v.string(), username: v.string() })),
  postAdminUsersIdLogOutJson: oc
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
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  putAdminUsersIdSilenceJson: oc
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
    ),
  putAdminUsersIdSuspendJson: oc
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
    ),
  getCIdShowJson: oc
    .route({
      method: 'GET',
      path: '/c/{id}/show.json',
      tags: ['Categories'],
      summary: 'Show category',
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
        category: v.strictObject({
          all_topics_wiki: v.boolean(),
          allow_badges: v.boolean(),
          allow_global_tags: v.optional(v.boolean()),
          allow_unlimited_owner_edits_on_first_post: v.boolean(),
          allowed_tag_groups: v.optional(v.array(v.any())),
          allowed_tags: v.optional(v.array(v.any())),
          auto_close_based_on_last_post: v.boolean(),
          auto_close_hours: v.nullable(v.string()),
          available_groups: v.array(v.any()),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          color: v.string(),
          custom_fields: v.partial(v.strictObject({})),
          default_list_filter: v.string(),
          default_slow_mode_seconds: v.nullable(v.string()),
          default_top_period: v.string(),
          default_view: v.nullable(v.string()),
          description: v.nullable(v.string()),
          description_excerpt: v.nullable(v.string()),
          description_text: v.nullable(v.string()),
          email_in: v.nullable(v.string()),
          email_in_allow_strangers: v.boolean(),
          form_template_ids: v.optional(v.array(v.any())),
          group_permissions: v.array(
            v.strictObject({
              group_name: v.string(),
              permission_type: v.pipe(v.number(), v.integer()),
            }),
          ),
          has_children: v.nullable(v.string()),
          id: v.pipe(v.number(), v.integer()),
          mailinglist_mirror: v.boolean(),
          minimum_required_tags: v.pipe(v.number(), v.integer()),
          name: v.string(),
          navigate_to_first_post_after_read: v.boolean(),
          notification_level: v.pipe(v.number(), v.integer()),
          num_featured_topics: v.pipe(v.number(), v.integer()),
          permission: v.nullable(v.pipe(v.number(), v.integer())),
          position: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
          read_only_banner: v.nullable(v.string()),
          read_restricted: v.boolean(),
          required_tag_groups: v.array(
            v.strictObject({ min_count: v.pipe(v.number(), v.integer()), name: v.string() }),
          ),
          search_priority: v.pipe(v.number(), v.integer()),
          show_subcategory_list: v.boolean(),
          slug: v.string(),
          sort_ascending: v.nullable(v.string()),
          sort_order: v.nullable(v.string()),
          subcategory_list_style: v.string(),
          text_color: v.string(),
          topic_count: v.pipe(v.number(), v.integer()),
          topic_featured_link_allowed: v.boolean(),
          topic_template: v.nullable(v.string()),
          topic_url: v.nullable(v.string()),
          uploaded_background: v.nullable(v.string()),
          uploaded_logo: v.nullable(v.string()),
          uploaded_logo_dark: v.nullable(v.string()),
        }),
      }),
    ),
  getCSlugIdJson: oc
    .route({
      method: 'GET',
      path: '/c/{slug}/{id}.json',
      tags: ['Categories'],
      summary: 'List topics',
      successDescription: 'success response',
    })
    .input(
      v.object({
        slug: v.string(),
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
        primary_groups: v.optional(v.array(v.any())),
        topic_list: v.strictObject({
          can_create_topic: v.boolean(),
          per_page: v.pipe(v.number(), v.integer()),
          top_tags: v.optional(v.array(v.any())),
          topics: v.array(
            v.strictObject({
              archetype: v.string(),
              archived: v.boolean(),
              bookmarked: v.nullable(v.string()),
              bumped: v.boolean(),
              bumped_at: v.string(),
              category_id: v.pipe(v.number(), v.integer()),
              closed: v.boolean(),
              created_at: v.string(),
              excerpt: v.string(),
              fancy_title: v.string(),
              featured_link: v.nullable(v.string()),
              has_summary: v.boolean(),
              highest_post_number: v.pipe(v.number(), v.integer()),
              id: v.pipe(v.number(), v.integer()),
              image_url: v.nullable(v.string()),
              last_posted_at: v.string(),
              last_poster_username: v.string(),
              like_count: v.pipe(v.number(), v.integer()),
              liked: v.nullable(v.string()),
              pinned: v.boolean(),
              pinned_globally: v.boolean(),
              posters: v.array(
                v.strictObject({
                  description: v.string(),
                  extras: v.string(),
                  primary_group_id: v.nullable(v.string()),
                  user_id: v.pipe(v.number(), v.integer()),
                }),
              ),
              posts_count: v.pipe(v.number(), v.integer()),
              reply_count: v.pipe(v.number(), v.integer()),
              slug: v.string(),
              title: v.string(),
              unpinned: v.nullable(v.string()),
              unseen: v.boolean(),
              views: v.pipe(v.number(), v.integer()),
              visible: v.boolean(),
            }),
          ),
        }),
        users: v.optional(
          v.array(
            v.strictObject({
              avatar_template: v.string(),
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              username: v.string(),
            }),
          ),
        ),
      }),
    ),
  getCategoriesJson: oc
    .route({
      method: 'GET',
      path: '/categories.json',
      tags: ['Categories'],
      summary: 'Retrieves a list of categories',
      successDescription: 'success response',
    })
    .input(
      v.object({
        include_subcategories: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.literal(true),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        category_list: v.strictObject({
          can_create_category: v.boolean(),
          can_create_topic: v.boolean(),
          categories: v.array(
            v.strictObject({
              can_edit: v.boolean(),
              color: v.string(),
              default_list_filter: v.string(),
              default_top_period: v.string(),
              default_view: v.nullable(v.string()),
              description: v.nullable(v.string()),
              description_excerpt: v.nullable(v.string()),
              description_text: v.nullable(v.string()),
              has_children: v.boolean(),
              id: v.pipe(v.number(), v.integer()),
              is_uncategorized: v.optional(v.boolean()),
              minimum_required_tags: v.pipe(v.number(), v.integer()),
              name: v.string(),
              navigate_to_first_post_after_read: v.boolean(),
              notification_level: v.pipe(v.number(), v.integer()),
              num_featured_topics: v.pipe(v.number(), v.integer()),
              permission: v.pipe(v.number(), v.integer()),
              position: v.pipe(v.number(), v.integer()),
              post_count: v.pipe(v.number(), v.integer()),
              read_restricted: v.boolean(),
              show_subcategory_list: v.boolean(),
              slug: v.string(),
              sort_ascending: v.nullable(v.string()),
              sort_order: v.nullable(v.string()),
              subcategory_ids: v.array(v.any()),
              subcategory_list: v.optional(v.nullable(v.array(v.any()))),
              subcategory_list_style: v.string(),
              text_color: v.string(),
              topic_count: v.pipe(v.number(), v.integer()),
              topic_template: v.nullable(v.string()),
              topic_url: v.nullable(v.string()),
              topics_all_time: v.pipe(v.number(), v.integer()),
              topics_day: v.pipe(v.number(), v.integer()),
              topics_month: v.pipe(v.number(), v.integer()),
              topics_week: v.pipe(v.number(), v.integer()),
              topics_year: v.pipe(v.number(), v.integer()),
              uploaded_background: v.nullable(v.string()),
              uploaded_logo: v.nullable(v.string()),
              uploaded_logo_dark: v.nullable(v.string()),
            }),
          ),
        }),
      }),
    ),
  postCategoriesJson: oc
    .route({
      method: 'POST',
      path: '/categories.json',
      tags: ['Categories'],
      summary: 'Creates a category',
      successDescription: 'success response',
    })
    .input(
      v.strictObject({
        allow_badges: v.optional(v.boolean()),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        form_template_ids: v.optional(v.array(v.any())),
        name: v.string(),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        slug: v.optional(v.string()),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        topic_featured_links_allowed: v.optional(v.boolean()),
      }),
    )
    .output(
      v.strictObject({
        category: v.strictObject({
          all_topics_wiki: v.boolean(),
          allow_badges: v.boolean(),
          allow_global_tags: v.optional(v.boolean()),
          allow_unlimited_owner_edits_on_first_post: v.boolean(),
          allowed_tag_groups: v.optional(v.array(v.any())),
          allowed_tags: v.optional(v.array(v.any())),
          auto_close_based_on_last_post: v.boolean(),
          auto_close_hours: v.nullable(v.string()),
          available_groups: v.array(v.any()),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          color: v.string(),
          custom_fields: v.partial(v.strictObject({})),
          default_list_filter: v.string(),
          default_slow_mode_seconds: v.nullable(v.string()),
          default_top_period: v.string(),
          default_view: v.nullable(v.string()),
          description: v.nullable(v.string()),
          description_excerpt: v.nullable(v.string()),
          description_text: v.nullable(v.string()),
          email_in: v.nullable(v.string()),
          email_in_allow_strangers: v.boolean(),
          form_template_ids: v.optional(v.array(v.any())),
          group_permissions: v.array(
            v.strictObject({
              group_name: v.string(),
              permission_type: v.pipe(v.number(), v.integer()),
            }),
          ),
          has_children: v.nullable(v.string()),
          id: v.pipe(v.number(), v.integer()),
          mailinglist_mirror: v.boolean(),
          minimum_required_tags: v.pipe(v.number(), v.integer()),
          name: v.string(),
          navigate_to_first_post_after_read: v.boolean(),
          notification_level: v.pipe(v.number(), v.integer()),
          num_featured_topics: v.pipe(v.number(), v.integer()),
          permission: v.nullable(v.pipe(v.number(), v.integer())),
          position: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
          read_only_banner: v.nullable(v.string()),
          read_restricted: v.boolean(),
          required_tag_groups: v.array(
            v.strictObject({ min_count: v.pipe(v.number(), v.integer()), name: v.string() }),
          ),
          search_priority: v.pipe(v.number(), v.integer()),
          show_subcategory_list: v.boolean(),
          slug: v.string(),
          sort_ascending: v.nullable(v.string()),
          sort_order: v.nullable(v.string()),
          subcategory_list_style: v.string(),
          text_color: v.string(),
          topic_count: v.pipe(v.number(), v.integer()),
          topic_featured_link_allowed: v.boolean(),
          topic_template: v.nullable(v.string()),
          topic_url: v.nullable(v.string()),
          uploaded_background: v.nullable(v.string()),
          uploaded_logo: v.nullable(v.string()),
          uploaded_logo_dark: v.nullable(v.string()),
        }),
      }),
    ),
  putCategoriesIdJson: oc
    .route({
      method: 'PUT',
      path: '/categories/{id}.json',
      tags: ['Categories'],
      summary: 'Updates a category',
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
        allow_badges: v.optional(v.boolean()),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        form_template_ids: v.optional(v.array(v.any())),
        name: v.string(),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        slug: v.optional(v.string()),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        topic_featured_links_allowed: v.optional(v.boolean()),
      }),
    )
    .output(
      v.strictObject({
        category: v.strictObject({
          all_topics_wiki: v.boolean(),
          allow_badges: v.boolean(),
          allow_global_tags: v.optional(v.boolean()),
          allow_unlimited_owner_edits_on_first_post: v.boolean(),
          allowed_tag_groups: v.optional(v.array(v.any())),
          allowed_tags: v.optional(v.array(v.any())),
          auto_close_based_on_last_post: v.boolean(),
          auto_close_hours: v.nullable(v.string()),
          available_groups: v.array(v.any()),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          color: v.string(),
          custom_fields: v.partial(v.strictObject({})),
          default_list_filter: v.string(),
          default_slow_mode_seconds: v.nullable(v.string()),
          default_top_period: v.string(),
          default_view: v.nullable(v.string()),
          description: v.nullable(v.string()),
          description_excerpt: v.nullable(v.string()),
          description_text: v.nullable(v.string()),
          email_in: v.nullable(v.string()),
          email_in_allow_strangers: v.boolean(),
          form_template_ids: v.array(v.any()),
          group_permissions: v.array(
            v.strictObject({
              group_name: v.string(),
              permission_type: v.pipe(v.number(), v.integer()),
            }),
          ),
          has_children: v.nullable(v.string()),
          id: v.pipe(v.number(), v.integer()),
          mailinglist_mirror: v.boolean(),
          minimum_required_tags: v.pipe(v.number(), v.integer()),
          name: v.string(),
          navigate_to_first_post_after_read: v.boolean(),
          notification_level: v.pipe(v.number(), v.integer()),
          num_featured_topics: v.pipe(v.number(), v.integer()),
          permission: v.nullable(v.string()),
          position: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
          read_only_banner: v.nullable(v.string()),
          read_restricted: v.boolean(),
          required_tag_groups: v.array(
            v.strictObject({ min_count: v.pipe(v.number(), v.integer()), name: v.string() }),
          ),
          search_priority: v.pipe(v.number(), v.integer()),
          show_subcategory_list: v.boolean(),
          slug: v.string(),
          sort_ascending: v.nullable(v.string()),
          sort_order: v.nullable(v.string()),
          subcategory_list_style: v.string(),
          text_color: v.string(),
          topic_count: v.pipe(v.number(), v.integer()),
          topic_featured_link_allowed: v.boolean(),
          topic_template: v.nullable(v.string()),
          topic_url: v.nullable(v.string()),
          uploaded_background: v.nullable(v.string()),
          uploaded_logo: v.nullable(v.string()),
          uploaded_logo_dark: v.nullable(v.string()),
        }),
        success: v.string(),
      }),
    ),
  getDirectoryItemsJson: oc
    .route({
      method: 'GET',
      path: '/directory_items.json',
      tags: ['Users'],
      summary: 'Get a public list of users',
      successDescription: 'directory items response',
    })
    .input(
      v.object({
        period: v.picklist(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
        order: v.picklist([
          'likes_received',
          'likes_given',
          'topic_count',
          'post_count',
          'topics_entered',
          'posts_read',
          'days_visited',
        ]),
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
      }),
    )
    .output(
      v.strictObject({
        directory_items: v.array(
          v.strictObject({
            days_visited: v.pipe(v.number(), v.integer()),
            id: v.pipe(v.number(), v.integer()),
            likes_given: v.pipe(v.number(), v.integer()),
            likes_received: v.pipe(v.number(), v.integer()),
            post_count: v.pipe(v.number(), v.integer()),
            posts_read: v.pipe(v.number(), v.integer()),
            topic_count: v.pipe(v.number(), v.integer()),
            topics_entered: v.pipe(v.number(), v.integer()),
            user: v.strictObject({
              avatar_template: v.string(),
              id: v.pipe(v.number(), v.integer()),
              name: v.nullable(v.string()),
              title: v.nullable(v.string()),
              username: v.string(),
            }),
          }),
        ),
        meta: v.strictObject({
          last_updated_at: v.nullable(v.string()),
          load_more_directory_items: v.string(),
          total_rows_directory_items: v.pipe(v.number(), v.integer()),
        }),
      }),
    ),
  getGroupsJson: oc
    .route({
      method: 'GET',
      path: '/groups.json',
      tags: ['Groups'],
      summary: 'List groups',
      successDescription: 'response',
    })
    .output(
      v.strictObject({
        extras: v.strictObject({ type_filters: v.array(v.any()) }),
        groups: v.array(
          v.strictObject({
            allow_membership_requests: v.boolean(),
            automatic: v.boolean(),
            bio_cooked: v.nullable(v.string()),
            bio_excerpt: v.nullable(v.string()),
            bio_raw: v.nullable(v.string()),
            can_admin_group: v.boolean(),
            can_edit_group: v.optional(v.boolean()),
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
            is_group_owner: v.optional(v.boolean()),
            is_group_user: v.optional(v.boolean()),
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
        load_more_groups: v.string(),
        total_rows_groups: v.pipe(v.number(), v.integer()),
      }),
    ),
  getGroupsIdJson: oc
    .route({
      method: 'GET',
      path: '/groups/{id}.json',
      tags: ['Groups'],
      summary: 'Get a group',
      successDescription: 'success response',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.strictObject({
        extras: v.strictObject({ visible_group_names: v.array(v.any()) }),
        group: v.strictObject({
          allow_membership_requests: v.boolean(),
          allow_unknown_sender_topic_replies: v.boolean(),
          associated_group_ids: v.optional(v.array(v.any())),
          automatic: v.boolean(),
          automatic_membership_email_domains: v.nullable(v.string()),
          bio_cooked: v.nullable(v.string()),
          bio_excerpt: v.nullable(v.string()),
          bio_raw: v.nullable(v.string()),
          can_admin_group: v.boolean(),
          can_edit_group: v.optional(v.boolean()),
          can_see_members: v.boolean(),
          default_notification_level: v.pipe(v.number(), v.integer()),
          email_from_alias: v.optional(v.nullable(v.string())),
          email_password: v.nullable(v.string()),
          email_username: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          full_name: v.nullable(v.string()),
          grant_trust_level: v.nullable(v.string()),
          has_messages: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          imap_enabled: v.optional(v.boolean()),
          imap_last_error: v.nullable(v.string()),
          imap_mailbox_name: v.string(),
          imap_mailboxes: v.array(v.any()),
          imap_new_emails: v.nullable(v.string()),
          imap_old_emails: v.nullable(v.string()),
          imap_port: v.nullable(v.string()),
          imap_server: v.nullable(v.string()),
          imap_ssl: v.nullable(v.string()),
          imap_updated_at: v.optional(v.nullable(v.string())),
          imap_updated_by: v.optional(v.nullable(v.object({}))),
          incoming_email: v.nullable(v.string()),
          is_group_owner_display: v.boolean(),
          is_group_user: v.boolean(),
          members_visibility_level: v.pipe(v.number(), v.integer()),
          membership_request_template: v.nullable(v.string()),
          mentionable: v.boolean(),
          mentionable_level: v.pipe(v.number(), v.integer()),
          message_count: v.pipe(v.number(), v.integer()),
          messageable: v.boolean(),
          messageable_level: v.pipe(v.number(), v.integer()),
          muted_category_ids: v.array(v.any()),
          muted_tags: v.optional(v.array(v.any())),
          name: v.string(),
          primary_group: v.boolean(),
          public_admission: v.boolean(),
          public_exit: v.boolean(),
          publish_read_state: v.boolean(),
          regular_category_ids: v.array(v.any()),
          regular_tags: v.optional(v.array(v.any())),
          smtp_enabled: v.optional(v.boolean()),
          smtp_port: v.nullable(v.string()),
          smtp_server: v.nullable(v.string()),
          smtp_ssl: v.nullable(v.string()),
          smtp_updated_at: v.optional(v.nullable(v.string())),
          smtp_updated_by: v.optional(v.nullable(v.object({}))),
          title: v.nullable(v.string()),
          tracking_category_ids: v.array(v.any()),
          tracking_tags: v.optional(v.array(v.any())),
          user_count: v.pipe(v.number(), v.integer()),
          visibility_level: v.pipe(v.number(), v.integer()),
          watching_category_ids: v.array(v.any()),
          watching_first_post_category_ids: v.array(v.any()),
          watching_first_post_tags: v.optional(v.array(v.any())),
          watching_tags: v.optional(v.array(v.any())),
        }),
      }),
    ),
  putGroupsIdJson: oc
    .route({
      method: 'PUT',
      path: '/groups/{id}.json',
      tags: ['Groups'],
      summary: 'Update a group',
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
    .output(v.partial(v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))),
  getGroupsIdMembersJson: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/members.json',
      tags: ['Groups'],
      summary: 'List group members',
      successDescription: 'success response',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.strictObject({
        members: v.array(
          v.strictObject({
            added_at: v.string(),
            avatar_template: v.string(),
            id: v.pipe(v.number(), v.integer()),
            last_posted_at: v.string(),
            last_seen_at: v.string(),
            name: v.nullable(v.string()),
            timezone: v.string(),
            title: v.nullable(v.string()),
            username: v.string(),
          }),
        ),
        meta: v.strictObject({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
        owners: v.array(
          v.strictObject({
            added_at: v.string(),
            avatar_template: v.string(),
            id: v.pipe(v.number(), v.integer()),
            last_posted_at: v.string(),
            last_seen_at: v.string(),
            name: v.nullable(v.string()),
            timezone: v.string(),
            title: v.nullable(v.string()),
            username: v.string(),
          }),
        ),
      }),
    ),
  putGroupsIdMembersJson: oc
    .route({
      method: 'PUT',
      path: '/groups/{id}/members.json',
      tags: ['Groups'],
      summary: 'Add group members',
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
        usernames: v.optional(
          v.pipe(
            v.string(),
            v.description('comma separated list'),
            v.metadata({ examples: ['username1,username2'] }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        emails: v.array(v.any()),
        success: v.string(),
        usernames: v.array(v.any()),
      }),
    ),
  deleteGroupsIdMembersJson: oc
    .route({
      method: 'DELETE',
      path: '/groups/{id}/members.json',
      tags: ['Groups'],
      summary: 'Remove group members',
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
        usernames: v.optional(
          v.pipe(
            v.string(),
            v.description('comma separated list'),
            v.metadata({ examples: ['username1,username2'] }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        skipped_usernames: v.array(v.any()),
        success: v.string(),
        usernames: v.array(v.any()),
      }),
    ),
  postInvitesJson: oc
    .route({
      method: 'POST',
      path: '/invites.json',
      tags: ['Invites'],
      summary: 'Create an invite',
      successDescription: 'success response',
    })
    .input(
      v.object({
        custom_message: v.optional(
          v.pipe(v.string(), v.description('optional, for email invites')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('required for email invites only'),
            v.metadata({ examples: ['not-a-user-yet@example.com'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'optional, if not supplied, the invite_expiry_days site\nsetting is used',
            ),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('optional, either this or `group_names`'),
          ),
        ),
        group_names: v.optional(
          v.pipe(v.string(), v.description('optional, either this or `group_id`')),
        ),
        max_redemptions_allowed: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('optional, for link invites'),
          v.metadata({ examples: [5] }),
        ),
        skip_email: v.optional(v.boolean(), false),
        topic_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          created_at: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] })),
          custom_message: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Hello world!'] }),
          ),
          email: v.pipe(v.string(), v.metadata({ examples: ['not-a-user-yet@example.com'] })),
          emailed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expires_at: v.pipe(v.string(), v.metadata({ examples: ['2021-02-01T12:00:00.000Z'] })),
          groups: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
          link: v.pipe(
            v.string(),
            v.metadata({
              examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
            }),
          ),
          topics: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
          updated_at: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] })),
        }),
      ),
    ),
  getLatestJson: oc
    .route({
      method: 'GET',
      path: '/latest.json',
      tags: ['Topics'],
      summary: 'Get the latest topics',
      successDescription: 'topic updated',
    })
    .input(v.object({ order: v.optional(v.string()), ascending: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          primary_groups: v.array(v.any()),
          topic_list: v.partial(
            v.object({
              can_create_topic: v.boolean(),
              draft: v.nullable(v.string()),
              draft_key: v.string(),
              draft_sequence: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              topics: v.array(
                v.partial(
                  v.object({
                    archetype: v.string(),
                    archived: v.boolean(),
                    bookmarked: v.boolean(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    closed: v.boolean(),
                    created_at: v.string(),
                    fancy_title: v.string(),
                    featured_link: v.nullable(v.string()),
                    has_summary: v.boolean(),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.string(),
                    last_posted_at: v.string(),
                    last_poster_username: v.string(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    liked: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    op_like_count: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    pinned_globally: v.boolean(),
                    posters: v.array(
                      v.partial(
                        v.object({
                          description: v.string(),
                          extras: v.string(),
                          primary_group_id: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    slug: v.string(),
                    title: v.string(),
                    unpinned: v.nullable(v.string()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    unseen: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    visible: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
          users: v.array(
            v.partial(
              v.object({
                avatar_template: v.string(),
                id: v.pipe(v.number(), v.integer()),
                name: v.nullable(v.string()),
                username: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getNotificationsJson: oc
    .route({
      method: 'GET',
      path: '/notifications.json',
      tags: ['Notifications'],
      summary: 'Get the notifications that belong to the current user',
      successDescription: 'notifications',
    })
    .output(
      v.partial(
        v.object({
          load_more_notifications: v.string(),
          notifications: v.array(
            v.partial(
              v.object({
                created_at: v.string(),
                data: v.partial(
                  v.object({
                    badge_id: v.pipe(v.number(), v.integer()),
                    badge_name: v.string(),
                    badge_slug: v.string(),
                    badge_title: v.boolean(),
                    username: v.string(),
                  }),
                ),
                id: v.pipe(v.number(), v.integer()),
                notification_type: v.pipe(v.number(), v.integer()),
                post_number: v.nullable(v.string()),
                read: v.boolean(),
                slug: v.nullable(v.string()),
                topic_id: v.nullable(v.pipe(v.number(), v.integer())),
                user_id: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          seen_notification_id: v.pipe(v.number(), v.integer()),
          total_rows_notifications: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  putNotificationsMarkReadJson: oc
    .route({
      method: 'PUT',
      path: '/notifications/mark-read.json',
      tags: ['Notifications'],
      summary: 'Mark notifications as read',
      successDescription: 'notifications marked read',
    })
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('(optional) Leave off to mark all notifications as\nread'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.string() }))),
  postPostActionsJson: oc
    .route({
      method: 'POST',
      path: '/post_actions.json',
      tags: ['Posts'],
      summary: 'Like a post and other actions',
      successDescription: 'post updated',
    })
    .input(
      v.object({
        flag_topic: v.optional(v.boolean()),
        id: v.pipe(v.number(), v.integer()),
        post_action_type_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          actions_summary: v.array(
            v.partial(
              v.object({
                acted: v.boolean(),
                can_undo: v.boolean(),
                count: v.pipe(v.number(), v.integer()),
                id: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          admin: v.boolean(),
          avatar_template: v.string(),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          can_recover: v.boolean(),
          can_view_edit_history: v.boolean(),
          can_wiki: v.boolean(),
          cooked: v.string(),
          created_at: v.string(),
          deleted_at: v.nullable(v.string()),
          display_username: v.string(),
          edit_reason: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          hidden: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          incoming_link_count: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          name: v.string(),
          notice: v.object({}),
          post_number: v.pipe(v.number(), v.integer()),
          post_type: v.pipe(v.number(), v.integer()),
          primary_group_name: v.nullable(v.string()),
          quote_count: v.pipe(v.number(), v.integer()),
          readers_count: v.pipe(v.number(), v.integer()),
          reads: v.pipe(v.number(), v.integer()),
          reply_count: v.pipe(v.number(), v.integer()),
          reply_to_post_number: v.nullable(v.string()),
          reviewable_id: v.nullable(v.string()),
          reviewable_score_count: v.pipe(v.number(), v.integer()),
          reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
          score: v.number(),
          staff: v.boolean(),
          topic_id: v.pipe(v.number(), v.integer()),
          topic_slug: v.string(),
          trust_level: v.pipe(v.number(), v.integer()),
          updated_at: v.string(),
          user_deleted: v.boolean(),
          user_id: v.pipe(v.number(), v.integer()),
          user_title: v.nullable(v.string()),
          username: v.string(),
          version: v.pipe(v.number(), v.integer()),
          wiki: v.boolean(),
          yours: v.boolean(),
        }),
      ),
    ),
  getPostsJson: oc
    .route({
      method: 'GET',
      path: '/posts.json',
      tags: ['Posts'],
      summary: 'List latest posts across topics',
      successDescription: 'latest posts',
    })
    .input(v.object({ before: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          latest_posts: v.array(
            v.partial(
              v.object({
                actions_summary: v.array(
                  v.partial(
                    v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
                  ),
                ),
                admin: v.boolean(),
                avatar_template: v.string(),
                can_delete: v.boolean(),
                can_edit: v.boolean(),
                can_recover: v.boolean(),
                can_view_edit_history: v.boolean(),
                can_wiki: v.boolean(),
                category_id: v.pipe(v.number(), v.integer()),
                cooked: v.string(),
                created_at: v.string(),
                deleted_at: v.nullable(v.string()),
                display_username: v.string(),
                edit_reason: v.nullable(v.string()),
                flair_bg_color: v.nullable(v.string()),
                flair_color: v.nullable(v.string()),
                flair_name: v.nullable(v.string()),
                flair_url: v.nullable(v.string()),
                hidden: v.boolean(),
                id: v.pipe(v.number(), v.integer()),
                incoming_link_count: v.pipe(v.number(), v.integer()),
                moderator: v.boolean(),
                name: v.string(),
                post_number: v.pipe(v.number(), v.integer()),
                post_type: v.pipe(v.number(), v.integer()),
                primary_group_name: v.nullable(v.string()),
                quote_count: v.pipe(v.number(), v.integer()),
                raw: v.string(),
                readers_count: v.pipe(v.number(), v.integer()),
                reads: v.pipe(v.number(), v.integer()),
                reply_count: v.pipe(v.number(), v.integer()),
                reply_to_post_number: v.nullable(v.string()),
                reviewable_id: v.nullable(v.string()),
                reviewable_score_count: v.pipe(v.number(), v.integer()),
                reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                score: v.number(),
                staff: v.boolean(),
                topic_html_title: v.string(),
                topic_id: v.pipe(v.number(), v.integer()),
                topic_slug: v.string(),
                topic_title: v.string(),
                trust_level: v.pipe(v.number(), v.integer()),
                updated_at: v.string(),
                user_deleted: v.boolean(),
                user_id: v.pipe(v.number(), v.integer()),
                user_title: v.nullable(v.string()),
                username: v.string(),
                version: v.pipe(v.number(), v.integer()),
                wiki: v.boolean(),
                yours: v.boolean(),
              }),
            ),
          ),
        }),
      ),
    ),
  postPostsJson: oc
    .route({
      method: 'POST',
      path: '/posts.json',
      tags: ['Posts', 'Topics', 'Private Messages'],
      summary: 'Creates a new topic, a new post, or a private message',
      successDescription: 'post created',
    })
    .input(
      v.strictObject({
        archetype: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for new private message.'),
            v.metadata({ examples: ['private_message'] }),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional if creating a new topic, and ignored if creating\na new post.'),
          ),
        ),
        created_at: v.optional(v.string()),
        embed_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
            ),
          ),
        ),
        raw: v.string(),
        target_recipients: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for private message, comma separated.'),
            v.metadata({ examples: ['blake,sam'] }),
          ),
        ),
        target_usernames: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. Use target_recipients instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if creating a new topic or new private message.'),
          ),
        ),
        topic_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Required if creating a new post.'),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        actions_summary: v.array(
          v.strictObject({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
        ),
        admin: v.boolean(),
        avatar_template: v.string(),
        bookmarked: v.boolean(),
        can_delete: v.boolean(),
        can_edit: v.boolean(),
        can_recover: v.boolean(),
        can_view_edit_history: v.boolean(),
        can_wiki: v.boolean(),
        cooked: v.string(),
        created_at: v.string(),
        deleted_at: v.nullable(v.string()),
        display_username: v.nullable(v.string()),
        draft_sequence: v.pipe(v.number(), v.integer()),
        edit_reason: v.nullable(v.string()),
        flair_bg_color: v.nullable(v.string()),
        flair_color: v.nullable(v.string()),
        flair_name: v.nullable(v.string()),
        flair_url: v.nullable(v.string()),
        hidden: v.boolean(),
        id: v.pipe(v.number(), v.integer()),
        incoming_link_count: v.pipe(v.number(), v.integer()),
        mentioned_users: v.optional(v.array(v.any())),
        moderator: v.boolean(),
        name: v.nullable(v.string()),
        post_number: v.pipe(v.number(), v.integer()),
        post_type: v.pipe(v.number(), v.integer()),
        primary_group_name: v.nullable(v.string()),
        quote_count: v.pipe(v.number(), v.integer()),
        raw: v.optional(v.string()),
        readers_count: v.pipe(v.number(), v.integer()),
        reads: v.pipe(v.number(), v.integer()),
        reply_count: v.pipe(v.number(), v.integer()),
        reply_to_post_number: v.nullable(v.string()),
        reviewable_id: v.nullable(v.string()),
        reviewable_score_count: v.pipe(v.number(), v.integer()),
        reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
        score: v.pipe(v.number(), v.integer()),
        staff: v.boolean(),
        topic_id: v.pipe(v.number(), v.integer()),
        topic_slug: v.string(),
        trust_level: v.pipe(v.number(), v.integer()),
        updated_at: v.string(),
        user_deleted: v.boolean(),
        user_id: v.pipe(v.number(), v.integer()),
        user_title: v.nullable(v.string()),
        username: v.string(),
        version: v.pipe(v.number(), v.integer()),
        wiki: v.boolean(),
        yours: v.boolean(),
      }),
    ),
  getPostsIdJson: oc
    .route({
      method: 'GET',
      path: '/posts/{id}.json',
      tags: ['Posts'],
      summary: 'Retrieve a single post',
      successDescription: 'latest posts',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          actions_summary: v.array(
            v.partial(v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) })),
          ),
          admin: v.boolean(),
          avatar_template: v.string(),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          can_recover: v.boolean(),
          can_view_edit_history: v.boolean(),
          can_wiki: v.boolean(),
          cooked: v.string(),
          created_at: v.string(),
          deleted_at: v.nullable(v.string()),
          display_username: v.nullable(v.string()),
          edit_reason: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          hidden: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          incoming_link_count: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          name: v.nullable(v.string()),
          post_number: v.pipe(v.number(), v.integer()),
          post_type: v.pipe(v.number(), v.integer()),
          primary_group_name: v.nullable(v.string()),
          quote_count: v.pipe(v.number(), v.integer()),
          raw: v.string(),
          readers_count: v.pipe(v.number(), v.integer()),
          reads: v.pipe(v.number(), v.integer()),
          reply_count: v.pipe(v.number(), v.integer()),
          reply_to_post_number: v.nullable(v.string()),
          reviewable_id: v.nullable(v.string()),
          reviewable_score_count: v.pipe(v.number(), v.integer()),
          reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
          score: v.pipe(v.number(), v.integer()),
          staff: v.boolean(),
          topic_id: v.pipe(v.number(), v.integer()),
          topic_slug: v.string(),
          trust_level: v.pipe(v.number(), v.integer()),
          updated_at: v.string(),
          user_deleted: v.boolean(),
          user_id: v.pipe(v.number(), v.integer()),
          user_title: v.nullable(v.string()),
          username: v.string(),
          version: v.pipe(v.number(), v.integer()),
          wiki: v.boolean(),
          yours: v.boolean(),
        }),
      ),
    ),
  putPostsIdJson: oc
    .route({
      method: 'PUT',
      path: '/posts/{id}.json',
      tags: ['Posts'],
      summary: 'Update a single post',
      successDescription: 'post updated',
    })
    .input(
      v.object({
        id: v.string(),
        post: v.optional(v.object({ edit_reason: v.optional(v.string()), raw: v.string() })),
      }),
    )
    .output(
      v.partial(
        v.object({
          post: v.partial(
            v.object({
              actions_summary: v.array(
                v.partial(v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) })),
              ),
              admin: v.boolean(),
              avatar_template: v.string(),
              can_delete: v.boolean(),
              can_edit: v.boolean(),
              can_recover: v.boolean(),
              can_view_edit_history: v.boolean(),
              can_wiki: v.boolean(),
              cooked: v.string(),
              created_at: v.string(),
              deleted_at: v.nullable(v.string()),
              display_username: v.nullable(v.string()),
              draft_sequence: v.pipe(v.number(), v.integer()),
              edit_reason: v.nullable(v.string()),
              flair_bg_color: v.nullable(v.string()),
              flair_color: v.nullable(v.string()),
              flair_url: v.nullable(v.string()),
              hidden: v.boolean(),
              id: v.pipe(v.number(), v.integer()),
              incoming_link_count: v.pipe(v.number(), v.integer()),
              moderator: v.boolean(),
              name: v.nullable(v.string()),
              post_number: v.pipe(v.number(), v.integer()),
              post_type: v.pipe(v.number(), v.integer()),
              primary_group_name: v.nullable(v.string()),
              quote_count: v.pipe(v.number(), v.integer()),
              readers_count: v.pipe(v.number(), v.integer()),
              reads: v.pipe(v.number(), v.integer()),
              reply_count: v.pipe(v.number(), v.integer()),
              reply_to_post_number: v.nullable(v.string()),
              reviewable_id: v.nullable(v.string()),
              reviewable_score_count: v.pipe(v.number(), v.integer()),
              reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
              score: v.number(),
              staff: v.boolean(),
              topic_id: v.pipe(v.number(), v.integer()),
              topic_slug: v.string(),
              trust_level: v.pipe(v.number(), v.integer()),
              updated_at: v.string(),
              user_deleted: v.boolean(),
              user_id: v.pipe(v.number(), v.integer()),
              user_title: v.nullable(v.string()),
              username: v.string(),
              version: v.pipe(v.number(), v.integer()),
              wiki: v.boolean(),
              yours: v.boolean(),
            }),
          ),
        }),
      ),
    ),
  deletePostsIdJson: oc
    .route({
      method: 'DELETE',
      path: '/posts/{id}.json',
      tags: ['Posts'],
      summary: 'delete a single post',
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
        force_destroy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
  putPostsIdLockedJson: oc
    .route({
      method: 'PUT',
      path: '/posts/{id}/locked.json',
      tags: ['Posts'],
      summary: 'Lock a post from being edited',
      successDescription: 'post updated',
    })
    .input(v.object({ id: v.string(), locked: v.string() }))
    .output(v.partial(v.object({ locked: v.boolean() }))),
  getPostsIdRepliesJson: oc
    .route({
      method: 'GET',
      path: '/posts/{id}/replies.json',
      tags: ['Posts'],
      summary: 'List replies to a post',
      successDescription: 'post replies',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.array(
          v.object({
            actions_summary: v.array(
              v.strictObject({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
            ),
            admin: v.boolean(),
            avatar_template: v.string(),
            bookmarked: v.boolean(),
            can_delete: v.boolean(),
            can_edit: v.boolean(),
            can_recover: v.boolean(),
            can_view_edit_history: v.boolean(),
            can_wiki: v.boolean(),
            cooked: v.string(),
            created_at: v.string(),
            deleted_at: v.nullable(v.string()),
            display_username: v.nullable(v.string()),
            edit_reason: v.nullable(v.string()),
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            flair_name: v.nullable(v.string()),
            flair_url: v.nullable(v.string()),
            hidden: v.boolean(),
            id: v.pipe(v.number(), v.integer()),
            incoming_link_count: v.pipe(v.number(), v.integer()),
            moderator: v.boolean(),
            name: v.nullable(v.string()),
            post_number: v.pipe(v.number(), v.integer()),
            post_type: v.pipe(v.number(), v.integer()),
            primary_group_name: v.nullable(v.string()),
            quote_count: v.pipe(v.number(), v.integer()),
            readers_count: v.pipe(v.number(), v.integer()),
            reads: v.pipe(v.number(), v.integer()),
            reply_count: v.pipe(v.number(), v.integer()),
            reply_to_post_number: v.pipe(v.number(), v.integer()),
            reply_to_user: v.strictObject({
              avatar_template: v.string(),
              name: v.optional(v.string()),
              username: v.string(),
            }),
            reviewable_id: v.nullable(v.string()),
            reviewable_score_count: v.pipe(v.number(), v.integer()),
            reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
            score: v.pipe(v.number(), v.integer()),
            staff: v.boolean(),
            topic_id: v.pipe(v.number(), v.integer()),
            topic_slug: v.string(),
            trust_level: v.pipe(v.number(), v.integer()),
            updated_at: v.string(),
            user_deleted: v.boolean(),
            user_id: v.pipe(v.number(), v.integer()),
            user_title: v.nullable(v.string()),
            username: v.string(),
            version: v.pipe(v.number(), v.integer()),
            wiki: v.boolean(),
            yours: v.boolean(),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  getSearchJson: oc
    .route({
      method: 'GET',
      path: '/search.json',
      tags: ['Search'],
      summary: 'Search for a term',
      successDescription: 'success response',
    })
    .input(
      v.object({
        q: v.optional(v.string()),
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
      }),
    )
    .output(
      v.strictObject({
        categories: v.array(v.any()),
        grouped_search_result: v.strictObject({
          can_create_topic: v.boolean(),
          category_ids: v.array(v.any()),
          error: v.nullable(v.string()),
          group_ids: v.array(v.any()),
          more_categories: v.nullable(v.string()),
          more_full_page_results: v.nullable(v.string()),
          more_posts: v.nullable(v.string()),
          more_users: v.nullable(v.string()),
          post_ids: v.array(v.any()),
          search_log_id: v.pipe(v.number(), v.integer()),
          tag_ids: v.array(v.any()),
          term: v.string(),
          user_ids: v.array(v.any()),
        }),
        groups: v.array(v.any()),
        posts: v.array(v.any()),
        tags: v.array(v.any()),
        users: v.array(v.any()),
      }),
    ),
  postSessionForgotPasswordJson: oc
    .route({
      method: 'POST',
      path: '/session/forgot_password.json',
      tags: ['Users'],
      summary: 'Send password reset email',
      successDescription: 'success response',
    })
    .input(v.strictObject({ login: v.string() }))
    .output(v.strictObject({ success: v.string(), user_found: v.boolean() })),
  getSiteJson: oc
    .route({
      method: 'GET',
      path: '/site.json',
      tags: ['Site', 'Categories'],
      summary: 'Get site info',
      description: 'Can be used to fetch all categories and subcategories',
      successDescription: 'success response',
    })
    .output(
      v.strictObject({
        anonymous_top_menu_items: v.array(v.any()),
        archetypes: v.array(
          v.strictObject({ id: v.string(), name: v.string(), options: v.array(v.any()) }),
        ),
        auth_providers: v.array(v.any()),
        can_associate_groups: v.optional(v.boolean()),
        can_create_tag: v.boolean(),
        can_tag_pms: v.boolean(),
        can_tag_topics: v.boolean(),
        categories: v.array(
          v.strictObject({
            allow_global_tags: v.boolean(),
            allowed_tag_groups: v.array(v.any()),
            allowed_tags: v.array(v.any()),
            can_edit: v.boolean(),
            color: v.string(),
            custom_fields: v.optional(v.nullable(v.any())),
            default_list_filter: v.string(),
            default_top_period: v.string(),
            default_view: v.nullable(v.string()),
            description: v.optional(v.nullable(v.string())),
            description_excerpt: v.optional(v.nullable(v.string())),
            description_text: v.optional(v.nullable(v.string())),
            form_template_ids: v.optional(v.array(v.any())),
            has_children: v.boolean(),
            id: v.pipe(v.number(), v.integer()),
            minimum_required_tags: v.pipe(v.number(), v.integer()),
            name: v.string(),
            navigate_to_first_post_after_read: v.boolean(),
            notification_level: v.pipe(v.number(), v.integer()),
            num_featured_topics: v.pipe(v.number(), v.integer()),
            parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
            permission: v.pipe(v.number(), v.integer()),
            position: v.pipe(v.number(), v.integer()),
            post_count: v.pipe(v.number(), v.integer()),
            read_only_banner: v.nullable(v.string()),
            read_restricted: v.boolean(),
            required_tag_groups: v.array(
              v.strictObject({ min_count: v.pipe(v.number(), v.integer()), name: v.string() }),
            ),
            show_subcategory_list: v.boolean(),
            slug: v.string(),
            sort_ascending: v.nullable(v.string()),
            sort_order: v.nullable(v.string()),
            subcategory_list_style: v.string(),
            text_color: v.string(),
            topic_count: v.pipe(v.number(), v.integer()),
            topic_template: v.nullable(v.string()),
            topic_url: v.string(),
            uploaded_background: v.nullable(v.string()),
            uploaded_logo: v.nullable(v.string()),
            uploaded_logo_dark: v.nullable(v.string()),
          }),
        ),
        censored_regexp: v.array(v.object({})),
        custom_emoji_translation: v.partial(v.strictObject({})),
        default_archetype: v.string(),
        default_dark_color_scheme: v.nullable(v.object({})),
        displayed_about_plugin_stat_groups: v.optional(v.array(v.any())),
        filters: v.array(v.any()),
        groups: v.array(
          v.strictObject({
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            flair_url: v.nullable(v.string()),
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
          }),
        ),
        hashtag_configurations: v.optional(v.object({})),
        hashtag_icons: v.optional(v.array(v.any())),
        markdown_additional_options: v.optional(v.object({})),
        notification_types: v.strictObject({
          assigned: v.optional(v.pipe(v.number(), v.integer())),
          bookmark_reminder: v.pipe(v.number(), v.integer()),
          chat_group_mention: v.pipe(v.number(), v.integer()),
          chat_invitation: v.pipe(v.number(), v.integer()),
          chat_mention: v.pipe(v.number(), v.integer()),
          chat_message: v.pipe(v.number(), v.integer()),
          chat_quoted: v.optional(v.pipe(v.number(), v.integer())),
          circles_activity: v.optional(v.pipe(v.number(), v.integer())),
          code_review_commit_approved: v.pipe(v.number(), v.integer()),
          custom: v.pipe(v.number(), v.integer()),
          edited: v.pipe(v.number(), v.integer()),
          event_invitation: v.pipe(v.number(), v.integer()),
          event_reminder: v.pipe(v.number(), v.integer()),
          following: v.optional(v.pipe(v.number(), v.integer())),
          following_created_topic: v.optional(v.pipe(v.number(), v.integer())),
          following_replied: v.optional(v.pipe(v.number(), v.integer())),
          granted_badge: v.pipe(v.number(), v.integer()),
          group_mentioned: v.pipe(v.number(), v.integer()),
          group_message_summary: v.pipe(v.number(), v.integer()),
          invited_to_private_message: v.pipe(v.number(), v.integer()),
          invited_to_topic: v.pipe(v.number(), v.integer()),
          invitee_accepted: v.pipe(v.number(), v.integer()),
          liked: v.pipe(v.number(), v.integer()),
          liked_consolidated: v.pipe(v.number(), v.integer()),
          linked: v.pipe(v.number(), v.integer()),
          membership_request_accepted: v.pipe(v.number(), v.integer()),
          membership_request_consolidated: v.pipe(v.number(), v.integer()),
          mentioned: v.pipe(v.number(), v.integer()),
          moved_post: v.pipe(v.number(), v.integer()),
          new_features: v.optional(v.pipe(v.number(), v.integer())),
          post_approved: v.pipe(v.number(), v.integer()),
          posted: v.pipe(v.number(), v.integer()),
          private_message: v.pipe(v.number(), v.integer()),
          question_answer_user_commented: v.optional(v.pipe(v.number(), v.integer())),
          quoted: v.pipe(v.number(), v.integer()),
          reaction: v.pipe(v.number(), v.integer()),
          replied: v.pipe(v.number(), v.integer()),
          topic_reminder: v.pipe(v.number(), v.integer()),
          votes_released: v.pipe(v.number(), v.integer()),
          watching_category_or_tag: v.pipe(v.number(), v.integer()),
          watching_first_post: v.pipe(v.number(), v.integer()),
        }),
        periods: v.array(v.any()),
        post_action_types: v.array(
          v.strictObject({
            description: v.string(),
            id: v.nullable(v.pipe(v.number(), v.integer())),
            is_custom_flag: v.boolean(),
            is_flag: v.boolean(),
            name: v.string(),
            name_key: v.nullable(v.string()),
            short_description: v.string(),
          }),
        ),
        post_types: v.strictObject({
          moderator_action: v.pipe(v.number(), v.integer()),
          regular: v.pipe(v.number(), v.integer()),
          small_action: v.pipe(v.number(), v.integer()),
          whisper: v.pipe(v.number(), v.integer()),
        }),
        show_welcome_topic_banner: v.optional(v.boolean()),
        tags_filter_regexp: v.string(),
        top_menu_items: v.array(v.any()),
        top_tags: v.array(v.any()),
        topic_featured_link_allowed_category_ids: v.array(v.any()),
        topic_flag_types: v.array(
          v.strictObject({
            description: v.string(),
            id: v.nullable(v.pipe(v.number(), v.integer())),
            is_custom_flag: v.boolean(),
            is_flag: v.boolean(),
            name: v.string(),
            name_key: v.nullable(v.string()),
            short_description: v.string(),
          }),
        ),
        trust_levels: v.strictObject({
          basic: v.pipe(v.number(), v.integer()),
          leader: v.pipe(v.number(), v.integer()),
          member: v.pipe(v.number(), v.integer()),
          newuser: v.pipe(v.number(), v.integer()),
          regular: v.pipe(v.number(), v.integer()),
        }),
        uncategorized_category_id: v.pipe(v.number(), v.integer()),
        user_color_schemes: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            is_dark: v.boolean(),
            name: v.string(),
          }),
        ),
        user_field_max_length: v.pipe(v.number(), v.integer()),
        user_fields: v.array(v.any()),
        user_themes: v.array(
          v.strictObject({
            color_scheme_id: v.nullable(v.pipe(v.number(), v.integer())),
            default: v.boolean(),
            name: v.string(),
            theme_id: v.pipe(v.number(), v.integer()),
          }),
        ),
        watched_words_link: v.nullable(v.string()),
        watched_words_replace: v.nullable(v.string()),
        whispers_allowed_groups_names: v.optional(v.array(v.any())),
        wizard_required: v.optional(v.boolean()),
      }),
    ),
  putTIdJson: oc
    .route({
      method: 'PUT',
      path: '/t/-/{id}.json',
      tags: ['Topics'],
      summary: 'Update a topic',
      successDescription: 'topic updated',
    })
    .input(
      v.object({
        id: v.string(),
        topic: v.optional(
          v.partial(v.object({ category_id: v.pipe(v.number(), v.integer()), title: v.string() })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          basic_topic: v.partial(
            v.object({
              fancy_title: v.string(),
              id: v.pipe(v.number(), v.integer()),
              posts_count: v.pipe(v.number(), v.integer()),
              slug: v.string(),
              title: v.string(),
            }),
          ),
        }),
      ),
    ),
  getTExternalIdExternalIdJson: oc
    .route({
      method: 'GET',
      path: '/t/external_id/{external_id}.json',
      tags: ['Topics'],
      summary: 'Get topic by external_id',
    })
    .input(v.object({ external_id: v.string() })),
  getTIdJson: oc
    .route({
      method: 'GET',
      path: '/t/{id}.json',
      tags: ['Topics'],
      summary: 'Get a single topic',
      successDescription: 'specific posts',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.strictObject({
        actions_summary: v.array(
          v.strictObject({
            can_act: v.boolean(),
            count: v.pipe(v.number(), v.integer()),
            hidden: v.boolean(),
            id: v.pipe(v.number(), v.integer()),
          }),
        ),
        archetype: v.string(),
        archived: v.boolean(),
        bookmarked: v.boolean(),
        bookmarks: v.array(v.any()),
        category_id: v.pipe(v.number(), v.integer()),
        chunk_size: v.pipe(v.number(), v.integer()),
        closed: v.boolean(),
        created_at: v.string(),
        current_post_number: v.optional(v.pipe(v.number(), v.integer())),
        deleted_at: v.nullable(v.string()),
        deleted_by: v.nullable(v.string()),
        details: v.strictObject({
          can_archive_topic: v.boolean(),
          can_close_topic: v.boolean(),
          can_convert_topic: v.boolean(),
          can_create_post: v.boolean(),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          can_edit_staff_notes: v.boolean(),
          can_flag_topic: v.optional(v.boolean()),
          can_invite_to: v.optional(v.boolean()),
          can_invite_via_email: v.optional(v.boolean()),
          can_moderate_category: v.boolean(),
          can_move_posts: v.boolean(),
          can_pin_unpin_topic: v.boolean(),
          can_remove_allowed_users: v.boolean(),
          can_remove_self_id: v.pipe(v.number(), v.integer()),
          can_reply_as_new_topic: v.boolean(),
          can_review_topic: v.boolean(),
          can_split_merge_topic: v.boolean(),
          can_toggle_topic_visibility: v.boolean(),
          created_by: v.strictObject({
            avatar_template: v.string(),
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            username: v.string(),
          }),
          last_poster: v.strictObject({
            avatar_template: v.string(),
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            username: v.string(),
          }),
          notification_level: v.pipe(v.number(), v.integer()),
          participants: v.optional(
            v.array(
              v.strictObject({
                admin: v.boolean(),
                avatar_template: v.string(),
                flair_bg_color: v.nullable(v.string()),
                flair_color: v.nullable(v.string()),
                flair_name: v.nullable(v.string()),
                flair_url: v.nullable(v.string()),
                id: v.pipe(v.number(), v.integer()),
                moderator: v.boolean(),
                name: v.string(),
                post_count: v.pipe(v.number(), v.integer()),
                primary_group_name: v.nullable(v.string()),
                trust_level: v.pipe(v.number(), v.integer()),
                username: v.string(),
              }),
            ),
          ),
        }),
        draft: v.nullable(v.string()),
        draft_key: v.string(),
        draft_sequence: v.pipe(v.number(), v.integer()),
        fancy_title: v.string(),
        featured_link: v.nullable(v.string()),
        has_deleted: v.boolean(),
        has_summary: v.boolean(),
        highest_post_number: v.nullable(v.pipe(v.number(), v.integer())),
        id: v.pipe(v.number(), v.integer()),
        image_url: v.nullable(v.string()),
        last_posted_at: v.nullable(v.string()),
        like_count: v.pipe(v.number(), v.integer()),
        message_bus_last_id: v.pipe(v.number(), v.integer()),
        participant_count: v.pipe(v.number(), v.integer()),
        pinned: v.boolean(),
        pinned_at: v.nullable(v.string()),
        pinned_globally: v.boolean(),
        pinned_until: v.nullable(v.string()),
        post_stream: v.strictObject({
          posts: v.array(
            v.strictObject({
              actions_summary: v.array(
                v.strictObject({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
              ),
              admin: v.boolean(),
              avatar_template: v.string(),
              bookmarked: v.boolean(),
              can_delete: v.boolean(),
              can_edit: v.boolean(),
              can_recover: v.boolean(),
              can_view_edit_history: v.boolean(),
              can_wiki: v.boolean(),
              cooked: v.string(),
              created_at: v.string(),
              deleted_at: v.nullable(v.string()),
              display_username: v.string(),
              edit_reason: v.nullable(v.string()),
              flair_bg_color: v.nullable(v.string()),
              flair_color: v.nullable(v.string()),
              flair_name: v.nullable(v.string()),
              flair_url: v.nullable(v.string()),
              hidden: v.boolean(),
              id: v.pipe(v.number(), v.integer()),
              incoming_link_count: v.pipe(v.number(), v.integer()),
              link_counts: v.array(
                v.strictObject({
                  clicks: v.pipe(v.number(), v.integer()),
                  internal: v.boolean(),
                  reflection: v.boolean(),
                  title: v.string(),
                  url: v.string(),
                }),
              ),
              moderator: v.boolean(),
              name: v.string(),
              post_number: v.pipe(v.number(), v.integer()),
              post_type: v.pipe(v.number(), v.integer()),
              primary_group_name: v.nullable(v.string()),
              quote_count: v.pipe(v.number(), v.integer()),
              read: v.boolean(),
              readers_count: v.pipe(v.number(), v.integer()),
              reads: v.pipe(v.number(), v.integer()),
              reply_count: v.pipe(v.number(), v.integer()),
              reply_to_post_number: v.nullable(v.string()),
              reviewable_id: v.pipe(v.number(), v.integer()),
              reviewable_score_count: v.pipe(v.number(), v.integer()),
              reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
              score: v.pipe(v.number(), v.integer()),
              staff: v.boolean(),
              topic_id: v.pipe(v.number(), v.integer()),
              topic_slug: v.string(),
              trust_level: v.pipe(v.number(), v.integer()),
              updated_at: v.string(),
              user_deleted: v.boolean(),
              user_id: v.pipe(v.number(), v.integer()),
              user_title: v.nullable(v.string()),
              username: v.string(),
              version: v.pipe(v.number(), v.integer()),
              wiki: v.boolean(),
              yours: v.boolean(),
            }),
          ),
          stream: v.array(v.any()),
        }),
        posts_count: v.pipe(v.number(), v.integer()),
        reply_count: v.pipe(v.number(), v.integer()),
        show_read_indicator: v.boolean(),
        slow_mode_enabled_until: v.nullable(v.string()),
        slow_mode_seconds: v.pipe(v.number(), v.integer()),
        slug: v.string(),
        suggested_topics: v.array(
          v.strictObject({
            archetype: v.string(),
            archived: v.boolean(),
            bookmarked: v.nullable(v.string()),
            bumped: v.boolean(),
            bumped_at: v.string(),
            category_id: v.pipe(v.number(), v.integer()),
            closed: v.boolean(),
            created_at: v.string(),
            excerpt: v.string(),
            fancy_title: v.string(),
            featured_link: v.nullable(v.string()),
            highest_post_number: v.pipe(v.number(), v.integer()),
            id: v.pipe(v.number(), v.integer()),
            image_url: v.nullable(v.string()),
            last_posted_at: v.nullable(v.string()),
            like_count: v.pipe(v.number(), v.integer()),
            liked: v.nullable(v.string()),
            pinned: v.boolean(),
            posters: v.array(
              v.strictObject({
                description: v.string(),
                extras: v.string(),
                user: v.strictObject({
                  avatar_template: v.string(),
                  id: v.pipe(v.number(), v.integer()),
                  name: v.string(),
                  username: v.string(),
                }),
              }),
            ),
            posts_count: v.pipe(v.number(), v.integer()),
            reply_count: v.pipe(v.number(), v.integer()),
            slug: v.string(),
            tags: v.array(v.any()),
            tags_descriptions: v.partial(v.strictObject({})),
            title: v.string(),
            unpinned: v.nullable(v.string()),
            unseen: v.boolean(),
            views: v.pipe(v.number(), v.integer()),
            visible: v.boolean(),
          }),
        ),
        tags: v.array(v.any()),
        tags_descriptions: v.partial(v.strictObject({})),
        thumbnails: v.nullable(v.string()),
        timeline_lookup: v.array(v.any()),
        title: v.string(),
        topic_timer: v.nullable(v.string()),
        unpinned: v.nullable(v.string()),
        user_id: v.pipe(v.number(), v.integer()),
        views: v.pipe(v.number(), v.integer()),
        visible: v.boolean(),
        word_count: v.nullable(v.pipe(v.number(), v.integer())),
      }),
    ),
  deleteTIdJson: oc
    .route({
      method: 'DELETE',
      path: '/t/{id}.json',
      tags: ['Topics'],
      summary: 'Remove a topic',
      successDescription: 'specific posts',
    })
    .input(v.object({ id: v.string() })),
  putTIdBookmarkJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/bookmark.json',
      tags: ['Topics'],
      summary: 'Bookmark topic',
      successDescription: 'topic updated',
    })
    .input(v.object({ id: v.string() })),
  putTIdChangeTimestampJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/change-timestamp.json',
      tags: ['Topics'],
      summary: 'Update topic timestamp',
      successDescription: 'topic updated',
    })
    .input(
      v.object({
        id: v.string(),
        timestamp: v.pipe(v.string(), v.metadata({ examples: ['1594291380'] })),
      }),
    )
    .output(v.partial(v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))),
  postTIdInviteJson: oc
    .route({
      method: 'POST',
      path: '/t/{id}/invite.json',
      tags: ['Topics', 'Invites'],
      summary: 'Invite to topic',
      successDescription: 'topic updated',
    })
    .input(
      v.object({ id: v.string(), email: v.optional(v.string()), user: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              avatar_template: v.string(),
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              username: v.string(),
            }),
          ),
        }),
      ),
    ),
  postTIdNotificationsJson: oc
    .route({
      method: 'POST',
      path: '/t/{id}/notifications.json',
      tags: ['Topics'],
      summary: 'Set notification level',
      successDescription: 'topic updated',
    })
    .input(v.object({ id: v.string(), notification_level: v.picklist(['0', '1', '2', '3']) }))
    .output(v.partial(v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))),
  getTIdPostsJson: oc
    .route({
      method: 'GET',
      path: '/t/{id}/posts.json',
      tags: ['Topics'],
      summary: 'Get specific posts from a topic',
      successDescription: 'specific posts',
    })
    .input(v.object({ id: v.string(), 'post_ids[]': v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          post_stream: v.partial(
            v.object({
              posts: v.array(
                v.partial(
                  v.object({
                    actions_summary: v.array(
                      v.partial(
                        v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
                      ),
                    ),
                    admin: v.boolean(),
                    avatar_template: v.string(),
                    can_delete: v.boolean(),
                    can_edit: v.boolean(),
                    can_recover: v.boolean(),
                    can_view_edit_history: v.boolean(),
                    can_wiki: v.boolean(),
                    cooked: v.string(),
                    created_at: v.string(),
                    deleted_at: v.nullable(v.string()),
                    display_username: v.nullable(v.string()),
                    edit_reason: v.nullable(v.string()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    flair_name: v.nullable(v.string()),
                    flair_url: v.nullable(v.string()),
                    hidden: v.boolean(),
                    id: v.pipe(v.number(), v.integer()),
                    incoming_link_count: v.pipe(v.number(), v.integer()),
                    moderator: v.boolean(),
                    name: v.nullable(v.string()),
                    post_number: v.pipe(v.number(), v.integer()),
                    post_type: v.pipe(v.number(), v.integer()),
                    primary_group_name: v.nullable(v.string()),
                    quote_count: v.pipe(v.number(), v.integer()),
                    read: v.boolean(),
                    readers_count: v.pipe(v.number(), v.integer()),
                    reads: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    reply_to_post_number: v.nullable(v.string()),
                    reviewable_id: v.pipe(v.number(), v.integer()),
                    reviewable_score_count: v.pipe(v.number(), v.integer()),
                    reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                    score: v.pipe(v.number(), v.integer()),
                    staff: v.boolean(),
                    topic_id: v.pipe(v.number(), v.integer()),
                    topic_slug: v.string(),
                    trust_level: v.pipe(v.number(), v.integer()),
                    updated_at: v.string(),
                    user_deleted: v.boolean(),
                    user_id: v.pipe(v.number(), v.integer()),
                    user_title: v.nullable(v.string()),
                    username: v.string(),
                    version: v.pipe(v.number(), v.integer()),
                    wiki: v.boolean(),
                    yours: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
  putTIdStatusJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/status.json',
      tags: ['Topics'],
      summary: 'Update the status of a topic',
      successDescription: 'topic updated',
    })
    .input(
      v.object({
        id: v.string(),
        enabled: v.picklist(['true', 'false']),
        status: v.picklist(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        until: v.optional(
          v.pipe(
            v.string(),
            v.description('Only required for `pinned` and `pinned_globally`'),
            v.metadata({ examples: ['2030-12-31'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
          topic_status_update: v.nullable(v.string()),
        }),
      ),
    ),
  postTIdTimerJson: oc
    .route({
      method: 'POST',
      path: '/t/{id}/timer.json',
      tags: ['Topics'],
      summary: 'Create topic timer',
      successDescription: 'topic updated',
    })
    .input(
      v.object({
        id: v.string(),
        based_on_last_post: v.optional(v.boolean()),
        category_id: v.optional(v.pipe(v.number(), v.integer())),
        status_type: v.optional(v.string()),
        time: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          based_on_last_post: v.boolean(),
          category_id: v.nullable(v.string()),
          closed: v.boolean(),
          duration: v.nullable(v.string()),
          execute_at: v.string(),
          success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
        }),
      ),
    ),
  getTagNameJson: oc
    .route({
      method: 'GET',
      path: '/tag/{name}.json',
      tags: ['Tags'],
      summary: 'Get a specific tag',
      successDescription: 'notifications',
    })
    .input(v.object({ name: v.string() }))
    .output(
      v.partial(
        v.object({
          primary_groups: v.array(v.any()),
          topic_list: v.partial(
            v.object({
              can_create_topic: v.boolean(),
              draft: v.nullable(v.string()),
              draft_key: v.string(),
              draft_sequence: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              tags: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    staff: v.boolean(),
                    topic_count: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
              topics: v.array(
                v.partial(
                  v.object({
                    archetype: v.string(),
                    archived: v.boolean(),
                    bookmarked: v.boolean(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    closed: v.boolean(),
                    created_at: v.string(),
                    fancy_title: v.string(),
                    featured_link: v.nullable(v.string()),
                    has_summary: v.boolean(),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    last_posted_at: v.string(),
                    last_poster_username: v.string(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    liked: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    pinned_globally: v.boolean(),
                    posters: v.array(
                      v.partial(
                        v.object({
                          description: v.string(),
                          extras: v.string(),
                          primary_group_id: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    slug: v.string(),
                    tags: v.array(v.any()),
                    title: v.string(),
                    unpinned: v.nullable(v.string()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    unseen: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    visible: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
          users: v.array(
            v.partial(
              v.object({
                avatar_template: v.string(),
                id: v.pipe(v.number(), v.integer()),
                name: v.nullable(v.string()),
                username: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getTagGroupsJson: oc
    .route({
      method: 'GET',
      path: '/tag_groups.json',
      tags: ['Tags'],
      summary: 'Get a list of tag groups',
      successDescription: 'tags',
    })
    .output(
      v.partial(
        v.object({
          tag_groups: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                one_per_topic: v.boolean(),
                parent_tag_name: v.array(v.any()),
                permissions: v.partial(v.object({ staff: v.pipe(v.number(), v.integer()) })),
                tag_names: v.array(v.any()),
              }),
            ),
          ),
        }),
      ),
    ),
  postTagGroupsJson: oc
    .route({
      method: 'POST',
      path: '/tag_groups.json',
      tags: ['Tags'],
      summary: 'Creates a tag group',
      successDescription: 'tag group created',
    })
    .input(v.strictObject({ name: v.string() }))
    .output(
      v.strictObject({
        tag_group: v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          one_per_topic: v.boolean(),
          parent_tag_name: v.array(v.any()),
          permissions: v.object({}),
          tag_names: v.array(v.any()),
        }),
      }),
    ),
  getTagGroupsIdJson: oc
    .route({
      method: 'GET',
      path: '/tag_groups/{id}.json',
      tags: ['Tags'],
      summary: 'Get a single tag group',
      successDescription: 'notifications',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          tag_group: v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              one_per_topic: v.boolean(),
              parent_tag_name: v.array(v.any()),
              permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
              tag_names: v.array(v.any()),
            }),
          ),
        }),
      ),
    ),
  putTagGroupsIdJson: oc
    .route({
      method: 'PUT',
      path: '/tag_groups/{id}.json',
      tags: ['Tags'],
      summary: 'Update tag group',
      successDescription: 'Tag group updated',
    })
    .input(v.object({ id: v.string(), name: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          success: v.string(),
          tag_group: v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              one_per_topic: v.boolean(),
              parent_tag_name: v.array(v.any()),
              permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
              tag_names: v.array(v.any()),
            }),
          ),
        }),
      ),
    ),
  getTagsJson: oc
    .route({
      method: 'GET',
      path: '/tags.json',
      tags: ['Tags'],
      summary: 'Get a list of tags',
      successDescription: 'notifications',
    })
    .output(
      v.partial(
        v.object({
          extras: v.partial(v.object({ categories: v.array(v.any()) })),
          tags: v.array(
            v.partial(
              v.object({
                count: v.pipe(v.number(), v.integer()),
                id: v.string(),
                pm_count: v.pipe(v.number(), v.integer()),
                target_tag: v.nullable(v.string()),
                text: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getTopJson: oc
    .route({
      method: 'GET',
      path: '/top.json',
      tags: ['Topics'],
      summary: 'Get the top topics filtered by period',
      successDescription: 'response',
    })
    .input(v.object({ period: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          primary_groups: v.array(v.any()),
          topic_list: v.partial(
            v.object({
              can_create_topic: v.boolean(),
              draft: v.nullable(v.string()),
              draft_key: v.string(),
              draft_sequence: v.pipe(v.number(), v.integer()),
              for_period: v.string(),
              per_page: v.pipe(v.number(), v.integer()),
              topics: v.array(
                v.partial(
                  v.object({
                    archetype: v.string(),
                    archived: v.boolean(),
                    bookmarked: v.boolean(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    closed: v.boolean(),
                    created_at: v.string(),
                    fancy_title: v.string(),
                    featured_link: v.nullable(v.string()),
                    has_summary: v.boolean(),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    last_posted_at: v.string(),
                    last_poster_username: v.string(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    liked: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    op_like_count: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    pinned_globally: v.boolean(),
                    posters: v.array(
                      v.partial(
                        v.object({
                          description: v.string(),
                          extras: v.nullable(v.string()),
                          primary_group_id: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    slug: v.string(),
                    title: v.string(),
                    unpinned: v.boolean(),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    unseen: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    visible: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
          users: v.array(
            v.partial(
              v.object({
                avatar_template: v.string(),
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                username: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getTopicsPrivateMessagesSentUsernameJson: oc
    .route({
      method: 'GET',
      path: '/topics/private-messages-sent/{username}.json',
      tags: ['Private Messages'],
      summary: 'Get a list of private messages sent for a user',
      successDescription: 'private messages',
    })
    .input(v.object({ username: v.string() }))
    .output(
      v.partial(
        v.object({
          primary_groups: v.array(v.any()),
          topic_list: v.partial(
            v.object({
              can_create_topic: v.boolean(),
              draft: v.nullable(v.string()),
              draft_key: v.string(),
              draft_sequence: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              topics: v.array(
                v.partial(
                  v.object({
                    allowed_user_count: v.pipe(v.number(), v.integer()),
                    archetype: v.string(),
                    archived: v.boolean(),
                    bookmarked: v.boolean(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    category_id: v.nullable(v.string()),
                    closed: v.boolean(),
                    created_at: v.string(),
                    fancy_title: v.string(),
                    featured_link: v.nullable(v.string()),
                    has_summary: v.boolean(),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    last_posted_at: v.string(),
                    last_poster_username: v.string(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    liked: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    participants: v.array(v.any()),
                    pinned: v.boolean(),
                    pinned_globally: v.boolean(),
                    posters: v.array(
                      v.partial(
                        v.object({
                          description: v.string(),
                          extras: v.string(),
                          primary_group_id: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    slug: v.string(),
                    title: v.string(),
                    unpinned: v.nullable(v.string()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    unseen: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    visible: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
          users: v.array(
            v.partial(
              v.object({
                avatar_template: v.string(),
                id: v.pipe(v.number(), v.integer()),
                name: v.nullable(v.string()),
                username: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getTopicsPrivateMessagesUsernameJson: oc
    .route({
      method: 'GET',
      path: '/topics/private-messages/{username}.json',
      tags: ['Private Messages'],
      summary: 'Get a list of private messages for a user',
      successDescription: 'private messages',
    })
    .input(v.object({ username: v.string() }))
    .output(
      v.partial(
        v.object({
          primary_groups: v.array(v.any()),
          topic_list: v.partial(
            v.object({
              can_create_topic: v.boolean(),
              draft: v.nullable(v.string()),
              draft_key: v.string(),
              draft_sequence: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              topics: v.array(
                v.partial(
                  v.object({
                    allowed_user_count: v.pipe(v.number(), v.integer()),
                    archetype: v.string(),
                    archived: v.boolean(),
                    bookmarked: v.boolean(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    category_id: v.nullable(v.string()),
                    closed: v.boolean(),
                    created_at: v.string(),
                    fancy_title: v.string(),
                    featured_link: v.nullable(v.string()),
                    has_summary: v.boolean(),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    id: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    last_posted_at: v.string(),
                    last_poster_username: v.string(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    liked: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    participants: v.array(
                      v.partial(
                        v.object({
                          description: v.nullable(v.string()),
                          extras: v.string(),
                          primary_group_id: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    pinned: v.boolean(),
                    pinned_globally: v.boolean(),
                    posters: v.array(
                      v.partial(
                        v.object({
                          description: v.string(),
                          extras: v.string(),
                          primary_group_id: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    slug: v.string(),
                    title: v.string(),
                    unpinned: v.nullable(v.string()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    unseen: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    visible: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
          users: v.array(
            v.partial(
              v.object({
                avatar_template: v.string(),
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                username: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getUByExternalExternalIdJson: oc
    .route({
      method: 'GET',
      path: '/u/by-external/{external_id}.json',
      tags: ['Users'],
      summary: 'Get a user by external_id',
      successDescription: 'user response',
    })
    .input(v.object({ external_id: v.string() }))
    .output(
      v.strictObject({
        user: v.strictObject({
          admin: v.boolean(),
          allowed_pm_usernames: v.array(v.any()),
          avatar_template: v.string(),
          badge_count: v.pipe(v.number(), v.integer()),
          can_be_deleted: v.boolean(),
          can_change_bio: v.boolean(),
          can_change_location: v.boolean(),
          can_change_tracking_preferences: v.boolean(),
          can_change_website: v.boolean(),
          can_delete_all_posts: v.boolean(),
          can_edit: v.boolean(),
          can_edit_email: v.boolean(),
          can_edit_name: v.boolean(),
          can_edit_username: v.boolean(),
          can_ignore_user: v.boolean(),
          can_mute_user: v.boolean(),
          can_send_private_message_to_user: v.boolean(),
          can_send_private_messages: v.boolean(),
          can_upload_profile_header: v.boolean(),
          can_upload_user_card_background: v.boolean(),
          created_at: v.string(),
          custom_fields: v.partial(v.strictObject({ first_name: v.nullable(v.string()) })),
          featured_topic: v.nullable(v.string()),
          featured_user_badge_ids: v.array(v.any()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_group_id: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          group_users: v.array(
            v.strictObject({
              group_id: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              owner: v.optional(v.boolean()),
              user_id: v.pipe(v.number(), v.integer()),
            }),
          ),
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
          has_title_badges: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          ignored: v.boolean(),
          ignored_usernames: v.array(v.any()),
          invited_by: v.nullable(v.string()),
          last_posted_at: v.nullable(v.string()),
          last_seen_at: v.nullable(v.string()),
          locale: v.nullable(v.string()),
          mailing_list_posts_per_day: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          muted: v.boolean(),
          muted_category_ids: v.array(v.any()),
          muted_tags: v.array(v.any()),
          muted_usernames: v.array(v.any()),
          name: v.string(),
          pending_count: v.pipe(v.number(), v.integer()),
          pending_posts_count: v.optional(v.pipe(v.number(), v.integer())),
          post_count: v.pipe(v.number(), v.integer()),
          primary_group_id: v.nullable(v.string()),
          primary_group_name: v.nullable(v.string()),
          profile_view_count: v.pipe(v.number(), v.integer()),
          recent_time_read: v.pipe(v.number(), v.integer()),
          regular_category_ids: v.array(v.any()),
          second_factor_backup_enabled: v.optional(v.boolean()),
          second_factor_enabled: v.boolean(),
          staged: v.boolean(),
          system_avatar_template: v.string(),
          system_avatar_upload_id: v.nullable(v.string()),
          time_read: v.pipe(v.number(), v.integer()),
          title: v.nullable(v.string()),
          tracked_category_ids: v.array(v.any()),
          tracked_tags: v.array(v.any()),
          trust_level: v.pipe(v.number(), v.integer()),
          uploaded_avatar_id: v.nullable(v.string()),
          use_logo_small_as_avatar: v.boolean(),
          user_api_keys: v.nullable(v.string()),
          user_auth_tokens: v.array(
            v.strictObject({
              browser: v.string(),
              client_ip: v.string(),
              created_at: v.string(),
              device: v.string(),
              icon: v.string(),
              id: v.pipe(v.number(), v.integer()),
              is_active: v.boolean(),
              location: v.string(),
              os: v.string(),
              seen_at: v.string(),
            }),
          ),
          user_fields: v.optional(
            v.strictObject({ '1': v.nullable(v.string()), '2': v.nullable(v.string()) }),
          ),
          user_notification_schedule: v.strictObject({
            day_0_end_time: v.pipe(v.number(), v.integer()),
            day_0_start_time: v.pipe(v.number(), v.integer()),
            day_1_end_time: v.pipe(v.number(), v.integer()),
            day_1_start_time: v.pipe(v.number(), v.integer()),
            day_2_end_time: v.pipe(v.number(), v.integer()),
            day_2_start_time: v.pipe(v.number(), v.integer()),
            day_3_end_time: v.pipe(v.number(), v.integer()),
            day_3_start_time: v.pipe(v.number(), v.integer()),
            day_4_end_time: v.pipe(v.number(), v.integer()),
            day_4_start_time: v.pipe(v.number(), v.integer()),
            day_5_end_time: v.pipe(v.number(), v.integer()),
            day_5_start_time: v.pipe(v.number(), v.integer()),
            day_6_end_time: v.pipe(v.number(), v.integer()),
            day_6_start_time: v.pipe(v.number(), v.integer()),
            enabled: v.boolean(),
          }),
          user_option: v.strictObject({
            allow_private_messages: v.boolean(),
            auto_track_topics_after_msecs: v.pipe(v.number(), v.integer()),
            automatically_unpin_topics: v.boolean(),
            bookmark_auto_delete_preference: v.optional(v.pipe(v.number(), v.integer())),
            color_scheme_id: v.nullable(v.string()),
            dark_scheme_id: v.nullable(v.string()),
            default_calendar: v.optional(v.string()),
            digest_after_minutes: v.pipe(v.number(), v.integer()),
            dynamic_favicon: v.boolean(),
            email_digests: v.boolean(),
            email_in_reply_to: v.boolean(),
            email_level: v.pipe(v.number(), v.integer()),
            email_messages_level: v.pipe(v.number(), v.integer()),
            email_previous_replies: v.pipe(v.number(), v.integer()),
            enable_allowed_pm_users: v.boolean(),
            enable_defer: v.boolean(),
            enable_quoting: v.boolean(),
            external_links_in_new_tab: v.boolean(),
            hide_profile_and_presence: v.boolean(),
            homepage_id: v.nullable(v.string()),
            include_tl0_in_digests: v.boolean(),
            like_notification_frequency: v.pipe(v.number(), v.integer()),
            mailing_list_mode: v.boolean(),
            mailing_list_mode_frequency: v.pipe(v.number(), v.integer()),
            new_topic_duration_minutes: v.pipe(v.number(), v.integer()),
            notification_level_when_replying: v.pipe(v.number(), v.integer()),
            oldest_search_log_date: v.optional(v.nullable(v.string())),
            seen_popups: v.optional(v.nullable(v.array(v.any()))),
            sidebar_list_destination: v.optional(v.string()),
            skip_new_user_tips: v.boolean(),
            text_size: v.string(),
            text_size_seq: v.pipe(v.number(), v.integer()),
            theme_ids: v.array(v.any()),
            theme_key_seq: v.pipe(v.number(), v.integer()),
            timezone: v.nullable(v.string()),
            title_count_mode: v.string(),
            user_id: v.pipe(v.number(), v.integer()),
          }),
          username: v.string(),
          watched_category_ids: v.array(v.any()),
          watched_first_post_category_ids: v.array(v.any()),
          watched_tags: v.array(v.any()),
          watching_first_post_tags: v.array(v.any()),
        }),
        user_badges: v.array(v.any()),
      }),
    ),
  getUByExternalProviderExternalIdJson: oc
    .route({
      method: 'GET',
      path: '/u/by-external/{provider}/{external_id}.json',
      tags: ['Users'],
      summary: 'Get a user by identity provider external ID',
      successDescription: 'user response',
    })
    .input(v.object({ provider: v.string(), external_id: v.string() }))
    .output(
      v.strictObject({
        user: v.strictObject({
          admin: v.boolean(),
          allowed_pm_usernames: v.array(v.any()),
          avatar_template: v.string(),
          badge_count: v.pipe(v.number(), v.integer()),
          can_be_deleted: v.boolean(),
          can_change_bio: v.boolean(),
          can_change_location: v.boolean(),
          can_change_tracking_preferences: v.boolean(),
          can_change_website: v.boolean(),
          can_delete_all_posts: v.boolean(),
          can_edit: v.boolean(),
          can_edit_email: v.boolean(),
          can_edit_name: v.boolean(),
          can_edit_username: v.boolean(),
          can_ignore_user: v.boolean(),
          can_mute_user: v.boolean(),
          can_send_private_message_to_user: v.boolean(),
          can_send_private_messages: v.boolean(),
          can_upload_profile_header: v.boolean(),
          can_upload_user_card_background: v.boolean(),
          created_at: v.string(),
          custom_fields: v.partial(v.strictObject({ first_name: v.nullable(v.string()) })),
          featured_topic: v.nullable(v.string()),
          featured_user_badge_ids: v.array(v.any()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_group_id: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          group_users: v.array(
            v.strictObject({
              group_id: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              owner: v.optional(v.boolean()),
              user_id: v.pipe(v.number(), v.integer()),
            }),
          ),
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
          has_title_badges: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          ignored: v.boolean(),
          ignored_usernames: v.array(v.any()),
          invited_by: v.nullable(v.string()),
          last_posted_at: v.nullable(v.string()),
          last_seen_at: v.nullable(v.string()),
          locale: v.nullable(v.string()),
          mailing_list_posts_per_day: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          muted: v.boolean(),
          muted_category_ids: v.array(v.any()),
          muted_tags: v.array(v.any()),
          muted_usernames: v.array(v.any()),
          name: v.string(),
          pending_count: v.pipe(v.number(), v.integer()),
          pending_posts_count: v.optional(v.pipe(v.number(), v.integer())),
          post_count: v.pipe(v.number(), v.integer()),
          primary_group_id: v.nullable(v.string()),
          primary_group_name: v.nullable(v.string()),
          profile_view_count: v.pipe(v.number(), v.integer()),
          recent_time_read: v.pipe(v.number(), v.integer()),
          regular_category_ids: v.array(v.any()),
          second_factor_backup_enabled: v.optional(v.boolean()),
          second_factor_enabled: v.boolean(),
          staged: v.boolean(),
          system_avatar_template: v.string(),
          system_avatar_upload_id: v.nullable(v.string()),
          time_read: v.pipe(v.number(), v.integer()),
          title: v.nullable(v.string()),
          tracked_category_ids: v.array(v.any()),
          tracked_tags: v.array(v.any()),
          trust_level: v.pipe(v.number(), v.integer()),
          uploaded_avatar_id: v.nullable(v.string()),
          use_logo_small_as_avatar: v.boolean(),
          user_api_keys: v.nullable(v.string()),
          user_auth_tokens: v.array(
            v.strictObject({
              browser: v.string(),
              client_ip: v.string(),
              created_at: v.string(),
              device: v.string(),
              icon: v.string(),
              id: v.pipe(v.number(), v.integer()),
              is_active: v.boolean(),
              location: v.string(),
              os: v.string(),
              seen_at: v.string(),
            }),
          ),
          user_fields: v.optional(
            v.strictObject({ '1': v.nullable(v.string()), '2': v.nullable(v.string()) }),
          ),
          user_notification_schedule: v.strictObject({
            day_0_end_time: v.pipe(v.number(), v.integer()),
            day_0_start_time: v.pipe(v.number(), v.integer()),
            day_1_end_time: v.pipe(v.number(), v.integer()),
            day_1_start_time: v.pipe(v.number(), v.integer()),
            day_2_end_time: v.pipe(v.number(), v.integer()),
            day_2_start_time: v.pipe(v.number(), v.integer()),
            day_3_end_time: v.pipe(v.number(), v.integer()),
            day_3_start_time: v.pipe(v.number(), v.integer()),
            day_4_end_time: v.pipe(v.number(), v.integer()),
            day_4_start_time: v.pipe(v.number(), v.integer()),
            day_5_end_time: v.pipe(v.number(), v.integer()),
            day_5_start_time: v.pipe(v.number(), v.integer()),
            day_6_end_time: v.pipe(v.number(), v.integer()),
            day_6_start_time: v.pipe(v.number(), v.integer()),
            enabled: v.boolean(),
          }),
          user_option: v.strictObject({
            allow_private_messages: v.boolean(),
            auto_track_topics_after_msecs: v.pipe(v.number(), v.integer()),
            automatically_unpin_topics: v.boolean(),
            bookmark_auto_delete_preference: v.optional(v.pipe(v.number(), v.integer())),
            color_scheme_id: v.nullable(v.string()),
            dark_scheme_id: v.nullable(v.string()),
            default_calendar: v.optional(v.string()),
            digest_after_minutes: v.pipe(v.number(), v.integer()),
            dynamic_favicon: v.boolean(),
            email_digests: v.boolean(),
            email_in_reply_to: v.boolean(),
            email_level: v.pipe(v.number(), v.integer()),
            email_messages_level: v.pipe(v.number(), v.integer()),
            email_previous_replies: v.pipe(v.number(), v.integer()),
            enable_allowed_pm_users: v.boolean(),
            enable_defer: v.boolean(),
            enable_quoting: v.boolean(),
            external_links_in_new_tab: v.boolean(),
            hide_profile_and_presence: v.boolean(),
            homepage_id: v.nullable(v.string()),
            include_tl0_in_digests: v.boolean(),
            like_notification_frequency: v.pipe(v.number(), v.integer()),
            mailing_list_mode: v.boolean(),
            mailing_list_mode_frequency: v.pipe(v.number(), v.integer()),
            new_topic_duration_minutes: v.pipe(v.number(), v.integer()),
            notification_level_when_replying: v.pipe(v.number(), v.integer()),
            oldest_search_log_date: v.optional(v.nullable(v.string())),
            seen_popups: v.optional(v.nullable(v.array(v.any()))),
            sidebar_list_destination: v.optional(v.string()),
            skip_new_user_tips: v.boolean(),
            text_size: v.string(),
            text_size_seq: v.pipe(v.number(), v.integer()),
            theme_ids: v.array(v.any()),
            theme_key_seq: v.pipe(v.number(), v.integer()),
            timezone: v.nullable(v.string()),
            title_count_mode: v.string(),
            user_id: v.pipe(v.number(), v.integer()),
          }),
          username: v.string(),
          watched_category_ids: v.array(v.any()),
          watched_first_post_category_ids: v.array(v.any()),
          watched_tags: v.array(v.any()),
          watching_first_post_tags: v.array(v.any()),
        }),
        user_badges: v.array(v.any()),
      }),
    ),
  getUUsernameJson: oc
    .route({
      method: 'GET',
      path: '/u/{username}.json',
      tags: ['Users'],
      summary: 'Get a single user by username',
      successDescription: 'user response',
    })
    .input(v.object({ username: v.string() }))
    .output(
      v.strictObject({
        user: v.strictObject({
          admin: v.boolean(),
          allowed_pm_usernames: v.array(v.any()),
          avatar_template: v.string(),
          badge_count: v.pipe(v.number(), v.integer()),
          can_be_deleted: v.boolean(),
          can_change_bio: v.boolean(),
          can_change_location: v.boolean(),
          can_change_tracking_preferences: v.boolean(),
          can_change_website: v.boolean(),
          can_delete_all_posts: v.boolean(),
          can_edit: v.boolean(),
          can_edit_email: v.boolean(),
          can_edit_name: v.boolean(),
          can_edit_username: v.boolean(),
          can_ignore_user: v.boolean(),
          can_mute_user: v.boolean(),
          can_send_private_message_to_user: v.boolean(),
          can_send_private_messages: v.boolean(),
          can_upload_profile_header: v.boolean(),
          can_upload_user_card_background: v.boolean(),
          created_at: v.string(),
          custom_fields: v.partial(v.strictObject({ first_name: v.nullable(v.string()) })),
          featured_topic: v.nullable(v.string()),
          featured_user_badge_ids: v.array(v.any()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_group_id: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          group_users: v.array(
            v.strictObject({
              group_id: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              owner: v.optional(v.boolean()),
              user_id: v.pipe(v.number(), v.integer()),
            }),
          ),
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
          has_title_badges: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          ignored: v.boolean(),
          ignored_usernames: v.array(v.any()),
          invited_by: v.nullable(v.string()),
          last_posted_at: v.nullable(v.string()),
          last_seen_at: v.nullable(v.string()),
          locale: v.nullable(v.string()),
          mailing_list_posts_per_day: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          muted: v.boolean(),
          muted_category_ids: v.array(v.any()),
          muted_tags: v.array(v.any()),
          muted_usernames: v.array(v.any()),
          name: v.string(),
          pending_count: v.pipe(v.number(), v.integer()),
          pending_posts_count: v.optional(v.pipe(v.number(), v.integer())),
          post_count: v.pipe(v.number(), v.integer()),
          primary_group_id: v.nullable(v.string()),
          primary_group_name: v.nullable(v.string()),
          profile_view_count: v.pipe(v.number(), v.integer()),
          recent_time_read: v.pipe(v.number(), v.integer()),
          regular_category_ids: v.array(v.any()),
          second_factor_backup_enabled: v.optional(v.boolean()),
          second_factor_enabled: v.boolean(),
          staged: v.boolean(),
          system_avatar_template: v.string(),
          system_avatar_upload_id: v.nullable(v.string()),
          time_read: v.pipe(v.number(), v.integer()),
          title: v.nullable(v.string()),
          tracked_category_ids: v.array(v.any()),
          tracked_tags: v.array(v.any()),
          trust_level: v.pipe(v.number(), v.integer()),
          uploaded_avatar_id: v.nullable(v.string()),
          use_logo_small_as_avatar: v.boolean(),
          user_api_keys: v.nullable(v.string()),
          user_auth_tokens: v.array(
            v.strictObject({
              browser: v.string(),
              client_ip: v.string(),
              created_at: v.string(),
              device: v.string(),
              icon: v.string(),
              id: v.pipe(v.number(), v.integer()),
              is_active: v.boolean(),
              location: v.string(),
              os: v.string(),
              seen_at: v.string(),
            }),
          ),
          user_fields: v.optional(
            v.strictObject({ '1': v.nullable(v.string()), '2': v.nullable(v.string()) }),
          ),
          user_notification_schedule: v.strictObject({
            day_0_end_time: v.pipe(v.number(), v.integer()),
            day_0_start_time: v.pipe(v.number(), v.integer()),
            day_1_end_time: v.pipe(v.number(), v.integer()),
            day_1_start_time: v.pipe(v.number(), v.integer()),
            day_2_end_time: v.pipe(v.number(), v.integer()),
            day_2_start_time: v.pipe(v.number(), v.integer()),
            day_3_end_time: v.pipe(v.number(), v.integer()),
            day_3_start_time: v.pipe(v.number(), v.integer()),
            day_4_end_time: v.pipe(v.number(), v.integer()),
            day_4_start_time: v.pipe(v.number(), v.integer()),
            day_5_end_time: v.pipe(v.number(), v.integer()),
            day_5_start_time: v.pipe(v.number(), v.integer()),
            day_6_end_time: v.pipe(v.number(), v.integer()),
            day_6_start_time: v.pipe(v.number(), v.integer()),
            enabled: v.boolean(),
          }),
          user_option: v.strictObject({
            allow_private_messages: v.boolean(),
            auto_track_topics_after_msecs: v.pipe(v.number(), v.integer()),
            automatically_unpin_topics: v.boolean(),
            bookmark_auto_delete_preference: v.optional(v.pipe(v.number(), v.integer())),
            color_scheme_id: v.nullable(v.string()),
            dark_scheme_id: v.nullable(v.string()),
            default_calendar: v.optional(v.string()),
            digest_after_minutes: v.pipe(v.number(), v.integer()),
            dynamic_favicon: v.boolean(),
            email_digests: v.boolean(),
            email_in_reply_to: v.boolean(),
            email_level: v.pipe(v.number(), v.integer()),
            email_messages_level: v.pipe(v.number(), v.integer()),
            email_previous_replies: v.pipe(v.number(), v.integer()),
            enable_allowed_pm_users: v.boolean(),
            enable_defer: v.boolean(),
            enable_quoting: v.boolean(),
            external_links_in_new_tab: v.boolean(),
            hide_profile_and_presence: v.boolean(),
            homepage_id: v.nullable(v.string()),
            include_tl0_in_digests: v.boolean(),
            like_notification_frequency: v.pipe(v.number(), v.integer()),
            mailing_list_mode: v.boolean(),
            mailing_list_mode_frequency: v.pipe(v.number(), v.integer()),
            new_topic_duration_minutes: v.pipe(v.number(), v.integer()),
            notification_level_when_replying: v.pipe(v.number(), v.integer()),
            oldest_search_log_date: v.optional(v.nullable(v.string())),
            seen_popups: v.optional(v.nullable(v.array(v.any()))),
            sidebar_list_destination: v.optional(v.string()),
            skip_new_user_tips: v.boolean(),
            text_size: v.string(),
            text_size_seq: v.pipe(v.number(), v.integer()),
            theme_ids: v.array(v.any()),
            theme_key_seq: v.pipe(v.number(), v.integer()),
            timezone: v.nullable(v.string()),
            title_count_mode: v.string(),
            user_id: v.pipe(v.number(), v.integer()),
          }),
          username: v.string(),
          watched_category_ids: v.array(v.any()),
          watched_first_post_category_ids: v.array(v.any()),
          watched_tags: v.array(v.any()),
          watching_first_post_tags: v.array(v.any()),
        }),
        user_badges: v.array(v.any()),
      }),
    ),
  putUUsernameJson: oc
    .route({
      method: 'PUT',
      path: '/u/{username}.json',
      tags: ['Users'],
      summary: 'Update a user',
      successDescription: 'user updated',
    })
    .input(
      v.object({
        username: v.string(),
        email: v.optional(v.string()),
        external_ids: v.optional(v.object({})),
        name: v.optional(v.string()),
        password: v.optional(v.string()),
      }),
    )
    .output(v.strictObject({ success: v.string(), user: v.object({}) })),
  getUUsernameEmailsJson: oc
    .route({
      method: 'GET',
      path: '/u/{username}/emails.json',
      tags: ['Users'],
      summary: 'Get email addresses belonging to a user',
      successDescription: 'success response',
    })
    .input(v.object({ username: v.string() }))
    .output(
      v.strictObject({
        associated_accounts: v.array(v.any()),
        email: v.string(),
        secondary_emails: v.array(v.any()),
        unconfirmed_emails: v.array(v.any()),
      }),
    ),
  putUUsernamePreferencesAvatarPickJson: oc
    .route({
      method: 'PUT',
      path: '/u/{username}/preferences/avatar/pick.json',
      tags: ['Users'],
      summary: 'Update avatar',
      successDescription: 'avatar updated',
    })
    .input(
      v.object({
        username: v.string(),
        type: v.picklist(['uploaded', 'custom', 'gravatar', 'system']),
        upload_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  putUUsernamePreferencesEmailJson: oc
    .route({
      method: 'PUT',
      path: '/u/{username}/preferences/email.json',
      tags: ['Users'],
      summary: 'Update email',
      successDescription: 'email updated',
    })
    .input(v.object({ username: v.string(), email: v.pipe(v.string(), v.email()) })),
  putUUsernamePreferencesUsernameJson: oc
    .route({
      method: 'PUT',
      path: '/u/{username}/preferences/username.json',
      tags: ['Users'],
      summary: 'Update username',
      successDescription: 'username updated',
    })
    .input(v.object({ username: v.string(), new_username: v.string() })),
  postUploadsJson: oc
    .route({
      method: 'POST',
      path: '/uploads.json',
      tags: ['Uploads'],
      summary: 'Creates an upload',
      successDescription: 'file uploaded',
    })
    .output(
      v.strictObject({
        dominant_color: v.optional(v.nullable(v.string())),
        extension: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        human_filesize: v.string(),
        id: v.pipe(v.number(), v.integer()),
        original_filename: v.string(),
        retain_hours: v.nullable(v.string()),
        short_path: v.string(),
        short_url: v.string(),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        url: v.string(),
        width: v.pipe(v.number(), v.integer()),
      }),
    ),
  postUploadsAbortMultipartJson: oc
    .route({
      method: 'POST',
      path: '/uploads/abort-multipart.json',
      tags: ['Uploads'],
      summary: 'Abort multipart upload',
      description:
        'This endpoint aborts the multipart upload initiated with /create-multipart.\nThis should be used when cancelling the upload. It does not matter if parts\nwere already uploaded into the external storage provider.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      v.strictObject({
        external_upload_identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          ),
          v.metadata({
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        ),
      }),
    )
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  postUploadsBatchPresignMultipartPartsJson: oc
    .route({
      method: 'POST',
      path: '/uploads/batch-presign-multipart-parts.json',
      tags: ['Uploads'],
      summary: 'Generates batches of presigned URLs for multipart parts',
      description:
        'Multipart uploads are uploaded in chunks or parts to individual presigned\nURLs, similar to the one generated by /generate-presigned-put. The part\nnumbers provided must be between 1 and 10000. The total number of parts\nwill depend on the chunk size in bytes that you intend to use to upload\neach chunk. For example a 12MB file may have 2 5MB chunks and a final\n2MB chunk, for part numbers 1, 2, and 3.\n\nThis endpoint will return a presigned URL for each part number provided,\nwhich you can then use to send PUT requests for the binary chunk corresponding\nto that part. When the part is uploaded, the provider should return an\nETag for the part, and this should be stored along with the part number,\nbecause this is needed to complete the multipart upload.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      v.strictObject({
        part_numbers: v.pipe(
          v.array(v.any()),
          v.description(
            'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
          ),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        presigned_urls: v.pipe(
          v.object({}),
          v.description(
            'The presigned URLs for each part number, which has\nthe part numbers as keys.',
          ),
          v.metadata({
            examples: [
              {
                '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
              },
            ],
          }),
        ),
      }),
    ),
  postUploadsCompleteExternalUploadJson: oc
    .route({
      method: 'POST',
      path: '/uploads/complete-external-upload.json',
      tags: ['Uploads'],
      summary: 'Completes a direct external upload',
      description:
        'Completes an external upload initialized with /get-presigned-put. The\nfile will be moved from its temporary location in external storage to\na final destination in the S3 bucket. An Upload record will also be\ncreated in the database in most cases.\n\nIf a sha1-checksum was provided in the initial request it will also\nbe compared with the uploaded file in storage to make sure the same\nfile was uploaded. The file size will be compared for the same reason.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      v.strictObject({
        for_private_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally set this to true if the upload is for a\nprivate message.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        for_site_setting: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally set this to true if the upload is for a\nsite setting.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        pasted: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /generate-presigned-put\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        dominant_color: v.optional(v.nullable(v.string())),
        extension: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        human_filesize: v.string(),
        id: v.pipe(v.number(), v.integer()),
        original_filename: v.string(),
        retain_hours: v.nullable(v.string()),
        short_path: v.string(),
        short_url: v.string(),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        url: v.string(),
        width: v.pipe(v.number(), v.integer()),
      }),
    ),
  postUploadsCompleteMultipartJson: oc
    .route({
      method: 'POST',
      path: '/uploads/complete-multipart.json',
      tags: ['Uploads'],
      summary: 'Complete multipart upload',
      description:
        'Completes the multipart upload in the external store, and copies the\nfile from its temporary location to its final location in the store.\nAll of the parts must have been uploaded to the external storage provider.\nAn Upload record will be completed in most cases once the file is copied\nto its final location.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      v.strictObject({
        parts: v.pipe(
          v.array(v.any()),
          v.description(
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          ),
          v.metadata({
            examples: [
              [
                { etag: '0c376dcfcc2606f4335bbc732de93344', part_number: 1 },
                { etag: '09ert8cfcc2606f4335bbc732de91122', part_number: 2 },
              ],
            ],
          }),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        dominant_color: v.optional(v.nullable(v.string())),
        extension: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        human_filesize: v.string(),
        id: v.pipe(v.number(), v.integer()),
        original_filename: v.string(),
        retain_hours: v.nullable(v.string()),
        short_path: v.string(),
        short_url: v.string(),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        url: v.string(),
        width: v.pipe(v.number(), v.integer()),
      }),
    ),
  postUploadsCreateMultipartJson: oc
    .route({
      method: 'POST',
      path: '/uploads/create-multipart.json',
      tags: ['Uploads'],
      summary: 'Creates a multipart external upload',
      description:
        'Creates a multipart upload in the external storage provider, storing\na temporary reference to the external upload similar to /get-presigned-put.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      v.strictObject({
        file_name: v.pipe(v.string(), v.metadata({ examples: ['IMG_2021.jpeg'] })),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File size should be represented in bytes.'),
          v.metadata({ examples: [4096] }),
        ),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              'sha1-checksum': v.pipe(
                v.string(),
                v.description(
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                ),
              ),
            }),
          ),
        ),
        upload_type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
    )
    .output(
      v.strictObject({
        external_upload_identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          ),
          v.metadata({
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        ),
        key: v.pipe(
          v.string(),
          v.description('The path of the temporary file on the external storage\nservice.'),
          v.metadata({ examples: ['temp/site/uploads/default/12345/67890.jpg'] }),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    ),
  postUploadsGeneratePresignedPutJson: oc
    .route({
      method: 'POST',
      path: '/uploads/generate-presigned-put.json',
      tags: ['Uploads'],
      summary: 'Initiates a direct external upload',
      description:
        'Direct external uploads bypass the usual method of creating uploads\nvia the POST /uploads route, and upload directly to an external provider,\nwhich by default is S3. This route begins the process, and will return\na unique identifier for the external upload as well as a presigned URL\nwhich is where the file binary blob should be uploaded to.\n\nOnce the upload is complete to the external service, you must call the\nPOST /complete-external-upload route using the unique identifier returned\nby this route, which will create any required Upload record in the Discourse\ndatabase and also move file from its temporary location to the final\ndestination in the external storage service.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      v.strictObject({
        file_name: v.pipe(v.string(), v.metadata({ examples: ['IMG_2021.jpeg'] })),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File size should be represented in bytes.'),
          v.metadata({ examples: [4096] }),
        ),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              'sha1-checksum': v.pipe(
                v.string(),
                v.description(
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                ),
              ),
            }),
          ),
        ),
        type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          key: v.pipe(
            v.string(),
            v.description('The path of the temporary file on the external storage\nservice.'),
            v.metadata({ examples: ['temp/site/uploads/default/12345/67890.jpg'] }),
          ),
          unique_identifier: v.pipe(
            v.string(),
            v.description(
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            ),
            v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
            ),
            v.metadata({
              examples: [
                'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
              ],
            }),
          ),
        }),
      ),
    ),
  getUserBadgesUsernameJson: oc
    .route({
      method: 'GET',
      path: '/user-badges/{username}.json',
      tags: ['Badges', 'Users'],
      summary: 'List badges for a user',
      successDescription: 'success response',
    })
    .input(v.object({ username: v.string() }))
    .output(
      v.strictObject({
        badge_types: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              sort_order: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        badges: v.optional(
          v.array(
            v.strictObject({
              allow_title: v.boolean(),
              badge_grouping_id: v.pipe(v.number(), v.integer()),
              badge_type_id: v.pipe(v.number(), v.integer()),
              description: v.string(),
              enabled: v.boolean(),
              grant_count: v.pipe(v.number(), v.integer()),
              icon: v.string(),
              id: v.pipe(v.number(), v.integer()),
              image_url: v.nullable(v.string()),
              listable: v.boolean(),
              manually_grantable: v.boolean(),
              multiple_grant: v.boolean(),
              name: v.string(),
              slug: v.string(),
              system: v.boolean(),
            }),
          ),
        ),
        granted_bies: v.optional(
          v.array(
            v.strictObject({
              admin: v.boolean(),
              avatar_template: v.string(),
              flair_name: v.nullable(v.string()),
              id: v.pipe(v.number(), v.integer()),
              moderator: v.boolean(),
              name: v.string(),
              trust_level: v.pipe(v.number(), v.integer()),
              username: v.string(),
            }),
          ),
        ),
        user_badges: v.array(
          v.strictObject({
            badge_id: v.pipe(v.number(), v.integer()),
            can_favorite: v.boolean(),
            granted_at: v.string(),
            granted_by_id: v.pipe(v.number(), v.integer()),
            grouping_position: v.pipe(v.number(), v.integer()),
            id: v.pipe(v.number(), v.integer()),
            is_favorite: v.nullable(v.string()),
          }),
        ),
      }),
    ),
  getUserActionsJson: oc
    .route({
      method: 'GET',
      path: '/user_actions.json',
      tags: ['Users'],
      summary: 'Get a list of user actions',
      successDescription: 'response',
    })
    .input(
      v.object({
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        username: v.string(),
        filter: v.string(),
      }),
    )
    .output(
      v.strictObject({
        user_actions: v.array(
          v.strictObject({
            acting_avatar_template: v.string(),
            acting_name: v.nullable(v.string()),
            acting_user_id: v.pipe(v.number(), v.integer()),
            acting_username: v.string(),
            action_code: v.nullable(v.string()),
            action_type: v.pipe(v.number(), v.integer()),
            archived: v.boolean(),
            avatar_template: v.string(),
            category_id: v.pipe(v.number(), v.integer()),
            closed: v.boolean(),
            created_at: v.string(),
            deleted: v.boolean(),
            excerpt: v.string(),
            hidden: v.nullable(v.string()),
            name: v.nullable(v.string()),
            post_id: v.nullable(v.string()),
            post_number: v.pipe(v.number(), v.integer()),
            post_type: v.nullable(v.string()),
            slug: v.string(),
            target_name: v.nullable(v.string()),
            target_user_id: v.pipe(v.number(), v.integer()),
            target_username: v.string(),
            title: v.string(),
            topic_id: v.pipe(v.number(), v.integer()),
            user_id: v.pipe(v.number(), v.integer()),
            username: v.string(),
          }),
        ),
      }),
    ),
  postUserAvatarUsernameRefreshGravatarJson: oc
    .route({
      method: 'POST',
      path: '/user_avatar/{username}/refresh_gravatar.json',
      tags: ['Users', 'Admin'],
      summary: 'Refresh gravatar',
      successDescription: 'response',
    })
    .input(v.object({ username: v.string() }))
    .output(
      v.strictObject({
        gravatar_avatar_template: v.nullable(v.string()),
        gravatar_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
      }),
    ),
  postUsersJson: oc
    .route({
      method: 'POST',
      path: '/users.json',
      tags: ['Users'],
      summary: 'Creates a user',
      successDescription: 'user created',
    })
    .input(
      v.strictObject({
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This param requires an api key in the request header\nor it will be ignored',
            ),
          ),
        ),
        approved: v.optional(v.boolean()),
        email: v.string(),
        external_ids: v.optional(v.object({})),
        name: v.string(),
        password: v.string(),
        'user_fields[1]': v.optional(v.boolean()),
        username: v.string(),
      }),
    )
    .output(
      v.strictObject({
        active: v.boolean(),
        message: v.string(),
        success: v.boolean(),
        user_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
  putUsersPasswordResetTokenJson: oc
    .route({
      method: 'PUT',
      path: '/users/password-reset/{token}.json',
      tags: ['Users'],
      summary: 'Change password',
      successDescription: 'success response',
    })
    .input(v.object({ token: v.string(), password: v.string(), username: v.string() })),
}
