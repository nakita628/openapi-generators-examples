import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z
        .array(z.object({ filename: z.string(), last_modified: z.string(), size: z.int() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    ),
  postAdminBackupsJson: oc
    .route({
      method: 'POST',
      path: '/admin/backups.json',
      tags: ['Backups'],
      summary: 'Create backup',
      successDescription: 'success response',
    })
    .input(z.strictObject({ with_uploads: z.boolean() }))
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
  getAdminBackupsFilename: oc
    .route({
      method: 'GET',
      path: '/admin/backups/{filename}',
      tags: ['Backups'],
      summary: 'Download backup',
      successDescription: 'success response',
    })
    .input(z.object({ filename: z.string(), token: z.string() })),
  putAdminBackupsFilename: oc
    .route({
      method: 'PUT',
      path: '/admin/backups/{filename}',
      tags: ['Backups'],
      summary: 'Send download backup email',
      successDescription: 'success response',
    })
    .input(z.object({ filename: z.string() })),
  getAdminBadgesJson: oc
    .route({
      method: 'GET',
      path: '/admin/badges.json',
      tags: ['Badges'],
      summary: 'List badges',
      successDescription: 'success response',
    })
    .output(
      z.strictObject({
        admin_badges: z.strictObject({
          badge_grouping_ids: z.array(z.any()),
          badge_ids: z.array(z.any()),
          badge_type_ids: z.array(z.any()),
          protected_system_fields: z.array(z.any()),
          triggers: z.strictObject({
            none: z.int(),
            post_action: z.int(),
            post_revision: z.int(),
            trust_level_change: z.int(),
            user_change: z.int(),
          }),
        }),
        badge_groupings: z.array(
          z.strictObject({
            description: z.string().nullable(),
            id: z.int(),
            name: z.string(),
            position: z.int(),
            system: z.boolean(),
          }),
        ),
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
        badges: z.array(
          z.strictObject({
            allow_title: z.boolean(),
            auto_revoke: z.boolean(),
            badge_grouping_id: z.int(),
            badge_type_id: z.int(),
            description: z.string(),
            enabled: z.boolean(),
            grant_count: z.int(),
            i18n_name: z.string().nullable().exactOptional(),
            icon: z.string(),
            id: z.int(),
            image_url: z.string().nullable(),
            listable: z.boolean(),
            long_description: z.string(),
            manually_grantable: z.boolean(),
            multiple_grant: z.boolean(),
            name: z.string(),
            query: z.string().nullable(),
            show_posts: z.boolean(),
            slug: z.string(),
            system: z.boolean(),
            target_posts: z.boolean(),
            trigger: z.int().nullable(),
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
      z.strictObject({
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
        name: z.string().meta({ description: 'The name for the new badge.' }),
      }),
    )
    .output(
      z.strictObject({
        badge: z.strictObject({
          allow_title: z.boolean(),
          auto_revoke: z.boolean(),
          badge_grouping_id: z.int(),
          badge_type_id: z.int(),
          description: z.string(),
          enabled: z.boolean(),
          grant_count: z.int(),
          icon: z.string(),
          id: z.int(),
          image_url: z.string().nullable(),
          listable: z.boolean(),
          long_description: z.string(),
          manually_grantable: z.boolean(),
          multiple_grant: z.boolean(),
          name: z.string(),
          query: z.string().nullable(),
          show_posts: z.boolean(),
          slug: z.string(),
          system: z.boolean(),
          target_posts: z.boolean(),
          trigger: z.string().nullable(),
        }),
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
        name: z.string().meta({ description: 'The name for the new badge.' }),
      }),
    )
    .output(
      z.strictObject({
        badge: z.strictObject({
          allow_title: z.boolean(),
          auto_revoke: z.boolean(),
          badge_grouping_id: z.int(),
          badge_type_id: z.int(),
          description: z.string(),
          enabled: z.boolean(),
          grant_count: z.int(),
          icon: z.string(),
          id: z.int(),
          image_url: z.string().nullable(),
          listable: z.boolean(),
          long_description: z.string(),
          manually_grantable: z.boolean(),
          multiple_grant: z.boolean(),
          name: z.string(),
          query: z.string().nullable(),
          show_posts: z.boolean(),
          slug: z.string(),
          system: z.boolean(),
          target_posts: z.boolean(),
          trigger: z.string().nullable(),
        }),
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.strictObject({
        group: z.strictObject({
          automatic_membership_email_domains: z
            .string()
            .meta({ description: 'pipe|separated' })
            .exactOptional(),
          bio_raw: z.string().meta({ description: 'About Group' }).exactOptional(),
          default_notification_level: z.int().exactOptional(),
          flair_bg_color: z.string().exactOptional(),
          flair_icon: z.string().exactOptional(),
          flair_upload_id: z.int().exactOptional(),
          full_name: z.string().exactOptional(),
          muted_category_ids: z.array(z.int()).exactOptional(),
          name: z.string(),
          owner_usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          primary_group: z.boolean().exactOptional(),
          public_admission: z.boolean().exactOptional(),
          public_exit: z.boolean().exactOptional(),
          regular_category_ids: z.array(z.int()).exactOptional(),
          tracking_category_ids: z.array(z.int()).exactOptional(),
          usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          visibility_level: z.int().exactOptional(),
          watching_category_ids: z.array(z.int()).exactOptional(),
          watching_first_post_category_ids: z.array(z.int()).exactOptional(),
        }),
      }),
    )
    .output(
      z.strictObject({
        basic_group: z.strictObject({
          allow_membership_requests: z.boolean(),
          automatic: z.boolean(),
          bio_cooked: z.string().nullable(),
          bio_excerpt: z.string().nullable(),
          bio_raw: z.string().nullable(),
          can_admin_group: z.boolean(),
          can_edit_group: z.boolean().exactOptional(),
          can_see_members: z.boolean(),
          default_notification_level: z.int(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_url: z.string().nullable(),
          full_name: z.string().nullable(),
          grant_trust_level: z.string().nullable(),
          has_messages: z.boolean(),
          id: z.int(),
          incoming_email: z.string().nullable(),
          members_visibility_level: z.int(),
          membership_request_template: z.string().nullable(),
          mentionable_level: z.int(),
          messageable_level: z.int(),
          name: z.string(),
          primary_group: z.boolean(),
          public_admission: z.boolean(),
          public_exit: z.boolean(),
          publish_read_state: z.boolean(),
          title: z.string().nullable(),
          user_count: z.int(),
          visibility_level: z.int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
  getAdminUsersListFlagJson: oc
    .route({
      method: 'GET',
      path: '/admin/users/list/{flag}.json',
      tags: ['Users', 'Admin'],
      summary: 'Get a list of users',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_emails: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            active: z.boolean(),
            admin: z.boolean(),
            avatar_template: z.string(),
            created_at: z.string(),
            created_at_age: z.number().nullable(),
            days_visited: z.int(),
            email: z.string().exactOptional(),
            flag_level: z.int(),
            id: z.int(),
            last_emailed_age: z.number().nullable(),
            last_emailed_at: z.string().nullable(),
            last_seen_age: z.number().nullable(),
            last_seen_at: z.string().nullable(),
            manual_locked_trust_level: z.string().nullable(),
            moderator: z.boolean(),
            name: z.string().nullable(),
            post_count: z.int(),
            posts_read_count: z.int(),
            secondary_emails: z.array(z.any()).exactOptional(),
            staged: z.boolean(),
            time_read: z.int(),
            title: z.string().nullable(),
            topics_entered: z.int(),
            trust_level: z.int(),
            username: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.strictObject({
        active: z.boolean(),
        admin: z.boolean(),
        api_key_count: z.int(),
        approved_by: z
          .strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          })
          .nullable(),
        associated_accounts: z.array(z.any()).exactOptional(),
        avatar_template: z.string(),
        badge_count: z.int(),
        bounce_score: z.int().nullable(),
        can_activate: z.boolean(),
        can_be_anonymized: z.boolean(),
        can_be_deleted: z.boolean(),
        can_be_merged: z.boolean(),
        can_deactivate: z.boolean(),
        can_delete_all_posts: z.boolean(),
        can_delete_sso_record: z.boolean(),
        can_disable_second_factor: z.boolean(),
        can_grant_admin: z.boolean(),
        can_grant_moderation: z.boolean(),
        can_impersonate: z.boolean(),
        can_revoke_admin: z.boolean(),
        can_revoke_moderation: z.boolean(),
        can_send_activation_email: z.boolean(),
        can_view_action_logs: z.boolean(),
        created_at: z.string(),
        created_at_age: z.number().nullable(),
        days_visited: z.int(),
        external_ids: z.object({}),
        flag_level: z.int(),
        flags_given_count: z.int(),
        flags_received_count: z.int(),
        full_suspend_reason: z.string().nullable(),
        groups: z.array(
          z.strictObject({
            allow_membership_requests: z.boolean(),
            automatic: z.boolean(),
            bio_cooked: z.string().nullable(),
            bio_excerpt: z.string().nullable(),
            bio_raw: z.string().nullable(),
            can_admin_group: z.boolean(),
            can_see_members: z.boolean(),
            default_notification_level: z.int(),
            display_name: z.string(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_url: z.string().nullable(),
            full_name: z.string().nullable(),
            grant_trust_level: z.string().nullable(),
            has_messages: z.boolean(),
            id: z.int(),
            incoming_email: z.string().nullable(),
            members_visibility_level: z.int(),
            membership_request_template: z.string().nullable(),
            mentionable_level: z.int(),
            messageable_level: z.int(),
            name: z.string(),
            primary_group: z.boolean(),
            public_admission: z.boolean(),
            public_exit: z.boolean(),
            publish_read_state: z.boolean(),
            title: z.string().nullable(),
            user_count: z.int(),
            visibility_level: z.int(),
          }),
        ),
        id: z.int(),
        ip_address: z.string(),
        last_emailed_age: z.number().nullable(),
        last_emailed_at: z.string().nullable(),
        last_seen_age: z.number().nullable(),
        last_seen_at: z.string().nullable(),
        like_count: z.int(),
        like_given_count: z.int(),
        manual_locked_trust_level: z.string().nullable(),
        moderator: z.boolean(),
        name: z.string().nullable(),
        next_penalty: z.string().exactOptional(),
        penalty_counts: z.strictObject({ silenced: z.int(), suspended: z.int() }).exactOptional(),
        post_count: z.int(),
        post_edits_count: z.int().nullable().exactOptional(),
        posts_read_count: z.int(),
        primary_group_id: z.string().nullable(),
        private_topics_count: z.int(),
        registration_ip_address: z.string().nullable(),
        reset_bounce_score_after: z.string().nullable(),
        silence_reason: z.string().nullable(),
        silenced_by: z.string().nullable(),
        single_sign_on_record: z.string().nullable(),
        staged: z.boolean(),
        suspended_by: z.string().nullable(),
        time_read: z.int(),
        title: z.string().nullable(),
        tl3_requirements: z
          .strictObject({
            days_visited: z.int(),
            max_flagged_by_users: z.int(),
            max_flagged_posts: z.int(),
            min_days_visited: z.int(),
            min_likes_given: z.int(),
            min_likes_received: z.int(),
            min_likes_received_days: z.int(),
            min_likes_received_users: z.int(),
            min_posts_read: z.int(),
            min_posts_read_all_time: z.int(),
            min_topics_replied_to: z.int(),
            min_topics_viewed: z.int(),
            min_topics_viewed_all_time: z.int(),
            num_flagged_by_users: z.int(),
            num_flagged_posts: z.int(),
            num_likes_given: z.int(),
            num_likes_received: z.int(),
            num_likes_received_days: z.int(),
            num_likes_received_users: z.int(),
            num_topics_replied_to: z.int(),
            on_grace_period: z.boolean(),
            penalty_counts: z.strictObject({
              silenced: z.int(),
              suspended: z.int(),
              total: z.int(),
            }),
            posts_read: z.int(),
            posts_read_all_time: z.int(),
            requirements_lost: z.boolean(),
            requirements_met: z.boolean(),
            time_period: z.int(),
            topics_viewed: z.int(),
            topics_viewed_all_time: z.int(),
            trust_level_locked: z.boolean(),
          })
          .exactOptional(),
        topic_count: z.int(),
        topics_entered: z.int(),
        trust_level: z.int(),
        username: z.string(),
        warnings_received_count: z.int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        block_email: z.boolean().exactOptional(),
        block_ip: z.boolean().exactOptional(),
        block_urls: z.boolean().exactOptional(),
        delete_posts: z.boolean().exactOptional(),
      }),
    )
    .output(z.strictObject({ deleted: z.boolean() })),
  putAdminUsersIdAnonymizeJson: oc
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
    .output(z.strictObject({ success: z.string(), username: z.string() })),
  postAdminUsersIdLogOutJson: oc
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
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
  putAdminUsersIdSilenceJson: oc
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
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
        reason: z.string().exactOptional(),
        silenced_till: z
          .string()
          .meta({ examples: ['2022-06-01T08:00:00.000Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        silence: z.strictObject({
          silence_reason: z.string(),
          silenced: z.boolean(),
          silenced_at: z.string(),
          silenced_by: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          }),
          silenced_till: z.string(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
        reason: z.string(),
        suspend_until: z.string().meta({ examples: ['2121-02-22'] }),
      }),
    )
    .output(
      z.strictObject({
        suspension: z.strictObject({
          full_suspend_reason: z.string(),
          suspend_reason: z.string(),
          suspended_at: z.string(),
          suspended_by: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          }),
          suspended_till: z.string(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.strictObject({
        category: z.strictObject({
          all_topics_wiki: z.boolean(),
          allow_badges: z.boolean(),
          allow_global_tags: z.boolean().exactOptional(),
          allow_unlimited_owner_edits_on_first_post: z.boolean(),
          allowed_tag_groups: z.array(z.any()).exactOptional(),
          allowed_tags: z.array(z.any()).exactOptional(),
          auto_close_based_on_last_post: z.boolean(),
          auto_close_hours: z.string().nullable(),
          available_groups: z.array(z.any()),
          can_delete: z.boolean(),
          can_edit: z.boolean(),
          color: z.string(),
          custom_fields: z.strictObject({}),
          default_list_filter: z.string(),
          default_slow_mode_seconds: z.string().nullable(),
          default_top_period: z.string(),
          default_view: z.string().nullable(),
          description: z.string().nullable(),
          description_excerpt: z.string().nullable(),
          description_text: z.string().nullable(),
          email_in: z.string().nullable(),
          email_in_allow_strangers: z.boolean(),
          form_template_ids: z.array(z.any()).exactOptional(),
          group_permissions: z.array(
            z.strictObject({ group_name: z.string(), permission_type: z.int() }),
          ),
          has_children: z.string().nullable(),
          id: z.int(),
          mailinglist_mirror: z.boolean(),
          minimum_required_tags: z.int(),
          name: z.string(),
          navigate_to_first_post_after_read: z.boolean(),
          notification_level: z.int(),
          num_featured_topics: z.int(),
          permission: z.int().nullable(),
          position: z.int(),
          post_count: z.int(),
          read_only_banner: z.string().nullable(),
          read_restricted: z.boolean(),
          required_tag_groups: z.array(z.strictObject({ min_count: z.int(), name: z.string() })),
          search_priority: z.int(),
          show_subcategory_list: z.boolean(),
          slug: z.string(),
          sort_ascending: z.string().nullable(),
          sort_order: z.string().nullable(),
          subcategory_list_style: z.string(),
          text_color: z.string(),
          topic_count: z.int(),
          topic_featured_link_allowed: z.boolean(),
          topic_template: z.string().nullable(),
          topic_url: z.string().nullable(),
          uploaded_background: z.string().nullable(),
          uploaded_logo: z.string().nullable(),
          uploaded_logo_dark: z.string().nullable(),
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
      z.object({
        slug: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.strictObject({
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z.strictObject({
          can_create_topic: z.boolean(),
          per_page: z.int(),
          top_tags: z.array(z.any()).exactOptional(),
          topics: z.array(
            z.strictObject({
              archetype: z.string(),
              archived: z.boolean(),
              bookmarked: z.string().nullable(),
              bumped: z.boolean(),
              bumped_at: z.string(),
              category_id: z.int(),
              closed: z.boolean(),
              created_at: z.string(),
              excerpt: z.string(),
              fancy_title: z.string(),
              featured_link: z.string().nullable(),
              has_summary: z.boolean(),
              highest_post_number: z.int(),
              id: z.int(),
              image_url: z.string().nullable(),
              last_posted_at: z.string(),
              last_poster_username: z.string(),
              like_count: z.int(),
              liked: z.string().nullable(),
              pinned: z.boolean(),
              pinned_globally: z.boolean(),
              posters: z.array(
                z.strictObject({
                  description: z.string(),
                  extras: z.string(),
                  primary_group_id: z.string().nullable(),
                  user_id: z.int(),
                }),
              ),
              posts_count: z.int(),
              reply_count: z.int(),
              slug: z.string(),
              title: z.string(),
              unpinned: z.string().nullable(),
              unseen: z.boolean(),
              views: z.int(),
              visible: z.boolean(),
            }),
          ),
        }),
        users: z
          .array(
            z.strictObject({
              avatar_template: z.string(),
              id: z.int(),
              name: z.string(),
              username: z.string(),
            }),
          )
          .exactOptional(),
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
      z.object({ include_subcategories: z.stringbool().pipe(z.literal(true)).exactOptional() }),
    )
    .output(
      z.strictObject({
        category_list: z.strictObject({
          can_create_category: z.boolean(),
          can_create_topic: z.boolean(),
          categories: z.array(
            z.strictObject({
              can_edit: z.boolean(),
              color: z.string(),
              default_list_filter: z.string(),
              default_top_period: z.string(),
              default_view: z.string().nullable(),
              description: z.string().nullable(),
              description_excerpt: z.string().nullable(),
              description_text: z.string().nullable(),
              has_children: z.boolean(),
              id: z.int(),
              is_uncategorized: z.boolean().exactOptional(),
              minimum_required_tags: z.int(),
              name: z.string(),
              navigate_to_first_post_after_read: z.boolean(),
              notification_level: z.int(),
              num_featured_topics: z.int(),
              permission: z.int(),
              position: z.int(),
              post_count: z.int(),
              read_restricted: z.boolean(),
              show_subcategory_list: z.boolean(),
              slug: z.string(),
              sort_ascending: z.string().nullable(),
              sort_order: z.string().nullable(),
              subcategory_ids: z.array(z.any()),
              subcategory_list: z.array(z.any()).nullable().exactOptional(),
              subcategory_list_style: z.string(),
              text_color: z.string(),
              topic_count: z.int(),
              topic_template: z.string().nullable(),
              topic_url: z.string().nullable(),
              topics_all_time: z.int(),
              topics_day: z.int(),
              topics_month: z.int(),
              topics_week: z.int(),
              topics_year: z.int(),
              uploaded_background: z.string().nullable(),
              uploaded_logo: z.string().nullable(),
              uploaded_logo_dark: z.string().nullable(),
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
      z.strictObject({
        allow_badges: z.boolean().exactOptional(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        form_template_ids: z.array(z.any()).exactOptional(),
        name: z.string(),
        parent_category_id: z.int().exactOptional(),
        permissions: z
          .looseObject({
            everyone: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            staff: z.int().exactOptional(),
          })
          .exactOptional(),
        search_priority: z.int().exactOptional(),
        slug: z.string().exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        category: z.strictObject({
          all_topics_wiki: z.boolean(),
          allow_badges: z.boolean(),
          allow_global_tags: z.boolean().exactOptional(),
          allow_unlimited_owner_edits_on_first_post: z.boolean(),
          allowed_tag_groups: z.array(z.any()).exactOptional(),
          allowed_tags: z.array(z.any()).exactOptional(),
          auto_close_based_on_last_post: z.boolean(),
          auto_close_hours: z.string().nullable(),
          available_groups: z.array(z.any()),
          can_delete: z.boolean(),
          can_edit: z.boolean(),
          color: z.string(),
          custom_fields: z.strictObject({}),
          default_list_filter: z.string(),
          default_slow_mode_seconds: z.string().nullable(),
          default_top_period: z.string(),
          default_view: z.string().nullable(),
          description: z.string().nullable(),
          description_excerpt: z.string().nullable(),
          description_text: z.string().nullable(),
          email_in: z.string().nullable(),
          email_in_allow_strangers: z.boolean(),
          form_template_ids: z.array(z.any()).exactOptional(),
          group_permissions: z.array(
            z.strictObject({ group_name: z.string(), permission_type: z.int() }),
          ),
          has_children: z.string().nullable(),
          id: z.int(),
          mailinglist_mirror: z.boolean(),
          minimum_required_tags: z.int(),
          name: z.string(),
          navigate_to_first_post_after_read: z.boolean(),
          notification_level: z.int(),
          num_featured_topics: z.int(),
          permission: z.int().nullable(),
          position: z.int(),
          post_count: z.int(),
          read_only_banner: z.string().nullable(),
          read_restricted: z.boolean(),
          required_tag_groups: z.array(z.strictObject({ min_count: z.int(), name: z.string() })),
          search_priority: z.int(),
          show_subcategory_list: z.boolean(),
          slug: z.string(),
          sort_ascending: z.string().nullable(),
          sort_order: z.string().nullable(),
          subcategory_list_style: z.string(),
          text_color: z.string(),
          topic_count: z.int(),
          topic_featured_link_allowed: z.boolean(),
          topic_template: z.string().nullable(),
          topic_url: z.string().nullable(),
          uploaded_background: z.string().nullable(),
          uploaded_logo: z.string().nullable(),
          uploaded_logo_dark: z.string().nullable(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        allow_badges: z.boolean().exactOptional(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        form_template_ids: z.array(z.any()).exactOptional(),
        name: z.string(),
        parent_category_id: z.int().exactOptional(),
        permissions: z
          .looseObject({
            everyone: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            staff: z.int().exactOptional(),
          })
          .exactOptional(),
        search_priority: z.int().exactOptional(),
        slug: z.string().exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        category: z.strictObject({
          all_topics_wiki: z.boolean(),
          allow_badges: z.boolean(),
          allow_global_tags: z.boolean().exactOptional(),
          allow_unlimited_owner_edits_on_first_post: z.boolean(),
          allowed_tag_groups: z.array(z.any()).exactOptional(),
          allowed_tags: z.array(z.any()).exactOptional(),
          auto_close_based_on_last_post: z.boolean(),
          auto_close_hours: z.string().nullable(),
          available_groups: z.array(z.any()),
          can_delete: z.boolean(),
          can_edit: z.boolean(),
          color: z.string(),
          custom_fields: z.strictObject({}),
          default_list_filter: z.string(),
          default_slow_mode_seconds: z.string().nullable(),
          default_top_period: z.string(),
          default_view: z.string().nullable(),
          description: z.string().nullable(),
          description_excerpt: z.string().nullable(),
          description_text: z.string().nullable(),
          email_in: z.string().nullable(),
          email_in_allow_strangers: z.boolean(),
          form_template_ids: z.array(z.any()),
          group_permissions: z.array(
            z.strictObject({ group_name: z.string(), permission_type: z.int() }),
          ),
          has_children: z.string().nullable(),
          id: z.int(),
          mailinglist_mirror: z.boolean(),
          minimum_required_tags: z.int(),
          name: z.string(),
          navigate_to_first_post_after_read: z.boolean(),
          notification_level: z.int(),
          num_featured_topics: z.int(),
          permission: z.string().nullable(),
          position: z.int(),
          post_count: z.int(),
          read_only_banner: z.string().nullable(),
          read_restricted: z.boolean(),
          required_tag_groups: z.array(z.strictObject({ min_count: z.int(), name: z.string() })),
          search_priority: z.int(),
          show_subcategory_list: z.boolean(),
          slug: z.string(),
          sort_ascending: z.string().nullable(),
          sort_order: z.string().nullable(),
          subcategory_list_style: z.string(),
          text_color: z.string(),
          topic_count: z.int(),
          topic_featured_link_allowed: z.boolean(),
          topic_template: z.string().nullable(),
          topic_url: z.string().nullable(),
          uploaded_background: z.string().nullable(),
          uploaded_logo: z.string().nullable(),
          uploaded_logo_dark: z.string().nullable(),
        }),
        success: z.string(),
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
      z.object({
        period: z.enum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
        order: z.enum([
          'likes_received',
          'likes_given',
          'topic_count',
          'post_count',
          'topics_entered',
          'posts_read',
          'days_visited',
        ]),
        asc: z.literal('true').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        directory_items: z.array(
          z.strictObject({
            days_visited: z.int(),
            id: z.int(),
            likes_given: z.int(),
            likes_received: z.int(),
            post_count: z.int(),
            posts_read: z.int(),
            topic_count: z.int(),
            topics_entered: z.int(),
            user: z.strictObject({
              avatar_template: z.string(),
              id: z.int(),
              name: z.string().nullable(),
              title: z.string().nullable(),
              username: z.string(),
            }),
          }),
        ),
        meta: z.strictObject({
          last_updated_at: z.string().nullable(),
          load_more_directory_items: z.string(),
          total_rows_directory_items: z.int(),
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
      z.strictObject({
        extras: z.strictObject({ type_filters: z.array(z.any()) }),
        groups: z.array(
          z.strictObject({
            allow_membership_requests: z.boolean(),
            automatic: z.boolean(),
            bio_cooked: z.string().nullable(),
            bio_excerpt: z.string().nullable(),
            bio_raw: z.string().nullable(),
            can_admin_group: z.boolean(),
            can_edit_group: z.boolean().exactOptional(),
            can_see_members: z.boolean(),
            default_notification_level: z.int(),
            display_name: z.string(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_url: z.string().nullable(),
            full_name: z.string().nullable(),
            grant_trust_level: z.string().nullable(),
            has_messages: z.boolean(),
            id: z.int(),
            incoming_email: z.string().nullable(),
            is_group_owner: z.boolean().exactOptional(),
            is_group_user: z.boolean().exactOptional(),
            members_visibility_level: z.int(),
            membership_request_template: z.string().nullable(),
            mentionable_level: z.int(),
            messageable_level: z.int(),
            name: z.string(),
            primary_group: z.boolean(),
            public_admission: z.boolean(),
            public_exit: z.boolean(),
            publish_read_state: z.boolean(),
            title: z.string().nullable(),
            user_count: z.int(),
            visibility_level: z.int(),
          }),
        ),
        load_more_groups: z.string(),
        total_rows_groups: z.int(),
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
    .input(z.object({ id: z.string() }))
    .output(
      z.strictObject({
        extras: z.strictObject({ visible_group_names: z.array(z.any()) }),
        group: z.strictObject({
          allow_membership_requests: z.boolean(),
          allow_unknown_sender_topic_replies: z.boolean(),
          associated_group_ids: z.array(z.any()).exactOptional(),
          automatic: z.boolean(),
          automatic_membership_email_domains: z.string().nullable(),
          bio_cooked: z.string().nullable(),
          bio_excerpt: z.string().nullable(),
          bio_raw: z.string().nullable(),
          can_admin_group: z.boolean(),
          can_edit_group: z.boolean().exactOptional(),
          can_see_members: z.boolean(),
          default_notification_level: z.int(),
          email_from_alias: z.string().nullable().exactOptional(),
          email_password: z.string().nullable(),
          email_username: z.string().nullable(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_url: z.string().nullable(),
          full_name: z.string().nullable(),
          grant_trust_level: z.string().nullable(),
          has_messages: z.boolean(),
          id: z.int(),
          imap_enabled: z.boolean().exactOptional(),
          imap_last_error: z.string().nullable(),
          imap_mailbox_name: z.string(),
          imap_mailboxes: z.array(z.any()),
          imap_new_emails: z.string().nullable(),
          imap_old_emails: z.string().nullable(),
          imap_port: z.string().nullable(),
          imap_server: z.string().nullable(),
          imap_ssl: z.string().nullable(),
          imap_updated_at: z.string().nullable().exactOptional(),
          imap_updated_by: z.object({}).nullable().exactOptional(),
          incoming_email: z.string().nullable(),
          is_group_owner_display: z.boolean(),
          is_group_user: z.boolean(),
          members_visibility_level: z.int(),
          membership_request_template: z.string().nullable(),
          mentionable: z.boolean(),
          mentionable_level: z.int(),
          message_count: z.int(),
          messageable: z.boolean(),
          messageable_level: z.int(),
          muted_category_ids: z.array(z.any()),
          muted_tags: z.array(z.any()).exactOptional(),
          name: z.string(),
          primary_group: z.boolean(),
          public_admission: z.boolean(),
          public_exit: z.boolean(),
          publish_read_state: z.boolean(),
          regular_category_ids: z.array(z.any()),
          regular_tags: z.array(z.any()).exactOptional(),
          smtp_enabled: z.boolean().exactOptional(),
          smtp_port: z.string().nullable(),
          smtp_server: z.string().nullable(),
          smtp_ssl: z.string().nullable(),
          smtp_updated_at: z.string().nullable().exactOptional(),
          smtp_updated_by: z.object({}).nullable().exactOptional(),
          title: z.string().nullable(),
          tracking_category_ids: z.array(z.any()),
          tracking_tags: z.array(z.any()).exactOptional(),
          user_count: z.int(),
          visibility_level: z.int(),
          watching_category_ids: z.array(z.any()),
          watching_first_post_category_ids: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()).exactOptional(),
          watching_tags: z.array(z.any()).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        group: z.strictObject({
          automatic_membership_email_domains: z
            .string()
            .meta({ description: 'pipe|separated' })
            .exactOptional(),
          bio_raw: z.string().meta({ description: 'About Group' }).exactOptional(),
          default_notification_level: z.int().exactOptional(),
          flair_bg_color: z.string().exactOptional(),
          flair_icon: z.string().exactOptional(),
          flair_upload_id: z.int().exactOptional(),
          full_name: z.string().exactOptional(),
          muted_category_ids: z.array(z.int()).exactOptional(),
          name: z.string(),
          owner_usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          primary_group: z.boolean().exactOptional(),
          public_admission: z.boolean().exactOptional(),
          public_exit: z.boolean().exactOptional(),
          regular_category_ids: z.array(z.int()).exactOptional(),
          tracking_category_ids: z.array(z.int()).exactOptional(),
          usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          visibility_level: z.int().exactOptional(),
          watching_category_ids: z.array(z.int()).exactOptional(),
          watching_first_post_category_ids: z.array(z.int()).exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
      }),
    ),
  getGroupsIdMembersJson: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/members.json',
      tags: ['Groups'],
      summary: 'List group members',
      successDescription: 'success response',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.strictObject({
        members: z.array(
          z.strictObject({
            added_at: z.string(),
            avatar_template: z.string(),
            id: z.int(),
            last_posted_at: z.string(),
            last_seen_at: z.string(),
            name: z.string().nullable(),
            timezone: z.string(),
            title: z.string().nullable(),
            username: z.string(),
          }),
        ),
        meta: z.strictObject({ limit: z.int(), offset: z.int(), total: z.int() }),
        owners: z.array(
          z.strictObject({
            added_at: z.string(),
            avatar_template: z.string(),
            id: z.int(),
            last_posted_at: z.string(),
            last_seen_at: z.string(),
            name: z.string().nullable(),
            timezone: z.string(),
            title: z.string().nullable(),
            username: z.string(),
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
        emails: z.array(z.any()),
        success: z.string(),
        usernames: z.array(z.any()),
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
        skipped_usernames: z.array(z.any()),
        success: z.string(),
        usernames: z.array(z.any()),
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
      z.object({
        custom_message: z
          .string()
          .meta({ description: 'optional, for email invites' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'required for email invites only',
            examples: ['not-a-user-yet@example.com'],
          })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          })
          .exactOptional(),
        group_id: z
          .int()
          .meta({ description: 'optional, either this or `group_names`' })
          .exactOptional(),
        group_names: z
          .string()
          .meta({ description: 'optional, either this or `group_id`' })
          .exactOptional(),
        max_redemptions_allowed: z
          .int()
          .default(1)
          .meta({ description: 'optional, for link invites', examples: [5] })
          .exactOptional(),
        skip_email: z.boolean().default(false).exactOptional(),
        topic_id: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        created_at: z
          .string()
          .meta({ examples: ['2021-01-01T12:00:00.000Z'] })
          .exactOptional(),
        custom_message: z
          .string()
          .nullable()
          .meta({ examples: ['Hello world!'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['not-a-user-yet@example.com'] })
          .exactOptional(),
        emailed: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        expired: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({ examples: ['2021-02-01T12:00:00.000Z'] })
          .exactOptional(),
        groups: z
          .array(z.any())
          .meta({ examples: [[]] })
          .exactOptional(),
        id: z
          .int()
          .meta({ examples: [42] })
          .exactOptional(),
        link: z
          .string()
          .meta({ examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'] })
          .exactOptional(),
        topics: z
          .array(z.any())
          .meta({ examples: [[]] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2021-01-01T12:00:00.000Z'] })
          .exactOptional(),
      }),
    ),
  getLatestJson: oc
    .route({
      method: 'GET',
      path: '/latest.json',
      tags: ['Topics'],
      summary: 'Get the latest topics',
      successDescription: 'topic updated',
    })
    .input(z.object({ order: z.string().exactOptional(), ascending: z.string().exactOptional() }))
    .output(
      z.object({
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z
          .object({
            can_create_topic: z.boolean().exactOptional(),
            draft: z.string().nullable().exactOptional(),
            draft_key: z.string().exactOptional(),
            draft_sequence: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            topics: z
              .array(
                z.object({
                  archetype: z.string().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  category_id: z.int().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  created_at: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  id: z.int().exactOptional(),
                  image_url: z.string().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  op_like_count: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        description: z.string().exactOptional(),
                        extras: z.string().exactOptional(),
                        primary_group_id: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  slug: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  visible: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        users: z
          .array(
            z.object({
              avatar_template: z.string().exactOptional(),
              id: z.int().exactOptional(),
              name: z.string().nullable().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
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
      z.object({
        load_more_notifications: z.string().exactOptional(),
        notifications: z
          .array(
            z.object({
              created_at: z.string().exactOptional(),
              data: z
                .object({
                  badge_id: z.int().exactOptional(),
                  badge_name: z.string().exactOptional(),
                  badge_slug: z.string().exactOptional(),
                  badge_title: z.boolean().exactOptional(),
                  username: z.string().exactOptional(),
                })
                .exactOptional(),
              id: z.int().exactOptional(),
              notification_type: z.int().exactOptional(),
              post_number: z.string().nullable().exactOptional(),
              read: z.boolean().exactOptional(),
              slug: z.string().nullable().exactOptional(),
              topic_id: z.int().nullable().exactOptional(),
              user_id: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        seen_notification_id: z.int().exactOptional(),
        total_rows_notifications: z.int().exactOptional(),
      }),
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
      z.object({
        id: z
          .int()
          .meta({ description: '(optional) Leave off to mark all notifications as\nread' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.string().exactOptional() })),
  postPostActionsJson: oc
    .route({
      method: 'POST',
      path: '/post_actions.json',
      tags: ['Posts'],
      summary: 'Like a post and other actions',
      successDescription: 'post updated',
    })
    .input(
      z.object({
        flag_topic: z.boolean().exactOptional(),
        id: z.int(),
        post_action_type_id: z.int(),
      }),
    )
    .output(
      z.object({
        actions_summary: z
          .array(
            z.object({
              acted: z.boolean().exactOptional(),
              can_undo: z.boolean().exactOptional(),
              count: z.int().exactOptional(),
              id: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        admin: z.boolean().exactOptional(),
        avatar_template: z.string().exactOptional(),
        can_delete: z.boolean().exactOptional(),
        can_edit: z.boolean().exactOptional(),
        can_recover: z.boolean().exactOptional(),
        can_view_edit_history: z.boolean().exactOptional(),
        can_wiki: z.boolean().exactOptional(),
        cooked: z.string().exactOptional(),
        created_at: z.string().exactOptional(),
        deleted_at: z.string().nullable().exactOptional(),
        display_username: z.string().exactOptional(),
        edit_reason: z.string().nullable().exactOptional(),
        flair_bg_color: z.string().nullable().exactOptional(),
        flair_color: z.string().nullable().exactOptional(),
        flair_name: z.string().nullable().exactOptional(),
        flair_url: z.string().nullable().exactOptional(),
        hidden: z.boolean().exactOptional(),
        id: z.int().exactOptional(),
        incoming_link_count: z.int().exactOptional(),
        moderator: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        notice: z.object({}).exactOptional(),
        post_number: z.int().exactOptional(),
        post_type: z.int().exactOptional(),
        primary_group_name: z.string().nullable().exactOptional(),
        quote_count: z.int().exactOptional(),
        readers_count: z.int().exactOptional(),
        reads: z.int().exactOptional(),
        reply_count: z.int().exactOptional(),
        reply_to_post_number: z.string().nullable().exactOptional(),
        reviewable_id: z.string().nullable().exactOptional(),
        reviewable_score_count: z.int().exactOptional(),
        reviewable_score_pending_count: z.int().exactOptional(),
        score: z.number().exactOptional(),
        staff: z.boolean().exactOptional(),
        topic_id: z.int().exactOptional(),
        topic_slug: z.string().exactOptional(),
        trust_level: z.int().exactOptional(),
        updated_at: z.string().exactOptional(),
        user_deleted: z.boolean().exactOptional(),
        user_id: z.int().exactOptional(),
        user_title: z.string().nullable().exactOptional(),
        username: z.string().exactOptional(),
        version: z.int().exactOptional(),
        wiki: z.boolean().exactOptional(),
        yours: z.boolean().exactOptional(),
      }),
    ),
  getPostsJson: oc
    .route({
      method: 'GET',
      path: '/posts.json',
      tags: ['Posts'],
      summary: 'List latest posts across topics',
      successDescription: 'latest posts',
    })
    .input(z.object({ before: z.string().exactOptional() }))
    .output(
      z.object({
        latest_posts: z
          .array(
            z.object({
              actions_summary: z
                .array(
                  z.object({ can_act: z.boolean().exactOptional(), id: z.int().exactOptional() }),
                )
                .exactOptional(),
              admin: z.boolean().exactOptional(),
              avatar_template: z.string().exactOptional(),
              can_delete: z.boolean().exactOptional(),
              can_edit: z.boolean().exactOptional(),
              can_recover: z.boolean().exactOptional(),
              can_view_edit_history: z.boolean().exactOptional(),
              can_wiki: z.boolean().exactOptional(),
              category_id: z.int().exactOptional(),
              cooked: z.string().exactOptional(),
              created_at: z.string().exactOptional(),
              deleted_at: z.string().nullable().exactOptional(),
              display_username: z.string().exactOptional(),
              edit_reason: z.string().nullable().exactOptional(),
              flair_bg_color: z.string().nullable().exactOptional(),
              flair_color: z.string().nullable().exactOptional(),
              flair_name: z.string().nullable().exactOptional(),
              flair_url: z.string().nullable().exactOptional(),
              hidden: z.boolean().exactOptional(),
              id: z.int().exactOptional(),
              incoming_link_count: z.int().exactOptional(),
              moderator: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              post_number: z.int().exactOptional(),
              post_type: z.int().exactOptional(),
              primary_group_name: z.string().nullable().exactOptional(),
              quote_count: z.int().exactOptional(),
              raw: z.string().exactOptional(),
              readers_count: z.int().exactOptional(),
              reads: z.int().exactOptional(),
              reply_count: z.int().exactOptional(),
              reply_to_post_number: z.string().nullable().exactOptional(),
              reviewable_id: z.string().nullable().exactOptional(),
              reviewable_score_count: z.int().exactOptional(),
              reviewable_score_pending_count: z.int().exactOptional(),
              score: z.number().exactOptional(),
              staff: z.boolean().exactOptional(),
              topic_html_title: z.string().exactOptional(),
              topic_id: z.int().exactOptional(),
              topic_slug: z.string().exactOptional(),
              topic_title: z.string().exactOptional(),
              trust_level: z.int().exactOptional(),
              updated_at: z.string().exactOptional(),
              user_deleted: z.boolean().exactOptional(),
              user_id: z.int().exactOptional(),
              user_title: z.string().nullable().exactOptional(),
              username: z.string().exactOptional(),
              version: z.int().exactOptional(),
              wiki: z.boolean().exactOptional(),
              yours: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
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
      z.strictObject({
        archetype: z
          .string()
          .meta({ description: 'Required for new private message.', examples: ['private_message'] })
          .exactOptional(),
        category: z
          .int()
          .meta({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          })
          .exactOptional(),
        created_at: z.string().exactOptional(),
        embed_url: z
          .string()
          .meta({
            description:
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
          })
          .exactOptional(),
        raw: z.string(),
        target_recipients: z
          .string()
          .meta({
            description: 'Required for private message, comma separated.',
            examples: ['blake,sam'],
          })
          .exactOptional(),
        target_usernames: z
          .string()
          .meta({ description: 'Deprecated. Use target_recipients instead.', deprecated: true })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Required if creating a new topic or new private message.' })
          .exactOptional(),
        topic_id: z.int().meta({ description: 'Required if creating a new post.' }).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        actions_summary: z.array(z.strictObject({ can_act: z.boolean(), id: z.int() })),
        admin: z.boolean(),
        avatar_template: z.string(),
        bookmarked: z.boolean(),
        can_delete: z.boolean(),
        can_edit: z.boolean(),
        can_recover: z.boolean(),
        can_view_edit_history: z.boolean(),
        can_wiki: z.boolean(),
        cooked: z.string(),
        created_at: z.string(),
        deleted_at: z.string().nullable(),
        display_username: z.string().nullable(),
        draft_sequence: z.int(),
        edit_reason: z.string().nullable(),
        flair_bg_color: z.string().nullable(),
        flair_color: z.string().nullable(),
        flair_name: z.string().nullable(),
        flair_url: z.string().nullable(),
        hidden: z.boolean(),
        id: z.int(),
        incoming_link_count: z.int(),
        mentioned_users: z.array(z.any()).exactOptional(),
        moderator: z.boolean(),
        name: z.string().nullable(),
        post_number: z.int(),
        post_type: z.int(),
        primary_group_name: z.string().nullable(),
        quote_count: z.int(),
        raw: z.string().exactOptional(),
        readers_count: z.int(),
        reads: z.int(),
        reply_count: z.int(),
        reply_to_post_number: z.string().nullable(),
        reviewable_id: z.string().nullable(),
        reviewable_score_count: z.int(),
        reviewable_score_pending_count: z.int(),
        score: z.int(),
        staff: z.boolean(),
        topic_id: z.int(),
        topic_slug: z.string(),
        trust_level: z.int(),
        updated_at: z.string(),
        user_deleted: z.boolean(),
        user_id: z.int(),
        user_title: z.string().nullable(),
        username: z.string(),
        version: z.int(),
        wiki: z.boolean(),
        yours: z.boolean(),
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
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        actions_summary: z
          .array(z.object({ can_act: z.boolean().exactOptional(), id: z.int().exactOptional() }))
          .exactOptional(),
        admin: z.boolean().exactOptional(),
        avatar_template: z.string().exactOptional(),
        can_delete: z.boolean().exactOptional(),
        can_edit: z.boolean().exactOptional(),
        can_recover: z.boolean().exactOptional(),
        can_view_edit_history: z.boolean().exactOptional(),
        can_wiki: z.boolean().exactOptional(),
        cooked: z.string().exactOptional(),
        created_at: z.string().exactOptional(),
        deleted_at: z.string().nullable().exactOptional(),
        display_username: z.string().nullable().exactOptional(),
        edit_reason: z.string().nullable().exactOptional(),
        flair_bg_color: z.string().nullable().exactOptional(),
        flair_color: z.string().nullable().exactOptional(),
        flair_name: z.string().nullable().exactOptional(),
        flair_url: z.string().nullable().exactOptional(),
        hidden: z.boolean().exactOptional(),
        id: z.int().exactOptional(),
        incoming_link_count: z.int().exactOptional(),
        moderator: z.boolean().exactOptional(),
        name: z.string().nullable().exactOptional(),
        post_number: z.int().exactOptional(),
        post_type: z.int().exactOptional(),
        primary_group_name: z.string().nullable().exactOptional(),
        quote_count: z.int().exactOptional(),
        raw: z.string().exactOptional(),
        readers_count: z.int().exactOptional(),
        reads: z.int().exactOptional(),
        reply_count: z.int().exactOptional(),
        reply_to_post_number: z.string().nullable().exactOptional(),
        reviewable_id: z.string().nullable().exactOptional(),
        reviewable_score_count: z.int().exactOptional(),
        reviewable_score_pending_count: z.int().exactOptional(),
        score: z.int().exactOptional(),
        staff: z.boolean().exactOptional(),
        topic_id: z.int().exactOptional(),
        topic_slug: z.string().exactOptional(),
        trust_level: z.int().exactOptional(),
        updated_at: z.string().exactOptional(),
        user_deleted: z.boolean().exactOptional(),
        user_id: z.int().exactOptional(),
        user_title: z.string().nullable().exactOptional(),
        username: z.string().exactOptional(),
        version: z.int().exactOptional(),
        wiki: z.boolean().exactOptional(),
        yours: z.boolean().exactOptional(),
      }),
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
      z.object({
        id: z.string(),
        post: z
          .object({ edit_reason: z.string().exactOptional(), raw: z.string() })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        post: z
          .object({
            actions_summary: z
              .array(
                z.object({ can_act: z.boolean().exactOptional(), id: z.int().exactOptional() }),
              )
              .exactOptional(),
            admin: z.boolean().exactOptional(),
            avatar_template: z.string().exactOptional(),
            can_delete: z.boolean().exactOptional(),
            can_edit: z.boolean().exactOptional(),
            can_recover: z.boolean().exactOptional(),
            can_view_edit_history: z.boolean().exactOptional(),
            can_wiki: z.boolean().exactOptional(),
            cooked: z.string().exactOptional(),
            created_at: z.string().exactOptional(),
            deleted_at: z.string().nullable().exactOptional(),
            display_username: z.string().nullable().exactOptional(),
            draft_sequence: z.int().exactOptional(),
            edit_reason: z.string().nullable().exactOptional(),
            flair_bg_color: z.string().nullable().exactOptional(),
            flair_color: z.string().nullable().exactOptional(),
            flair_url: z.string().nullable().exactOptional(),
            hidden: z.boolean().exactOptional(),
            id: z.int().exactOptional(),
            incoming_link_count: z.int().exactOptional(),
            moderator: z.boolean().exactOptional(),
            name: z.string().nullable().exactOptional(),
            post_number: z.int().exactOptional(),
            post_type: z.int().exactOptional(),
            primary_group_name: z.string().nullable().exactOptional(),
            quote_count: z.int().exactOptional(),
            readers_count: z.int().exactOptional(),
            reads: z.int().exactOptional(),
            reply_count: z.int().exactOptional(),
            reply_to_post_number: z.string().nullable().exactOptional(),
            reviewable_id: z.string().nullable().exactOptional(),
            reviewable_score_count: z.int().exactOptional(),
            reviewable_score_pending_count: z.int().exactOptional(),
            score: z.number().exactOptional(),
            staff: z.boolean().exactOptional(),
            topic_id: z.int().exactOptional(),
            topic_slug: z.string().exactOptional(),
            trust_level: z.int().exactOptional(),
            updated_at: z.string().exactOptional(),
            user_deleted: z.boolean().exactOptional(),
            user_id: z.int().exactOptional(),
            user_title: z.string().nullable().exactOptional(),
            username: z.string().exactOptional(),
            version: z.int().exactOptional(),
            wiki: z.boolean().exactOptional(),
            yours: z.boolean().exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        force_destroy: z
          .boolean()
          .meta({
            description:
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            examples: [true],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string(), locked: z.string() }))
    .output(z.object({ locked: z.boolean().exactOptional() })),
  getPostsIdRepliesJson: oc
    .route({
      method: 'GET',
      path: '/posts/{id}/replies.json',
      tags: ['Posts'],
      summary: 'List replies to a post',
      successDescription: 'post replies',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z
        .array(
          z.object({
            actions_summary: z.array(z.strictObject({ can_act: z.boolean(), id: z.int() })),
            admin: z.boolean(),
            avatar_template: z.string(),
            bookmarked: z.boolean(),
            can_delete: z.boolean(),
            can_edit: z.boolean(),
            can_recover: z.boolean(),
            can_view_edit_history: z.boolean(),
            can_wiki: z.boolean(),
            cooked: z.string(),
            created_at: z.string(),
            deleted_at: z.string().nullable(),
            display_username: z.string().nullable(),
            edit_reason: z.string().nullable(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_name: z.string().nullable(),
            flair_url: z.string().nullable(),
            hidden: z.boolean(),
            id: z.int(),
            incoming_link_count: z.int(),
            moderator: z.boolean(),
            name: z.string().nullable(),
            post_number: z.int(),
            post_type: z.int(),
            primary_group_name: z.string().nullable(),
            quote_count: z.int(),
            readers_count: z.int(),
            reads: z.int(),
            reply_count: z.int(),
            reply_to_post_number: z.int(),
            reply_to_user: z.strictObject({
              avatar_template: z.string(),
              name: z.string().exactOptional(),
              username: z.string(),
            }),
            reviewable_id: z.string().nullable(),
            reviewable_score_count: z.int(),
            reviewable_score_pending_count: z.int(),
            score: z.int(),
            staff: z.boolean(),
            topic_id: z.int(),
            topic_slug: z.string(),
            trust_level: z.int(),
            updated_at: z.string(),
            user_deleted: z.boolean(),
            user_id: z.int(),
            user_title: z.string().nullable(),
            username: z.string(),
            version: z.int(),
            wiki: z.boolean(),
            yours: z.boolean(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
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
      z.object({
        q: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        categories: z.array(z.any()),
        grouped_search_result: z.strictObject({
          can_create_topic: z.boolean(),
          category_ids: z.array(z.any()),
          error: z.string().nullable(),
          group_ids: z.array(z.any()),
          more_categories: z.string().nullable(),
          more_full_page_results: z.string().nullable(),
          more_posts: z.string().nullable(),
          more_users: z.string().nullable(),
          post_ids: z.array(z.any()),
          search_log_id: z.int(),
          tag_ids: z.array(z.any()),
          term: z.string(),
          user_ids: z.array(z.any()),
        }),
        groups: z.array(z.any()),
        posts: z.array(z.any()),
        tags: z.array(z.any()),
        users: z.array(z.any()),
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
    .input(z.strictObject({ login: z.string() }))
    .output(z.strictObject({ success: z.string(), user_found: z.boolean() })),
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
      z.strictObject({
        anonymous_top_menu_items: z.array(z.any()),
        archetypes: z.array(
          z.strictObject({ id: z.string(), name: z.string(), options: z.array(z.any()) }),
        ),
        auth_providers: z.array(z.any()),
        can_associate_groups: z.boolean().exactOptional(),
        can_create_tag: z.boolean(),
        can_tag_pms: z.boolean(),
        can_tag_topics: z.boolean(),
        categories: z.array(
          z.strictObject({
            allow_global_tags: z.boolean(),
            allowed_tag_groups: z.array(z.any()),
            allowed_tags: z.array(z.any()),
            can_edit: z.boolean(),
            color: z.string(),
            custom_fields: z.any().nullable().exactOptional(),
            default_list_filter: z.string(),
            default_top_period: z.string(),
            default_view: z.string().nullable(),
            description: z.string().nullable().exactOptional(),
            description_excerpt: z.string().nullable().exactOptional(),
            description_text: z.string().nullable().exactOptional(),
            form_template_ids: z.array(z.any()).exactOptional(),
            has_children: z.boolean(),
            id: z.int(),
            minimum_required_tags: z.int(),
            name: z.string(),
            navigate_to_first_post_after_read: z.boolean(),
            notification_level: z.int(),
            num_featured_topics: z.int(),
            parent_category_id: z.int().exactOptional(),
            permission: z.int(),
            position: z.int(),
            post_count: z.int(),
            read_only_banner: z.string().nullable(),
            read_restricted: z.boolean(),
            required_tag_groups: z.array(z.strictObject({ min_count: z.int(), name: z.string() })),
            show_subcategory_list: z.boolean(),
            slug: z.string(),
            sort_ascending: z.string().nullable(),
            sort_order: z.string().nullable(),
            subcategory_list_style: z.string(),
            text_color: z.string(),
            topic_count: z.int(),
            topic_template: z.string().nullable(),
            topic_url: z.string(),
            uploaded_background: z.string().nullable(),
            uploaded_logo: z.string().nullable(),
            uploaded_logo_dark: z.string().nullable(),
          }),
        ),
        censored_regexp: z.array(z.object({})),
        custom_emoji_translation: z.strictObject({}),
        default_archetype: z.string(),
        default_dark_color_scheme: z.object({}).nullable(),
        displayed_about_plugin_stat_groups: z.array(z.any()).exactOptional(),
        filters: z.array(z.any()),
        groups: z.array(
          z.strictObject({
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_url: z.string().nullable(),
            id: z.int(),
            name: z.string(),
          }),
        ),
        hashtag_configurations: z.object({}).exactOptional(),
        hashtag_icons: z.array(z.any()).exactOptional(),
        markdown_additional_options: z.object({}).exactOptional(),
        notification_types: z.strictObject({
          assigned: z.int().exactOptional(),
          bookmark_reminder: z.int(),
          chat_group_mention: z.int(),
          chat_invitation: z.int(),
          chat_mention: z.int(),
          chat_message: z.int(),
          chat_quoted: z.int().exactOptional(),
          circles_activity: z.int().exactOptional(),
          code_review_commit_approved: z.int(),
          custom: z.int(),
          edited: z.int(),
          event_invitation: z.int(),
          event_reminder: z.int(),
          following: z.int().exactOptional(),
          following_created_topic: z.int().exactOptional(),
          following_replied: z.int().exactOptional(),
          granted_badge: z.int(),
          group_mentioned: z.int(),
          group_message_summary: z.int(),
          invited_to_private_message: z.int(),
          invited_to_topic: z.int(),
          invitee_accepted: z.int(),
          liked: z.int(),
          liked_consolidated: z.int(),
          linked: z.int(),
          membership_request_accepted: z.int(),
          membership_request_consolidated: z.int(),
          mentioned: z.int(),
          moved_post: z.int(),
          new_features: z.int().exactOptional(),
          post_approved: z.int(),
          posted: z.int(),
          private_message: z.int(),
          question_answer_user_commented: z.int().exactOptional(),
          quoted: z.int(),
          reaction: z.int(),
          replied: z.int(),
          topic_reminder: z.int(),
          votes_released: z.int(),
          watching_category_or_tag: z.int(),
          watching_first_post: z.int(),
        }),
        periods: z.array(z.any()),
        post_action_types: z.array(
          z.strictObject({
            description: z.string(),
            id: z.int().nullable(),
            is_custom_flag: z.boolean(),
            is_flag: z.boolean(),
            name: z.string(),
            name_key: z.string().nullable(),
            short_description: z.string(),
          }),
        ),
        post_types: z.strictObject({
          moderator_action: z.int(),
          regular: z.int(),
          small_action: z.int(),
          whisper: z.int(),
        }),
        show_welcome_topic_banner: z.boolean().exactOptional(),
        tags_filter_regexp: z.string(),
        top_menu_items: z.array(z.any()),
        top_tags: z.array(z.any()),
        topic_featured_link_allowed_category_ids: z.array(z.any()),
        topic_flag_types: z.array(
          z.strictObject({
            description: z.string(),
            id: z.int().nullable(),
            is_custom_flag: z.boolean(),
            is_flag: z.boolean(),
            name: z.string(),
            name_key: z.string().nullable(),
            short_description: z.string(),
          }),
        ),
        trust_levels: z.strictObject({
          basic: z.int(),
          leader: z.int(),
          member: z.int(),
          newuser: z.int(),
          regular: z.int(),
        }),
        uncategorized_category_id: z.int(),
        user_color_schemes: z.array(
          z.strictObject({ id: z.int(), is_dark: z.boolean(), name: z.string() }),
        ),
        user_field_max_length: z.int(),
        user_fields: z.array(z.any()),
        user_themes: z.array(
          z.strictObject({
            color_scheme_id: z.int().nullable(),
            default: z.boolean(),
            name: z.string(),
            theme_id: z.int(),
          }),
        ),
        watched_words_link: z.string().nullable(),
        watched_words_replace: z.string().nullable(),
        whispers_allowed_groups_names: z.array(z.any()).exactOptional(),
        wizard_required: z.boolean().exactOptional(),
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
      z.object({
        id: z.string(),
        topic: z
          .object({ category_id: z.int().exactOptional(), title: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        basic_topic: z
          .object({
            fancy_title: z.string().exactOptional(),
            id: z.int().exactOptional(),
            posts_count: z.int().exactOptional(),
            slug: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getTExternalIdExternalIdJson: oc
    .route({
      method: 'GET',
      path: '/t/external_id/{external_id}.json',
      tags: ['Topics'],
      summary: 'Get topic by external_id',
    })
    .input(z.object({ external_id: z.string() })),
  getTIdJson: oc
    .route({
      method: 'GET',
      path: '/t/{id}.json',
      tags: ['Topics'],
      summary: 'Get a single topic',
      successDescription: 'specific posts',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.strictObject({
        actions_summary: z.array(
          z.strictObject({
            can_act: z.boolean(),
            count: z.int(),
            hidden: z.boolean(),
            id: z.int(),
          }),
        ),
        archetype: z.string(),
        archived: z.boolean(),
        bookmarked: z.boolean(),
        bookmarks: z.array(z.any()),
        category_id: z.int(),
        chunk_size: z.int(),
        closed: z.boolean(),
        created_at: z.string(),
        current_post_number: z.int().exactOptional(),
        deleted_at: z.string().nullable(),
        deleted_by: z.string().nullable(),
        details: z.strictObject({
          can_archive_topic: z.boolean(),
          can_close_topic: z.boolean(),
          can_convert_topic: z.boolean(),
          can_create_post: z.boolean(),
          can_delete: z.boolean(),
          can_edit: z.boolean(),
          can_edit_staff_notes: z.boolean(),
          can_flag_topic: z.boolean().exactOptional(),
          can_invite_to: z.boolean().exactOptional(),
          can_invite_via_email: z.boolean().exactOptional(),
          can_moderate_category: z.boolean(),
          can_move_posts: z.boolean(),
          can_pin_unpin_topic: z.boolean(),
          can_remove_allowed_users: z.boolean(),
          can_remove_self_id: z.int(),
          can_reply_as_new_topic: z.boolean(),
          can_review_topic: z.boolean(),
          can_split_merge_topic: z.boolean(),
          can_toggle_topic_visibility: z.boolean(),
          created_by: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          }),
          last_poster: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          }),
          notification_level: z.int(),
          participants: z
            .array(
              z.strictObject({
                admin: z.boolean(),
                avatar_template: z.string(),
                flair_bg_color: z.string().nullable(),
                flair_color: z.string().nullable(),
                flair_name: z.string().nullable(),
                flair_url: z.string().nullable(),
                id: z.int(),
                moderator: z.boolean(),
                name: z.string(),
                post_count: z.int(),
                primary_group_name: z.string().nullable(),
                trust_level: z.int(),
                username: z.string(),
              }),
            )
            .exactOptional(),
        }),
        draft: z.string().nullable(),
        draft_key: z.string(),
        draft_sequence: z.int(),
        fancy_title: z.string(),
        featured_link: z.string().nullable(),
        has_deleted: z.boolean(),
        has_summary: z.boolean(),
        highest_post_number: z.int().nullable(),
        id: z.int(),
        image_url: z.string().nullable(),
        last_posted_at: z.string().nullable(),
        like_count: z.int(),
        message_bus_last_id: z.int(),
        participant_count: z.int(),
        pinned: z.boolean(),
        pinned_at: z.string().nullable(),
        pinned_globally: z.boolean(),
        pinned_until: z.string().nullable(),
        post_stream: z.strictObject({
          posts: z.array(
            z.strictObject({
              actions_summary: z.array(z.strictObject({ can_act: z.boolean(), id: z.int() })),
              admin: z.boolean(),
              avatar_template: z.string(),
              bookmarked: z.boolean(),
              can_delete: z.boolean(),
              can_edit: z.boolean(),
              can_recover: z.boolean(),
              can_view_edit_history: z.boolean(),
              can_wiki: z.boolean(),
              cooked: z.string(),
              created_at: z.string(),
              deleted_at: z.string().nullable(),
              display_username: z.string(),
              edit_reason: z.string().nullable(),
              flair_bg_color: z.string().nullable(),
              flair_color: z.string().nullable(),
              flair_name: z.string().nullable(),
              flair_url: z.string().nullable(),
              hidden: z.boolean(),
              id: z.int(),
              incoming_link_count: z.int(),
              link_counts: z.array(
                z.strictObject({
                  clicks: z.int(),
                  internal: z.boolean(),
                  reflection: z.boolean(),
                  title: z.string(),
                  url: z.string(),
                }),
              ),
              moderator: z.boolean(),
              name: z.string(),
              post_number: z.int(),
              post_type: z.int(),
              primary_group_name: z.string().nullable(),
              quote_count: z.int(),
              read: z.boolean(),
              readers_count: z.int(),
              reads: z.int(),
              reply_count: z.int(),
              reply_to_post_number: z.string().nullable(),
              reviewable_id: z.int(),
              reviewable_score_count: z.int(),
              reviewable_score_pending_count: z.int(),
              score: z.int(),
              staff: z.boolean(),
              topic_id: z.int(),
              topic_slug: z.string(),
              trust_level: z.int(),
              updated_at: z.string(),
              user_deleted: z.boolean(),
              user_id: z.int(),
              user_title: z.string().nullable(),
              username: z.string(),
              version: z.int(),
              wiki: z.boolean(),
              yours: z.boolean(),
            }),
          ),
          stream: z.array(z.any()),
        }),
        posts_count: z.int(),
        reply_count: z.int(),
        show_read_indicator: z.boolean(),
        slow_mode_enabled_until: z.string().nullable(),
        slow_mode_seconds: z.int(),
        slug: z.string(),
        suggested_topics: z.array(
          z.strictObject({
            archetype: z.string(),
            archived: z.boolean(),
            bookmarked: z.string().nullable(),
            bumped: z.boolean(),
            bumped_at: z.string(),
            category_id: z.int(),
            closed: z.boolean(),
            created_at: z.string(),
            excerpt: z.string(),
            fancy_title: z.string(),
            featured_link: z.string().nullable(),
            highest_post_number: z.int(),
            id: z.int(),
            image_url: z.string().nullable(),
            last_posted_at: z.string().nullable(),
            like_count: z.int(),
            liked: z.string().nullable(),
            pinned: z.boolean(),
            posters: z.array(
              z.strictObject({
                description: z.string(),
                extras: z.string(),
                user: z.strictObject({
                  avatar_template: z.string(),
                  id: z.int(),
                  name: z.string(),
                  username: z.string(),
                }),
              }),
            ),
            posts_count: z.int(),
            reply_count: z.int(),
            slug: z.string(),
            tags: z.array(z.any()),
            tags_descriptions: z.strictObject({}),
            title: z.string(),
            unpinned: z.string().nullable(),
            unseen: z.boolean(),
            views: z.int(),
            visible: z.boolean(),
          }),
        ),
        tags: z.array(z.any()),
        tags_descriptions: z.strictObject({}),
        thumbnails: z.string().nullable(),
        timeline_lookup: z.array(z.any()),
        title: z.string(),
        topic_timer: z.string().nullable(),
        unpinned: z.string().nullable(),
        user_id: z.int(),
        views: z.int(),
        visible: z.boolean(),
        word_count: z.int().nullable(),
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
    .input(z.object({ id: z.string() })),
  putTIdBookmarkJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/bookmark.json',
      tags: ['Topics'],
      summary: 'Bookmark topic',
      successDescription: 'topic updated',
    })
    .input(z.object({ id: z.string() })),
  putTIdChangeTimestampJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/change-timestamp.json',
      tags: ['Topics'],
      summary: 'Update topic timestamp',
      successDescription: 'topic updated',
    })
    .input(z.object({ id: z.string(), timestamp: z.string().meta({ examples: ['1594291380'] }) }))
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
      }),
    ),
  postTIdInviteJson: oc
    .route({
      method: 'POST',
      path: '/t/{id}/invite.json',
      tags: ['Topics', 'Invites'],
      summary: 'Invite to topic',
      successDescription: 'topic updated',
    })
    .input(
      z.object({
        id: z.string(),
        email: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            avatar_template: z.string().exactOptional(),
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postTIdNotificationsJson: oc
    .route({
      method: 'POST',
      path: '/t/{id}/notifications.json',
      tags: ['Topics'],
      summary: 'Set notification level',
      successDescription: 'topic updated',
    })
    .input(z.object({ id: z.string(), notification_level: z.enum(['0', '1', '2', '3']) }))
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
      }),
    ),
  getTIdPostsJson: oc
    .route({
      method: 'GET',
      path: '/t/{id}/posts.json',
      tags: ['Topics'],
      summary: 'Get specific posts from a topic',
      successDescription: 'specific posts',
    })
    .input(z.object({ id: z.string(), 'post_ids[]': z.int() }))
    .output(
      z.object({
        id: z.int().exactOptional(),
        post_stream: z
          .object({
            posts: z
              .array(
                z.object({
                  actions_summary: z
                    .array(
                      z.object({
                        can_act: z.boolean().exactOptional(),
                        id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  admin: z.boolean().exactOptional(),
                  avatar_template: z.string().exactOptional(),
                  can_delete: z.boolean().exactOptional(),
                  can_edit: z.boolean().exactOptional(),
                  can_recover: z.boolean().exactOptional(),
                  can_view_edit_history: z.boolean().exactOptional(),
                  can_wiki: z.boolean().exactOptional(),
                  cooked: z.string().exactOptional(),
                  created_at: z.string().exactOptional(),
                  deleted_at: z.string().nullable().exactOptional(),
                  display_username: z.string().nullable().exactOptional(),
                  edit_reason: z.string().nullable().exactOptional(),
                  flair_bg_color: z.string().nullable().exactOptional(),
                  flair_color: z.string().nullable().exactOptional(),
                  flair_name: z.string().nullable().exactOptional(),
                  flair_url: z.string().nullable().exactOptional(),
                  hidden: z.boolean().exactOptional(),
                  id: z.int().exactOptional(),
                  incoming_link_count: z.int().exactOptional(),
                  moderator: z.boolean().exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  post_number: z.int().exactOptional(),
                  post_type: z.int().exactOptional(),
                  primary_group_name: z.string().nullable().exactOptional(),
                  quote_count: z.int().exactOptional(),
                  read: z.boolean().exactOptional(),
                  readers_count: z.int().exactOptional(),
                  reads: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  reply_to_post_number: z.string().nullable().exactOptional(),
                  reviewable_id: z.int().exactOptional(),
                  reviewable_score_count: z.int().exactOptional(),
                  reviewable_score_pending_count: z.int().exactOptional(),
                  score: z.int().exactOptional(),
                  staff: z.boolean().exactOptional(),
                  topic_id: z.int().exactOptional(),
                  topic_slug: z.string().exactOptional(),
                  trust_level: z.int().exactOptional(),
                  updated_at: z.string().exactOptional(),
                  user_deleted: z.boolean().exactOptional(),
                  user_id: z.int().exactOptional(),
                  user_title: z.string().nullable().exactOptional(),
                  username: z.string().exactOptional(),
                  version: z.int().exactOptional(),
                  wiki: z.boolean().exactOptional(),
                  yours: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        id: z.string(),
        enabled: z.enum(['true', 'false']),
        status: z.enum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        until: z
          .string()
          .meta({
            description: 'Only required for `pinned` and `pinned_globally`',
            examples: ['2030-12-31'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
        topic_status_update: z.string().nullable().exactOptional(),
      }),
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
      z.object({
        id: z.string(),
        based_on_last_post: z.boolean().exactOptional(),
        category_id: z.int().exactOptional(),
        status_type: z.string().exactOptional(),
        time: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        based_on_last_post: z.boolean().exactOptional(),
        category_id: z.string().nullable().exactOptional(),
        closed: z.boolean().exactOptional(),
        duration: z.string().nullable().exactOptional(),
        execute_at: z.string().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
      }),
    ),
  getTagNameJson: oc
    .route({
      method: 'GET',
      path: '/tag/{name}.json',
      tags: ['Tags'],
      summary: 'Get a specific tag',
      successDescription: 'notifications',
    })
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z
          .object({
            can_create_topic: z.boolean().exactOptional(),
            draft: z.string().nullable().exactOptional(),
            draft_key: z.string().exactOptional(),
            draft_sequence: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            tags: z
              .array(
                z.object({
                  id: z.int().exactOptional(),
                  name: z.string().exactOptional(),
                  staff: z.boolean().exactOptional(),
                  topic_count: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
            topics: z
              .array(
                z.object({
                  archetype: z.string().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  category_id: z.int().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  created_at: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  id: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        description: z.string().exactOptional(),
                        extras: z.string().exactOptional(),
                        primary_group_id: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  slug: z.string().exactOptional(),
                  tags: z.array(z.any()).exactOptional(),
                  title: z.string().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  visible: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        users: z
          .array(
            z.object({
              avatar_template: z.string().exactOptional(),
              id: z.int().exactOptional(),
              name: z.string().nullable().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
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
      z.object({
        tag_groups: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              name: z.string().exactOptional(),
              one_per_topic: z.boolean().exactOptional(),
              parent_tag_name: z.array(z.any()).exactOptional(),
              permissions: z.object({ staff: z.int().exactOptional() }).exactOptional(),
              tag_names: z.array(z.any()).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  postTagGroupsJson: oc
    .route({
      method: 'POST',
      path: '/tag_groups.json',
      tags: ['Tags'],
      summary: 'Creates a tag group',
      successDescription: 'tag group created',
    })
    .input(z.strictObject({ name: z.string() }))
    .output(
      z.strictObject({
        tag_group: z.object({
          id: z.int(),
          name: z.string(),
          one_per_topic: z.boolean(),
          parent_tag_name: z.array(z.any()),
          permissions: z.object({}),
          tag_names: z.array(z.any()),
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
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        tag_group: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
            tag_names: z.array(z.any()).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  putTagGroupsIdJson: oc
    .route({
      method: 'PUT',
      path: '/tag_groups/{id}.json',
      tags: ['Tags'],
      summary: 'Update tag group',
      successDescription: 'Tag group updated',
    })
    .input(z.object({ id: z.string(), name: z.string().exactOptional() }))
    .output(
      z.object({
        success: z.string().exactOptional(),
        tag_group: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
            tag_names: z.array(z.any()).exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
        tags: z
          .array(
            z.object({
              count: z.int().exactOptional(),
              id: z.string().exactOptional(),
              pm_count: z.int().exactOptional(),
              target_tag: z.string().nullable().exactOptional(),
              text: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getTopJson: oc
    .route({
      method: 'GET',
      path: '/top.json',
      tags: ['Topics'],
      summary: 'Get the top topics filtered by period',
      successDescription: 'response',
    })
    .input(z.object({ period: z.string().exactOptional() }))
    .output(
      z.object({
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z
          .object({
            can_create_topic: z.boolean().exactOptional(),
            draft: z.string().nullable().exactOptional(),
            draft_key: z.string().exactOptional(),
            draft_sequence: z.int().exactOptional(),
            for_period: z.string().exactOptional(),
            per_page: z.int().exactOptional(),
            topics: z
              .array(
                z.object({
                  archetype: z.string().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  category_id: z.int().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  created_at: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  id: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  op_like_count: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        description: z.string().exactOptional(),
                        extras: z.string().nullable().exactOptional(),
                        primary_group_id: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  slug: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  unpinned: z.boolean().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  visible: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        users: z
          .array(
            z.object({
              avatar_template: z.string().exactOptional(),
              id: z.int().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getTopicsPrivateMessagesSentUsernameJson: oc
    .route({
      method: 'GET',
      path: '/topics/private-messages-sent/{username}.json',
      tags: ['Private Messages'],
      summary: 'Get a list of private messages sent for a user',
      successDescription: 'private messages',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z
          .object({
            can_create_topic: z.boolean().exactOptional(),
            draft: z.string().nullable().exactOptional(),
            draft_key: z.string().exactOptional(),
            draft_sequence: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            topics: z
              .array(
                z.object({
                  allowed_user_count: z.int().exactOptional(),
                  archetype: z.string().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  category_id: z.string().nullable().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  created_at: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  id: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  participants: z.array(z.any()).exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        description: z.string().exactOptional(),
                        extras: z.string().exactOptional(),
                        primary_group_id: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  slug: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  visible: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        users: z
          .array(
            z.object({
              avatar_template: z.string().exactOptional(),
              id: z.int().exactOptional(),
              name: z.string().nullable().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getTopicsPrivateMessagesUsernameJson: oc
    .route({
      method: 'GET',
      path: '/topics/private-messages/{username}.json',
      tags: ['Private Messages'],
      summary: 'Get a list of private messages for a user',
      successDescription: 'private messages',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z
          .object({
            can_create_topic: z.boolean().exactOptional(),
            draft: z.string().nullable().exactOptional(),
            draft_key: z.string().exactOptional(),
            draft_sequence: z.int().exactOptional(),
            per_page: z.int().exactOptional(),
            topics: z
              .array(
                z.object({
                  allowed_user_count: z.int().exactOptional(),
                  archetype: z.string().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  category_id: z.string().nullable().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  created_at: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  id: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        description: z.string().nullable().exactOptional(),
                        extras: z.string().exactOptional(),
                        primary_group_id: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        description: z.string().exactOptional(),
                        extras: z.string().exactOptional(),
                        primary_group_id: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  slug: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  visible: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        users: z
          .array(
            z.object({
              avatar_template: z.string().exactOptional(),
              id: z.int().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getUByExternalExternalIdJson: oc
    .route({
      method: 'GET',
      path: '/u/by-external/{external_id}.json',
      tags: ['Users'],
      summary: 'Get a user by external_id',
      successDescription: 'user response',
    })
    .input(z.object({ external_id: z.string() }))
    .output(
      z.strictObject({
        user: z.strictObject({
          admin: z.boolean(),
          allowed_pm_usernames: z.array(z.any()),
          avatar_template: z.string(),
          badge_count: z.int(),
          can_be_deleted: z.boolean(),
          can_change_bio: z.boolean(),
          can_change_location: z.boolean(),
          can_change_tracking_preferences: z.boolean(),
          can_change_website: z.boolean(),
          can_delete_all_posts: z.boolean(),
          can_edit: z.boolean(),
          can_edit_email: z.boolean(),
          can_edit_name: z.boolean(),
          can_edit_username: z.boolean(),
          can_ignore_user: z.boolean(),
          can_mute_user: z.boolean(),
          can_send_private_message_to_user: z.boolean(),
          can_send_private_messages: z.boolean(),
          can_upload_profile_header: z.boolean(),
          can_upload_user_card_background: z.boolean(),
          created_at: z.string(),
          custom_fields: z.strictObject({ first_name: z.string().nullable().exactOptional() }),
          featured_topic: z.string().nullable(),
          featured_user_badge_ids: z.array(z.any()),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_group_id: z.string().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          group_users: z.array(
            z.strictObject({
              group_id: z.int(),
              notification_level: z.int(),
              owner: z.boolean().exactOptional(),
              user_id: z.int(),
            }),
          ),
          groups: z.array(
            z.strictObject({
              allow_membership_requests: z.boolean(),
              automatic: z.boolean(),
              bio_cooked: z.string().nullable(),
              bio_excerpt: z.string().nullable(),
              bio_raw: z.string().nullable(),
              can_admin_group: z.boolean(),
              can_see_members: z.boolean(),
              default_notification_level: z.int(),
              display_name: z.string(),
              flair_bg_color: z.string().nullable(),
              flair_color: z.string().nullable(),
              flair_url: z.string().nullable(),
              full_name: z.string().nullable(),
              grant_trust_level: z.string().nullable(),
              has_messages: z.boolean(),
              id: z.int(),
              incoming_email: z.string().nullable(),
              members_visibility_level: z.int(),
              membership_request_template: z.string().nullable(),
              mentionable_level: z.int(),
              messageable_level: z.int(),
              name: z.string(),
              primary_group: z.boolean(),
              public_admission: z.boolean(),
              public_exit: z.boolean(),
              publish_read_state: z.boolean(),
              title: z.string().nullable(),
              user_count: z.int(),
              visibility_level: z.int(),
            }),
          ),
          has_title_badges: z.boolean(),
          id: z.int(),
          ignored: z.boolean(),
          ignored_usernames: z.array(z.any()),
          invited_by: z.string().nullable(),
          last_posted_at: z.string().nullable(),
          last_seen_at: z.string().nullable(),
          locale: z.string().nullable(),
          mailing_list_posts_per_day: z.int(),
          moderator: z.boolean(),
          muted: z.boolean(),
          muted_category_ids: z.array(z.any()),
          muted_tags: z.array(z.any()),
          muted_usernames: z.array(z.any()),
          name: z.string(),
          pending_count: z.int(),
          pending_posts_count: z.int().exactOptional(),
          post_count: z.int(),
          primary_group_id: z.string().nullable(),
          primary_group_name: z.string().nullable(),
          profile_view_count: z.int(),
          recent_time_read: z.int(),
          regular_category_ids: z.array(z.any()),
          second_factor_backup_enabled: z.boolean().exactOptional(),
          second_factor_enabled: z.boolean(),
          staged: z.boolean(),
          system_avatar_template: z.string(),
          system_avatar_upload_id: z.string().nullable(),
          time_read: z.int(),
          title: z.string().nullable(),
          tracked_category_ids: z.array(z.any()),
          tracked_tags: z.array(z.any()),
          trust_level: z.int(),
          uploaded_avatar_id: z.string().nullable(),
          use_logo_small_as_avatar: z.boolean(),
          user_api_keys: z.string().nullable(),
          user_auth_tokens: z.array(
            z.strictObject({
              browser: z.string(),
              client_ip: z.string(),
              created_at: z.string(),
              device: z.string(),
              icon: z.string(),
              id: z.int(),
              is_active: z.boolean(),
              location: z.string(),
              os: z.string(),
              seen_at: z.string(),
            }),
          ),
          user_fields: z
            .strictObject({ '1': z.string().nullable(), '2': z.string().nullable() })
            .exactOptional(),
          user_notification_schedule: z.strictObject({
            day_0_end_time: z.int(),
            day_0_start_time: z.int(),
            day_1_end_time: z.int(),
            day_1_start_time: z.int(),
            day_2_end_time: z.int(),
            day_2_start_time: z.int(),
            day_3_end_time: z.int(),
            day_3_start_time: z.int(),
            day_4_end_time: z.int(),
            day_4_start_time: z.int(),
            day_5_end_time: z.int(),
            day_5_start_time: z.int(),
            day_6_end_time: z.int(),
            day_6_start_time: z.int(),
            enabled: z.boolean(),
          }),
          user_option: z.strictObject({
            allow_private_messages: z.boolean(),
            auto_track_topics_after_msecs: z.int(),
            automatically_unpin_topics: z.boolean(),
            bookmark_auto_delete_preference: z.int().exactOptional(),
            color_scheme_id: z.string().nullable(),
            dark_scheme_id: z.string().nullable(),
            default_calendar: z.string().exactOptional(),
            digest_after_minutes: z.int(),
            dynamic_favicon: z.boolean(),
            email_digests: z.boolean(),
            email_in_reply_to: z.boolean(),
            email_level: z.int(),
            email_messages_level: z.int(),
            email_previous_replies: z.int(),
            enable_allowed_pm_users: z.boolean(),
            enable_defer: z.boolean(),
            enable_quoting: z.boolean(),
            external_links_in_new_tab: z.boolean(),
            hide_profile_and_presence: z.boolean(),
            homepage_id: z.string().nullable(),
            include_tl0_in_digests: z.boolean(),
            like_notification_frequency: z.int(),
            mailing_list_mode: z.boolean(),
            mailing_list_mode_frequency: z.int(),
            new_topic_duration_minutes: z.int(),
            notification_level_when_replying: z.int(),
            oldest_search_log_date: z.string().nullable().exactOptional(),
            seen_popups: z.array(z.any()).nullable().exactOptional(),
            sidebar_list_destination: z.string().exactOptional(),
            skip_new_user_tips: z.boolean(),
            text_size: z.string(),
            text_size_seq: z.int(),
            theme_ids: z.array(z.any()),
            theme_key_seq: z.int(),
            timezone: z.string().nullable(),
            title_count_mode: z.string(),
            user_id: z.int(),
          }),
          username: z.string(),
          watched_category_ids: z.array(z.any()),
          watched_first_post_category_ids: z.array(z.any()),
          watched_tags: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()),
        }),
        user_badges: z.array(z.any()),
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
    .input(z.object({ provider: z.string(), external_id: z.string() }))
    .output(
      z.strictObject({
        user: z.strictObject({
          admin: z.boolean(),
          allowed_pm_usernames: z.array(z.any()),
          avatar_template: z.string(),
          badge_count: z.int(),
          can_be_deleted: z.boolean(),
          can_change_bio: z.boolean(),
          can_change_location: z.boolean(),
          can_change_tracking_preferences: z.boolean(),
          can_change_website: z.boolean(),
          can_delete_all_posts: z.boolean(),
          can_edit: z.boolean(),
          can_edit_email: z.boolean(),
          can_edit_name: z.boolean(),
          can_edit_username: z.boolean(),
          can_ignore_user: z.boolean(),
          can_mute_user: z.boolean(),
          can_send_private_message_to_user: z.boolean(),
          can_send_private_messages: z.boolean(),
          can_upload_profile_header: z.boolean(),
          can_upload_user_card_background: z.boolean(),
          created_at: z.string(),
          custom_fields: z.strictObject({ first_name: z.string().nullable().exactOptional() }),
          featured_topic: z.string().nullable(),
          featured_user_badge_ids: z.array(z.any()),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_group_id: z.string().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          group_users: z.array(
            z.strictObject({
              group_id: z.int(),
              notification_level: z.int(),
              owner: z.boolean().exactOptional(),
              user_id: z.int(),
            }),
          ),
          groups: z.array(
            z.strictObject({
              allow_membership_requests: z.boolean(),
              automatic: z.boolean(),
              bio_cooked: z.string().nullable(),
              bio_excerpt: z.string().nullable(),
              bio_raw: z.string().nullable(),
              can_admin_group: z.boolean(),
              can_see_members: z.boolean(),
              default_notification_level: z.int(),
              display_name: z.string(),
              flair_bg_color: z.string().nullable(),
              flair_color: z.string().nullable(),
              flair_url: z.string().nullable(),
              full_name: z.string().nullable(),
              grant_trust_level: z.string().nullable(),
              has_messages: z.boolean(),
              id: z.int(),
              incoming_email: z.string().nullable(),
              members_visibility_level: z.int(),
              membership_request_template: z.string().nullable(),
              mentionable_level: z.int(),
              messageable_level: z.int(),
              name: z.string(),
              primary_group: z.boolean(),
              public_admission: z.boolean(),
              public_exit: z.boolean(),
              publish_read_state: z.boolean(),
              title: z.string().nullable(),
              user_count: z.int(),
              visibility_level: z.int(),
            }),
          ),
          has_title_badges: z.boolean(),
          id: z.int(),
          ignored: z.boolean(),
          ignored_usernames: z.array(z.any()),
          invited_by: z.string().nullable(),
          last_posted_at: z.string().nullable(),
          last_seen_at: z.string().nullable(),
          locale: z.string().nullable(),
          mailing_list_posts_per_day: z.int(),
          moderator: z.boolean(),
          muted: z.boolean(),
          muted_category_ids: z.array(z.any()),
          muted_tags: z.array(z.any()),
          muted_usernames: z.array(z.any()),
          name: z.string(),
          pending_count: z.int(),
          pending_posts_count: z.int().exactOptional(),
          post_count: z.int(),
          primary_group_id: z.string().nullable(),
          primary_group_name: z.string().nullable(),
          profile_view_count: z.int(),
          recent_time_read: z.int(),
          regular_category_ids: z.array(z.any()),
          second_factor_backup_enabled: z.boolean().exactOptional(),
          second_factor_enabled: z.boolean(),
          staged: z.boolean(),
          system_avatar_template: z.string(),
          system_avatar_upload_id: z.string().nullable(),
          time_read: z.int(),
          title: z.string().nullable(),
          tracked_category_ids: z.array(z.any()),
          tracked_tags: z.array(z.any()),
          trust_level: z.int(),
          uploaded_avatar_id: z.string().nullable(),
          use_logo_small_as_avatar: z.boolean(),
          user_api_keys: z.string().nullable(),
          user_auth_tokens: z.array(
            z.strictObject({
              browser: z.string(),
              client_ip: z.string(),
              created_at: z.string(),
              device: z.string(),
              icon: z.string(),
              id: z.int(),
              is_active: z.boolean(),
              location: z.string(),
              os: z.string(),
              seen_at: z.string(),
            }),
          ),
          user_fields: z
            .strictObject({ '1': z.string().nullable(), '2': z.string().nullable() })
            .exactOptional(),
          user_notification_schedule: z.strictObject({
            day_0_end_time: z.int(),
            day_0_start_time: z.int(),
            day_1_end_time: z.int(),
            day_1_start_time: z.int(),
            day_2_end_time: z.int(),
            day_2_start_time: z.int(),
            day_3_end_time: z.int(),
            day_3_start_time: z.int(),
            day_4_end_time: z.int(),
            day_4_start_time: z.int(),
            day_5_end_time: z.int(),
            day_5_start_time: z.int(),
            day_6_end_time: z.int(),
            day_6_start_time: z.int(),
            enabled: z.boolean(),
          }),
          user_option: z.strictObject({
            allow_private_messages: z.boolean(),
            auto_track_topics_after_msecs: z.int(),
            automatically_unpin_topics: z.boolean(),
            bookmark_auto_delete_preference: z.int().exactOptional(),
            color_scheme_id: z.string().nullable(),
            dark_scheme_id: z.string().nullable(),
            default_calendar: z.string().exactOptional(),
            digest_after_minutes: z.int(),
            dynamic_favicon: z.boolean(),
            email_digests: z.boolean(),
            email_in_reply_to: z.boolean(),
            email_level: z.int(),
            email_messages_level: z.int(),
            email_previous_replies: z.int(),
            enable_allowed_pm_users: z.boolean(),
            enable_defer: z.boolean(),
            enable_quoting: z.boolean(),
            external_links_in_new_tab: z.boolean(),
            hide_profile_and_presence: z.boolean(),
            homepage_id: z.string().nullable(),
            include_tl0_in_digests: z.boolean(),
            like_notification_frequency: z.int(),
            mailing_list_mode: z.boolean(),
            mailing_list_mode_frequency: z.int(),
            new_topic_duration_minutes: z.int(),
            notification_level_when_replying: z.int(),
            oldest_search_log_date: z.string().nullable().exactOptional(),
            seen_popups: z.array(z.any()).nullable().exactOptional(),
            sidebar_list_destination: z.string().exactOptional(),
            skip_new_user_tips: z.boolean(),
            text_size: z.string(),
            text_size_seq: z.int(),
            theme_ids: z.array(z.any()),
            theme_key_seq: z.int(),
            timezone: z.string().nullable(),
            title_count_mode: z.string(),
            user_id: z.int(),
          }),
          username: z.string(),
          watched_category_ids: z.array(z.any()),
          watched_first_post_category_ids: z.array(z.any()),
          watched_tags: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()),
        }),
        user_badges: z.array(z.any()),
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
    .input(z.object({ username: z.string() }))
    .output(
      z.strictObject({
        user: z.strictObject({
          admin: z.boolean(),
          allowed_pm_usernames: z.array(z.any()),
          avatar_template: z.string(),
          badge_count: z.int(),
          can_be_deleted: z.boolean(),
          can_change_bio: z.boolean(),
          can_change_location: z.boolean(),
          can_change_tracking_preferences: z.boolean(),
          can_change_website: z.boolean(),
          can_delete_all_posts: z.boolean(),
          can_edit: z.boolean(),
          can_edit_email: z.boolean(),
          can_edit_name: z.boolean(),
          can_edit_username: z.boolean(),
          can_ignore_user: z.boolean(),
          can_mute_user: z.boolean(),
          can_send_private_message_to_user: z.boolean(),
          can_send_private_messages: z.boolean(),
          can_upload_profile_header: z.boolean(),
          can_upload_user_card_background: z.boolean(),
          created_at: z.string(),
          custom_fields: z.strictObject({ first_name: z.string().nullable().exactOptional() }),
          featured_topic: z.string().nullable(),
          featured_user_badge_ids: z.array(z.any()),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_group_id: z.string().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          group_users: z.array(
            z.strictObject({
              group_id: z.int(),
              notification_level: z.int(),
              owner: z.boolean().exactOptional(),
              user_id: z.int(),
            }),
          ),
          groups: z.array(
            z.strictObject({
              allow_membership_requests: z.boolean(),
              automatic: z.boolean(),
              bio_cooked: z.string().nullable(),
              bio_excerpt: z.string().nullable(),
              bio_raw: z.string().nullable(),
              can_admin_group: z.boolean(),
              can_see_members: z.boolean(),
              default_notification_level: z.int(),
              display_name: z.string(),
              flair_bg_color: z.string().nullable(),
              flair_color: z.string().nullable(),
              flair_url: z.string().nullable(),
              full_name: z.string().nullable(),
              grant_trust_level: z.string().nullable(),
              has_messages: z.boolean(),
              id: z.int(),
              incoming_email: z.string().nullable(),
              members_visibility_level: z.int(),
              membership_request_template: z.string().nullable(),
              mentionable_level: z.int(),
              messageable_level: z.int(),
              name: z.string(),
              primary_group: z.boolean(),
              public_admission: z.boolean(),
              public_exit: z.boolean(),
              publish_read_state: z.boolean(),
              title: z.string().nullable(),
              user_count: z.int(),
              visibility_level: z.int(),
            }),
          ),
          has_title_badges: z.boolean(),
          id: z.int(),
          ignored: z.boolean(),
          ignored_usernames: z.array(z.any()),
          invited_by: z.string().nullable(),
          last_posted_at: z.string().nullable(),
          last_seen_at: z.string().nullable(),
          locale: z.string().nullable(),
          mailing_list_posts_per_day: z.int(),
          moderator: z.boolean(),
          muted: z.boolean(),
          muted_category_ids: z.array(z.any()),
          muted_tags: z.array(z.any()),
          muted_usernames: z.array(z.any()),
          name: z.string(),
          pending_count: z.int(),
          pending_posts_count: z.int().exactOptional(),
          post_count: z.int(),
          primary_group_id: z.string().nullable(),
          primary_group_name: z.string().nullable(),
          profile_view_count: z.int(),
          recent_time_read: z.int(),
          regular_category_ids: z.array(z.any()),
          second_factor_backup_enabled: z.boolean().exactOptional(),
          second_factor_enabled: z.boolean(),
          staged: z.boolean(),
          system_avatar_template: z.string(),
          system_avatar_upload_id: z.string().nullable(),
          time_read: z.int(),
          title: z.string().nullable(),
          tracked_category_ids: z.array(z.any()),
          tracked_tags: z.array(z.any()),
          trust_level: z.int(),
          uploaded_avatar_id: z.string().nullable(),
          use_logo_small_as_avatar: z.boolean(),
          user_api_keys: z.string().nullable(),
          user_auth_tokens: z.array(
            z.strictObject({
              browser: z.string(),
              client_ip: z.string(),
              created_at: z.string(),
              device: z.string(),
              icon: z.string(),
              id: z.int(),
              is_active: z.boolean(),
              location: z.string(),
              os: z.string(),
              seen_at: z.string(),
            }),
          ),
          user_fields: z
            .strictObject({ '1': z.string().nullable(), '2': z.string().nullable() })
            .exactOptional(),
          user_notification_schedule: z.strictObject({
            day_0_end_time: z.int(),
            day_0_start_time: z.int(),
            day_1_end_time: z.int(),
            day_1_start_time: z.int(),
            day_2_end_time: z.int(),
            day_2_start_time: z.int(),
            day_3_end_time: z.int(),
            day_3_start_time: z.int(),
            day_4_end_time: z.int(),
            day_4_start_time: z.int(),
            day_5_end_time: z.int(),
            day_5_start_time: z.int(),
            day_6_end_time: z.int(),
            day_6_start_time: z.int(),
            enabled: z.boolean(),
          }),
          user_option: z.strictObject({
            allow_private_messages: z.boolean(),
            auto_track_topics_after_msecs: z.int(),
            automatically_unpin_topics: z.boolean(),
            bookmark_auto_delete_preference: z.int().exactOptional(),
            color_scheme_id: z.string().nullable(),
            dark_scheme_id: z.string().nullable(),
            default_calendar: z.string().exactOptional(),
            digest_after_minutes: z.int(),
            dynamic_favicon: z.boolean(),
            email_digests: z.boolean(),
            email_in_reply_to: z.boolean(),
            email_level: z.int(),
            email_messages_level: z.int(),
            email_previous_replies: z.int(),
            enable_allowed_pm_users: z.boolean(),
            enable_defer: z.boolean(),
            enable_quoting: z.boolean(),
            external_links_in_new_tab: z.boolean(),
            hide_profile_and_presence: z.boolean(),
            homepage_id: z.string().nullable(),
            include_tl0_in_digests: z.boolean(),
            like_notification_frequency: z.int(),
            mailing_list_mode: z.boolean(),
            mailing_list_mode_frequency: z.int(),
            new_topic_duration_minutes: z.int(),
            notification_level_when_replying: z.int(),
            oldest_search_log_date: z.string().nullable().exactOptional(),
            seen_popups: z.array(z.any()).nullable().exactOptional(),
            sidebar_list_destination: z.string().exactOptional(),
            skip_new_user_tips: z.boolean(),
            text_size: z.string(),
            text_size_seq: z.int(),
            theme_ids: z.array(z.any()),
            theme_key_seq: z.int(),
            timezone: z.string().nullable(),
            title_count_mode: z.string(),
            user_id: z.int(),
          }),
          username: z.string(),
          watched_category_ids: z.array(z.any()),
          watched_first_post_category_ids: z.array(z.any()),
          watched_tags: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()),
        }),
        user_badges: z.array(z.any()),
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
      z.object({
        username: z.string(),
        email: z.string().exactOptional(),
        external_ids: z.object({}).exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .output(z.strictObject({ success: z.string(), user: z.object({}) })),
  getUUsernameEmailsJson: oc
    .route({
      method: 'GET',
      path: '/u/{username}/emails.json',
      tags: ['Users'],
      summary: 'Get email addresses belonging to a user',
      successDescription: 'success response',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.strictObject({
        associated_accounts: z.array(z.any()),
        email: z.string(),
        secondary_emails: z.array(z.any()),
        unconfirmed_emails: z.array(z.any()),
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
      z.object({
        username: z.string(),
        type: z.enum(['uploaded', 'custom', 'gravatar', 'system']),
        upload_id: z.int(),
      }),
    )
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
  putUUsernamePreferencesEmailJson: oc
    .route({
      method: 'PUT',
      path: '/u/{username}/preferences/email.json',
      tags: ['Users'],
      summary: 'Update email',
      successDescription: 'email updated',
    })
    .input(z.object({ username: z.string(), email: z.email() })),
  putUUsernamePreferencesUsernameJson: oc
    .route({
      method: 'PUT',
      path: '/u/{username}/preferences/username.json',
      tags: ['Users'],
      summary: 'Update username',
      successDescription: 'username updated',
    })
    .input(z.object({ username: z.string(), new_username: z.string() })),
  postUploadsJson: oc
    .route({
      method: 'POST',
      path: '/uploads.json',
      tags: ['Uploads'],
      summary: 'Creates an upload',
      successDescription: 'file uploaded',
    })
    .output(
      z.strictObject({
        dominant_color: z.string().nullable().exactOptional(),
        extension: z.string(),
        filesize: z.int(),
        height: z.int(),
        human_filesize: z.string(),
        id: z.int(),
        original_filename: z.string(),
        retain_hours: z.string().nullable(),
        short_path: z.string(),
        short_url: z.string(),
        thumbnail_height: z.int(),
        thumbnail_width: z.int(),
        url: z.string(),
        width: z.int(),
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
      z.strictObject({
        external_upload_identifier: z
          .string()
          .meta({
            description:
              'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
      }),
    )
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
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
      z.strictObject({
        part_numbers: z
          .array(z.any())
          .meta({
            description:
              'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
            examples: [[1, 2, 3]],
          }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .output(
      z.strictObject({
        presigned_urls: z
          .object({})
          .meta({
            description:
              'The presigned URLs for each part number, which has\nthe part numbers as keys.',
            examples: [
              {
                '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
              },
            ],
          }),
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
      z.strictObject({
        for_private_message: z
          .string()
          .meta({
            description: 'Optionally set this to true if the upload is for a\nprivate message.',
            examples: ['true'],
          })
          .exactOptional(),
        for_site_setting: z
          .string()
          .meta({
            description: 'Optionally set this to true if the upload is for a\nsite setting.',
            examples: ['true'],
          })
          .exactOptional(),
        pasted: z
          .string()
          .meta({
            description:
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            examples: ['true'],
          })
          .exactOptional(),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /generate-presigned-put\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .output(
      z.strictObject({
        dominant_color: z.string().nullable().exactOptional(),
        extension: z.string(),
        filesize: z.int(),
        height: z.int(),
        human_filesize: z.string(),
        id: z.int(),
        original_filename: z.string(),
        retain_hours: z.string().nullable(),
        short_path: z.string(),
        short_url: z.string(),
        thumbnail_height: z.int(),
        thumbnail_width: z.int(),
        url: z.string(),
        width: z.int(),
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
      z.strictObject({
        parts: z.array(z.any()).meta({
          description:
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          examples: [
            [
              { etag: '0c376dcfcc2606f4335bbc732de93344', part_number: 1 },
              { etag: '09ert8cfcc2606f4335bbc732de91122', part_number: 2 },
            ],
          ],
        }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .output(
      z.strictObject({
        dominant_color: z.string().nullable().exactOptional(),
        extension: z.string(),
        filesize: z.int(),
        height: z.int(),
        human_filesize: z.string(),
        id: z.int(),
        original_filename: z.string(),
        retain_hours: z.string().nullable(),
        short_path: z.string(),
        short_url: z.string(),
        thumbnail_height: z.int(),
        thumbnail_width: z.int(),
        url: z.string(),
        width: z.int(),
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
      z.strictObject({
        file_name: z.string().meta({ examples: ['IMG_2021.jpeg'] }),
        file_size: z
          .int()
          .meta({ description: 'File size should be represented in bytes.', examples: [4096] }),
        metadata: z
          .strictObject({
            'sha1-checksum': z
              .string()
              .meta({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        upload_type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
    )
    .output(
      z.strictObject({
        external_upload_identifier: z
          .string()
          .meta({
            description:
              'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        key: z
          .string()
          .meta({
            description: 'The path of the temporary file on the external storage\nservice.',
            examples: ['temp/site/uploads/default/12345/67890.jpg'],
          }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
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
      z.strictObject({
        file_name: z.string().meta({ examples: ['IMG_2021.jpeg'] }),
        file_size: z
          .int()
          .meta({ description: 'File size should be represented in bytes.', examples: [4096] }),
        metadata: z
          .strictObject({
            'sha1-checksum': z
              .string()
              .meta({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
    )
    .output(
      z.strictObject({
        key: z
          .string()
          .meta({
            description: 'The path of the temporary file on the external storage\nservice.',
            examples: ['temp/site/uploads/default/12345/67890.jpg'],
          })
          .exactOptional(),
        unique_identifier: z
          .string()
          .meta({
            description:
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
            examples: [
              'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
            ],
          })
          .exactOptional(),
      }),
    ),
  getUserBadgesUsernameJson: oc
    .route({
      method: 'GET',
      path: '/user-badges/{username}.json',
      tags: ['Badges', 'Users'],
      summary: 'List badges for a user',
      successDescription: 'success response',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.strictObject({
        badge_types: z
          .array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }))
          .exactOptional(),
        badges: z
          .array(
            z.strictObject({
              allow_title: z.boolean(),
              badge_grouping_id: z.int(),
              badge_type_id: z.int(),
              description: z.string(),
              enabled: z.boolean(),
              grant_count: z.int(),
              icon: z.string(),
              id: z.int(),
              image_url: z.string().nullable(),
              listable: z.boolean(),
              manually_grantable: z.boolean(),
              multiple_grant: z.boolean(),
              name: z.string(),
              slug: z.string(),
              system: z.boolean(),
            }),
          )
          .exactOptional(),
        granted_bies: z
          .array(
            z.strictObject({
              admin: z.boolean(),
              avatar_template: z.string(),
              flair_name: z.string().nullable(),
              id: z.int(),
              moderator: z.boolean(),
              name: z.string(),
              trust_level: z.int(),
              username: z.string(),
            }),
          )
          .exactOptional(),
        user_badges: z.array(
          z.strictObject({
            badge_id: z.int(),
            can_favorite: z.boolean(),
            granted_at: z.string(),
            granted_by_id: z.int(),
            grouping_position: z.int(),
            id: z.int(),
            is_favorite: z.string().nullable(),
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
      z.object({
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z.string(),
        filter: z.string(),
      }),
    )
    .output(
      z.strictObject({
        user_actions: z.array(
          z.strictObject({
            acting_avatar_template: z.string(),
            acting_name: z.string().nullable(),
            acting_user_id: z.int(),
            acting_username: z.string(),
            action_code: z.string().nullable(),
            action_type: z.int(),
            archived: z.boolean(),
            avatar_template: z.string(),
            category_id: z.int(),
            closed: z.boolean(),
            created_at: z.string(),
            deleted: z.boolean(),
            excerpt: z.string(),
            hidden: z.string().nullable(),
            name: z.string().nullable(),
            post_id: z.string().nullable(),
            post_number: z.int(),
            post_type: z.string().nullable(),
            slug: z.string(),
            target_name: z.string().nullable(),
            target_user_id: z.int(),
            target_username: z.string(),
            title: z.string(),
            topic_id: z.int(),
            user_id: z.int(),
            username: z.string(),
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
    .input(z.object({ username: z.string() }))
    .output(
      z.strictObject({
        gravatar_avatar_template: z.string().nullable(),
        gravatar_upload_id: z.int().nullable(),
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
      z.strictObject({
        active: z
          .boolean()
          .meta({
            description:
              'This param requires an api key in the request header\nor it will be ignored',
          })
          .exactOptional(),
        approved: z.boolean().exactOptional(),
        email: z.string(),
        external_ids: z.object({}).exactOptional(),
        name: z.string(),
        password: z.string(),
        'user_fields[1]': z.boolean().exactOptional(),
        username: z.string(),
      }),
    )
    .output(
      z.strictObject({
        active: z.boolean(),
        message: z.string(),
        success: z.boolean(),
        user_id: z.int().exactOptional(),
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
    .input(z.object({ token: z.string(), password: z.string(), username: z.string() })),
}
