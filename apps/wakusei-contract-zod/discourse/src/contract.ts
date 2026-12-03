import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getDiscoursePostEventEventsJson: oc
    .route({
      method: 'GET',
      path: '/discourse-post-event/events.json',
      tags: ['Events'],
      summary: 'List calendar events',
      successDescription: 'success response (detailed)',
    })
    .input(
      z.object({
        include_details: z.enum(['true', 'false']).exactOptional(),
        include_card: z.enum(['true', 'false']).exactOptional(),
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include_subcategories: z.enum(['true', 'false']).exactOptional(),
        post_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        attending_user: z.string().exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        status: z.enum(['public', 'private', 'standalone']).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        events: z.array(
          z.strictObject({
            id: z.int(),
            category_id: z.int().nullable(),
            name: z.string().nullable().exactOptional(),
            recurrence: z.string().nullable().exactOptional(),
            recurrence_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            starts_at: z.iso.datetime({ offset: true }).nullable(),
            ends_at: z.iso.datetime({ offset: true }).nullable(),
            rrule: z.string().exactOptional(),
            show_local_time: z.boolean(),
            timezone: z.string().nullable(),
            duration: z
              .string()
              .regex(/^\d{2}:\d{2}:\d{2}$/)
              .exactOptional(),
            all_day: z.boolean().exactOptional(),
            custom_fields: z.object({}).nullable().exactOptional(),
            post: z.strictObject({
              id: z.int(),
              post_number: z.int(),
              url: z.string(),
              category_slug: z.string(),
              topic: z.strictObject({
                id: z.int(),
                title: z.string(),
                tags: z.array(z.string()),
                tags_descriptions: z.object({}),
                slug: z.string(),
              }),
            }),
            occurrences: z.array(
              z.strictObject({ starts_at: z.string().nullable(), ends_at: z.string().nullable() }),
            ),
            can_act_on_discourse_post_event: z.boolean().nullable(),
            can_update_attendance: z.boolean().nullable(),
            creator: z
              .strictObject({
                id: z.int(),
                username: z.string(),
                name: z.string().nullable().exactOptional(),
                avatar_template: z.string(),
              })
              .exactOptional(),
            hosts: z
              .array(
                z.strictObject({
                  id: z.int(),
                  username: z.string(),
                  name: z.string().nullable().exactOptional(),
                  avatar_template: z.string(),
                  title: z.string().nullable().exactOptional(),
                }),
              )
              .exactOptional(),
            is_closed: z.boolean(),
            is_expired: z.boolean(),
            is_ongoing: z.boolean(),
            is_private: z.boolean(),
            is_public: z.boolean(),
            is_standalone: z.boolean(),
            minimal: z.boolean().nullable().exactOptional(),
            raw_invitees: z.array(z.string()).nullable().exactOptional(),
            reminders: z
              .array(
                z.object({
                  value: z.int(),
                  unit: z.string(),
                  period: z.enum(['before', 'after']),
                  type: z.string(),
                }),
              )
              .exactOptional(),
            sample_invitees: z.array(z.object({})).exactOptional(),
            should_display_invitees: z.boolean(),
            stats: z.object({}).exactOptional(),
            status: z.enum(['public', 'private', 'standalone']),
            url: z.string().exactOptional(),
            description: z.string().nullable().exactOptional(),
            description_html: z.string().nullable().exactOptional(),
            location: z.string().nullable().exactOptional(),
            url_restates_location: z.boolean().exactOptional(),
            watching_invitee: z.object({}).nullable().exactOptional(),
            chat_enabled: z.boolean().nullable().exactOptional(),
            channel: z.object({}).exactOptional(),
            livestream: z.boolean().exactOptional(),
            allow_anonymous_livestream: z.boolean(),
            livestream_onebox: z.string().nullable().exactOptional(),
            is_zoom_livestream: z.boolean().exactOptional(),
            recording_url: z.string().exactOptional(),
            recording_onebox: z.string().nullable().exactOptional(),
            max_attendees: z.int().nullable().exactOptional(),
            at_capacity: z.boolean(),
            image_upload: z.object({}).nullable().exactOptional(),
          }),
        ),
      }),
    ),
  getDiscoursePostEventEventsIcs: oc
    .route({
      method: 'GET',
      path: '/discourse-post-event/events.ics',
      tags: ['Events'],
      summary: 'Export calendar events in iCalendar format',
      successDescription: 'iCalendar file',
    })
    .input(
      z.object({
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include_subcategories: z.enum(['true', 'false']).exactOptional(),
        attending_user: z.string().exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
      }),
    ),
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
        .array(z.object({ filename: z.string(), size: z.int(), last_modified: z.string() }))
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
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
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
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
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
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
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
              id: z.int(),
              name: z.string(),
              color: z.string(),
              text_color: z.string(),
              style_type: z.string(),
              emoji: z.string().nullable(),
              icon: z.string().nullable(),
              slug: z.string(),
              topic_count: z.int(),
              post_count: z.int(),
              position: z.int(),
              description: z.string().nullable(),
              description_text: z.string().nullable(),
              description_excerpt: z.string().nullable(),
              topic_url: z.string().nullable(),
              read_restricted: z.boolean(),
              permission: z.int(),
              notification_level: z.int(),
              can_edit: z.boolean(),
              topic_template: z.string().nullable(),
              topic_title_placeholder: z.string().nullable(),
              has_children: z.boolean(),
              subcategory_count: z.int().nullable(),
              sort_order: z.string().nullable(),
              sort_ascending: z.string().nullable(),
              show_subcategory_list: z.boolean(),
              num_featured_topics: z.int(),
              default_view: z.string().nullable(),
              subcategory_list_style: z.string(),
              default_top_period: z.string(),
              default_list_filter: z.string(),
              minimum_required_tags: z.int(),
              navigate_to_first_post_after_read: z.boolean(),
              topics_day: z.int(),
              topics_week: z.int(),
              topics_month: z.int(),
              topics_year: z.int(),
              topics_all_time: z.int(),
              is_uncategorized: z.boolean().exactOptional(),
              subcategory_ids: z.array(z.any()),
              subcategory_list: z.array(z.any()).nullable().exactOptional(),
              uploaded_logo: z.string().nullable(),
              uploaded_logo_dark: z.string().nullable(),
              uploaded_background: z.string().nullable(),
              uploaded_background_dark: z.string().nullable(),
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
        name: z.string(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        style_type: z.string().exactOptional(),
        emoji: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        parent_category_id: z.int().exactOptional(),
        allow_badges: z.boolean().exactOptional(),
        slug: z.string().exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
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
        form_template_ids: z.array(z.any()).exactOptional(),
        category_localizations: z
          .array(
            z.object({
              id: z
                .int()
                .meta({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                })
                .exactOptional(),
              locale: z
                .string()
                .meta({
                  description:
                    "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                }),
              name: z
                .string()
                .meta({ description: 'The name of the category in the specified locale.' }),
              description: z
                .string()
                .meta({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        category: z.strictObject({
          id: z.int(),
          name: z.string(),
          color: z.string(),
          text_color: z.string(),
          style_type: z.string(),
          emoji: z.string().nullable(),
          icon: z.string().nullable(),
          slug: z.string(),
          locale: z.string().nullable().exactOptional(),
          topic_count: z.int(),
          post_count: z.int(),
          position: z.int(),
          description: z.string().nullable(),
          description_text: z.string().nullable(),
          description_excerpt: z.string().nullable(),
          topic_url: z.string().nullable(),
          read_restricted: z.boolean(),
          permission: z.int().nullable(),
          notification_level: z.int(),
          can_edit: z.boolean(),
          topic_template: z.string().nullable(),
          topic_title_placeholder: z.string().nullable(),
          form_template_ids: z.array(z.any()).exactOptional(),
          has_children: z.boolean().nullable(),
          subcategory_count: z.int().nullable(),
          sort_order: z.string().nullable(),
          sort_ascending: z.string().nullable(),
          show_subcategory_list: z.boolean(),
          num_featured_topics: z.int(),
          default_view: z.string().nullable(),
          subcategory_list_style: z.string(),
          default_top_period: z.string(),
          default_list_filter: z.string(),
          minimum_required_tags: z.int(),
          navigate_to_first_post_after_read: z.boolean(),
          custom_fields: z.strictObject({}),
          allowed_tags: z.array(z.any()).exactOptional(),
          allowed_tag_groups: z.array(z.any()).exactOptional(),
          allow_global_tags: z.boolean().exactOptional(),
          required_tag_groups: z.array(z.strictObject({ name: z.string(), min_count: z.int() })),
          category_setting: z
            .strictObject({
              auto_bump_cooldown_days: z.int().exactOptional(),
              num_auto_bump_daily: z.int().nullable().exactOptional(),
              require_reply_approval: z.boolean().nullable().exactOptional(),
              require_topic_approval: z.boolean().nullable().exactOptional(),
              nested_replies_default: z.boolean().nullable().exactOptional(),
              topic_posting_review_mode: z.string().exactOptional(),
              reply_posting_review_mode: z.string().exactOptional(),
            })
            .exactOptional(),
          category_localizations: z.array(z.any()).exactOptional(),
          read_only_banner: z.string().nullable(),
          permission_groups: z
            .array(z.strictObject({ id: z.int(), name: z.string() }))
            .exactOptional(),
          available_groups: z.array(z.any()),
          auto_close_hours: z.string().nullable(),
          auto_close_based_on_last_post: z.boolean(),
          allow_unlimited_owner_edits_on_first_post: z.boolean(),
          default_slow_mode_seconds: z.string().nullable(),
          group_permissions: z.array(
            z.strictObject({ permission_type: z.int(), group_name: z.string(), group_id: z.int() }),
          ),
          email_in: z.string().nullable(),
          email_in_allow_strangers: z.boolean(),
          mailinglist_mirror: z.boolean(),
          all_topics_wiki: z.boolean(),
          can_delete: z.boolean(),
          allow_badges: z.boolean(),
          topic_featured_link_allowed: z.boolean(),
          search_priority: z.int(),
          topic_posting_review_group_ids: z.array(z.int()),
          reply_posting_review_group_ids: z.array(z.int()),
          uploaded_logo: z.string().nullable(),
          uploaded_logo_dark: z.string().nullable(),
          uploaded_background: z.string().nullable(),
          uploaded_background_dark: z.string().nullable(),
          category_types: z.object({}).exactOptional(),
          category_type_settings: z.object({}).exactOptional(),
          available_category_types: z
            .array(
              z.strictObject({
                id: z.string(),
                name: z.string(),
                title: z.string(),
                description: z.string(),
                icon: z.string(),
                svg_icon: z.string().nullable(),
                available: z.boolean(),
                visible: z.boolean(),
                configuration_schema: z.object({}),
              }),
            )
            .exactOptional(),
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
        name: z.string(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        style_type: z.string().exactOptional(),
        emoji: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        parent_category_id: z.int().exactOptional(),
        allow_badges: z.boolean().exactOptional(),
        slug: z.string().exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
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
        form_template_ids: z.array(z.any()).exactOptional(),
        category_localizations: z
          .array(
            z.object({
              id: z
                .int()
                .meta({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                })
                .exactOptional(),
              locale: z
                .string()
                .meta({
                  description:
                    "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                }),
              name: z
                .string()
                .meta({ description: 'The name of the category in the specified locale.' }),
              description: z
                .string()
                .meta({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        success: z.string(),
        category: z.strictObject({
          id: z.int(),
          name: z.string(),
          color: z.string(),
          text_color: z.string(),
          style_type: z.string().exactOptional(),
          emoji: z.string().nullable().exactOptional(),
          icon: z.string().nullable().exactOptional(),
          slug: z.string(),
          locale: z.string().nullable().exactOptional(),
          topic_count: z.int(),
          post_count: z.int(),
          position: z.int(),
          description: z.string().nullable(),
          description_text: z.string().nullable(),
          description_excerpt: z.string().nullable(),
          topic_url: z.string().nullable(),
          read_restricted: z.boolean(),
          permission: z.int().nullable(),
          notification_level: z.int(),
          can_edit: z.boolean(),
          topic_template: z.string().nullable(),
          topic_title_placeholder: z.string().nullable(),
          form_template_ids: z.array(z.any()),
          has_children: z.boolean().nullable(),
          subcategory_count: z.int().nullable(),
          sort_order: z.string().nullable(),
          sort_ascending: z.string().nullable(),
          show_subcategory_list: z.boolean(),
          num_featured_topics: z.int(),
          default_view: z.string().nullable(),
          subcategory_list_style: z.string(),
          default_top_period: z.string(),
          default_list_filter: z.string(),
          minimum_required_tags: z.int(),
          navigate_to_first_post_after_read: z.boolean(),
          custom_fields: z.strictObject({}),
          allowed_tags: z.array(z.any()).exactOptional(),
          allowed_tag_groups: z.array(z.any()).exactOptional(),
          allow_global_tags: z.boolean().exactOptional(),
          required_tag_groups: z.array(z.strictObject({ name: z.string(), min_count: z.int() })),
          category_setting: z
            .strictObject({
              auto_bump_cooldown_days: z.int().exactOptional(),
              num_auto_bump_daily: z.int().nullable().exactOptional(),
              require_reply_approval: z.boolean().nullable().exactOptional(),
              require_topic_approval: z.boolean().nullable().exactOptional(),
              nested_replies_default: z.boolean().nullable().exactOptional(),
              topic_posting_review_mode: z.string().exactOptional(),
              reply_posting_review_mode: z.string().exactOptional(),
            })
            .exactOptional(),
          category_localizations: z.array(z.any()).exactOptional(),
          read_only_banner: z.string().nullable(),
          permission_groups: z
            .array(z.strictObject({ id: z.int(), name: z.string() }))
            .exactOptional(),
          available_groups: z.array(z.any()),
          auto_close_hours: z.string().nullable(),
          auto_close_based_on_last_post: z.boolean(),
          allow_unlimited_owner_edits_on_first_post: z.boolean(),
          default_slow_mode_seconds: z.string().nullable(),
          group_permissions: z.array(
            z.strictObject({ permission_type: z.int(), group_name: z.string(), group_id: z.int() }),
          ),
          email_in: z.string().nullable(),
          email_in_allow_strangers: z.boolean(),
          mailinglist_mirror: z.boolean(),
          all_topics_wiki: z.boolean(),
          can_delete: z.boolean(),
          allow_badges: z.boolean(),
          topic_featured_link_allowed: z.boolean(),
          search_priority: z.int(),
          topic_posting_review_group_ids: z.array(z.int()),
          reply_posting_review_group_ids: z.array(z.int()),
          uploaded_logo: z.string().nullable(),
          uploaded_logo_dark: z.string().nullable(),
          uploaded_background: z.string().nullable(),
          uploaded_background_dark: z.string().nullable(),
          category_types: z.object({}).exactOptional(),
          category_type_settings: z.object({}).exactOptional(),
          available_category_types: z
            .array(
              z.strictObject({
                id: z.string(),
                name: z.string(),
                title: z.string(),
                description: z.string(),
                icon: z.string(),
                svg_icon: z.string().nullable(),
                available: z.boolean(),
                visible: z.boolean(),
                configuration_schema: z.object({}),
              }),
            )
            .exactOptional(),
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
        users: z
          .array(
            z.strictObject({
              id: z.int(),
              username: z.string(),
              name: z.string(),
              avatar_template: z.string(),
            }),
          )
          .exactOptional(),
        primary_groups: z.array(z.any()).exactOptional(),
        topic_list: z.strictObject({
          filter: z.string().exactOptional(),
          can_create_topic: z.boolean(),
          per_page: z.int(),
          top_tags: z
            .array(z.object({ id: z.int(), name: z.string(), slug: z.string() }))
            .exactOptional(),
          topics: z.array(
            z.strictObject({
              id: z.int(),
              title: z.string(),
              fancy_title: z.string(),
              slug: z.string(),
              posts_count: z.int(),
              reply_count: z.int(),
              highest_post_number: z.int(),
              image_url: z.string().nullable(),
              created_at: z.string(),
              last_posted_at: z.string(),
              bumped: z.boolean(),
              bumped_at: z.string(),
              archetype: z.string(),
              unseen: z.boolean(),
              pinned: z.boolean(),
              unpinned: z.string().nullable(),
              excerpt: z.string(),
              visible: z.boolean(),
              closed: z.boolean(),
              archived: z.boolean(),
              bookmarked: z.string().nullable(),
              liked: z.string().nullable(),
              views: z.int(),
              like_count: z.int(),
              has_summary: z.boolean(),
              last_poster_username: z.string(),
              category_id: z.int(),
              pinned_globally: z.boolean(),
              featured_link: z.string().nullable(),
              posters: z.array(
                z.strictObject({
                  extras: z.string(),
                  description: z.string(),
                  user_id: z.int(),
                  primary_group_id: z.int().nullable(),
                }),
              ),
            }),
          ),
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
          id: z.int(),
          name: z.string(),
          color: z.string(),
          text_color: z.string(),
          style_type: z.string(),
          emoji: z.string().nullable(),
          icon: z.string().nullable(),
          slug: z.string(),
          locale: z.string().nullable().exactOptional(),
          topic_count: z.int(),
          post_count: z.int(),
          position: z.int(),
          description: z.string().nullable(),
          description_text: z.string().nullable(),
          description_excerpt: z.string().nullable(),
          topic_url: z.string().nullable(),
          read_restricted: z.boolean(),
          permission: z.int().nullable(),
          notification_level: z.int(),
          can_edit: z.boolean(),
          topic_template: z.string().nullable(),
          topic_title_placeholder: z.string().nullable(),
          form_template_ids: z.array(z.any()).exactOptional(),
          has_children: z.boolean().nullable(),
          subcategory_count: z.int().nullable(),
          sort_order: z.string().nullable(),
          sort_ascending: z.string().nullable(),
          show_subcategory_list: z.boolean(),
          num_featured_topics: z.int(),
          default_view: z.string().nullable(),
          subcategory_list_style: z.string(),
          default_top_period: z.string(),
          default_list_filter: z.string(),
          minimum_required_tags: z.int(),
          navigate_to_first_post_after_read: z.boolean(),
          custom_fields: z.strictObject({}),
          allowed_tags: z.array(z.any()).exactOptional(),
          allowed_tag_groups: z.array(z.any()).exactOptional(),
          allow_global_tags: z.boolean().exactOptional(),
          required_tag_groups: z.array(z.strictObject({ name: z.string(), min_count: z.int() })),
          category_setting: z
            .strictObject({
              auto_bump_cooldown_days: z.int().exactOptional(),
              num_auto_bump_daily: z.int().nullable().exactOptional(),
              require_reply_approval: z.boolean().nullable().exactOptional(),
              require_topic_approval: z.boolean().nullable().exactOptional(),
              nested_replies_default: z.boolean().nullable().exactOptional(),
              topic_posting_review_mode: z.string().exactOptional(),
              reply_posting_review_mode: z.string().exactOptional(),
            })
            .exactOptional(),
          category_localizations: z.array(z.any()).exactOptional(),
          read_only_banner: z.string().nullable(),
          permission_groups: z
            .array(z.strictObject({ id: z.int(), name: z.string() }))
            .exactOptional(),
          available_groups: z.array(z.any()),
          auto_close_hours: z.string().nullable(),
          auto_close_based_on_last_post: z.boolean(),
          allow_unlimited_owner_edits_on_first_post: z.boolean(),
          default_slow_mode_seconds: z.string().nullable(),
          group_permissions: z.array(
            z.strictObject({ permission_type: z.int(), group_name: z.string(), group_id: z.int() }),
          ),
          email_in: z.string().nullable(),
          email_in_allow_strangers: z.boolean(),
          mailinglist_mirror: z.boolean(),
          all_topics_wiki: z.boolean(),
          can_delete: z.boolean(),
          allow_badges: z.boolean(),
          topic_featured_link_allowed: z.boolean(),
          search_priority: z.int(),
          topic_posting_review_group_ids: z.array(z.int()),
          reply_posting_review_group_ids: z.array(z.int()),
          uploaded_logo: z.string().nullable(),
          uploaded_logo_dark: z.string().nullable(),
          uploaded_background: z.string().nullable(),
          uploaded_background_dark: z.string().nullable(),
          category_types: z.object({}).exactOptional(),
          category_type_settings: z.object({}).exactOptional(),
          available_category_types: z
            .array(
              z.strictObject({
                id: z.string(),
                name: z.string(),
                title: z.string(),
                description: z.string(),
                icon: z.string(),
                svg_icon: z.string().nullable(),
                available: z.boolean(),
                visible: z.boolean(),
                configuration_schema: z.object({}),
              }),
            )
            .exactOptional(),
        }),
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
  getGroupsNameJson: oc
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
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
  getGroupsByIdIdJson: oc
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
    ),
  getGroupsNameMembersJson: oc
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
        success: z.string(),
        usernames: z.array(z.any()),
        emails: z.array(z.any()),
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
        success: z.string(),
        usernames: z.array(z.any()),
        skipped_usernames: z.array(z.any()),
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
      z.strictObject({
        email: z
          .string()
          .meta({
            description: 'required for email invites only',
            examples: ['not-a-user-yet@example.com'],
          })
          .exactOptional(),
        skip_email: z.boolean().default(false).exactOptional(),
        custom_message: z
          .string()
          .meta({ description: 'optional, for email invites' })
          .exactOptional(),
        max_redemptions_allowed: z
          .int()
          .default(1)
          .meta({ description: 'optional, for link invites', examples: [5] })
          .exactOptional(),
        topic_id: z.int().exactOptional(),
        group_ids: z
          .string()
          .meta({
            description:
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            examples: ['42,43'],
          })
          .exactOptional(),
        group_names: z
          .string()
          .meta({
            description:
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            examples: ['foo,bar'],
          })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.int().meta({ examples: [42] }),
        invite_key: z.string(),
        link: z
          .string()
          .meta({ examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'] }),
        description: z.string().nullable(),
        email: z.string().meta({ examples: ['not-a-user-yet@example.com'] }),
        domain: z.string().nullable(),
        emailed: z.boolean().meta({ examples: [false] }),
        can_delete_invite: z.boolean(),
        custom_message: z
          .string()
          .nullable()
          .meta({ examples: ['Hello world!'] }),
        created_at: z.string().meta({ examples: ['2021-01-01T12:00:00.000Z'] }),
        updated_at: z.string().meta({ examples: ['2021-01-01T12:00:00.000Z'] }),
        expires_at: z.string().meta({ examples: ['2021-02-01T12:00:00.000Z'] }),
        expired: z.boolean().meta({ examples: [false] }),
        grants_admin: z.boolean().meta({ examples: [false] }),
        grants_moderator: z.boolean().meta({ examples: [false] }),
        topics: z.array(z.object({})).meta({ examples: [[]] }),
        groups: z.array(z.object({})).meta({ examples: [[]] }),
      }),
    ),
  postInvitesCreateMultipleJson: oc
    .route({
      method: 'POST',
      path: '/invites/create-multiple.json',
      tags: ['Invites'],
      summary: 'Create multiple invites',
      successDescription: 'success response',
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description:
              'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
            examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
          })
          .exactOptional(),
        skip_email: z.boolean().default(false).exactOptional(),
        custom_message: z
          .string()
          .meta({ description: 'optional, for email invites' })
          .exactOptional(),
        max_redemptions_allowed: z
          .int()
          .default(1)
          .meta({ description: 'optional, for link invites', examples: [5] })
          .exactOptional(),
        topic_id: z.int().exactOptional(),
        group_ids: z
          .string()
          .meta({
            description:
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            examples: ['42,43'],
          })
          .exactOptional(),
        group_names: z
          .string()
          .meta({
            description:
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            examples: ['foo,bar'],
          })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        num_successfully_created_invitations: z
          .int()
          .meta({ examples: [42] })
          .exactOptional(),
        num_failed_invitations: z
          .int()
          .meta({ examples: [42] })
          .exactOptional(),
        failed_invitations: z
          .array(z.any())
          .meta({ examples: [[]] })
          .exactOptional(),
        successful_invitations: z
          .array(z.any())
          .meta({
            examples: [
              [
                {
                  id: 42,
                  link: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                  email: 'not-a-user-yet-1@example.com',
                  emailed: true,
                  custom_message: 'Hello world!',
                  topics: [],
                  groups: [],
                  created_at: '2021-01-01T12:00:00.000Z',
                  updated_at: '2021-01-01T12:00:00.000Z',
                  expires_at: '2021-02-01T12:00:00.000Z',
                  expired: false,
                },
                {
                  id: 42,
                  link: 'http://example.com/invites/c6658bcf141589045fd767efe201ca60',
                  email: 'not-a-user-yet-2@example.com',
                  emailed: true,
                  custom_message: 'Hello world!',
                  topics: [],
                  groups: [],
                  created_at: '2021-01-01T12:00:00.000Z',
                  updated_at: '2021-01-01T12:00:00.000Z',
                  expires_at: '2021-02-01T12:00:00.000Z',
                  expired: false,
                },
              ],
            ],
          })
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
        notifications: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              user_id: z.int().exactOptional(),
              notification_type: z.int().exactOptional(),
              read: z.boolean().exactOptional(),
              created_at: z.string().exactOptional(),
              post_number: z.int().nullable().exactOptional(),
              topic_id: z.int().nullable().exactOptional(),
              slug: z.string().nullable().exactOptional(),
              data: z
                .object({
                  badge_id: z.int().exactOptional(),
                  badge_name: z.string().exactOptional(),
                  badge_slug: z.string().exactOptional(),
                  badge_title: z.boolean().exactOptional(),
                  username: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_rows_notifications: z.int().exactOptional(),
        seen_notification_id: z.int().exactOptional(),
        load_more_notifications: z.string().exactOptional(),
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
  getPostsJson: oc
    .route({
      method: 'GET',
      path: '/posts.json',
      tags: ['Posts'],
      summary: 'List latest posts across topics',
      successDescription: 'latest posts',
    })
    .input(
      z.object({
        before: z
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
        latest_posts: z.array(
          z.strictObject({
            id: z.int(),
            name: z.string().nullable(),
            username: z.string(),
            avatar_template: z.string(),
            created_at: z.string(),
            cooked: z.string(),
            post_number: z.int(),
            post_type: z.int(),
            posts_count: z.int(),
            updated_at: z.string(),
            reply_count: z.int(),
            reply_to_post_number: z.string().nullable(),
            quote_count: z.int(),
            incoming_link_count: z.int(),
            reads: z.int(),
            readers_count: z.int(),
            score: z.number(),
            yours: z.boolean(),
            topic_id: z.int(),
            topic_slug: z.string(),
            topic_title: z.string(),
            topic_html_title: z.string(),
            category_id: z.int(),
            display_username: z.string().nullable(),
            primary_group_name: z.string().nullable(),
            flair_name: z.string().nullable(),
            flair_url: z.string().nullable(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_group_id: z.string().nullable(),
            badges_granted: z.array(z.any()),
            version: z.int(),
            can_edit: z.boolean(),
            can_delete: z.boolean(),
            can_recover: z.boolean(),
            can_see_hidden_post: z.boolean(),
            can_wiki: z.boolean(),
            user_title: z.string().nullable(),
            bookmarked: z.boolean(),
            raw: z.string(),
            actions_summary: z.array(z.strictObject({ id: z.int(), can_act: z.boolean() })),
            moderator: z.boolean(),
            admin: z.boolean(),
            staff: z.boolean(),
            user_id: z.int(),
            hidden: z.boolean(),
            trust_level: z.int(),
            deleted_at: z.string().nullable(),
            user_deleted: z.boolean(),
            edit_reason: z.string().nullable(),
            can_view_edit_history: z.boolean(),
            wiki: z.boolean(),
            excerpt: z.string(),
            truncated: z.boolean(),
            reviewable_id: z.string().nullable(),
            reviewable_score_count: z.int(),
            reviewable_score_pending_count: z.int(),
            post_url: z.string(),
          }),
        ),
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
        title: z
          .string()
          .meta({ description: 'Required if creating a new topic or new private message.' })
          .exactOptional(),
        raw: z.string(),
        topic_id: z.int().meta({ description: 'Required if creating a new post.' }).exactOptional(),
        category: z
          .int()
          .meta({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          })
          .exactOptional(),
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
        archetype: z
          .string()
          .meta({ description: 'Required for new private message.', examples: ['private_message'] })
          .exactOptional(),
        created_at: z.string().exactOptional(),
        reply_to_post_number: z
          .int()
          .meta({ description: 'Optional, the post number to reply to inside a topic.' })
          .exactOptional(),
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
        auto_track: z
          .boolean()
          .meta({
            description:
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.int(),
        name: z.string().nullable(),
        username: z.string(),
        avatar_template: z.string(),
        created_at: z.string(),
        raw: z.string().exactOptional(),
        cooked: z.string(),
        post_number: z.int(),
        post_type: z.int(),
        posts_count: z.int(),
        updated_at: z.string(),
        reply_count: z.int(),
        reply_to_post_number: z.string().nullable(),
        quote_count: z.int(),
        incoming_link_count: z.int(),
        reads: z.int(),
        readers_count: z.int(),
        score: z.number(),
        yours: z.boolean(),
        topic_id: z.int(),
        topic_slug: z.string(),
        display_username: z.string().nullable(),
        primary_group_name: z.string().nullable(),
        flair_name: z.string().nullable(),
        flair_url: z.string().nullable(),
        flair_bg_color: z.string().nullable(),
        flair_color: z.string().nullable(),
        flair_group_id: z.int().nullable().exactOptional(),
        badges_granted: z.array(z.any()).exactOptional(),
        version: z.int(),
        can_edit: z.boolean(),
        can_delete: z.boolean(),
        can_recover: z.boolean(),
        can_see_hidden_post: z.boolean().exactOptional(),
        can_wiki: z.boolean(),
        user_title: z.string().nullable(),
        bookmarked: z.boolean(),
        actions_summary: z.array(z.strictObject({ id: z.int(), can_act: z.boolean() })),
        moderator: z.boolean(),
        admin: z.boolean(),
        staff: z.boolean(),
        user_id: z.int(),
        draft_sequence: z.int(),
        hidden: z.boolean(),
        trust_level: z.int(),
        deleted_at: z.string().nullable(),
        user_deleted: z.boolean(),
        edit_reason: z.string().nullable(),
        can_view_edit_history: z.boolean(),
        wiki: z.boolean(),
        reviewable_id: z.int().nullable(),
        reviewable_score_count: z.int(),
        reviewable_score_pending_count: z.int(),
        post_url: z.string(),
        post_localizations: z.array(z.any()).exactOptional(),
        mentioned_users: z.array(z.any()).exactOptional(),
      }),
    ),
  getPostsIdJson: oc
    .route({
      method: 'GET',
      path: '/posts/{id}.json',
      tags: ['Posts'],
      summary: 'Retrieve a single post',
      description:
        'This endpoint can be used to get the number of likes on a post using the\n`actions_summary` property in the response. `actions_summary` responses\nwith the id of `2` signify a `like`. If there are no `actions_summary`\nitems with the id of `2`, that means there are 0 likes. Other ids likely\nrefer to various different flag types.\n',
      successDescription: 'single reviewable post',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.looseObject({
        id: z.int(),
        username: z.string(),
        avatar_template: z.string(),
        created_at: z.string(),
        cooked: z.string(),
        post_number: z.int(),
        post_type: z.int(),
        posts_count: z.int(),
        updated_at: z.string(),
        reply_count: z.int(),
        reply_to_post_number: z.string().nullable(),
        quote_count: z.int(),
        incoming_link_count: z.int(),
        reads: z.int(),
        readers_count: z.int(),
        score: z.number(),
        yours: z.boolean(),
        topic_id: z.int(),
        topic_slug: z.string(),
        primary_group_name: z.string().nullable(),
        flair_name: z.string().nullable(),
        flair_url: z.string().nullable(),
        flair_bg_color: z.string().nullable(),
        flair_color: z.string().nullable(),
        flair_group_id: z.int().nullable().exactOptional(),
        version: z.int(),
        can_edit: z.boolean(),
        can_delete: z.boolean(),
        can_recover: z.boolean(),
        can_see_hidden_post: z.boolean().exactOptional(),
        can_wiki: z.boolean(),
        user_title: z.string().nullable(),
        bookmarked: z.boolean(),
        raw: z.string(),
        actions_summary: z.array(
          z.strictObject({
            id: z.int().meta({ description: '`2`: like, `3`, `4`, `6`, `7`, `8`: flag' }),
            count: z.int().exactOptional(),
            acted: z.boolean().exactOptional(),
            can_undo: z.boolean().exactOptional(),
            can_act: z.boolean().exactOptional(),
          }),
        ),
        moderator: z.boolean(),
        admin: z.boolean(),
        staff: z.boolean(),
        user_id: z.int(),
        hidden: z.boolean(),
        trust_level: z.int(),
        deleted_at: z.string().nullable(),
        user_deleted: z.boolean(),
        edit_reason: z.string().nullable(),
        can_view_edit_history: z.boolean(),
        wiki: z.boolean(),
        reviewable_id: z.int().nullable(),
        reviewable_score_count: z.int(),
        reviewable_score_pending_count: z.int(),
        post_url: z.string(),
        mentioned_users: z.array(z.any()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        display_username: z.string().nullable().exactOptional(),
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
          .strictObject({ raw: z.string(), edit_reason: z.string().exactOptional() })
          .exactOptional(),
        bypass_bump: z
          .boolean()
          .meta({
            description:
              'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        post: z.strictObject({
          id: z.int(),
          username: z.string(),
          avatar_template: z.string(),
          created_at: z.string(),
          cooked: z.string(),
          post_number: z.int(),
          post_type: z.int(),
          posts_count: z.int(),
          updated_at: z.string(),
          reply_count: z.int(),
          reply_to_post_number: z.string().nullable(),
          quote_count: z.int(),
          incoming_link_count: z.int(),
          reads: z.int(),
          readers_count: z.int(),
          score: z.number(),
          yours: z.boolean(),
          topic_id: z.int(),
          topic_slug: z.string(),
          primary_group_name: z.string().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_group_id: z.int().nullable().exactOptional(),
          badges_granted: z.array(z.any()).exactOptional(),
          version: z.int(),
          can_edit: z.boolean(),
          can_delete: z.boolean(),
          can_recover: z.boolean(),
          can_see_hidden_post: z.boolean().exactOptional(),
          can_wiki: z.boolean(),
          user_title: z.string().nullable(),
          bookmarked: z.boolean(),
          raw: z.string(),
          actions_summary: z.array(z.strictObject({ id: z.int(), can_act: z.boolean() })),
          moderator: z.boolean(),
          admin: z.boolean(),
          staff: z.boolean(),
          user_id: z.int(),
          draft_sequence: z.int(),
          hidden: z.boolean(),
          trust_level: z.int(),
          deleted_at: z.string().nullable(),
          user_deleted: z.boolean(),
          edit_reason: z.string().nullable(),
          can_view_edit_history: z.boolean(),
          wiki: z.boolean(),
          reviewable_id: z.int().nullable(),
          reviewable_score_count: z.int(),
          reviewable_score_pending_count: z.int(),
          post_url: z.string(),
          post_localizations: z.array(z.any()).exactOptional(),
          mentioned_users: z.array(z.any()).exactOptional(),
          name: z.string().nullable().exactOptional(),
          display_username: z.string().nullable().exactOptional(),
        }),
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
            id: z.int(),
            name: z.string().nullable(),
            username: z.string(),
            avatar_template: z.string(),
            created_at: z.string(),
            cooked: z.string(),
            post_number: z.int(),
            post_type: z.int(),
            posts_count: z.int(),
            updated_at: z.string(),
            reply_count: z.int(),
            reply_to_post_number: z.int(),
            quote_count: z.int(),
            incoming_link_count: z.int(),
            reads: z.int(),
            readers_count: z.int(),
            score: z.number(),
            yours: z.boolean(),
            topic_id: z.int(),
            topic_slug: z.string(),
            display_username: z.string().nullable(),
            primary_group_name: z.string().nullable(),
            flair_name: z.string().nullable(),
            flair_url: z.string().nullable(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_group_id: z.int().nullable().exactOptional(),
            version: z.int(),
            can_edit: z.boolean(),
            can_delete: z.boolean(),
            can_recover: z.boolean(),
            can_see_hidden_post: z.boolean(),
            can_wiki: z.boolean(),
            user_title: z.string().nullable(),
            reply_to_user: z.strictObject({
              id: z.int().exactOptional(),
              username: z.string(),
              name: z.string().exactOptional(),
              avatar_template: z.string(),
            }),
            bookmarked: z.boolean(),
            actions_summary: z.array(z.strictObject({ id: z.int(), can_act: z.boolean() })),
            moderator: z.boolean(),
            admin: z.boolean(),
            staff: z.boolean(),
            user_id: z.int(),
            hidden: z.boolean(),
            trust_level: z.int(),
            deleted_at: z.string().nullable(),
            user_deleted: z.boolean(),
            edit_reason: z.string().nullable(),
            can_view_edit_history: z.boolean(),
            wiki: z.boolean(),
            reviewable_id: z.int().nullable(),
            reviewable_score_count: z.int(),
            reviewable_score_pending_count: z.int(),
            post_url: z.string(),
          }),
        )
        .refine((val) => new Set(val).size === val.length),
    ),
  putPostsIdLockedJson: oc
    .route({
      method: 'PUT',
      path: '/posts/{id}/locked.json',
      tags: ['Posts'],
      summary: 'Lock a post from being edited',
      successDescription: 'post updated',
    })
    .input(
      z.object({
        id: z.string(),
        locked: z.string().meta({ description: 'Whether to lock the post (true/false)' }),
      }),
    )
    .output(z.object({ locked: z.boolean().meta({ description: 'Whether the post is locked' }) })),
  postPostActionsJson: oc
    .route({
      method: 'POST',
      path: '/post_actions.json',
      tags: ['Posts'],
      summary: 'Like a post and other actions',
      successDescription: 'post updated',
    })
    .input(
      z.strictObject({
        id: z.int().meta({ description: 'The ID of the post to perform the action on' }),
        post_action_type_id: z
          .int()
          .meta({ description: 'The ID of the post action type (e.g., 2 for like)' }),
        flag_topic: z
          .boolean()
          .meta({ description: 'Whether to flag the entire topic' })
          .exactOptional(),
      }),
    )
    .output(
      z.looseObject({
        id: z.int().meta({ description: 'The ID of the post' }),
        name: z.string().meta({ description: 'The name of the post author' }),
        username: z.string().meta({ description: 'The username of the post author' }),
        avatar_template: z.string().meta({ description: "Template for the author's avatar URL" }),
        created_at: z.string().meta({ description: 'When the post was created' }),
        cooked: z.string().meta({ description: 'The HTML content of the post' }),
        post_number: z.int().meta({ description: 'The post number within the topic' }),
        post_type: z.int().meta({ description: 'The type of post' }),
        posts_count: z.int().meta({ description: 'Total posts count for the user' }),
        updated_at: z.string().meta({ description: 'When the post was last updated' }),
        reply_count: z.int().meta({ description: 'Number of replies to this post' }),
        reply_to_post_number: z
          .string()
          .nullable()
          .meta({ description: 'Post number this post is replying to' }),
        quote_count: z.int().meta({ description: 'Number of times this post has been quoted' }),
        incoming_link_count: z.int().meta({ description: 'Number of incoming links to this post' }),
        reads: z.int().meta({ description: 'Number of reads' }),
        readers_count: z.int().meta({ description: 'Number of readers' }),
        score: z.number().meta({ description: 'Post score' }),
        yours: z.boolean().meta({ description: 'Whether this post belongs to the current user' }),
        topic_id: z.int().meta({ description: 'ID of the topic this post belongs to' }),
        topic_slug: z.string().meta({ description: 'Slug of the topic this post belongs to' }),
        display_username: z.string().meta({ description: 'Display username of the post author' }),
        primary_group_name: z
          .string()
          .nullable()
          .meta({ description: 'Primary group name of the author' }),
        flair_name: z.string().nullable().meta({ description: 'Flair name of the author' }),
        flair_url: z.string().nullable().meta({ description: 'Flair URL of the author' }),
        flair_bg_color: z
          .string()
          .nullable()
          .meta({ description: 'Flair background color of the author' }),
        flair_color: z.string().nullable().meta({ description: 'Flair color of the author' }),
        flair_group_id: z.int().nullable().meta({ description: 'Flair group ID of the author' }),
        badges_granted: z.array(z.any()).meta({ description: 'Badges granted to the user' }),
        version: z.int().meta({ description: 'Version number of the post' }),
        can_edit: z.boolean().meta({ description: 'Whether the current user can edit this post' }),
        can_delete: z
          .boolean()
          .meta({ description: 'Whether the current user can delete this post' }),
        can_recover: z
          .boolean()
          .meta({ description: 'Whether the current user can recover this post' }),
        can_see_hidden_post: z
          .boolean()
          .meta({ description: 'Whether the current user can see hidden posts' }),
        can_wiki: z.boolean().meta({ description: 'Whether the current user can wiki this post' }),
        user_title: z.string().nullable().meta({ description: 'Title of the post author' }),
        bookmarked: z
          .boolean()
          .meta({ description: 'Whether the post is bookmarked by the current user' }),
        actions_summary: z
          .array(
            z.looseObject({
              id: z
                .int()
                .meta({ description: 'ID of the action type (e.g., 2 for like)' })
                .exactOptional(),
              count: z
                .int()
                .meta({ description: 'Number of times this action has been performed' })
                .exactOptional(),
              acted: z
                .boolean()
                .meta({ description: 'Whether the current user has performed this\naction' })
                .exactOptional(),
              can_undo: z
                .boolean()
                .meta({ description: 'Whether the current user can undo this action' })
                .exactOptional(),
              can_act: z
                .boolean()
                .meta({ description: 'Whether the current user can perform this action' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Summary of actions performed on this post' }),
        moderator: z.boolean().meta({ description: 'Whether the post author is a moderator' }),
        admin: z.boolean().meta({ description: 'Whether the post author is an admin' }),
        staff: z.boolean().meta({ description: 'Whether the post author is staff' }),
        user_id: z.int().meta({ description: 'ID of the post author' }),
        hidden: z.boolean().meta({ description: 'Whether the post is hidden' }),
        trust_level: z.int().meta({ description: 'Trust level of the post author' }),
        deleted_at: z.string().nullable().meta({ description: 'When the post was deleted' }),
        user_deleted: z.boolean().meta({ description: 'Whether the post was deleted by the user' }),
        edit_reason: z.string().nullable().meta({ description: 'Reason for the last edit' }),
        can_view_edit_history: z
          .boolean()
          .meta({ description: 'Whether the current user can view edit history' }),
        wiki: z.boolean().meta({ description: 'Whether this is a wiki post' }),
        reviewable_id: z
          .int()
          .nullable()
          .meta({ description: 'ID of the reviewable if this post is under review' }),
        reviewable_score_count: z.int().meta({ description: 'Number of reviewable scores' }),
        reviewable_score_pending_count: z
          .int()
          .meta({ description: 'Number of pending reviewable scores' }),
        post_url: z.string().meta({ description: 'URL of the post' }),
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
        users: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              avatar_template: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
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
                  id: z.int().exactOptional(),
                  title: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  created_at: z.string().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  archetype: z.string().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  visible: z.boolean().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  category_id: z.string().nullable().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  allowed_user_count: z.int().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        extras: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        user_id: z.int().exactOptional(),
                        primary_group_id: z.int().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        extras: z.string().exactOptional(),
                        description: z.string().nullable().exactOptional(),
                        user_id: z.int().exactOptional(),
                        primary_group_id: z.int().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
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
        users: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().nullable().exactOptional(),
              avatar_template: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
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
                  id: z.int().exactOptional(),
                  title: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  created_at: z.string().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  archetype: z.string().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  visible: z.boolean().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  category_id: z.string().nullable().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  allowed_user_count: z.int().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        extras: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        user_id: z.int().exactOptional(),
                        primary_group_id: z.int().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  participants: z.array(z.any()).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
        posts: z.array(z.any()),
        users: z.array(z.any()),
        categories: z.array(z.any()),
        tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
        groups: z.array(z.any()),
        grouped_search_result: z.strictObject({
          more_posts: z.string().nullable(),
          more_users: z.string().nullable(),
          more_categories: z.string().nullable(),
          term: z.string(),
          search_log_id: z.int(),
          more_full_page_results: z.string().nullable(),
          can_create_topic: z.boolean(),
          error: z.string().nullable(),
          extra: z
            .object({ categories: z.array(z.any()).nullable().exactOptional() })
            .exactOptional(),
          post_ids: z.array(z.any()),
          user_ids: z.array(z.any()),
          category_ids: z.array(z.any()),
          tag_ids: z.array(z.any()),
          group_ids: z.array(z.any()),
        }),
      }),
    ),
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
        tos_url: z.string().exactOptional(),
        privacy_policy_url: z.string().exactOptional(),
        default_archetype: z.string(),
        notification_types: z.strictObject({
          mentioned: z.int(),
          replied: z.int(),
          quoted: z.int(),
          edited: z.int(),
          liked: z.int(),
          private_message: z.int(),
          invited_to_private_message: z.int(),
          invitee_accepted: z.int(),
          posted: z.int(),
          watching_category_or_tag: z.int(),
          new_features: z.int().exactOptional(),
          admin_problems: z.int().exactOptional(),
          moved_post: z.int(),
          linked: z.int(),
          granted_badge: z.int(),
          invited_to_topic: z.int(),
          custom: z.int(),
          group_mentioned: z.int(),
          group_message_summary: z.int(),
          watching_first_post: z.int(),
          topic_reminder: z.int(),
          liked_consolidated: z.int(),
          linked_consolidated: z.int(),
          post_approved: z.int(),
          code_review_commit_approved: z.int(),
          membership_request_accepted: z.int(),
          membership_request_consolidated: z.int(),
          bookmark_reminder: z.int(),
          reaction: z.int(),
          votes_released: z.int(),
          event_reminder: z.int(),
          event_invitation: z.int(),
          chat_mention: z.int(),
          chat_message: z.int(),
          chat_invitation: z.int(),
          chat_group_mention: z.int(),
          chat_quoted: z.int().exactOptional(),
          chat_watched_thread: z.int().exactOptional(),
          upcoming_change_available: z.int().exactOptional(),
          upcoming_change_automatically_promoted: z.int().exactOptional(),
          assigned: z.int().exactOptional(),
          question_answer_user_commented: z.int().exactOptional(),
          following: z.int().exactOptional(),
          following_created_topic: z.int().exactOptional(),
          following_replied: z.int().exactOptional(),
          circles_activity: z.int().exactOptional(),
          boost: z.int().exactOptional(),
          suggested_edit_created: z.int().exactOptional(),
          suggested_edit_accepted: z.int().exactOptional(),
          live_invitation: z.int().exactOptional(),
        }),
        post_types: z.strictObject({
          regular: z.int(),
          moderator_action: z.int(),
          small_action: z.int(),
          whisper: z.int(),
        }),
        trust_levels: z.strictObject({
          newuser: z.int(),
          basic: z.int(),
          member: z.int(),
          regular: z.int(),
          leader: z.int(),
        }),
        user_tips: z
          .strictObject({
            first_notification: z.int(),
            topic_timeline: z.int(),
            post_menu: z.int(),
            topic_notification_levels: z.int(),
            suggested_topics: z.int(),
          })
          .exactOptional(),
        groups: z.array(
          z.strictObject({
            id: z.int(),
            name: z.string(),
            full_name: z.string().exactOptional(),
            display_name: z.string().exactOptional(),
            flair_url: z.string().nullable(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            automatic: z.boolean(),
          }),
        ),
        filters: z.array(z.any()),
        anonymous_list_filters: z.array(z.any()),
        homepage_choices: z.array(z.any()),
        homepage_options: z.array(
          z.object({ id: z.string(), path: z.string(), server_side: z.boolean() }),
        ),
        periods: z.array(z.any()),
        top_menu_items: z.array(z.any()),
        anonymous_top_menu_items: z.array(z.any()),
        uncategorized_category_id: z.int(),
        user_field_max_length: z.int(),
        post_action_types: z.array(
          z.strictObject({
            id: z.int().nullable(),
            name_key: z.string().nullable(),
            name: z.string(),
            description: z.string(),
            short_description: z.string(),
            is_flag: z.boolean(),
            require_message: z.boolean(),
            enabled: z.boolean(),
            applies_to: z.array(z.any()),
            is_used: z.boolean(),
            position: z.int().exactOptional(),
            auto_action_type: z.boolean(),
            system: z.boolean().exactOptional(),
          }),
        ),
        topic_flag_types: z.array(
          z.strictObject({
            id: z.int().nullable(),
            name_key: z.string().nullable(),
            name: z.string(),
            description: z.string(),
            short_description: z.string(),
            is_flag: z.boolean(),
            require_message: z.boolean(),
            enabled: z.boolean(),
            applies_to: z.array(z.any()),
            is_used: z.boolean(),
            position: z.int().exactOptional(),
            auto_action_type: z.boolean(),
            system: z.boolean().exactOptional(),
          }),
        ),
        can_create_tag: z.boolean(),
        can_search: z.boolean(),
        can_tag_topics: z.boolean(),
        can_tag_pms: z.boolean(),
        tags_filter_regexp: z.string(),
        top_tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
        wizard_required: z.boolean().exactOptional(),
        can_associate_groups: z.boolean().exactOptional(),
        email_configured: z.boolean(),
        upcoming_changes_with_css: z.array(z.string()).exactOptional(),
        topic_featured_link_allowed_category_ids: z.array(z.any()),
        user_themes: z.array(
          z.strictObject({
            theme_id: z.int(),
            name: z.string(),
            default: z.boolean(),
            color_scheme_id: z.int().nullable(),
            dark_color_scheme_id: z.int().nullable().exactOptional(),
            only_theme_color_schemes: z.boolean().exactOptional(),
          }),
        ),
        user_color_schemes: z.array(
          z.strictObject({
            id: z.int(),
            name: z.string(),
            is_dark: z.boolean(),
            theme_id: z.int().nullable().exactOptional(),
            colors: z.array(z.any()),
          }),
        ),
        default_light_color_scheme: z.object({}).nullable(),
        default_dark_color_scheme: z.object({}).nullable(),
        censored_regexp: z.array(z.object({})),
        custom_emoji_translation: z.strictObject({}),
        watched_words_replace: z.string().nullable(),
        watched_words_link: z.string().nullable(),
        markdown_additional_options: z.object({}).exactOptional(),
        hashtag_configurations: z.object({}).exactOptional(),
        hashtag_icons: z.object({}).exactOptional(),
        displayed_about_plugin_stat_groups: z.array(z.any()).exactOptional(),
        categories: z.array(
          z.strictObject({
            id: z.int(),
            name: z.string(),
            color: z.string(),
            text_color: z.string(),
            style_type: z.string().exactOptional(),
            emoji: z.string().nullable().exactOptional(),
            icon: z.string().nullable().exactOptional(),
            slug: z.string(),
            topic_count: z.int(),
            post_count: z.int(),
            position: z.int(),
            description: z.string().nullable().exactOptional(),
            description_text: z.string().nullable().exactOptional(),
            description_excerpt: z.string().nullable().exactOptional(),
            topic_url: z.string(),
            read_restricted: z.boolean(),
            permission: z.int(),
            notification_level: z.int(),
            topic_template: z.string().nullable(),
            topic_title_placeholder: z.string().nullable(),
            has_children: z.boolean(),
            subcategory_count: z.int().nullable(),
            sort_order: z.string().nullable(),
            sort_ascending: z.string().nullable(),
            show_subcategory_list: z.boolean(),
            num_featured_topics: z.int(),
            default_view: z.string().nullable(),
            subcategory_list_style: z.string(),
            default_top_period: z.string(),
            default_list_filter: z.string(),
            minimum_required_tags: z.int(),
            navigate_to_first_post_after_read: z.boolean(),
            allow_global_tags: z.boolean(),
            required_tag_groups: z.array(z.strictObject({ min_count: z.int() })),
            read_only_banner: z.string().nullable(),
            uploaded_logo: z.string().nullable(),
            uploaded_logo_dark: z.string().nullable(),
            uploaded_background: z.string().nullable(),
            uploaded_background_dark: z.string().nullable(),
            can_edit: z.boolean(),
            custom_fields: z.any().nullable().exactOptional(),
            parent_category_id: z.int().exactOptional(),
            form_template_ids: z.array(z.any()).exactOptional(),
            category_types: z.any().exactOptional(),
          }),
        ),
        archetypes: z.array(
          z.strictObject({ id: z.string(), name: z.string(), options: z.array(z.any()) }),
        ),
        user_fields: z.array(z.any()),
        auth_providers: z.array(z.any()),
        whispers_allowed_groups_names: z.array(z.any()).exactOptional(),
        denied_emojis: z.array(z.any()).exactOptional(),
        valid_flag_applies_to_types: z.array(z.any()).exactOptional(),
        navigation_menu_site_top_tags: z.array(z.any()).exactOptional(),
        full_name_required_for_signup: z.boolean(),
        full_name_visible_in_signup: z.boolean(),
        admin_config_login_routes: z.array(z.any()).exactOptional(),
        access_control: z
          .strictObject({ mandatory_acl: z.any(), banned_acl: z.any() })
          .exactOptional(),
        permanent_upcoming_change_names: z.array(z.string()).exactOptional(),
        category_types: z
          .array(
            z.strictObject({
              id: z.string(),
              name: z.string(),
              title: z.string(),
              description: z.string(),
              icon: z.string(),
              svg_icon: z.string().nullable(),
              available: z.boolean(),
              visible: z.boolean(),
              configuration_schema: z.any(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getSiteBasicInfoJson: oc
    .route({
      method: 'GET',
      path: '/site/basic-info.json',
      tags: ['Site'],
      summary: 'Get site basic info',
      description: 'Can be used to fetch basic info about a site',
      successDescription: 'success response',
    })
    .output(
      z.strictObject({
        logo_url: z.string(),
        logo_small_url: z.string(),
        apple_touch_icon_url: z.string(),
        favicon_url: z.string(),
        title: z.string(),
        description: z.string(),
        header_primary_color: z.string(),
        header_background_color: z.string(),
        login_required: z.boolean(),
        locale: z.string(),
        include_in_discourse_discover: z.boolean(),
        mobile_logo_url: z.string(),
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
      z.strictObject({
        tag_groups: z.array(
          z.strictObject({
            id: z.int(),
            name: z.string(),
            tags: z.array(z.strictObject({ id: z.int(), name: z.string(), slug: z.string() })),
            parent_tag: z.array(
              z.strictObject({ id: z.int(), name: z.string(), slug: z.string() }),
            ),
            one_per_topic: z.boolean(),
            permissions: z.record(z.string(), z.int()),
          }),
        ),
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
          tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
          parent_tag: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
          one_per_topic: z.boolean(),
          permissions: z.object({}),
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
            tag_names: z.array(z.any()).exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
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
            tag_names: z.array(z.any()).exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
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
        tags: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              text: z.string().exactOptional(),
              name: z.string().exactOptional(),
              count: z.int().exactOptional(),
              pm_count: z.int().exactOptional(),
              target_tag: z.string().nullable().exactOptional(),
            }),
          )
          .exactOptional(),
        extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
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
        users: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().nullable().exactOptional(),
              avatar_template: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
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
                  topic_count: z.int().exactOptional(),
                  staff: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            topics: z
              .array(
                z.object({
                  id: z.int().exactOptional(),
                  title: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  created_at: z.string().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  archetype: z.string().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  visible: z.boolean().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  tags: z.array(z.any()).exactOptional(),
                  views: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  category_id: z.int().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        extras: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        user_id: z.int().exactOptional(),
                        primary_group_id: z.int().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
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
        post_stream: z
          .object({
            posts: z
              .array(
                z.object({
                  id: z.int().exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  username: z.string().exactOptional(),
                  avatar_template: z.string().exactOptional(),
                  created_at: z.string().exactOptional(),
                  cooked: z.string().exactOptional(),
                  post_number: z.int().exactOptional(),
                  post_type: z.int().exactOptional(),
                  updated_at: z.string().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  reply_to_post_number: z.string().nullable().exactOptional(),
                  quote_count: z.int().exactOptional(),
                  incoming_link_count: z.int().exactOptional(),
                  reads: z.int().exactOptional(),
                  readers_count: z.int().exactOptional(),
                  score: z.number().exactOptional(),
                  yours: z.boolean().exactOptional(),
                  topic_id: z.int().exactOptional(),
                  topic_slug: z.string().exactOptional(),
                  display_username: z.string().nullable().exactOptional(),
                  primary_group_name: z.string().nullable().exactOptional(),
                  flair_name: z.string().nullable().exactOptional(),
                  flair_url: z.string().nullable().exactOptional(),
                  flair_bg_color: z.string().nullable().exactOptional(),
                  flair_color: z.string().nullable().exactOptional(),
                  version: z.int().exactOptional(),
                  can_edit: z.boolean().exactOptional(),
                  can_delete: z.boolean().exactOptional(),
                  can_recover: z.boolean().exactOptional(),
                  can_wiki: z.boolean().exactOptional(),
                  read: z.boolean().exactOptional(),
                  user_title: z.string().nullable().exactOptional(),
                  actions_summary: z
                    .array(
                      z.object({
                        id: z.int().exactOptional(),
                        can_act: z.boolean().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  moderator: z.boolean().exactOptional(),
                  admin: z.boolean().exactOptional(),
                  staff: z.boolean().exactOptional(),
                  user_id: z.int().exactOptional(),
                  hidden: z.boolean().exactOptional(),
                  trust_level: z.int().exactOptional(),
                  deleted_at: z.string().nullable().exactOptional(),
                  user_deleted: z.boolean().exactOptional(),
                  edit_reason: z.string().nullable().exactOptional(),
                  can_view_edit_history: z.boolean().exactOptional(),
                  wiki: z.boolean().exactOptional(),
                  reviewable_id: z.int().exactOptional(),
                  reviewable_score_count: z.int().exactOptional(),
                  reviewable_score_pending_count: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        id: z.int().exactOptional(),
      }),
    ),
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
        post_stream: z.strictObject({
          posts: z.array(
            z.strictObject({
              id: z.int(),
              name: z.string(),
              username: z.string(),
              avatar_template: z.string(),
              created_at: z.string(),
              cooked: z.string(),
              post_number: z.int(),
              post_type: z.int(),
              updated_at: z.string(),
              reply_count: z.int(),
              reply_to_post_number: z.string().nullable(),
              quote_count: z.int(),
              incoming_link_count: z.int(),
              reads: z.int(),
              readers_count: z.int(),
              score: z.number(),
              yours: z.boolean(),
              topic_id: z.int(),
              topic_slug: z.string(),
              display_username: z.string(),
              primary_group_name: z.string().nullable(),
              flair_name: z.string().nullable(),
              flair_url: z.string().nullable(),
              flair_bg_color: z.string().nullable(),
              flair_color: z.string().nullable(),
              version: z.int(),
              can_edit: z.boolean(),
              can_delete: z.boolean(),
              can_recover: z.boolean(),
              can_see_hidden_post: z.boolean().exactOptional(),
              can_wiki: z.boolean(),
              link_counts: z.array(
                z.strictObject({
                  url: z.string(),
                  internal: z.boolean(),
                  reflection: z.boolean(),
                  title: z.string(),
                  clicks: z.int(),
                }),
              ),
              read: z.boolean(),
              user_title: z.string().nullable(),
              bookmarked: z.boolean(),
              actions_summary: z.array(z.strictObject({ id: z.int(), can_act: z.boolean() })),
              moderator: z.boolean(),
              admin: z.boolean(),
              staff: z.boolean(),
              user_id: z.int(),
              hidden: z.boolean(),
              trust_level: z.int(),
              deleted_at: z.string().nullable(),
              user_deleted: z.boolean(),
              edit_reason: z.string().nullable(),
              can_view_edit_history: z.boolean(),
              wiki: z.boolean(),
              reviewable_id: z.int(),
              reviewable_score_count: z.int(),
              reviewable_score_pending_count: z.int(),
            }),
          ),
          stream: z.array(z.any()),
        }),
        timeline_lookup: z.array(z.any()),
        suggested_topics: z.array(
          z.strictObject({
            id: z.int(),
            title: z.string(),
            fancy_title: z.string(),
            slug: z.string(),
            posts_count: z.int(),
            reply_count: z.int(),
            highest_post_number: z.int(),
            image_url: z.string().nullable(),
            created_at: z.string(),
            last_posted_at: z.string().nullable(),
            bumped: z.boolean(),
            bumped_at: z.string(),
            archetype: z.string(),
            unseen: z.boolean(),
            pinned: z.boolean(),
            unpinned: z.string().nullable(),
            excerpt: z.string(),
            visible: z.boolean(),
            closed: z.boolean(),
            archived: z.boolean(),
            bookmarked: z.string().nullable(),
            liked: z.string().nullable(),
            tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
            tags_descriptions: z.strictObject({}),
            like_count: z.int(),
            views: z.int(),
            category_id: z.int(),
            featured_link: z.string().nullable(),
            posters: z.array(
              z.strictObject({
                extras: z.string(),
                description: z.string(),
                user: z.strictObject({
                  id: z.int(),
                  username: z.string(),
                  name: z.string(),
                  avatar_template: z.string(),
                }),
              }),
            ),
          }),
        ),
        tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
        tags_descriptions: z.strictObject({}),
        id: z.int(),
        title: z.string(),
        fancy_title: z.string(),
        posts_count: z.int(),
        created_at: z.string(),
        views: z.int(),
        reply_count: z.int(),
        like_count: z.int(),
        last_posted_at: z.string().nullable(),
        visible: z.boolean(),
        closed: z.boolean(),
        archived: z.boolean(),
        has_summary: z.boolean(),
        archetype: z.string(),
        slug: z.string(),
        category_id: z.int(),
        word_count: z.int().nullable(),
        deleted_at: z.string().nullable(),
        user_id: z.int(),
        featured_link: z.string().nullable(),
        pinned_globally: z.boolean(),
        pinned_at: z.string().nullable(),
        pinned_until: z.string().nullable(),
        image_url: z.string().nullable(),
        slow_mode_seconds: z.int(),
        draft: z.string().nullable(),
        draft_key: z.string(),
        draft_sequence: z.int(),
        unpinned: z.string().nullable(),
        pinned: z.boolean(),
        current_post_number: z.int().exactOptional(),
        highest_post_number: z.int().nullable(),
        deleted_by: z.string().nullable(),
        has_deleted: z.boolean(),
        actions_summary: z.array(
          z.strictObject({
            id: z.int(),
            count: z.int(),
            hidden: z.boolean(),
            can_act: z.boolean(),
          }),
        ),
        chunk_size: z.int(),
        bookmarked: z.boolean(),
        bookmarks: z.array(z.any()),
        topic_timer: z.string().nullable(),
        message_bus_last_id: z.int(),
        participant_count: z.int(),
        show_read_indicator: z.boolean(),
        thumbnails: z.string().nullable(),
        slow_mode_enabled_until: z.string().nullable(),
        details: z.strictObject({
          can_edit: z.boolean(),
          notification_level: z.int(),
          can_move_posts: z.boolean(),
          can_delete: z.boolean(),
          can_remove_allowed_users: z.boolean(),
          can_create_post: z.boolean(),
          can_reply_as_new_topic: z.boolean(),
          can_invite_to: z.boolean().exactOptional(),
          can_invite_via_email: z.boolean().exactOptional(),
          can_flag_topic: z.boolean().exactOptional(),
          can_convert_topic: z.boolean(),
          can_review_topic: z.boolean(),
          can_close_topic: z.boolean(),
          can_archive_topic: z.boolean(),
          can_split_merge_topic: z.boolean(),
          can_edit_staff_notes: z.boolean(),
          can_toggle_topic_visibility: z.boolean(),
          can_pin_unpin_topic: z.boolean(),
          can_banner_topic: z.boolean().exactOptional(),
          can_moderate_category: z.boolean(),
          can_remove_self_id: z.int(),
          participants: z
            .array(
              z.strictObject({
                id: z.int(),
                username: z.string(),
                name: z.string(),
                avatar_template: z.string(),
                post_count: z.int(),
                primary_group_name: z.string().nullable(),
                flair_name: z.string().nullable(),
                flair_url: z.string().nullable(),
                flair_color: z.string().nullable(),
                flair_bg_color: z.string().nullable(),
                flair_group_id: z.int().nullable().exactOptional(),
                admin: z.boolean(),
                moderator: z.boolean(),
                trust_level: z.int(),
              }),
            )
            .exactOptional(),
          created_by: z.strictObject({
            id: z.int(),
            username: z.string(),
            name: z.string(),
            avatar_template: z.string(),
          }),
          last_poster: z.strictObject({
            id: z.int(),
            username: z.string(),
            name: z.string(),
            avatar_template: z.string(),
          }),
        }),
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
          .object({ title: z.string().exactOptional(), category_id: z.int().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        basic_topic: z
          .object({
            id: z.int().exactOptional(),
            title: z.string().exactOptional(),
            fancy_title: z.string().exactOptional(),
            slug: z.string().exactOptional(),
            posts_count: z.int().exactOptional(),
          })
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
        user: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            id: z.int().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            avatar_template: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postTIdInviteGroupJson: oc
    .route({
      method: 'POST',
      path: '/t/{id}/invite-group.json',
      tags: ['Topics', 'Invites'],
      summary: 'Invite group to topic',
      successDescription: 'invites to a PM',
    })
    .input(
      z.object({
        id: z.string(),
        group: z.string().meta({ description: 'The name of the group to invite' }).exactOptional(),
        should_notify: z
          .boolean()
          .meta({ description: 'Whether to notify the group, it defaults to true' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({ id: z.int().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
      }),
    ),
  putTIdBookmarkJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/bookmark.json',
      tags: ['Topics'],
      summary: 'Bookmark topic',
      successDescription: 'topic updated',
    })
    .input(z.object({ id: z.string() })),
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
        status: z.enum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        enabled: z.enum(['true', 'false']),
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
  getLatestJson: oc
    .route({
      method: 'GET',
      path: '/latest.json',
      tags: ['Topics'],
      summary: 'Get the latest topics',
      successDescription: 'topic updated',
    })
    .input(
      z.object({
        order: z.string().exactOptional(),
        ascending: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().nullable().exactOptional(),
              avatar_template: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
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
                  id: z.int().exactOptional(),
                  title: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  image_url: z.string().exactOptional(),
                  created_at: z.string().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  archetype: z.string().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  unpinned: z.string().nullable().exactOptional(),
                  visible: z.boolean().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  category_id: z.int().exactOptional(),
                  op_like_count: z.int().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        extras: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                        user_id: z.int().exactOptional(),
                        primary_group_id: z.int().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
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
    .input(
      z.object({
        period: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              avatar_template: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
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
                  id: z.int().exactOptional(),
                  title: z.string().exactOptional(),
                  fancy_title: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  posts_count: z.int().exactOptional(),
                  reply_count: z.int().exactOptional(),
                  highest_post_number: z.int().exactOptional(),
                  image_url: z.string().nullable().exactOptional(),
                  created_at: z.string().exactOptional(),
                  last_posted_at: z.string().exactOptional(),
                  bumped: z.boolean().exactOptional(),
                  bumped_at: z.string().exactOptional(),
                  archetype: z.string().exactOptional(),
                  unseen: z.boolean().exactOptional(),
                  last_read_post_number: z.int().exactOptional(),
                  unread_posts: z.int().exactOptional(),
                  pinned: z.boolean().exactOptional(),
                  unpinned: z.boolean().exactOptional(),
                  visible: z.boolean().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  archived: z.boolean().exactOptional(),
                  notification_level: z.int().exactOptional(),
                  bookmarked: z.boolean().exactOptional(),
                  liked: z.boolean().exactOptional(),
                  views: z.int().exactOptional(),
                  like_count: z.int().exactOptional(),
                  has_summary: z.boolean().exactOptional(),
                  last_poster_username: z.string().exactOptional(),
                  category_id: z.int().exactOptional(),
                  op_like_count: z.int().exactOptional(),
                  pinned_globally: z.boolean().exactOptional(),
                  featured_link: z.string().nullable().exactOptional(),
                  posters: z
                    .array(
                      z.object({
                        extras: z.string().nullable().exactOptional(),
                        description: z.string().exactOptional(),
                        user_id: z.int().exactOptional(),
                        primary_group_id: z.int().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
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
        time: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        status_type: z.string().exactOptional(),
        based_on_last_post: z.boolean().exactOptional(),
        category_id: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['OK'] })
          .exactOptional(),
        execute_at: z.string().exactOptional(),
        duration: z.string().nullable().exactOptional(),
        based_on_last_post: z.boolean().exactOptional(),
        closed: z.boolean().exactOptional(),
        category_id: z.int().nullable().exactOptional(),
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
        id: z.int(),
        url: z.string(),
        original_filename: z.string(),
        filesize: z.int(),
        width: z.int(),
        height: z.int(),
        thumbnail_width: z.int(),
        thumbnail_height: z.int(),
        extension: z.string(),
        short_url: z.string(),
        short_path: z.string(),
        retain_hours: z.string().nullable(),
        human_filesize: z.string(),
        dominant_color: z.string().nullable().exactOptional(),
        thumbnail: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            width: z.int().exactOptional(),
            height: z.int().exactOptional(),
            filesize: z.int().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        optimized_video: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            filesize: z.int().exactOptional(),
            sha1: z.string().exactOptional(),
            original_filename: z.string().exactOptional(),
          })
          .nullable()
          .exactOptional(),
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
        type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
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
        signed_headers: z
          .object({})
          .meta({
            description: 'A map of headers that must be sent with the PUT request.',
            examples: [{ 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' }],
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
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /generate-presigned-put\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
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
      }),
    )
    .output(
      z.strictObject({
        id: z.int(),
        url: z.string(),
        original_filename: z.string(),
        filesize: z.int(),
        width: z.int(),
        height: z.int(),
        thumbnail_width: z.int(),
        thumbnail_height: z.int(),
        extension: z.string(),
        short_url: z.string(),
        short_path: z.string(),
        retain_hours: z.string().nullable(),
        human_filesize: z.string(),
        dominant_color: z.string().nullable().exactOptional(),
        thumbnail: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            width: z.int().exactOptional(),
            height: z.int().exactOptional(),
            filesize: z.int().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        optimized_video: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            filesize: z.int().exactOptional(),
            sha1: z.string().exactOptional(),
            original_filename: z.string().exactOptional(),
          })
          .nullable()
          .exactOptional(),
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
        upload_type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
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
      }),
    )
    .output(
      z.strictObject({
        key: z
          .string()
          .meta({
            description: 'The path of the temporary file on the external storage\nservice.',
            examples: ['temp/site/uploads/default/12345/67890.jpg'],
          }),
        external_upload_identifier: z
          .string()
          .meta({
            description:
              'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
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
  postUploadsBatchPresignMultipartPartsJson: oc
    .route({
      method: 'POST',
      path: '/uploads/batch-presign-multipart-parts.json',
      tags: ['Uploads'],
      summary: 'Generates batches of presigned URLs for multipart parts',
      description:
        'Multipart uploads are uploaded in chunks or parts to individual presigned\nURLs, similar to the one generated by /generate-presigned-put. The part\nnumbers provided must be between 1 and 10000, and a request can have at\nmost 100 part numbers. The total number of parts\nwill depend on the chunk size in bytes that you intend to use to upload\neach chunk. For example a 12MB file may have 2 5MB chunks and a final\n2MB chunk, for part numbers 1, 2, and 3.\n\nThis endpoint will return a presigned URL for each part number provided,\nwhich you can then use to send PUT requests for the binary chunk corresponding\nto that part. When the part is uploaded, the provider should return an\nETag for the part, and this should be stored along with the part number,\nbecause this is needed to complete the multipart upload.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      successDescription: 'external upload initialized',
    })
    .input(
      z.strictObject({
        part_numbers: z
          .array(z.any())
          .max(100)
          .meta({
            description:
              'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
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
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
        parts: z.array(z.any()).meta({
          description:
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          examples: [
            [
              { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
              { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
            ],
          ],
        }),
      }),
    )
    .output(
      z.strictObject({
        id: z.int(),
        url: z.string(),
        original_filename: z.string(),
        filesize: z.int(),
        width: z.int(),
        height: z.int(),
        thumbnail_width: z.int(),
        thumbnail_height: z.int(),
        extension: z.string(),
        short_url: z.string(),
        short_path: z.string(),
        retain_hours: z.string().nullable(),
        human_filesize: z.string(),
        dominant_color: z.string().nullable().exactOptional(),
        thumbnail: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            width: z.int().exactOptional(),
            height: z.int().exactOptional(),
            filesize: z.int().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        optimized_video: z
          .strictObject({
            id: z.int().exactOptional(),
            upload_id: z.int().exactOptional(),
            url: z.string().exactOptional(),
            extension: z.string().exactOptional(),
            filesize: z.int().exactOptional(),
            sha1: z.string().exactOptional(),
            original_filename: z.string().exactOptional(),
          })
          .nullable()
          .exactOptional(),
      }),
    ),
  postUserBadgesJson: oc
    .route({
      method: 'POST',
      path: '/user_badges.json',
      tags: ['Badges', 'Users'],
      summary: 'Grant a badge to a user',
      successDescription: 'badge granted',
    })
    .input(z.union([z.any(), z.any()])),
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
        badges: z
          .array(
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
              slug: z.string(),
              manually_grantable: z.boolean(),
              badge_type_id: z.int(),
            }),
          )
          .exactOptional(),
        badge_types: z
          .array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }))
          .exactOptional(),
        granted_bies: z
          .array(
            z.strictObject({
              id: z.int(),
              username: z.string(),
              name: z.string(),
              avatar_template: z.string(),
              flair_name: z.string().nullable(),
              admin: z.boolean(),
              moderator: z.boolean(),
              trust_level: z.int(),
            }),
          )
          .exactOptional(),
        user_badges: z.array(
          z.strictObject({
            id: z.int(),
            granted_at: z.string(),
            grouping_position: z.int(),
            is_favorite: z.string().nullable(),
            can_favorite: z.boolean(),
            badge_id: z.int(),
            granted_by_id: z.int(),
          }),
        ),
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
        name: z.string(),
        email: z.string(),
        password: z.string(),
        username: z.string(),
        active: z
          .boolean()
          .meta({
            description:
              'This param requires an admin api key in the request\nheader or it will be ignored',
          })
          .exactOptional(),
        approved: z.boolean().exactOptional(),
        user_fields: z.looseObject({ '1': z.boolean().exactOptional() }).exactOptional(),
        external_ids: z.object({}).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        success: z.boolean(),
        active: z.boolean(),
        message: z.string(),
        user_id: z.int().exactOptional(),
      }),
    ),
  getUUsernameJson: oc
    .route({
      method: 'GET',
      path: '/u/{username}.json',
      tags: ['Users'],
      summary: 'Get a single user by username',
      successDescription: 'user with primary group response',
    })
    .input(z.object({ username: z.string() }))
    .output(
      z.strictObject({
        user_badges: z.array(z.any()),
        user: z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string(),
          avatar_template: z.string(),
          last_posted_at: z.string().nullable(),
          last_seen_at: z.string().nullable(),
          created_at: z.string(),
          ignored: z.boolean(),
          muted: z.boolean(),
          available_profile_flag_ids: z.array(z.int()).exactOptional(),
          pending_profile_flag_id: z.int().exactOptional(),
          pending_profile_report_id: z.int().exactOptional(),
          pending_profile_report_flag_count: z.int().exactOptional(),
          can_report_profile_by_email: z.boolean().exactOptional(),
          can_submit_profile_dsa_notice: z.boolean().exactOptional(),
          can_ignore_user: z.boolean(),
          can_ignore_users: z.boolean().exactOptional(),
          can_mute_user: z.boolean(),
          can_mute_users: z.boolean().exactOptional(),
          can_send_private_messages: z.boolean(),
          can_send_private_message_to_user: z.boolean(),
          trust_level: z.int(),
          moderator: z.boolean(),
          admin: z.boolean(),
          title: z.string().nullable(),
          badge_count: z.int(),
          second_factor_backup_enabled: z.boolean().exactOptional(),
          user_fields: z
            .strictObject({ '1': z.string().nullable(), '2': z.string().nullable() })
            .exactOptional(),
          custom_fields: z.strictObject({ first_name: z.string().nullable().exactOptional() }),
          time_read: z.int(),
          recent_time_read: z.int(),
          primary_group_id: z.int().nullable(),
          primary_group_name: z.string().nullable(),
          flair_group_id: z.int().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          featured_topic: z.strictObject({
            id: z.int(),
            title: z.string(),
            fancy_title: z.string(),
            slug: z.string(),
            posts_count: z.int(),
          }),
          staged: z.boolean(),
          can_edit: z.boolean(),
          can_edit_avatar: z.boolean(),
          can_upload_avatar: z.boolean(),
          can_edit_username: z.boolean(),
          can_edit_email: z.boolean(),
          can_edit_name: z.boolean(),
          uploaded_avatar_id: z.int().nullable(),
          has_title_badges: z.boolean(),
          pending_count: z.int(),
          pending_posts_count: z.int().exactOptional(),
          profile_view_count: z.int(),
          second_factor_enabled: z.boolean(),
          can_upload_profile_header: z.boolean(),
          can_upload_user_card_background: z.boolean(),
          post_count: z.int(),
          topic_count: z.int(),
          can_be_deleted: z.boolean(),
          can_delete_all_posts: z.boolean(),
          staff_only_settings: z.array(z.string()).exactOptional(),
          locale: z.string().nullable(),
          muted_category_ids: z.array(z.any()),
          regular_category_ids: z.array(z.any()),
          watched_tags: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()),
          tracked_tags: z.array(z.any()),
          muted_tags: z.array(z.any()),
          tracked_category_ids: z.array(z.any()),
          watched_category_ids: z.array(z.any()),
          watched_first_post_category_ids: z.array(z.any()),
          system_avatar_upload_id: z.string().nullable(),
          system_avatar_template: z.string(),
          associated_account_avatars: z.array(
            z.strictObject({
              id: z.int(),
              name: z.string(),
              upload_id: z.int(),
              avatar_template: z.string(),
            }),
          ),
          selected_user_associated_account_id: z.int().nullable(),
          muted_usernames: z.array(z.any()),
          ignored_usernames: z.array(z.any()),
          allowed_pm_usernames: z.array(z.any()),
          mailing_list_posts_per_day: z.int(),
          can_change_bio: z.boolean(),
          can_change_location: z.boolean(),
          can_change_website: z.boolean(),
          can_change_tracking_preferences: z.boolean(),
          user_api_keys: z.string().nullable(),
          user_passkeys: z.array(z.any()).exactOptional(),
          sidebar_tags: z.array(z.any()).exactOptional(),
          sidebar_category_ids: z.array(z.any()).exactOptional(),
          display_sidebar_tags: z.boolean().exactOptional(),
          can_pick_theme_with_custom_homepage: z.boolean().exactOptional(),
          user_auth_tokens: z.array(
            z.strictObject({
              id: z.int(),
              client_ip: z.string(),
              location: z.string(),
              browser: z.string(),
              device: z.string(),
              os: z.string(),
              icon: z.string(),
              created_at: z.string(),
              seen_at: z.string(),
              is_active: z.boolean(),
            }),
          ),
          user_notification_schedule: z.strictObject({
            enabled: z.boolean(),
            day_0_start_time: z.int(),
            day_0_end_time: z.int(),
            day_1_start_time: z.int(),
            day_1_end_time: z.int(),
            day_2_start_time: z.int(),
            day_2_end_time: z.int(),
            day_3_start_time: z.int(),
            day_3_end_time: z.int(),
            day_4_start_time: z.int(),
            day_4_end_time: z.int(),
            day_5_start_time: z.int(),
            day_5_end_time: z.int(),
            day_6_start_time: z.int(),
            day_6_end_time: z.int(),
          }),
          use_logo_small_as_avatar: z.boolean(),
          featured_user_badge_ids: z.array(z.any()),
          invited_by: z.string().nullable(),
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
          group_users: z.array(
            z.strictObject({
              group_id: z.int(),
              user_id: z.int(),
              notification_level: z.int(),
              owner: z.boolean().exactOptional(),
            }),
          ),
          user_option: z.strictObject({
            user_id: z.int(),
            mailing_list_mode: z.boolean(),
            mailing_list_mode_frequency: z.int(),
            email_digests: z.boolean(),
            email_level: z.int(),
            email_messages_level: z.int(),
            external_links_in_new_tab: z.boolean(),
            bookmark_auto_delete_preference: z.int().exactOptional(),
            color_scheme_id: z.string().nullable(),
            dark_scheme_id: z.string().nullable(),
            dynamic_favicon: z.boolean(),
            enable_quoting: z.boolean(),
            enable_smart_lists: z.boolean(),
            enable_markdown_monospace_font: z.boolean(),
            digest_after_minutes: z.int(),
            automatically_unpin_topics: z.boolean(),
            auto_track_topics_after_msecs: z.int(),
            notification_level_when_replying: z.int(),
            new_topic_duration_minutes: z.int(),
            email_previous_replies: z.int(),
            email_in_reply_to: z.boolean(),
            like_notification_frequency: z.int(),
            notify_on_linked_posts: z.boolean(),
            push_notification_level: z.string(),
            enable_upcoming_change_available_notifications: z.boolean(),
            include_tl0_in_digests: z.boolean(),
            theme_ids: z.array(z.any()),
            theme_key_seq: z.int(),
            allow_private_messages: z.boolean(),
            enable_allowed_pm_users: z.boolean(),
            homepage_id: z.string().nullable(),
            hide_profile_and_presence: z.boolean(),
            hide_profile: z.boolean(),
            hide_presence: z.boolean(),
            text_size: z.string(),
            text_size_seq: z.int(),
            title_count_mode: z.string(),
            timezone: z.string().nullable(),
            skip_new_user_tips: z.boolean(),
            default_calendar: z.string().exactOptional(),
            oldest_search_log_date: z.string().nullable().exactOptional(),
            sidebar_link_to_filtered_list: z.boolean().exactOptional(),
            sidebar_show_count_of_new_items: z.boolean().exactOptional(),
            watched_precedence_over_muted: z.boolean().exactOptional(),
            seen_popups: z.array(z.any()).nullable().exactOptional(),
            composition_mode: z.int().exactOptional(),
            interface_color_mode: z.int(),
            automatically_translate: z.boolean(),
            understood_languages: z.array(z.string()),
            hidden_composer_toolbar_buttons: z.array(z.string()),
            show_original_content: z.boolean(),
            send_shortcut: z.string(),
          }),
        }),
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
        name: z.string().exactOptional(),
        external_ids: z.object({}).exactOptional(),
      }),
    )
    .output(z.strictObject({ success: z.string(), user: z.object({}) })),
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
        user_badges: z.array(z.any()),
        user: z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string(),
          avatar_template: z.string(),
          last_posted_at: z.string().nullable(),
          last_seen_at: z.string().nullable(),
          created_at: z.string(),
          ignored: z.boolean(),
          muted: z.boolean(),
          available_profile_flag_ids: z.array(z.int()).exactOptional(),
          pending_profile_flag_id: z.int().exactOptional(),
          pending_profile_report_id: z.int().exactOptional(),
          pending_profile_report_flag_count: z.int().exactOptional(),
          can_report_profile_by_email: z.boolean().exactOptional(),
          can_submit_profile_dsa_notice: z.boolean().exactOptional(),
          can_ignore_user: z.boolean(),
          can_ignore_users: z.boolean().exactOptional(),
          can_mute_user: z.boolean(),
          can_mute_users: z.boolean().exactOptional(),
          can_send_private_messages: z.boolean(),
          can_send_private_message_to_user: z.boolean(),
          trust_level: z.int(),
          moderator: z.boolean(),
          admin: z.boolean(),
          title: z.string().nullable(),
          badge_count: z.int(),
          second_factor_backup_enabled: z.boolean().exactOptional(),
          user_fields: z
            .strictObject({ '1': z.string().nullable(), '2': z.string().nullable() })
            .exactOptional(),
          custom_fields: z.strictObject({ first_name: z.string().nullable().exactOptional() }),
          time_read: z.int(),
          recent_time_read: z.int(),
          primary_group_id: z.int().nullable(),
          primary_group_name: z.string().nullable(),
          flair_group_id: z.int().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          featured_topic: z.strictObject({
            id: z.int(),
            title: z.string(),
            fancy_title: z.string(),
            slug: z.string(),
            posts_count: z.int(),
          }),
          staged: z.boolean(),
          can_edit: z.boolean(),
          can_edit_avatar: z.boolean(),
          can_upload_avatar: z.boolean(),
          can_edit_username: z.boolean(),
          can_edit_email: z.boolean(),
          can_edit_name: z.boolean(),
          uploaded_avatar_id: z.int().nullable(),
          has_title_badges: z.boolean(),
          pending_count: z.int(),
          pending_posts_count: z.int().exactOptional(),
          profile_view_count: z.int(),
          second_factor_enabled: z.boolean(),
          can_upload_profile_header: z.boolean(),
          can_upload_user_card_background: z.boolean(),
          post_count: z.int(),
          topic_count: z.int(),
          can_be_deleted: z.boolean(),
          can_delete_all_posts: z.boolean(),
          staff_only_settings: z.array(z.string()).exactOptional(),
          locale: z.string().nullable(),
          muted_category_ids: z.array(z.any()),
          regular_category_ids: z.array(z.any()),
          watched_tags: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()),
          tracked_tags: z.array(z.any()),
          muted_tags: z.array(z.any()),
          tracked_category_ids: z.array(z.any()),
          watched_category_ids: z.array(z.any()),
          watched_first_post_category_ids: z.array(z.any()),
          system_avatar_upload_id: z.string().nullable(),
          system_avatar_template: z.string(),
          associated_account_avatars: z.array(
            z.strictObject({
              id: z.int(),
              name: z.string(),
              upload_id: z.int(),
              avatar_template: z.string(),
            }),
          ),
          selected_user_associated_account_id: z.int().nullable(),
          muted_usernames: z.array(z.any()),
          ignored_usernames: z.array(z.any()),
          allowed_pm_usernames: z.array(z.any()),
          mailing_list_posts_per_day: z.int(),
          can_change_bio: z.boolean(),
          can_change_location: z.boolean(),
          can_change_website: z.boolean(),
          can_change_tracking_preferences: z.boolean(),
          user_api_keys: z.string().nullable(),
          user_passkeys: z.array(z.any()).exactOptional(),
          sidebar_tags: z.array(z.any()).exactOptional(),
          sidebar_category_ids: z.array(z.any()).exactOptional(),
          display_sidebar_tags: z.boolean().exactOptional(),
          can_pick_theme_with_custom_homepage: z.boolean().exactOptional(),
          user_auth_tokens: z.array(
            z.strictObject({
              id: z.int(),
              client_ip: z.string(),
              location: z.string(),
              browser: z.string(),
              device: z.string(),
              os: z.string(),
              icon: z.string(),
              created_at: z.string(),
              seen_at: z.string(),
              is_active: z.boolean(),
            }),
          ),
          user_notification_schedule: z.strictObject({
            enabled: z.boolean(),
            day_0_start_time: z.int(),
            day_0_end_time: z.int(),
            day_1_start_time: z.int(),
            day_1_end_time: z.int(),
            day_2_start_time: z.int(),
            day_2_end_time: z.int(),
            day_3_start_time: z.int(),
            day_3_end_time: z.int(),
            day_4_start_time: z.int(),
            day_4_end_time: z.int(),
            day_5_start_time: z.int(),
            day_5_end_time: z.int(),
            day_6_start_time: z.int(),
            day_6_end_time: z.int(),
          }),
          use_logo_small_as_avatar: z.boolean(),
          featured_user_badge_ids: z.array(z.any()),
          invited_by: z.string().nullable(),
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
          group_users: z.array(
            z.strictObject({
              group_id: z.int(),
              user_id: z.int(),
              notification_level: z.int(),
              owner: z.boolean().exactOptional(),
            }),
          ),
          user_option: z.strictObject({
            user_id: z.int(),
            mailing_list_mode: z.boolean(),
            mailing_list_mode_frequency: z.int(),
            email_digests: z.boolean(),
            email_level: z.int(),
            email_messages_level: z.int(),
            external_links_in_new_tab: z.boolean(),
            bookmark_auto_delete_preference: z.int().exactOptional(),
            color_scheme_id: z.string().nullable(),
            dark_scheme_id: z.string().nullable(),
            dynamic_favicon: z.boolean(),
            enable_quoting: z.boolean(),
            enable_smart_lists: z.boolean(),
            enable_markdown_monospace_font: z.boolean(),
            digest_after_minutes: z.int(),
            automatically_unpin_topics: z.boolean(),
            auto_track_topics_after_msecs: z.int(),
            notification_level_when_replying: z.int(),
            new_topic_duration_minutes: z.int(),
            email_previous_replies: z.int(),
            email_in_reply_to: z.boolean(),
            like_notification_frequency: z.int(),
            notify_on_linked_posts: z.boolean(),
            push_notification_level: z.string(),
            enable_upcoming_change_available_notifications: z.boolean(),
            include_tl0_in_digests: z.boolean(),
            theme_ids: z.array(z.any()),
            theme_key_seq: z.int(),
            allow_private_messages: z.boolean(),
            enable_allowed_pm_users: z.boolean(),
            homepage_id: z.string().nullable(),
            hide_profile_and_presence: z.boolean(),
            hide_profile: z.boolean(),
            hide_presence: z.boolean(),
            text_size: z.string(),
            text_size_seq: z.int(),
            title_count_mode: z.string(),
            timezone: z.string().nullable(),
            skip_new_user_tips: z.boolean(),
            default_calendar: z.string().exactOptional(),
            oldest_search_log_date: z.string().nullable().exactOptional(),
            sidebar_link_to_filtered_list: z.boolean().exactOptional(),
            sidebar_show_count_of_new_items: z.boolean().exactOptional(),
            watched_precedence_over_muted: z.boolean().exactOptional(),
            seen_popups: z.array(z.any()).nullable().exactOptional(),
            composition_mode: z.int().exactOptional(),
            interface_color_mode: z.int(),
            automatically_translate: z.boolean(),
            understood_languages: z.array(z.string()),
            hidden_composer_toolbar_buttons: z.array(z.string()),
            show_original_content: z.boolean(),
            send_shortcut: z.string(),
          }),
        }),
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
        user_badges: z.array(z.any()),
        user: z.strictObject({
          id: z.int(),
          username: z.string(),
          name: z.string(),
          avatar_template: z.string(),
          last_posted_at: z.string().nullable(),
          last_seen_at: z.string().nullable(),
          created_at: z.string(),
          ignored: z.boolean(),
          muted: z.boolean(),
          available_profile_flag_ids: z.array(z.int()).exactOptional(),
          pending_profile_flag_id: z.int().exactOptional(),
          pending_profile_report_id: z.int().exactOptional(),
          pending_profile_report_flag_count: z.int().exactOptional(),
          can_report_profile_by_email: z.boolean().exactOptional(),
          can_submit_profile_dsa_notice: z.boolean().exactOptional(),
          can_ignore_user: z.boolean(),
          can_ignore_users: z.boolean().exactOptional(),
          can_mute_user: z.boolean(),
          can_mute_users: z.boolean().exactOptional(),
          can_send_private_messages: z.boolean(),
          can_send_private_message_to_user: z.boolean(),
          trust_level: z.int(),
          moderator: z.boolean(),
          admin: z.boolean(),
          title: z.string().nullable(),
          badge_count: z.int(),
          second_factor_backup_enabled: z.boolean().exactOptional(),
          user_fields: z
            .strictObject({ '1': z.string().nullable(), '2': z.string().nullable() })
            .exactOptional(),
          custom_fields: z.strictObject({ first_name: z.string().nullable().exactOptional() }),
          time_read: z.int(),
          recent_time_read: z.int(),
          primary_group_id: z.int().nullable(),
          primary_group_name: z.string().nullable(),
          flair_group_id: z.int().nullable(),
          flair_name: z.string().nullable(),
          flair_url: z.string().nullable(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          featured_topic: z.strictObject({
            id: z.int(),
            title: z.string(),
            fancy_title: z.string(),
            slug: z.string(),
            posts_count: z.int(),
          }),
          staged: z.boolean(),
          can_edit: z.boolean(),
          can_edit_avatar: z.boolean(),
          can_upload_avatar: z.boolean(),
          can_edit_username: z.boolean(),
          can_edit_email: z.boolean(),
          can_edit_name: z.boolean(),
          uploaded_avatar_id: z.int().nullable(),
          has_title_badges: z.boolean(),
          pending_count: z.int(),
          pending_posts_count: z.int().exactOptional(),
          profile_view_count: z.int(),
          second_factor_enabled: z.boolean(),
          can_upload_profile_header: z.boolean(),
          can_upload_user_card_background: z.boolean(),
          post_count: z.int(),
          topic_count: z.int(),
          can_be_deleted: z.boolean(),
          can_delete_all_posts: z.boolean(),
          staff_only_settings: z.array(z.string()).exactOptional(),
          locale: z.string().nullable(),
          muted_category_ids: z.array(z.any()),
          regular_category_ids: z.array(z.any()),
          watched_tags: z.array(z.any()),
          watching_first_post_tags: z.array(z.any()),
          tracked_tags: z.array(z.any()),
          muted_tags: z.array(z.any()),
          tracked_category_ids: z.array(z.any()),
          watched_category_ids: z.array(z.any()),
          watched_first_post_category_ids: z.array(z.any()),
          system_avatar_upload_id: z.string().nullable(),
          system_avatar_template: z.string(),
          associated_account_avatars: z.array(
            z.strictObject({
              id: z.int(),
              name: z.string(),
              upload_id: z.int(),
              avatar_template: z.string(),
            }),
          ),
          selected_user_associated_account_id: z.int().nullable(),
          muted_usernames: z.array(z.any()),
          ignored_usernames: z.array(z.any()),
          allowed_pm_usernames: z.array(z.any()),
          mailing_list_posts_per_day: z.int(),
          can_change_bio: z.boolean(),
          can_change_location: z.boolean(),
          can_change_website: z.boolean(),
          can_change_tracking_preferences: z.boolean(),
          user_api_keys: z.string().nullable(),
          user_passkeys: z.array(z.any()).exactOptional(),
          sidebar_tags: z.array(z.any()).exactOptional(),
          sidebar_category_ids: z.array(z.any()).exactOptional(),
          display_sidebar_tags: z.boolean().exactOptional(),
          can_pick_theme_with_custom_homepage: z.boolean().exactOptional(),
          user_auth_tokens: z.array(
            z.strictObject({
              id: z.int(),
              client_ip: z.string(),
              location: z.string(),
              browser: z.string(),
              device: z.string(),
              os: z.string(),
              icon: z.string(),
              created_at: z.string(),
              seen_at: z.string(),
              is_active: z.boolean(),
            }),
          ),
          user_notification_schedule: z.strictObject({
            enabled: z.boolean(),
            day_0_start_time: z.int(),
            day_0_end_time: z.int(),
            day_1_start_time: z.int(),
            day_1_end_time: z.int(),
            day_2_start_time: z.int(),
            day_2_end_time: z.int(),
            day_3_start_time: z.int(),
            day_3_end_time: z.int(),
            day_4_start_time: z.int(),
            day_4_end_time: z.int(),
            day_5_start_time: z.int(),
            day_5_end_time: z.int(),
            day_6_start_time: z.int(),
            day_6_end_time: z.int(),
          }),
          use_logo_small_as_avatar: z.boolean(),
          featured_user_badge_ids: z.array(z.any()),
          invited_by: z.string().nullable(),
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
          group_users: z.array(
            z.strictObject({
              group_id: z.int(),
              user_id: z.int(),
              notification_level: z.int(),
              owner: z.boolean().exactOptional(),
            }),
          ),
          user_option: z.strictObject({
            user_id: z.int(),
            mailing_list_mode: z.boolean(),
            mailing_list_mode_frequency: z.int(),
            email_digests: z.boolean(),
            email_level: z.int(),
            email_messages_level: z.int(),
            external_links_in_new_tab: z.boolean(),
            bookmark_auto_delete_preference: z.int().exactOptional(),
            color_scheme_id: z.string().nullable(),
            dark_scheme_id: z.string().nullable(),
            dynamic_favicon: z.boolean(),
            enable_quoting: z.boolean(),
            enable_smart_lists: z.boolean(),
            enable_markdown_monospace_font: z.boolean(),
            digest_after_minutes: z.int(),
            automatically_unpin_topics: z.boolean(),
            auto_track_topics_after_msecs: z.int(),
            notification_level_when_replying: z.int(),
            new_topic_duration_minutes: z.int(),
            email_previous_replies: z.int(),
            email_in_reply_to: z.boolean(),
            like_notification_frequency: z.int(),
            notify_on_linked_posts: z.boolean(),
            push_notification_level: z.string(),
            enable_upcoming_change_available_notifications: z.boolean(),
            include_tl0_in_digests: z.boolean(),
            theme_ids: z.array(z.any()),
            theme_key_seq: z.int(),
            allow_private_messages: z.boolean(),
            enable_allowed_pm_users: z.boolean(),
            homepage_id: z.string().nullable(),
            hide_profile_and_presence: z.boolean(),
            hide_profile: z.boolean(),
            hide_presence: z.boolean(),
            text_size: z.string(),
            text_size_seq: z.int(),
            title_count_mode: z.string(),
            timezone: z.string().nullable(),
            skip_new_user_tips: z.boolean(),
            default_calendar: z.string().exactOptional(),
            oldest_search_log_date: z.string().nullable().exactOptional(),
            sidebar_link_to_filtered_list: z.boolean().exactOptional(),
            sidebar_show_count_of_new_items: z.boolean().exactOptional(),
            watched_precedence_over_muted: z.boolean().exactOptional(),
            seen_popups: z.array(z.any()).nullable().exactOptional(),
            composition_mode: z.int().exactOptional(),
            interface_color_mode: z.int(),
            automatically_translate: z.boolean(),
            understood_languages: z.array(z.string()),
            hidden_composer_toolbar_buttons: z.array(z.string()),
            show_original_content: z.boolean(),
            send_shortcut: z.string(),
          }),
        }),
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
        upload_id: z.int().exactOptional(),
        associated_account_id: z.int().exactOptional(),
        type: z.string(),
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
            id: z.int(),
            likes_received: z.int(),
            likes_given: z.int(),
            topics_entered: z.int(),
            topic_count: z.int(),
            post_count: z.int(),
            posts_read: z.int(),
            days_visited: z.int(),
            user: z.strictObject({
              id: z.int(),
              username: z.string(),
              name: z.string().nullable(),
              avatar_template: z.string(),
              title: z.string().nullable(),
            }),
          }),
        ),
        meta: z.strictObject({
          last_updated_at: z.string().nullable(),
          total_rows_directory_items: z.int(),
          load_more_directory_items: z.string(),
        }),
      }),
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
            penalty_counts: z.strictObject({
              silenced: z.int(),
              suspended: z.int(),
              total: z.int(),
            }),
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
        delete_posts: z.boolean().exactOptional(),
        block_email: z.boolean().exactOptional(),
        block_urls: z.boolean().exactOptional(),
        block_ip: z.boolean().exactOptional(),
      }),
    )
    .output(z.strictObject({ deleted: z.boolean() })),
  putAdminUsersIdActivateJson: oc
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
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
  putAdminUsersIdDeactivateJson: oc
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
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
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
    ),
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
    ),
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
  postAdminUsersIdMergeJson: oc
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
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) })),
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
        gravatar_upload_id: z.int().nullable(),
        gravatar_avatar_template: z.string().nullable(),
      }),
    ),
  getAdminUsersJson: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getAdminUsersListFlagJson: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            excerpt: z.string(),
            action_type: z.int(),
            created_at: z.string(),
            avatar_template: z.string(),
            acting_avatar_template: z.string(),
            slug: z.string(),
            topic_id: z.int(),
            target_user_id: z.int(),
            target_name: z.string().nullable(),
            target_username: z.string(),
            post_number: z.int(),
            post_id: z.string().nullable(),
            username: z.string(),
            name: z.string().nullable(),
            user_id: z.int(),
            acting_username: z.string(),
            acting_name: z.string().nullable(),
            acting_user_id: z.int(),
            title: z.string(),
            deleted: z.boolean(),
            hidden: z.string().nullable(),
            post_type: z.string().nullable(),
            action_code: z.string().nullable(),
            category_id: z.int(),
            closed: z.boolean(),
            archived: z.boolean(),
          }),
        ),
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
  putUsersPasswordResetTokenJson: oc
    .route({
      method: 'PUT',
      path: '/users/password-reset/{token}.json',
      tags: ['Users'],
      summary: 'Change password',
      successDescription: 'success response',
    })
    .input(z.object({ token: z.string(), username: z.string(), password: z.string() })),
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
        email: z.string(),
        secondary_emails: z.array(z.any()),
        unconfirmed_emails: z.array(z.any()),
        associated_accounts: z.array(z.any()),
      }),
    ),
}
