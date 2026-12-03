import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        include_details: v.optional(v.picklist(['true', 'false'])),
        include_card: v.optional(v.picklist(['true', 'false'])),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        include_subcategories: v.optional(v.picklist(['true', 'false'])),
        post_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        attending_user: v.optional(v.string()),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        status: v.optional(v.picklist(['public', 'private', 'standalone'])),
      }),
    )
    .output(
      v.strictObject({
        events: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            category_id: v.nullable(v.pipe(v.number(), v.integer())),
            name: v.optional(v.nullable(v.string())),
            recurrence: v.optional(v.nullable(v.string())),
            recurrence_until: v.optional(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            starts_at: v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            ends_at: v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            rrule: v.optional(v.string()),
            show_local_time: v.boolean(),
            timezone: v.nullable(v.string()),
            duration: v.optional(v.pipe(v.string(), v.regex(/^\d{2}:\d{2}:\d{2}$/))),
            all_day: v.optional(v.boolean()),
            custom_fields: v.optional(v.nullable(v.object({}))),
            post: v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              post_number: v.pipe(v.number(), v.integer()),
              url: v.string(),
              category_slug: v.string(),
              topic: v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                title: v.string(),
                tags: v.array(v.string()),
                tags_descriptions: v.object({}),
                slug: v.string(),
              }),
            }),
            occurrences: v.array(
              v.strictObject({
                starts_at: v.nullable(v.string()),
                ends_at: v.nullable(v.string()),
              }),
            ),
            can_act_on_discourse_post_event: v.nullable(v.boolean()),
            can_update_attendance: v.nullable(v.boolean()),
            creator: v.optional(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.optional(v.nullable(v.string())),
                avatar_template: v.string(),
              }),
            ),
            hosts: v.optional(
              v.array(
                v.strictObject({
                  id: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  name: v.optional(v.nullable(v.string())),
                  avatar_template: v.string(),
                  title: v.optional(v.nullable(v.string())),
                }),
              ),
            ),
            is_closed: v.boolean(),
            is_expired: v.boolean(),
            is_ongoing: v.boolean(),
            is_private: v.boolean(),
            is_public: v.boolean(),
            is_standalone: v.boolean(),
            minimal: v.optional(v.nullable(v.boolean())),
            raw_invitees: v.optional(v.nullable(v.array(v.string()))),
            reminders: v.optional(
              v.array(
                v.object({
                  value: v.pipe(v.number(), v.integer()),
                  unit: v.string(),
                  period: v.picklist(['before', 'after']),
                  type: v.string(),
                }),
              ),
            ),
            sample_invitees: v.optional(v.array(v.object({}))),
            should_display_invitees: v.boolean(),
            stats: v.optional(v.object({})),
            status: v.picklist(['public', 'private', 'standalone']),
            url: v.optional(v.string()),
            description: v.optional(v.nullable(v.string())),
            description_html: v.optional(v.nullable(v.string())),
            location: v.optional(v.nullable(v.string())),
            url_restates_location: v.optional(v.boolean()),
            watching_invitee: v.optional(v.nullable(v.object({}))),
            chat_enabled: v.optional(v.nullable(v.boolean())),
            channel: v.optional(v.object({})),
            livestream: v.optional(v.boolean()),
            allow_anonymous_livestream: v.boolean(),
            livestream_onebox: v.optional(v.nullable(v.string())),
            is_zoom_livestream: v.optional(v.boolean()),
            recording_url: v.optional(v.string()),
            recording_onebox: v.optional(v.nullable(v.string())),
            max_attendees: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            at_capacity: v.boolean(),
            image_upload: v.optional(v.nullable(v.object({}))),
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
      v.object({
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        include_subcategories: v.optional(v.picklist(['true', 'false'])),
        attending_user: v.optional(v.string()),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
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
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              color: v.string(),
              text_color: v.string(),
              style_type: v.string(),
              emoji: v.nullable(v.string()),
              icon: v.nullable(v.string()),
              slug: v.string(),
              topic_count: v.pipe(v.number(), v.integer()),
              post_count: v.pipe(v.number(), v.integer()),
              position: v.pipe(v.number(), v.integer()),
              description: v.nullable(v.string()),
              description_text: v.nullable(v.string()),
              description_excerpt: v.nullable(v.string()),
              topic_url: v.nullable(v.string()),
              read_restricted: v.boolean(),
              permission: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              can_edit: v.boolean(),
              topic_template: v.nullable(v.string()),
              topic_title_placeholder: v.nullable(v.string()),
              has_children: v.boolean(),
              subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
              sort_order: v.nullable(v.string()),
              sort_ascending: v.nullable(v.string()),
              show_subcategory_list: v.boolean(),
              num_featured_topics: v.pipe(v.number(), v.integer()),
              default_view: v.nullable(v.string()),
              subcategory_list_style: v.string(),
              default_top_period: v.string(),
              default_list_filter: v.string(),
              minimum_required_tags: v.pipe(v.number(), v.integer()),
              navigate_to_first_post_after_read: v.boolean(),
              topics_day: v.pipe(v.number(), v.integer()),
              topics_week: v.pipe(v.number(), v.integer()),
              topics_month: v.pipe(v.number(), v.integer()),
              topics_year: v.pipe(v.number(), v.integer()),
              topics_all_time: v.pipe(v.number(), v.integer()),
              is_uncategorized: v.optional(v.boolean()),
              subcategory_ids: v.array(v.any()),
              subcategory_list: v.optional(v.nullable(v.array(v.any()))),
              uploaded_logo: v.nullable(v.string()),
              uploaded_logo_dark: v.nullable(v.string()),
              uploaded_background: v.nullable(v.string()),
              uploaded_background_dark: v.nullable(v.string()),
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
        name: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        style_type: v.optional(v.string()),
        emoji: v.optional(v.string()),
        icon: v.optional(v.string()),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        allow_badges: v.optional(v.boolean()),
        slug: v.optional(v.string()),
        topic_featured_links_allowed: v.optional(v.boolean()),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        form_template_ids: v.optional(v.array(v.any())),
        category_localizations: v.optional(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                  ),
                ),
              ),
              locale: v.pipe(
                v.string(),
                v.description(
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the category in the specified locale.'),
              ),
              description: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The description excerpt of the category in the\nspecified locale.',
                  ),
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        category: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          color: v.string(),
          text_color: v.string(),
          style_type: v.string(),
          emoji: v.nullable(v.string()),
          icon: v.nullable(v.string()),
          slug: v.string(),
          locale: v.optional(v.nullable(v.string())),
          topic_count: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
          position: v.pipe(v.number(), v.integer()),
          description: v.nullable(v.string()),
          description_text: v.nullable(v.string()),
          description_excerpt: v.nullable(v.string()),
          topic_url: v.nullable(v.string()),
          read_restricted: v.boolean(),
          permission: v.nullable(v.pipe(v.number(), v.integer())),
          notification_level: v.pipe(v.number(), v.integer()),
          can_edit: v.boolean(),
          topic_template: v.nullable(v.string()),
          topic_title_placeholder: v.nullable(v.string()),
          form_template_ids: v.optional(v.array(v.any())),
          has_children: v.nullable(v.boolean()),
          subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
          sort_order: v.nullable(v.string()),
          sort_ascending: v.nullable(v.string()),
          show_subcategory_list: v.boolean(),
          num_featured_topics: v.pipe(v.number(), v.integer()),
          default_view: v.nullable(v.string()),
          subcategory_list_style: v.string(),
          default_top_period: v.string(),
          default_list_filter: v.string(),
          minimum_required_tags: v.pipe(v.number(), v.integer()),
          navigate_to_first_post_after_read: v.boolean(),
          custom_fields: v.partial(v.strictObject({})),
          allowed_tags: v.optional(v.array(v.any())),
          allowed_tag_groups: v.optional(v.array(v.any())),
          allow_global_tags: v.optional(v.boolean()),
          required_tag_groups: v.array(
            v.strictObject({ name: v.string(), min_count: v.pipe(v.number(), v.integer()) }),
          ),
          category_setting: v.optional(
            v.partial(
              v.strictObject({
                auto_bump_cooldown_days: v.pipe(v.number(), v.integer()),
                num_auto_bump_daily: v.nullable(v.pipe(v.number(), v.integer())),
                require_reply_approval: v.nullable(v.boolean()),
                require_topic_approval: v.nullable(v.boolean()),
                nested_replies_default: v.nullable(v.boolean()),
                topic_posting_review_mode: v.string(),
                reply_posting_review_mode: v.string(),
              }),
            ),
          ),
          category_localizations: v.optional(v.array(v.any())),
          read_only_banner: v.nullable(v.string()),
          permission_groups: v.optional(
            v.array(v.strictObject({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
          ),
          available_groups: v.array(v.any()),
          auto_close_hours: v.nullable(v.string()),
          auto_close_based_on_last_post: v.boolean(),
          allow_unlimited_owner_edits_on_first_post: v.boolean(),
          default_slow_mode_seconds: v.nullable(v.string()),
          group_permissions: v.array(
            v.strictObject({
              permission_type: v.pipe(v.number(), v.integer()),
              group_name: v.string(),
              group_id: v.pipe(v.number(), v.integer()),
            }),
          ),
          email_in: v.nullable(v.string()),
          email_in_allow_strangers: v.boolean(),
          mailinglist_mirror: v.boolean(),
          all_topics_wiki: v.boolean(),
          can_delete: v.boolean(),
          allow_badges: v.boolean(),
          topic_featured_link_allowed: v.boolean(),
          search_priority: v.pipe(v.number(), v.integer()),
          topic_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
          reply_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
          uploaded_logo: v.nullable(v.string()),
          uploaded_logo_dark: v.nullable(v.string()),
          uploaded_background: v.nullable(v.string()),
          uploaded_background_dark: v.nullable(v.string()),
          category_types: v.optional(v.object({})),
          category_type_settings: v.optional(v.object({})),
          available_category_types: v.optional(
            v.array(
              v.strictObject({
                id: v.string(),
                name: v.string(),
                title: v.string(),
                description: v.string(),
                icon: v.string(),
                svg_icon: v.nullable(v.string()),
                available: v.boolean(),
                visible: v.boolean(),
                configuration_schema: v.object({}),
              }),
            ),
          ),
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
        name: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        style_type: v.optional(v.string()),
        emoji: v.optional(v.string()),
        icon: v.optional(v.string()),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        allow_badges: v.optional(v.boolean()),
        slug: v.optional(v.string()),
        topic_featured_links_allowed: v.optional(v.boolean()),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        form_template_ids: v.optional(v.array(v.any())),
        category_localizations: v.optional(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                  ),
                ),
              ),
              locale: v.pipe(
                v.string(),
                v.description(
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the category in the specified locale.'),
              ),
              description: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The description excerpt of the category in the\nspecified locale.',
                  ),
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        success: v.string(),
        category: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          color: v.string(),
          text_color: v.string(),
          style_type: v.optional(v.string()),
          emoji: v.optional(v.nullable(v.string())),
          icon: v.optional(v.nullable(v.string())),
          slug: v.string(),
          locale: v.optional(v.nullable(v.string())),
          topic_count: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
          position: v.pipe(v.number(), v.integer()),
          description: v.nullable(v.string()),
          description_text: v.nullable(v.string()),
          description_excerpt: v.nullable(v.string()),
          topic_url: v.nullable(v.string()),
          read_restricted: v.boolean(),
          permission: v.nullable(v.pipe(v.number(), v.integer())),
          notification_level: v.pipe(v.number(), v.integer()),
          can_edit: v.boolean(),
          topic_template: v.nullable(v.string()),
          topic_title_placeholder: v.nullable(v.string()),
          form_template_ids: v.array(v.any()),
          has_children: v.nullable(v.boolean()),
          subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
          sort_order: v.nullable(v.string()),
          sort_ascending: v.nullable(v.string()),
          show_subcategory_list: v.boolean(),
          num_featured_topics: v.pipe(v.number(), v.integer()),
          default_view: v.nullable(v.string()),
          subcategory_list_style: v.string(),
          default_top_period: v.string(),
          default_list_filter: v.string(),
          minimum_required_tags: v.pipe(v.number(), v.integer()),
          navigate_to_first_post_after_read: v.boolean(),
          custom_fields: v.partial(v.strictObject({})),
          allowed_tags: v.optional(v.array(v.any())),
          allowed_tag_groups: v.optional(v.array(v.any())),
          allow_global_tags: v.optional(v.boolean()),
          required_tag_groups: v.array(
            v.strictObject({ name: v.string(), min_count: v.pipe(v.number(), v.integer()) }),
          ),
          category_setting: v.optional(
            v.partial(
              v.strictObject({
                auto_bump_cooldown_days: v.pipe(v.number(), v.integer()),
                num_auto_bump_daily: v.nullable(v.pipe(v.number(), v.integer())),
                require_reply_approval: v.nullable(v.boolean()),
                require_topic_approval: v.nullable(v.boolean()),
                nested_replies_default: v.nullable(v.boolean()),
                topic_posting_review_mode: v.string(),
                reply_posting_review_mode: v.string(),
              }),
            ),
          ),
          category_localizations: v.optional(v.array(v.any())),
          read_only_banner: v.nullable(v.string()),
          permission_groups: v.optional(
            v.array(v.strictObject({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
          ),
          available_groups: v.array(v.any()),
          auto_close_hours: v.nullable(v.string()),
          auto_close_based_on_last_post: v.boolean(),
          allow_unlimited_owner_edits_on_first_post: v.boolean(),
          default_slow_mode_seconds: v.nullable(v.string()),
          group_permissions: v.array(
            v.strictObject({
              permission_type: v.pipe(v.number(), v.integer()),
              group_name: v.string(),
              group_id: v.pipe(v.number(), v.integer()),
            }),
          ),
          email_in: v.nullable(v.string()),
          email_in_allow_strangers: v.boolean(),
          mailinglist_mirror: v.boolean(),
          all_topics_wiki: v.boolean(),
          can_delete: v.boolean(),
          allow_badges: v.boolean(),
          topic_featured_link_allowed: v.boolean(),
          search_priority: v.pipe(v.number(), v.integer()),
          topic_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
          reply_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
          uploaded_logo: v.nullable(v.string()),
          uploaded_logo_dark: v.nullable(v.string()),
          uploaded_background: v.nullable(v.string()),
          uploaded_background_dark: v.nullable(v.string()),
          category_types: v.optional(v.object({})),
          category_type_settings: v.optional(v.object({})),
          available_category_types: v.optional(
            v.array(
              v.strictObject({
                id: v.string(),
                name: v.string(),
                title: v.string(),
                description: v.string(),
                icon: v.string(),
                svg_icon: v.nullable(v.string()),
                available: v.boolean(),
                visible: v.boolean(),
                configuration_schema: v.object({}),
              }),
            ),
          ),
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
        users: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              username: v.string(),
              name: v.string(),
              avatar_template: v.string(),
            }),
          ),
        ),
        primary_groups: v.optional(v.array(v.any())),
        topic_list: v.strictObject({
          filter: v.optional(v.string()),
          can_create_topic: v.boolean(),
          per_page: v.pipe(v.number(), v.integer()),
          top_tags: v.optional(
            v.array(
              v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
            ),
          ),
          topics: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              title: v.string(),
              fancy_title: v.string(),
              slug: v.string(),
              posts_count: v.pipe(v.number(), v.integer()),
              reply_count: v.pipe(v.number(), v.integer()),
              highest_post_number: v.pipe(v.number(), v.integer()),
              image_url: v.nullable(v.string()),
              created_at: v.string(),
              last_posted_at: v.string(),
              bumped: v.boolean(),
              bumped_at: v.string(),
              archetype: v.string(),
              unseen: v.boolean(),
              pinned: v.boolean(),
              unpinned: v.nullable(v.string()),
              excerpt: v.string(),
              visible: v.boolean(),
              closed: v.boolean(),
              archived: v.boolean(),
              bookmarked: v.nullable(v.string()),
              liked: v.nullable(v.string()),
              views: v.pipe(v.number(), v.integer()),
              like_count: v.pipe(v.number(), v.integer()),
              has_summary: v.boolean(),
              last_poster_username: v.string(),
              category_id: v.pipe(v.number(), v.integer()),
              pinned_globally: v.boolean(),
              featured_link: v.nullable(v.string()),
              posters: v.array(
                v.strictObject({
                  extras: v.string(),
                  description: v.string(),
                  user_id: v.pipe(v.number(), v.integer()),
                  primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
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
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          color: v.string(),
          text_color: v.string(),
          style_type: v.string(),
          emoji: v.nullable(v.string()),
          icon: v.nullable(v.string()),
          slug: v.string(),
          locale: v.optional(v.nullable(v.string())),
          topic_count: v.pipe(v.number(), v.integer()),
          post_count: v.pipe(v.number(), v.integer()),
          position: v.pipe(v.number(), v.integer()),
          description: v.nullable(v.string()),
          description_text: v.nullable(v.string()),
          description_excerpt: v.nullable(v.string()),
          topic_url: v.nullable(v.string()),
          read_restricted: v.boolean(),
          permission: v.nullable(v.pipe(v.number(), v.integer())),
          notification_level: v.pipe(v.number(), v.integer()),
          can_edit: v.boolean(),
          topic_template: v.nullable(v.string()),
          topic_title_placeholder: v.nullable(v.string()),
          form_template_ids: v.optional(v.array(v.any())),
          has_children: v.nullable(v.boolean()),
          subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
          sort_order: v.nullable(v.string()),
          sort_ascending: v.nullable(v.string()),
          show_subcategory_list: v.boolean(),
          num_featured_topics: v.pipe(v.number(), v.integer()),
          default_view: v.nullable(v.string()),
          subcategory_list_style: v.string(),
          default_top_period: v.string(),
          default_list_filter: v.string(),
          minimum_required_tags: v.pipe(v.number(), v.integer()),
          navigate_to_first_post_after_read: v.boolean(),
          custom_fields: v.partial(v.strictObject({})),
          allowed_tags: v.optional(v.array(v.any())),
          allowed_tag_groups: v.optional(v.array(v.any())),
          allow_global_tags: v.optional(v.boolean()),
          required_tag_groups: v.array(
            v.strictObject({ name: v.string(), min_count: v.pipe(v.number(), v.integer()) }),
          ),
          category_setting: v.optional(
            v.partial(
              v.strictObject({
                auto_bump_cooldown_days: v.pipe(v.number(), v.integer()),
                num_auto_bump_daily: v.nullable(v.pipe(v.number(), v.integer())),
                require_reply_approval: v.nullable(v.boolean()),
                require_topic_approval: v.nullable(v.boolean()),
                nested_replies_default: v.nullable(v.boolean()),
                topic_posting_review_mode: v.string(),
                reply_posting_review_mode: v.string(),
              }),
            ),
          ),
          category_localizations: v.optional(v.array(v.any())),
          read_only_banner: v.nullable(v.string()),
          permission_groups: v.optional(
            v.array(v.strictObject({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
          ),
          available_groups: v.array(v.any()),
          auto_close_hours: v.nullable(v.string()),
          auto_close_based_on_last_post: v.boolean(),
          allow_unlimited_owner_edits_on_first_post: v.boolean(),
          default_slow_mode_seconds: v.nullable(v.string()),
          group_permissions: v.array(
            v.strictObject({
              permission_type: v.pipe(v.number(), v.integer()),
              group_name: v.string(),
              group_id: v.pipe(v.number(), v.integer()),
            }),
          ),
          email_in: v.nullable(v.string()),
          email_in_allow_strangers: v.boolean(),
          mailinglist_mirror: v.boolean(),
          all_topics_wiki: v.boolean(),
          can_delete: v.boolean(),
          allow_badges: v.boolean(),
          topic_featured_link_allowed: v.boolean(),
          search_priority: v.pipe(v.number(), v.integer()),
          topic_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
          reply_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
          uploaded_logo: v.nullable(v.string()),
          uploaded_logo_dark: v.nullable(v.string()),
          uploaded_background: v.nullable(v.string()),
          uploaded_background_dark: v.nullable(v.string()),
          category_types: v.optional(v.object({})),
          category_type_settings: v.optional(v.object({})),
          available_category_types: v.optional(
            v.array(
              v.strictObject({
                id: v.string(),
                name: v.string(),
                title: v.string(),
                description: v.string(),
                icon: v.string(),
                svg_icon: v.nullable(v.string()),
                available: v.boolean(),
                visible: v.boolean(),
                configuration_schema: v.object({}),
              }),
            ),
          ),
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
  getGroupsNameJson: oc
    .route({
      method: 'GET',
      path: '/groups/{name}.json',
      tags: ['Groups'],
      summary: 'Get a group',
      successDescription: 'success response',
    })
    .input(v.object({ name: v.string() }))
    .output(
      v.strictObject({
        group: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          automatic: v.boolean(),
          name: v.string(),
          user_count: v.optional(v.pipe(v.number(), v.integer())),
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
          is_group_user: v.boolean(),
          members_visibility_level: v.pipe(v.number(), v.integer()),
          can_see_members: v.boolean(),
          can_admin_group: v.boolean(),
          can_edit_group: v.optional(v.boolean()),
          publish_read_state: v.boolean(),
          is_group_owner_display: v.boolean(),
          mentionable: v.boolean(),
          messageable: v.boolean(),
          automatic_membership_email_domains: v.nullable(v.string()),
          smtp_updated_at: v.optional(v.nullable(v.string())),
          smtp_updated_by: v.optional(v.nullable(v.object({}))),
          smtp_enabled: v.optional(v.boolean()),
          smtp_server: v.nullable(v.string()),
          smtp_port: v.nullable(v.string()),
          smtp_ssl_mode: v.nullable(v.pipe(v.number(), v.integer())),
          email_username: v.nullable(v.string()),
          email_from_alias: v.optional(v.nullable(v.string())),
          email_password: v.nullable(v.string()),
          message_count: v.pipe(v.number(), v.integer()),
          allow_unknown_sender_topic_replies: v.boolean(),
          associated_group_ids: v.optional(v.array(v.any())),
          watching_category_ids: v.array(v.any()),
          tracking_category_ids: v.array(v.any()),
          watching_first_post_category_ids: v.array(v.any()),
          regular_category_ids: v.array(v.any()),
          muted_category_ids: v.array(v.any()),
          watching_tags: v.optional(v.array(v.any())),
          watching_first_post_tags: v.optional(v.array(v.any())),
          tracking_tags: v.optional(v.array(v.any())),
          regular_tags: v.optional(v.array(v.any())),
          muted_tags: v.optional(v.array(v.any())),
        }),
        extras: v.strictObject({ visible_group_names: v.array(v.any()) }),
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
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  getGroupsByIdIdJson: oc
    .route({
      method: 'GET',
      path: '/groups/by-id/{id}.json',
      tags: ['Groups'],
      summary: 'Get a group by id',
      successDescription: 'success response (by id)',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.strictObject({
        group: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          automatic: v.boolean(),
          name: v.string(),
          user_count: v.optional(v.pipe(v.number(), v.integer())),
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
          is_group_user: v.boolean(),
          members_visibility_level: v.pipe(v.number(), v.integer()),
          can_see_members: v.boolean(),
          can_admin_group: v.boolean(),
          can_edit_group: v.optional(v.boolean()),
          publish_read_state: v.boolean(),
          is_group_owner_display: v.boolean(),
          mentionable: v.boolean(),
          messageable: v.boolean(),
          automatic_membership_email_domains: v.nullable(v.string()),
          smtp_updated_at: v.optional(v.nullable(v.string())),
          smtp_updated_by: v.optional(v.nullable(v.object({}))),
          smtp_enabled: v.optional(v.boolean()),
          smtp_server: v.nullable(v.string()),
          smtp_port: v.nullable(v.string()),
          smtp_ssl_mode: v.nullable(v.pipe(v.number(), v.integer())),
          email_username: v.nullable(v.string()),
          email_from_alias: v.optional(v.nullable(v.string())),
          email_password: v.nullable(v.string()),
          message_count: v.pipe(v.number(), v.integer()),
          allow_unknown_sender_topic_replies: v.boolean(),
          associated_group_ids: v.optional(v.array(v.any())),
          watching_category_ids: v.array(v.any()),
          tracking_category_ids: v.array(v.any()),
          watching_first_post_category_ids: v.array(v.any()),
          regular_category_ids: v.array(v.any()),
          muted_category_ids: v.array(v.any()),
          watching_tags: v.optional(v.array(v.any())),
          watching_first_post_tags: v.optional(v.array(v.any())),
          tracking_tags: v.optional(v.array(v.any())),
          regular_tags: v.optional(v.array(v.any())),
          muted_tags: v.optional(v.array(v.any())),
        }),
        extras: v.strictObject({ visible_group_names: v.array(v.any()) }),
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
    .input(v.object({ name: v.string() }))
    .output(
      v.strictObject({
        members: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            username: v.string(),
            name: v.nullable(v.string()),
            avatar_template: v.string(),
            title: v.nullable(v.string()),
            last_posted_at: v.string(),
            last_seen_at: v.string(),
            added_at: v.string(),
            timezone: v.string(),
          }),
        ),
        owners: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            username: v.string(),
            name: v.nullable(v.string()),
            avatar_template: v.string(),
            title: v.nullable(v.string()),
            last_posted_at: v.string(),
            last_seen_at: v.string(),
            added_at: v.string(),
            timezone: v.string(),
          }),
        ),
        meta: v.strictObject({
          total: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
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
        success: v.string(),
        usernames: v.array(v.any()),
        emails: v.array(v.any()),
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
        success: v.string(),
        usernames: v.array(v.any()),
        skipped_usernames: v.array(v.any()),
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
        groups: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            automatic: v.boolean(),
            name: v.string(),
            display_name: v.string(),
            user_count: v.optional(v.pipe(v.number(), v.integer())),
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
            is_group_user: v.optional(v.boolean()),
            is_group_owner: v.optional(v.boolean()),
            members_visibility_level: v.pipe(v.number(), v.integer()),
            can_see_members: v.boolean(),
            can_admin_group: v.boolean(),
            can_edit_group: v.optional(v.boolean()),
            publish_read_state: v.boolean(),
          }),
        ),
        extras: v.strictObject({ type_filters: v.array(v.any()) }),
        total_rows_groups: v.pipe(v.number(), v.integer()),
        load_more_groups: v.string(),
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
      v.strictObject({
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('required for email invites only'),
            v.metadata({ examples: ['not-a-user-yet@example.com'] }),
          ),
        ),
        skip_email: v.optional(v.boolean(), false),
        custom_message: v.optional(
          v.pipe(v.string(), v.description('optional, for email invites')),
        ),
        max_redemptions_allowed: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('optional, for link invites'),
          v.metadata({ examples: [5] }),
        ),
        topic_id: v.optional(v.pipe(v.number(), v.integer())),
        group_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            ),
            v.metadata({ examples: ['42,43'] }),
          ),
        ),
        group_names: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            ),
            v.metadata({ examples: ['foo,bar'] }),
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
      }),
    )
    .output(
      v.strictObject({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
        invite_key: v.string(),
        link: v.pipe(
          v.string(),
          v.metadata({ examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'] }),
        ),
        description: v.nullable(v.string()),
        email: v.pipe(v.string(), v.metadata({ examples: ['not-a-user-yet@example.com'] })),
        domain: v.nullable(v.string()),
        emailed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        can_delete_invite: v.boolean(),
        custom_message: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Hello world!'] })),
        created_at: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] })),
        updated_at: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] })),
        expires_at: v.pipe(v.string(), v.metadata({ examples: ['2021-02-01T12:00:00.000Z'] })),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        grants_admin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        grants_moderator: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        topics: v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
        groups: v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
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
      v.object({
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
            ),
            v.metadata({
              examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
            }),
          ),
        ),
        skip_email: v.optional(v.boolean(), false),
        custom_message: v.optional(
          v.pipe(v.string(), v.description('optional, for email invites')),
        ),
        max_redemptions_allowed: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('optional, for link invites'),
          v.metadata({ examples: [5] }),
        ),
        topic_id: v.optional(v.pipe(v.number(), v.integer())),
        group_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            ),
            v.metadata({ examples: ['42,43'] }),
          ),
        ),
        group_names: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            ),
            v.metadata({ examples: ['foo,bar'] }),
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
      }),
    )
    .output(
      v.partial(
        v.object({
          num_successfully_created_invitations: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [42] }),
          ),
          num_failed_invitations: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [42] }),
          ),
          failed_invitations: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
          successful_invitations: v.pipe(
            v.array(v.any()),
            v.metadata({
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
            }),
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
          notifications: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                user_id: v.pipe(v.number(), v.integer()),
                notification_type: v.pipe(v.number(), v.integer()),
                read: v.boolean(),
                created_at: v.string(),
                post_number: v.nullable(v.pipe(v.number(), v.integer())),
                topic_id: v.nullable(v.pipe(v.number(), v.integer())),
                slug: v.nullable(v.string()),
                data: v.partial(
                  v.object({
                    badge_id: v.pipe(v.number(), v.integer()),
                    badge_name: v.string(),
                    badge_slug: v.string(),
                    badge_title: v.boolean(),
                    username: v.string(),
                  }),
                ),
              }),
            ),
          ),
          total_rows_notifications: v.pipe(v.number(), v.integer()),
          seen_notification_id: v.pipe(v.number(), v.integer()),
          load_more_notifications: v.string(),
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
  getPostsJson: oc
    .route({
      method: 'GET',
      path: '/posts.json',
      tags: ['Posts'],
      summary: 'List latest posts across topics',
      successDescription: 'latest posts',
    })
    .input(
      v.object({
        before: v.optional(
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
        latest_posts: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.nullable(v.string()),
            username: v.string(),
            avatar_template: v.string(),
            created_at: v.string(),
            cooked: v.string(),
            post_number: v.pipe(v.number(), v.integer()),
            post_type: v.pipe(v.number(), v.integer()),
            posts_count: v.pipe(v.number(), v.integer()),
            updated_at: v.string(),
            reply_count: v.pipe(v.number(), v.integer()),
            reply_to_post_number: v.nullable(v.string()),
            quote_count: v.pipe(v.number(), v.integer()),
            incoming_link_count: v.pipe(v.number(), v.integer()),
            reads: v.pipe(v.number(), v.integer()),
            readers_count: v.pipe(v.number(), v.integer()),
            score: v.number(),
            yours: v.boolean(),
            topic_id: v.pipe(v.number(), v.integer()),
            topic_slug: v.string(),
            topic_title: v.string(),
            topic_html_title: v.string(),
            category_id: v.pipe(v.number(), v.integer()),
            display_username: v.nullable(v.string()),
            primary_group_name: v.nullable(v.string()),
            flair_name: v.nullable(v.string()),
            flair_url: v.nullable(v.string()),
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            flair_group_id: v.nullable(v.string()),
            badges_granted: v.array(v.any()),
            version: v.pipe(v.number(), v.integer()),
            can_edit: v.boolean(),
            can_delete: v.boolean(),
            can_recover: v.boolean(),
            can_see_hidden_post: v.boolean(),
            can_wiki: v.boolean(),
            user_title: v.nullable(v.string()),
            bookmarked: v.boolean(),
            raw: v.string(),
            actions_summary: v.array(
              v.strictObject({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
            ),
            moderator: v.boolean(),
            admin: v.boolean(),
            staff: v.boolean(),
            user_id: v.pipe(v.number(), v.integer()),
            hidden: v.boolean(),
            trust_level: v.pipe(v.number(), v.integer()),
            deleted_at: v.nullable(v.string()),
            user_deleted: v.boolean(),
            edit_reason: v.nullable(v.string()),
            can_view_edit_history: v.boolean(),
            wiki: v.boolean(),
            excerpt: v.string(),
            truncated: v.boolean(),
            reviewable_id: v.nullable(v.string()),
            reviewable_score_count: v.pipe(v.number(), v.integer()),
            reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
            post_url: v.string(),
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
      v.strictObject({
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if creating a new topic or new private message.'),
          ),
        ),
        raw: v.string(),
        topic_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Required if creating a new post.'),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional if creating a new topic, and ignored if creating\na new post.'),
          ),
        ),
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
        archetype: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for new private message.'),
            v.metadata({ examples: ['private_message'] }),
          ),
        ),
        created_at: v.optional(v.string()),
        reply_to_post_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional, the post number to reply to inside a topic.'),
          ),
        ),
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
        auto_track: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        name: v.nullable(v.string()),
        username: v.string(),
        avatar_template: v.string(),
        created_at: v.string(),
        raw: v.optional(v.string()),
        cooked: v.string(),
        post_number: v.pipe(v.number(), v.integer()),
        post_type: v.pipe(v.number(), v.integer()),
        posts_count: v.pipe(v.number(), v.integer()),
        updated_at: v.string(),
        reply_count: v.pipe(v.number(), v.integer()),
        reply_to_post_number: v.nullable(v.string()),
        quote_count: v.pipe(v.number(), v.integer()),
        incoming_link_count: v.pipe(v.number(), v.integer()),
        reads: v.pipe(v.number(), v.integer()),
        readers_count: v.pipe(v.number(), v.integer()),
        score: v.number(),
        yours: v.boolean(),
        topic_id: v.pipe(v.number(), v.integer()),
        topic_slug: v.string(),
        display_username: v.nullable(v.string()),
        primary_group_name: v.nullable(v.string()),
        flair_name: v.nullable(v.string()),
        flair_url: v.nullable(v.string()),
        flair_bg_color: v.nullable(v.string()),
        flair_color: v.nullable(v.string()),
        flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        badges_granted: v.optional(v.array(v.any())),
        version: v.pipe(v.number(), v.integer()),
        can_edit: v.boolean(),
        can_delete: v.boolean(),
        can_recover: v.boolean(),
        can_see_hidden_post: v.optional(v.boolean()),
        can_wiki: v.boolean(),
        user_title: v.nullable(v.string()),
        bookmarked: v.boolean(),
        actions_summary: v.array(
          v.strictObject({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
        ),
        moderator: v.boolean(),
        admin: v.boolean(),
        staff: v.boolean(),
        user_id: v.pipe(v.number(), v.integer()),
        draft_sequence: v.pipe(v.number(), v.integer()),
        hidden: v.boolean(),
        trust_level: v.pipe(v.number(), v.integer()),
        deleted_at: v.nullable(v.string()),
        user_deleted: v.boolean(),
        edit_reason: v.nullable(v.string()),
        can_view_edit_history: v.boolean(),
        wiki: v.boolean(),
        reviewable_id: v.nullable(v.pipe(v.number(), v.integer())),
        reviewable_score_count: v.pipe(v.number(), v.integer()),
        reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
        post_url: v.string(),
        post_localizations: v.optional(v.array(v.any())),
        mentioned_users: v.optional(v.array(v.any())),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.looseObject({
        id: v.pipe(v.number(), v.integer()),
        username: v.string(),
        avatar_template: v.string(),
        created_at: v.string(),
        cooked: v.string(),
        post_number: v.pipe(v.number(), v.integer()),
        post_type: v.pipe(v.number(), v.integer()),
        posts_count: v.pipe(v.number(), v.integer()),
        updated_at: v.string(),
        reply_count: v.pipe(v.number(), v.integer()),
        reply_to_post_number: v.nullable(v.string()),
        quote_count: v.pipe(v.number(), v.integer()),
        incoming_link_count: v.pipe(v.number(), v.integer()),
        reads: v.pipe(v.number(), v.integer()),
        readers_count: v.pipe(v.number(), v.integer()),
        score: v.number(),
        yours: v.boolean(),
        topic_id: v.pipe(v.number(), v.integer()),
        topic_slug: v.string(),
        primary_group_name: v.nullable(v.string()),
        flair_name: v.nullable(v.string()),
        flair_url: v.nullable(v.string()),
        flair_bg_color: v.nullable(v.string()),
        flair_color: v.nullable(v.string()),
        flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        version: v.pipe(v.number(), v.integer()),
        can_edit: v.boolean(),
        can_delete: v.boolean(),
        can_recover: v.boolean(),
        can_see_hidden_post: v.optional(v.boolean()),
        can_wiki: v.boolean(),
        user_title: v.nullable(v.string()),
        bookmarked: v.boolean(),
        raw: v.string(),
        actions_summary: v.array(
          v.strictObject({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('`2`: like, `3`, `4`, `6`, `7`, `8`: flag'),
            ),
            count: v.optional(v.pipe(v.number(), v.integer())),
            acted: v.optional(v.boolean()),
            can_undo: v.optional(v.boolean()),
            can_act: v.optional(v.boolean()),
          }),
        ),
        moderator: v.boolean(),
        admin: v.boolean(),
        staff: v.boolean(),
        user_id: v.pipe(v.number(), v.integer()),
        hidden: v.boolean(),
        trust_level: v.pipe(v.number(), v.integer()),
        deleted_at: v.nullable(v.string()),
        user_deleted: v.boolean(),
        edit_reason: v.nullable(v.string()),
        can_view_edit_history: v.boolean(),
        wiki: v.boolean(),
        reviewable_id: v.nullable(v.pipe(v.number(), v.integer())),
        reviewable_score_count: v.pipe(v.number(), v.integer()),
        reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
        post_url: v.string(),
        mentioned_users: v.optional(v.array(v.any())),
        name: v.optional(v.nullable(v.string())),
        display_username: v.optional(v.nullable(v.string())),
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
      v.object({
        id: v.string(),
        post: v.optional(v.strictObject({ raw: v.string(), edit_reason: v.optional(v.string()) })),
        bypass_bump: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        post: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          avatar_template: v.string(),
          created_at: v.string(),
          cooked: v.string(),
          post_number: v.pipe(v.number(), v.integer()),
          post_type: v.pipe(v.number(), v.integer()),
          posts_count: v.pipe(v.number(), v.integer()),
          updated_at: v.string(),
          reply_count: v.pipe(v.number(), v.integer()),
          reply_to_post_number: v.nullable(v.string()),
          quote_count: v.pipe(v.number(), v.integer()),
          incoming_link_count: v.pipe(v.number(), v.integer()),
          reads: v.pipe(v.number(), v.integer()),
          readers_count: v.pipe(v.number(), v.integer()),
          score: v.number(),
          yours: v.boolean(),
          topic_id: v.pipe(v.number(), v.integer()),
          topic_slug: v.string(),
          primary_group_name: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          badges_granted: v.optional(v.array(v.any())),
          version: v.pipe(v.number(), v.integer()),
          can_edit: v.boolean(),
          can_delete: v.boolean(),
          can_recover: v.boolean(),
          can_see_hidden_post: v.optional(v.boolean()),
          can_wiki: v.boolean(),
          user_title: v.nullable(v.string()),
          bookmarked: v.boolean(),
          raw: v.string(),
          actions_summary: v.array(
            v.strictObject({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
          ),
          moderator: v.boolean(),
          admin: v.boolean(),
          staff: v.boolean(),
          user_id: v.pipe(v.number(), v.integer()),
          draft_sequence: v.pipe(v.number(), v.integer()),
          hidden: v.boolean(),
          trust_level: v.pipe(v.number(), v.integer()),
          deleted_at: v.nullable(v.string()),
          user_deleted: v.boolean(),
          edit_reason: v.nullable(v.string()),
          can_view_edit_history: v.boolean(),
          wiki: v.boolean(),
          reviewable_id: v.nullable(v.pipe(v.number(), v.integer())),
          reviewable_score_count: v.pipe(v.number(), v.integer()),
          reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
          post_url: v.string(),
          post_localizations: v.optional(v.array(v.any())),
          mentioned_users: v.optional(v.array(v.any())),
          name: v.optional(v.nullable(v.string())),
          display_username: v.optional(v.nullable(v.string())),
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
            id: v.pipe(v.number(), v.integer()),
            name: v.nullable(v.string()),
            username: v.string(),
            avatar_template: v.string(),
            created_at: v.string(),
            cooked: v.string(),
            post_number: v.pipe(v.number(), v.integer()),
            post_type: v.pipe(v.number(), v.integer()),
            posts_count: v.pipe(v.number(), v.integer()),
            updated_at: v.string(),
            reply_count: v.pipe(v.number(), v.integer()),
            reply_to_post_number: v.pipe(v.number(), v.integer()),
            quote_count: v.pipe(v.number(), v.integer()),
            incoming_link_count: v.pipe(v.number(), v.integer()),
            reads: v.pipe(v.number(), v.integer()),
            readers_count: v.pipe(v.number(), v.integer()),
            score: v.number(),
            yours: v.boolean(),
            topic_id: v.pipe(v.number(), v.integer()),
            topic_slug: v.string(),
            display_username: v.nullable(v.string()),
            primary_group_name: v.nullable(v.string()),
            flair_name: v.nullable(v.string()),
            flair_url: v.nullable(v.string()),
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            version: v.pipe(v.number(), v.integer()),
            can_edit: v.boolean(),
            can_delete: v.boolean(),
            can_recover: v.boolean(),
            can_see_hidden_post: v.boolean(),
            can_wiki: v.boolean(),
            user_title: v.nullable(v.string()),
            reply_to_user: v.strictObject({
              id: v.optional(v.pipe(v.number(), v.integer())),
              username: v.string(),
              name: v.optional(v.string()),
              avatar_template: v.string(),
            }),
            bookmarked: v.boolean(),
            actions_summary: v.array(
              v.strictObject({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
            ),
            moderator: v.boolean(),
            admin: v.boolean(),
            staff: v.boolean(),
            user_id: v.pipe(v.number(), v.integer()),
            hidden: v.boolean(),
            trust_level: v.pipe(v.number(), v.integer()),
            deleted_at: v.nullable(v.string()),
            user_deleted: v.boolean(),
            edit_reason: v.nullable(v.string()),
            can_view_edit_history: v.boolean(),
            wiki: v.boolean(),
            reviewable_id: v.nullable(v.pipe(v.number(), v.integer())),
            reviewable_score_count: v.pipe(v.number(), v.integer()),
            reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
            post_url: v.string(),
          }),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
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
      v.object({
        id: v.string(),
        locked: v.pipe(v.string(), v.description('Whether to lock the post (true/false)')),
      }),
    )
    .output(v.object({ locked: v.pipe(v.boolean(), v.description('Whether the post is locked')) })),
  postPostActionsJson: oc
    .route({
      method: 'POST',
      path: '/post_actions.json',
      tags: ['Posts'],
      summary: 'Like a post and other actions',
      successDescription: 'post updated',
    })
    .input(
      v.strictObject({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the post to perform the action on'),
        ),
        post_action_type_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the post action type (e.g., 2 for like)'),
        ),
        flag_topic: v.optional(
          v.pipe(v.boolean(), v.description('Whether to flag the entire topic')),
        ),
      }),
    )
    .output(
      v.looseObject({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the post')),
        name: v.pipe(v.string(), v.description('The name of the post author')),
        username: v.pipe(v.string(), v.description('The username of the post author')),
        avatar_template: v.pipe(v.string(), v.description("Template for the author's avatar URL")),
        created_at: v.pipe(v.string(), v.description('When the post was created')),
        cooked: v.pipe(v.string(), v.description('The HTML content of the post')),
        post_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The post number within the topic'),
        ),
        post_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('The type of post')),
        posts_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total posts count for the user'),
        ),
        updated_at: v.pipe(v.string(), v.description('When the post was last updated')),
        reply_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of replies to this post'),
        ),
        reply_to_post_number: v.pipe(
          v.nullable(v.string()),
          v.description('Post number this post is replying to'),
        ),
        quote_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of times this post has been quoted'),
        ),
        incoming_link_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of incoming links to this post'),
        ),
        reads: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of reads')),
        readers_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of readers')),
        score: v.pipe(v.number(), v.description('Post score')),
        yours: v.pipe(v.boolean(), v.description('Whether this post belongs to the current user')),
        topic_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the topic this post belongs to'),
        ),
        topic_slug: v.pipe(v.string(), v.description('Slug of the topic this post belongs to')),
        display_username: v.pipe(v.string(), v.description('Display username of the post author')),
        primary_group_name: v.pipe(
          v.nullable(v.string()),
          v.description('Primary group name of the author'),
        ),
        flair_name: v.pipe(v.nullable(v.string()), v.description('Flair name of the author')),
        flair_url: v.pipe(v.nullable(v.string()), v.description('Flair URL of the author')),
        flair_bg_color: v.pipe(
          v.nullable(v.string()),
          v.description('Flair background color of the author'),
        ),
        flair_color: v.pipe(v.nullable(v.string()), v.description('Flair color of the author')),
        flair_group_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Flair group ID of the author'),
        ),
        badges_granted: v.pipe(v.array(v.any()), v.description('Badges granted to the user')),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Version number of the post'),
        ),
        can_edit: v.pipe(v.boolean(), v.description('Whether the current user can edit this post')),
        can_delete: v.pipe(
          v.boolean(),
          v.description('Whether the current user can delete this post'),
        ),
        can_recover: v.pipe(
          v.boolean(),
          v.description('Whether the current user can recover this post'),
        ),
        can_see_hidden_post: v.pipe(
          v.boolean(),
          v.description('Whether the current user can see hidden posts'),
        ),
        can_wiki: v.pipe(v.boolean(), v.description('Whether the current user can wiki this post')),
        user_title: v.pipe(v.nullable(v.string()), v.description('Title of the post author')),
        bookmarked: v.pipe(
          v.boolean(),
          v.description('Whether the post is bookmarked by the current user'),
        ),
        actions_summary: v.pipe(
          v.array(
            v.partial(
              v.looseObject({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the action type (e.g., 2 for like)'),
                ),
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of times this action has been performed'),
                ),
                acted: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user has performed this\naction'),
                ),
                can_undo: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can undo this action'),
                ),
                can_act: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can perform this action'),
                ),
              }),
            ),
          ),
          v.description('Summary of actions performed on this post'),
        ),
        moderator: v.pipe(v.boolean(), v.description('Whether the post author is a moderator')),
        admin: v.pipe(v.boolean(), v.description('Whether the post author is an admin')),
        staff: v.pipe(v.boolean(), v.description('Whether the post author is staff')),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the post author')),
        hidden: v.pipe(v.boolean(), v.description('Whether the post is hidden')),
        trust_level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Trust level of the post author'),
        ),
        deleted_at: v.pipe(v.nullable(v.string()), v.description('When the post was deleted')),
        user_deleted: v.pipe(
          v.boolean(),
          v.description('Whether the post was deleted by the user'),
        ),
        edit_reason: v.pipe(v.nullable(v.string()), v.description('Reason for the last edit')),
        can_view_edit_history: v.pipe(
          v.boolean(),
          v.description('Whether the current user can view edit history'),
        ),
        wiki: v.pipe(v.boolean(), v.description('Whether this is a wiki post')),
        reviewable_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('ID of the reviewable if this post is under review'),
        ),
        reviewable_score_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of reviewable scores'),
        ),
        reviewable_score_pending_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of pending reviewable scores'),
        ),
        post_url: v.pipe(v.string(), v.description('URL of the post')),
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
    .input(v.object({ username: v.string() }))
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.string(),
                avatar_template: v.string(),
              }),
            ),
          ),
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
                    id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                    fancy_title: v.string(),
                    slug: v.string(),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    created_at: v.string(),
                    last_posted_at: v.string(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    archetype: v.string(),
                    unseen: v.boolean(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    unpinned: v.nullable(v.string()),
                    visible: v.boolean(),
                    closed: v.boolean(),
                    archived: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    bookmarked: v.boolean(),
                    liked: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    has_summary: v.boolean(),
                    last_poster_username: v.string(),
                    category_id: v.nullable(v.string()),
                    pinned_globally: v.boolean(),
                    featured_link: v.nullable(v.string()),
                    allowed_user_count: v.pipe(v.number(), v.integer()),
                    posters: v.array(
                      v.partial(
                        v.object({
                          extras: v.string(),
                          description: v.string(),
                          user_id: v.pipe(v.number(), v.integer()),
                          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                        }),
                      ),
                    ),
                    participants: v.array(
                      v.partial(
                        v.object({
                          extras: v.string(),
                          description: v.nullable(v.string()),
                          user_id: v.pipe(v.number(), v.integer()),
                          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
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
          users: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.nullable(v.string()),
                avatar_template: v.string(),
              }),
            ),
          ),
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
                    id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                    fancy_title: v.string(),
                    slug: v.string(),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    created_at: v.string(),
                    last_posted_at: v.string(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    archetype: v.string(),
                    unseen: v.boolean(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    unpinned: v.nullable(v.string()),
                    visible: v.boolean(),
                    closed: v.boolean(),
                    archived: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    bookmarked: v.boolean(),
                    liked: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    has_summary: v.boolean(),
                    last_poster_username: v.string(),
                    category_id: v.nullable(v.string()),
                    pinned_globally: v.boolean(),
                    featured_link: v.nullable(v.string()),
                    allowed_user_count: v.pipe(v.number(), v.integer()),
                    posters: v.array(
                      v.partial(
                        v.object({
                          extras: v.string(),
                          description: v.string(),
                          user_id: v.pipe(v.number(), v.integer()),
                          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                        }),
                      ),
                    ),
                    participants: v.array(v.any()),
                  }),
                ),
              ),
            }),
          ),
        }),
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
        posts: v.array(v.any()),
        users: v.array(v.any()),
        categories: v.array(v.any()),
        tags: v.array(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
        ),
        groups: v.array(v.any()),
        grouped_search_result: v.strictObject({
          more_posts: v.nullable(v.string()),
          more_users: v.nullable(v.string()),
          more_categories: v.nullable(v.string()),
          term: v.string(),
          search_log_id: v.pipe(v.number(), v.integer()),
          more_full_page_results: v.nullable(v.string()),
          can_create_topic: v.boolean(),
          error: v.nullable(v.string()),
          extra: v.optional(v.partial(v.object({ categories: v.nullable(v.array(v.any())) }))),
          post_ids: v.array(v.any()),
          user_ids: v.array(v.any()),
          category_ids: v.array(v.any()),
          tag_ids: v.array(v.any()),
          group_ids: v.array(v.any()),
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
      v.strictObject({
        tos_url: v.optional(v.string()),
        privacy_policy_url: v.optional(v.string()),
        default_archetype: v.string(),
        notification_types: v.strictObject({
          mentioned: v.pipe(v.number(), v.integer()),
          replied: v.pipe(v.number(), v.integer()),
          quoted: v.pipe(v.number(), v.integer()),
          edited: v.pipe(v.number(), v.integer()),
          liked: v.pipe(v.number(), v.integer()),
          private_message: v.pipe(v.number(), v.integer()),
          invited_to_private_message: v.pipe(v.number(), v.integer()),
          invitee_accepted: v.pipe(v.number(), v.integer()),
          posted: v.pipe(v.number(), v.integer()),
          watching_category_or_tag: v.pipe(v.number(), v.integer()),
          new_features: v.optional(v.pipe(v.number(), v.integer())),
          admin_problems: v.optional(v.pipe(v.number(), v.integer())),
          moved_post: v.pipe(v.number(), v.integer()),
          linked: v.pipe(v.number(), v.integer()),
          granted_badge: v.pipe(v.number(), v.integer()),
          invited_to_topic: v.pipe(v.number(), v.integer()),
          custom: v.pipe(v.number(), v.integer()),
          group_mentioned: v.pipe(v.number(), v.integer()),
          group_message_summary: v.pipe(v.number(), v.integer()),
          watching_first_post: v.pipe(v.number(), v.integer()),
          topic_reminder: v.pipe(v.number(), v.integer()),
          liked_consolidated: v.pipe(v.number(), v.integer()),
          linked_consolidated: v.pipe(v.number(), v.integer()),
          post_approved: v.pipe(v.number(), v.integer()),
          code_review_commit_approved: v.pipe(v.number(), v.integer()),
          membership_request_accepted: v.pipe(v.number(), v.integer()),
          membership_request_consolidated: v.pipe(v.number(), v.integer()),
          bookmark_reminder: v.pipe(v.number(), v.integer()),
          reaction: v.pipe(v.number(), v.integer()),
          votes_released: v.pipe(v.number(), v.integer()),
          event_reminder: v.pipe(v.number(), v.integer()),
          event_invitation: v.pipe(v.number(), v.integer()),
          chat_mention: v.pipe(v.number(), v.integer()),
          chat_message: v.pipe(v.number(), v.integer()),
          chat_invitation: v.pipe(v.number(), v.integer()),
          chat_group_mention: v.pipe(v.number(), v.integer()),
          chat_quoted: v.optional(v.pipe(v.number(), v.integer())),
          chat_watched_thread: v.optional(v.pipe(v.number(), v.integer())),
          upcoming_change_available: v.optional(v.pipe(v.number(), v.integer())),
          upcoming_change_automatically_promoted: v.optional(v.pipe(v.number(), v.integer())),
          assigned: v.optional(v.pipe(v.number(), v.integer())),
          question_answer_user_commented: v.optional(v.pipe(v.number(), v.integer())),
          following: v.optional(v.pipe(v.number(), v.integer())),
          following_created_topic: v.optional(v.pipe(v.number(), v.integer())),
          following_replied: v.optional(v.pipe(v.number(), v.integer())),
          circles_activity: v.optional(v.pipe(v.number(), v.integer())),
          boost: v.optional(v.pipe(v.number(), v.integer())),
          suggested_edit_created: v.optional(v.pipe(v.number(), v.integer())),
          suggested_edit_accepted: v.optional(v.pipe(v.number(), v.integer())),
          live_invitation: v.optional(v.pipe(v.number(), v.integer())),
        }),
        post_types: v.strictObject({
          regular: v.pipe(v.number(), v.integer()),
          moderator_action: v.pipe(v.number(), v.integer()),
          small_action: v.pipe(v.number(), v.integer()),
          whisper: v.pipe(v.number(), v.integer()),
        }),
        trust_levels: v.strictObject({
          newuser: v.pipe(v.number(), v.integer()),
          basic: v.pipe(v.number(), v.integer()),
          member: v.pipe(v.number(), v.integer()),
          regular: v.pipe(v.number(), v.integer()),
          leader: v.pipe(v.number(), v.integer()),
        }),
        user_tips: v.optional(
          v.strictObject({
            first_notification: v.pipe(v.number(), v.integer()),
            topic_timeline: v.pipe(v.number(), v.integer()),
            post_menu: v.pipe(v.number(), v.integer()),
            topic_notification_levels: v.pipe(v.number(), v.integer()),
            suggested_topics: v.pipe(v.number(), v.integer()),
          }),
        ),
        groups: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            full_name: v.optional(v.string()),
            display_name: v.optional(v.string()),
            flair_url: v.nullable(v.string()),
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            automatic: v.boolean(),
          }),
        ),
        filters: v.array(v.any()),
        anonymous_list_filters: v.array(v.any()),
        homepage_choices: v.array(v.any()),
        homepage_options: v.array(
          v.object({ id: v.string(), path: v.string(), server_side: v.boolean() }),
        ),
        periods: v.array(v.any()),
        top_menu_items: v.array(v.any()),
        anonymous_top_menu_items: v.array(v.any()),
        uncategorized_category_id: v.pipe(v.number(), v.integer()),
        user_field_max_length: v.pipe(v.number(), v.integer()),
        post_action_types: v.array(
          v.strictObject({
            id: v.nullable(v.pipe(v.number(), v.integer())),
            name_key: v.nullable(v.string()),
            name: v.string(),
            description: v.string(),
            short_description: v.string(),
            is_flag: v.boolean(),
            require_message: v.boolean(),
            enabled: v.boolean(),
            applies_to: v.array(v.any()),
            is_used: v.boolean(),
            position: v.optional(v.pipe(v.number(), v.integer())),
            auto_action_type: v.boolean(),
            system: v.optional(v.boolean()),
          }),
        ),
        topic_flag_types: v.array(
          v.strictObject({
            id: v.nullable(v.pipe(v.number(), v.integer())),
            name_key: v.nullable(v.string()),
            name: v.string(),
            description: v.string(),
            short_description: v.string(),
            is_flag: v.boolean(),
            require_message: v.boolean(),
            enabled: v.boolean(),
            applies_to: v.array(v.any()),
            is_used: v.boolean(),
            position: v.optional(v.pipe(v.number(), v.integer())),
            auto_action_type: v.boolean(),
            system: v.optional(v.boolean()),
          }),
        ),
        can_create_tag: v.boolean(),
        can_search: v.boolean(),
        can_tag_topics: v.boolean(),
        can_tag_pms: v.boolean(),
        tags_filter_regexp: v.string(),
        top_tags: v.array(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
        ),
        wizard_required: v.optional(v.boolean()),
        can_associate_groups: v.optional(v.boolean()),
        email_configured: v.boolean(),
        upcoming_changes_with_css: v.optional(v.array(v.string())),
        topic_featured_link_allowed_category_ids: v.array(v.any()),
        user_themes: v.array(
          v.strictObject({
            theme_id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            default: v.boolean(),
            color_scheme_id: v.nullable(v.pipe(v.number(), v.integer())),
            dark_color_scheme_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            only_theme_color_schemes: v.optional(v.boolean()),
          }),
        ),
        user_color_schemes: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            is_dark: v.boolean(),
            theme_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            colors: v.array(v.any()),
          }),
        ),
        default_light_color_scheme: v.nullable(v.object({})),
        default_dark_color_scheme: v.nullable(v.object({})),
        censored_regexp: v.array(v.object({})),
        custom_emoji_translation: v.partial(v.strictObject({})),
        watched_words_replace: v.nullable(v.string()),
        watched_words_link: v.nullable(v.string()),
        markdown_additional_options: v.optional(v.object({})),
        hashtag_configurations: v.optional(v.object({})),
        hashtag_icons: v.optional(v.object({})),
        displayed_about_plugin_stat_groups: v.optional(v.array(v.any())),
        categories: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            color: v.string(),
            text_color: v.string(),
            style_type: v.optional(v.string()),
            emoji: v.optional(v.nullable(v.string())),
            icon: v.optional(v.nullable(v.string())),
            slug: v.string(),
            topic_count: v.pipe(v.number(), v.integer()),
            post_count: v.pipe(v.number(), v.integer()),
            position: v.pipe(v.number(), v.integer()),
            description: v.optional(v.nullable(v.string())),
            description_text: v.optional(v.nullable(v.string())),
            description_excerpt: v.optional(v.nullable(v.string())),
            topic_url: v.string(),
            read_restricted: v.boolean(),
            permission: v.pipe(v.number(), v.integer()),
            notification_level: v.pipe(v.number(), v.integer()),
            topic_template: v.nullable(v.string()),
            topic_title_placeholder: v.nullable(v.string()),
            has_children: v.boolean(),
            subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
            sort_order: v.nullable(v.string()),
            sort_ascending: v.nullable(v.string()),
            show_subcategory_list: v.boolean(),
            num_featured_topics: v.pipe(v.number(), v.integer()),
            default_view: v.nullable(v.string()),
            subcategory_list_style: v.string(),
            default_top_period: v.string(),
            default_list_filter: v.string(),
            minimum_required_tags: v.pipe(v.number(), v.integer()),
            navigate_to_first_post_after_read: v.boolean(),
            allow_global_tags: v.boolean(),
            required_tag_groups: v.array(
              v.strictObject({ min_count: v.pipe(v.number(), v.integer()) }),
            ),
            read_only_banner: v.nullable(v.string()),
            uploaded_logo: v.nullable(v.string()),
            uploaded_logo_dark: v.nullable(v.string()),
            uploaded_background: v.nullable(v.string()),
            uploaded_background_dark: v.nullable(v.string()),
            can_edit: v.boolean(),
            custom_fields: v.optional(v.nullable(v.any())),
            parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
            form_template_ids: v.optional(v.array(v.any())),
            category_types: v.optional(v.any()),
          }),
        ),
        archetypes: v.array(
          v.strictObject({ id: v.string(), name: v.string(), options: v.array(v.any()) }),
        ),
        user_fields: v.array(v.any()),
        auth_providers: v.array(v.any()),
        whispers_allowed_groups_names: v.optional(v.array(v.any())),
        denied_emojis: v.optional(v.array(v.any())),
        valid_flag_applies_to_types: v.optional(v.array(v.any())),
        navigation_menu_site_top_tags: v.optional(v.array(v.any())),
        full_name_required_for_signup: v.boolean(),
        full_name_visible_in_signup: v.boolean(),
        admin_config_login_routes: v.optional(v.array(v.any())),
        access_control: v.optional(v.strictObject({ mandatory_acl: v.any(), banned_acl: v.any() })),
        permanent_upcoming_change_names: v.optional(v.array(v.string())),
        category_types: v.optional(
          v.array(
            v.strictObject({
              id: v.string(),
              name: v.string(),
              title: v.string(),
              description: v.string(),
              icon: v.string(),
              svg_icon: v.nullable(v.string()),
              available: v.boolean(),
              visible: v.boolean(),
              configuration_schema: v.any(),
            }),
          ),
        ),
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
      v.strictObject({
        logo_url: v.string(),
        logo_small_url: v.string(),
        apple_touch_icon_url: v.string(),
        favicon_url: v.string(),
        title: v.string(),
        description: v.string(),
        header_primary_color: v.string(),
        header_background_color: v.string(),
        login_required: v.boolean(),
        locale: v.string(),
        include_in_discourse_discover: v.boolean(),
        mobile_logo_url: v.string(),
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
      v.strictObject({
        tag_groups: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            tags: v.array(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                slug: v.string(),
              }),
            ),
            parent_tag: v.array(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                slug: v.string(),
              }),
            ),
            one_per_topic: v.boolean(),
            permissions: v.record(v.string(), v.pipe(v.number(), v.integer())),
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
    .input(v.strictObject({ name: v.string() }))
    .output(
      v.strictObject({
        tag_group: v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          tags: v.array(
            v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
          ),
          parent_tag: v.array(
            v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
          ),
          one_per_topic: v.boolean(),
          permissions: v.object({}),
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
              tag_names: v.array(v.any()),
              parent_tag_name: v.array(v.any()),
              one_per_topic: v.boolean(),
              permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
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
              tag_names: v.array(v.any()),
              parent_tag_name: v.array(v.any()),
              one_per_topic: v.boolean(),
              permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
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
          tags: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                text: v.string(),
                name: v.string(),
                count: v.pipe(v.number(), v.integer()),
                pm_count: v.pipe(v.number(), v.integer()),
                target_tag: v.nullable(v.string()),
              }),
            ),
          ),
          extras: v.partial(v.object({ categories: v.array(v.any()) })),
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
          users: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.nullable(v.string()),
                avatar_template: v.string(),
              }),
            ),
          ),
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
                    topic_count: v.pipe(v.number(), v.integer()),
                    staff: v.boolean(),
                  }),
                ),
              ),
              topics: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                    fancy_title: v.string(),
                    slug: v.string(),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    created_at: v.string(),
                    last_posted_at: v.string(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    archetype: v.string(),
                    unseen: v.boolean(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    unpinned: v.nullable(v.string()),
                    visible: v.boolean(),
                    closed: v.boolean(),
                    archived: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    bookmarked: v.boolean(),
                    liked: v.boolean(),
                    tags: v.array(v.any()),
                    views: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    has_summary: v.boolean(),
                    last_poster_username: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    pinned_globally: v.boolean(),
                    featured_link: v.nullable(v.string()),
                    posters: v.array(
                      v.partial(
                        v.object({
                          extras: v.string(),
                          description: v.string(),
                          user_id: v.pipe(v.number(), v.integer()),
                          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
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
          post_stream: v.partial(
            v.object({
              posts: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.nullable(v.string()),
                    username: v.string(),
                    avatar_template: v.string(),
                    created_at: v.string(),
                    cooked: v.string(),
                    post_number: v.pipe(v.number(), v.integer()),
                    post_type: v.pipe(v.number(), v.integer()),
                    updated_at: v.string(),
                    reply_count: v.pipe(v.number(), v.integer()),
                    reply_to_post_number: v.nullable(v.string()),
                    quote_count: v.pipe(v.number(), v.integer()),
                    incoming_link_count: v.pipe(v.number(), v.integer()),
                    reads: v.pipe(v.number(), v.integer()),
                    readers_count: v.pipe(v.number(), v.integer()),
                    score: v.number(),
                    yours: v.boolean(),
                    topic_id: v.pipe(v.number(), v.integer()),
                    topic_slug: v.string(),
                    display_username: v.nullable(v.string()),
                    primary_group_name: v.nullable(v.string()),
                    flair_name: v.nullable(v.string()),
                    flair_url: v.nullable(v.string()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    version: v.pipe(v.number(), v.integer()),
                    can_edit: v.boolean(),
                    can_delete: v.boolean(),
                    can_recover: v.boolean(),
                    can_wiki: v.boolean(),
                    read: v.boolean(),
                    user_title: v.nullable(v.string()),
                    actions_summary: v.array(
                      v.partial(
                        v.object({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
                      ),
                    ),
                    moderator: v.boolean(),
                    admin: v.boolean(),
                    staff: v.boolean(),
                    user_id: v.pipe(v.number(), v.integer()),
                    hidden: v.boolean(),
                    trust_level: v.pipe(v.number(), v.integer()),
                    deleted_at: v.nullable(v.string()),
                    user_deleted: v.boolean(),
                    edit_reason: v.nullable(v.string()),
                    can_view_edit_history: v.boolean(),
                    wiki: v.boolean(),
                    reviewable_id: v.pipe(v.number(), v.integer()),
                    reviewable_score_count: v.pipe(v.number(), v.integer()),
                    reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          id: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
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
        post_stream: v.strictObject({
          posts: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              username: v.string(),
              avatar_template: v.string(),
              created_at: v.string(),
              cooked: v.string(),
              post_number: v.pipe(v.number(), v.integer()),
              post_type: v.pipe(v.number(), v.integer()),
              updated_at: v.string(),
              reply_count: v.pipe(v.number(), v.integer()),
              reply_to_post_number: v.nullable(v.string()),
              quote_count: v.pipe(v.number(), v.integer()),
              incoming_link_count: v.pipe(v.number(), v.integer()),
              reads: v.pipe(v.number(), v.integer()),
              readers_count: v.pipe(v.number(), v.integer()),
              score: v.number(),
              yours: v.boolean(),
              topic_id: v.pipe(v.number(), v.integer()),
              topic_slug: v.string(),
              display_username: v.string(),
              primary_group_name: v.nullable(v.string()),
              flair_name: v.nullable(v.string()),
              flair_url: v.nullable(v.string()),
              flair_bg_color: v.nullable(v.string()),
              flair_color: v.nullable(v.string()),
              version: v.pipe(v.number(), v.integer()),
              can_edit: v.boolean(),
              can_delete: v.boolean(),
              can_recover: v.boolean(),
              can_see_hidden_post: v.optional(v.boolean()),
              can_wiki: v.boolean(),
              link_counts: v.array(
                v.strictObject({
                  url: v.string(),
                  internal: v.boolean(),
                  reflection: v.boolean(),
                  title: v.string(),
                  clicks: v.pipe(v.number(), v.integer()),
                }),
              ),
              read: v.boolean(),
              user_title: v.nullable(v.string()),
              bookmarked: v.boolean(),
              actions_summary: v.array(
                v.strictObject({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
              ),
              moderator: v.boolean(),
              admin: v.boolean(),
              staff: v.boolean(),
              user_id: v.pipe(v.number(), v.integer()),
              hidden: v.boolean(),
              trust_level: v.pipe(v.number(), v.integer()),
              deleted_at: v.nullable(v.string()),
              user_deleted: v.boolean(),
              edit_reason: v.nullable(v.string()),
              can_view_edit_history: v.boolean(),
              wiki: v.boolean(),
              reviewable_id: v.pipe(v.number(), v.integer()),
              reviewable_score_count: v.pipe(v.number(), v.integer()),
              reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
            }),
          ),
          stream: v.array(v.any()),
        }),
        timeline_lookup: v.array(v.any()),
        suggested_topics: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            title: v.string(),
            fancy_title: v.string(),
            slug: v.string(),
            posts_count: v.pipe(v.number(), v.integer()),
            reply_count: v.pipe(v.number(), v.integer()),
            highest_post_number: v.pipe(v.number(), v.integer()),
            image_url: v.nullable(v.string()),
            created_at: v.string(),
            last_posted_at: v.nullable(v.string()),
            bumped: v.boolean(),
            bumped_at: v.string(),
            archetype: v.string(),
            unseen: v.boolean(),
            pinned: v.boolean(),
            unpinned: v.nullable(v.string()),
            excerpt: v.string(),
            visible: v.boolean(),
            closed: v.boolean(),
            archived: v.boolean(),
            bookmarked: v.nullable(v.string()),
            liked: v.nullable(v.string()),
            tags: v.array(
              v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
            ),
            tags_descriptions: v.partial(v.strictObject({})),
            like_count: v.pipe(v.number(), v.integer()),
            views: v.pipe(v.number(), v.integer()),
            category_id: v.pipe(v.number(), v.integer()),
            featured_link: v.nullable(v.string()),
            posters: v.array(
              v.strictObject({
                extras: v.string(),
                description: v.string(),
                user: v.strictObject({
                  id: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  name: v.string(),
                  avatar_template: v.string(),
                }),
              }),
            ),
          }),
        ),
        tags: v.array(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
        ),
        tags_descriptions: v.partial(v.strictObject({})),
        id: v.pipe(v.number(), v.integer()),
        title: v.string(),
        fancy_title: v.string(),
        posts_count: v.pipe(v.number(), v.integer()),
        created_at: v.string(),
        views: v.pipe(v.number(), v.integer()),
        reply_count: v.pipe(v.number(), v.integer()),
        like_count: v.pipe(v.number(), v.integer()),
        last_posted_at: v.nullable(v.string()),
        visible: v.boolean(),
        closed: v.boolean(),
        archived: v.boolean(),
        has_summary: v.boolean(),
        archetype: v.string(),
        slug: v.string(),
        category_id: v.pipe(v.number(), v.integer()),
        word_count: v.nullable(v.pipe(v.number(), v.integer())),
        deleted_at: v.nullable(v.string()),
        user_id: v.pipe(v.number(), v.integer()),
        featured_link: v.nullable(v.string()),
        pinned_globally: v.boolean(),
        pinned_at: v.nullable(v.string()),
        pinned_until: v.nullable(v.string()),
        image_url: v.nullable(v.string()),
        slow_mode_seconds: v.pipe(v.number(), v.integer()),
        draft: v.nullable(v.string()),
        draft_key: v.string(),
        draft_sequence: v.pipe(v.number(), v.integer()),
        unpinned: v.nullable(v.string()),
        pinned: v.boolean(),
        current_post_number: v.optional(v.pipe(v.number(), v.integer())),
        highest_post_number: v.nullable(v.pipe(v.number(), v.integer())),
        deleted_by: v.nullable(v.string()),
        has_deleted: v.boolean(),
        actions_summary: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            count: v.pipe(v.number(), v.integer()),
            hidden: v.boolean(),
            can_act: v.boolean(),
          }),
        ),
        chunk_size: v.pipe(v.number(), v.integer()),
        bookmarked: v.boolean(),
        bookmarks: v.array(v.any()),
        topic_timer: v.nullable(v.string()),
        message_bus_last_id: v.pipe(v.number(), v.integer()),
        participant_count: v.pipe(v.number(), v.integer()),
        show_read_indicator: v.boolean(),
        thumbnails: v.nullable(v.string()),
        slow_mode_enabled_until: v.nullable(v.string()),
        details: v.strictObject({
          can_edit: v.boolean(),
          notification_level: v.pipe(v.number(), v.integer()),
          can_move_posts: v.boolean(),
          can_delete: v.boolean(),
          can_remove_allowed_users: v.boolean(),
          can_create_post: v.boolean(),
          can_reply_as_new_topic: v.boolean(),
          can_invite_to: v.optional(v.boolean()),
          can_invite_via_email: v.optional(v.boolean()),
          can_flag_topic: v.optional(v.boolean()),
          can_convert_topic: v.boolean(),
          can_review_topic: v.boolean(),
          can_close_topic: v.boolean(),
          can_archive_topic: v.boolean(),
          can_split_merge_topic: v.boolean(),
          can_edit_staff_notes: v.boolean(),
          can_toggle_topic_visibility: v.boolean(),
          can_pin_unpin_topic: v.boolean(),
          can_banner_topic: v.optional(v.boolean()),
          can_moderate_category: v.boolean(),
          can_remove_self_id: v.pipe(v.number(), v.integer()),
          participants: v.optional(
            v.array(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.string(),
                avatar_template: v.string(),
                post_count: v.pipe(v.number(), v.integer()),
                primary_group_name: v.nullable(v.string()),
                flair_name: v.nullable(v.string()),
                flair_url: v.nullable(v.string()),
                flair_color: v.nullable(v.string()),
                flair_bg_color: v.nullable(v.string()),
                flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
                admin: v.boolean(),
                moderator: v.boolean(),
                trust_level: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          created_by: v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            username: v.string(),
            name: v.string(),
            avatar_template: v.string(),
          }),
          last_poster: v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            username: v.string(),
            name: v.string(),
            avatar_template: v.string(),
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
    .input(v.object({ id: v.string() })),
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
          v.partial(v.object({ title: v.string(), category_id: v.pipe(v.number(), v.integer()) })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          basic_topic: v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              title: v.string(),
              fancy_title: v.string(),
              slug: v.string(),
              posts_count: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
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
      v.object({ id: v.string(), user: v.optional(v.string()), email: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              username: v.string(),
              name: v.string(),
              avatar_template: v.string(),
            }),
          ),
        }),
      ),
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
      v.object({
        id: v.string(),
        group: v.optional(v.pipe(v.string(), v.description('The name of the group to invite'))),
        should_notify: v.optional(
          v.pipe(v.boolean(), v.description('Whether to notify the group, it defaults to true')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          group: v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
        }),
      ),
    ),
  putTIdBookmarkJson: oc
    .route({
      method: 'PUT',
      path: '/t/{id}/bookmark.json',
      tags: ['Topics'],
      summary: 'Bookmark topic',
      successDescription: 'topic updated',
    })
    .input(v.object({ id: v.string() })),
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
        status: v.picklist(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        enabled: v.picklist(['true', 'false']),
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
  getLatestJson: oc
    .route({
      method: 'GET',
      path: '/latest.json',
      tags: ['Topics'],
      summary: 'Get the latest topics',
      successDescription: 'topic updated',
    })
    .input(
      v.object({
        order: v.optional(v.string()),
        ascending: v.optional(v.string()),
        per_page: v.optional(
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
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.nullable(v.string()),
                avatar_template: v.string(),
              }),
            ),
          ),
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
                    id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                    fancy_title: v.string(),
                    slug: v.string(),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    image_url: v.string(),
                    created_at: v.string(),
                    last_posted_at: v.string(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    archetype: v.string(),
                    unseen: v.boolean(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    unpinned: v.nullable(v.string()),
                    visible: v.boolean(),
                    closed: v.boolean(),
                    archived: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    bookmarked: v.boolean(),
                    liked: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    has_summary: v.boolean(),
                    last_poster_username: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    op_like_count: v.pipe(v.number(), v.integer()),
                    pinned_globally: v.boolean(),
                    featured_link: v.nullable(v.string()),
                    posters: v.array(
                      v.partial(
                        v.object({
                          extras: v.string(),
                          description: v.string(),
                          user_id: v.pipe(v.number(), v.integer()),
                          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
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
    .input(
      v.object({
        period: v.optional(v.string()),
        per_page: v.optional(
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
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                username: v.string(),
                name: v.string(),
                avatar_template: v.string(),
              }),
            ),
          ),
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
                    id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                    fancy_title: v.string(),
                    slug: v.string(),
                    posts_count: v.pipe(v.number(), v.integer()),
                    reply_count: v.pipe(v.number(), v.integer()),
                    highest_post_number: v.pipe(v.number(), v.integer()),
                    image_url: v.nullable(v.string()),
                    created_at: v.string(),
                    last_posted_at: v.string(),
                    bumped: v.boolean(),
                    bumped_at: v.string(),
                    archetype: v.string(),
                    unseen: v.boolean(),
                    last_read_post_number: v.pipe(v.number(), v.integer()),
                    unread_posts: v.pipe(v.number(), v.integer()),
                    pinned: v.boolean(),
                    unpinned: v.boolean(),
                    visible: v.boolean(),
                    closed: v.boolean(),
                    archived: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    bookmarked: v.boolean(),
                    liked: v.boolean(),
                    views: v.pipe(v.number(), v.integer()),
                    like_count: v.pipe(v.number(), v.integer()),
                    has_summary: v.boolean(),
                    last_poster_username: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    op_like_count: v.pipe(v.number(), v.integer()),
                    pinned_globally: v.boolean(),
                    featured_link: v.nullable(v.string()),
                    posters: v.array(
                      v.partial(
                        v.object({
                          extras: v.nullable(v.string()),
                          description: v.string(),
                          user_id: v.pipe(v.number(), v.integer()),
                          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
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
        time: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        status_type: v.optional(v.string()),
        based_on_last_post: v.optional(v.boolean()),
        category_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
          execute_at: v.string(),
          duration: v.nullable(v.string()),
          based_on_last_post: v.boolean(),
          closed: v.boolean(),
          category_id: v.nullable(v.pipe(v.number(), v.integer())),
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
        id: v.pipe(v.number(), v.integer()),
        url: v.string(),
        original_filename: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        width: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        extension: v.string(),
        short_url: v.string(),
        short_path: v.string(),
        retain_hours: v.nullable(v.string()),
        human_filesize: v.string(),
        dominant_color: v.optional(v.nullable(v.string())),
        thumbnail: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                filesize: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        ),
        optimized_video: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                sha1: v.string(),
                original_filename: v.string(),
              }),
            ),
          ),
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
        type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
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
          signed_headers: v.pipe(
            v.object({}),
            v.description('A map of headers that must be sent with the PUT request.'),
            v.metadata({
              examples: [{ 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' }],
            }),
          ),
          unique_identifier: v.pipe(
            v.string(),
            v.description(
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            ),
            v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
          ),
        }),
      ),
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
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /generate-presigned-put\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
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
      }),
    )
    .output(
      v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        url: v.string(),
        original_filename: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        width: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        extension: v.string(),
        short_url: v.string(),
        short_path: v.string(),
        retain_hours: v.nullable(v.string()),
        human_filesize: v.string(),
        dominant_color: v.optional(v.nullable(v.string())),
        thumbnail: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                filesize: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        ),
        optimized_video: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                sha1: v.string(),
                original_filename: v.string(),
              }),
            ),
          ),
        ),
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
        upload_type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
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
      }),
    )
    .output(
      v.strictObject({
        key: v.pipe(
          v.string(),
          v.description('The path of the temporary file on the external storage\nservice.'),
          v.metadata({ examples: ['temp/site/uploads/default/12345/67890.jpg'] }),
        ),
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
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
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
      v.strictObject({
        part_numbers: v.pipe(
          v.pipe(v.array(v.any()), v.maxLength(100)),
          v.description(
            'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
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
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
        parts: v.pipe(
          v.array(v.any()),
          v.description(
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          ),
          v.metadata({
            examples: [
              [
                { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
                { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(
      v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        url: v.string(),
        original_filename: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        width: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        extension: v.string(),
        short_url: v.string(),
        short_path: v.string(),
        retain_hours: v.nullable(v.string()),
        human_filesize: v.string(),
        dominant_color: v.optional(v.nullable(v.string())),
        thumbnail: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                filesize: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        ),
        optimized_video: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                sha1: v.string(),
                original_filename: v.string(),
              }),
            ),
          ),
        ),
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
    .input(v.union([v.any(), v.any()])),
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
        badges: v.optional(
          v.array(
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
              slug: v.string(),
              manually_grantable: v.boolean(),
              badge_type_id: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        badge_types: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              sort_order: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        granted_bies: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              username: v.string(),
              name: v.string(),
              avatar_template: v.string(),
              flair_name: v.nullable(v.string()),
              admin: v.boolean(),
              moderator: v.boolean(),
              trust_level: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        user_badges: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            granted_at: v.string(),
            grouping_position: v.pipe(v.number(), v.integer()),
            is_favorite: v.nullable(v.string()),
            can_favorite: v.boolean(),
            badge_id: v.pipe(v.number(), v.integer()),
            granted_by_id: v.pipe(v.number(), v.integer()),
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
      v.strictObject({
        name: v.string(),
        email: v.string(),
        password: v.string(),
        username: v.string(),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This param requires an admin api key in the request\nheader or it will be ignored',
            ),
          ),
        ),
        approved: v.optional(v.boolean()),
        user_fields: v.optional(v.partial(v.looseObject({ '1': v.boolean() }))),
        external_ids: v.optional(v.object({})),
      }),
    )
    .output(
      v.strictObject({
        success: v.boolean(),
        active: v.boolean(),
        message: v.string(),
        user_id: v.optional(v.pipe(v.number(), v.integer())),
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
    .input(v.object({ username: v.string() }))
    .output(
      v.strictObject({
        user_badges: v.array(v.any()),
        user: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          avatar_template: v.string(),
          last_posted_at: v.nullable(v.string()),
          last_seen_at: v.nullable(v.string()),
          created_at: v.string(),
          ignored: v.boolean(),
          muted: v.boolean(),
          available_profile_flag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          pending_profile_flag_id: v.optional(v.pipe(v.number(), v.integer())),
          pending_profile_report_id: v.optional(v.pipe(v.number(), v.integer())),
          pending_profile_report_flag_count: v.optional(v.pipe(v.number(), v.integer())),
          can_report_profile_by_email: v.optional(v.boolean()),
          can_submit_profile_dsa_notice: v.optional(v.boolean()),
          can_ignore_user: v.boolean(),
          can_ignore_users: v.optional(v.boolean()),
          can_mute_user: v.boolean(),
          can_mute_users: v.optional(v.boolean()),
          can_send_private_messages: v.boolean(),
          can_send_private_message_to_user: v.boolean(),
          trust_level: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          admin: v.boolean(),
          title: v.nullable(v.string()),
          badge_count: v.pipe(v.number(), v.integer()),
          second_factor_backup_enabled: v.optional(v.boolean()),
          user_fields: v.optional(
            v.strictObject({ '1': v.nullable(v.string()), '2': v.nullable(v.string()) }),
          ),
          custom_fields: v.partial(v.strictObject({ first_name: v.nullable(v.string()) })),
          time_read: v.pipe(v.number(), v.integer()),
          recent_time_read: v.pipe(v.number(), v.integer()),
          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
          primary_group_name: v.nullable(v.string()),
          flair_group_id: v.nullable(v.pipe(v.number(), v.integer())),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          featured_topic: v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            title: v.string(),
            fancy_title: v.string(),
            slug: v.string(),
            posts_count: v.pipe(v.number(), v.integer()),
          }),
          staged: v.boolean(),
          can_edit: v.boolean(),
          can_edit_avatar: v.boolean(),
          can_upload_avatar: v.boolean(),
          can_edit_username: v.boolean(),
          can_edit_email: v.boolean(),
          can_edit_name: v.boolean(),
          uploaded_avatar_id: v.nullable(v.pipe(v.number(), v.integer())),
          has_title_badges: v.boolean(),
          pending_count: v.pipe(v.number(), v.integer()),
          pending_posts_count: v.optional(v.pipe(v.number(), v.integer())),
          profile_view_count: v.pipe(v.number(), v.integer()),
          second_factor_enabled: v.boolean(),
          can_upload_profile_header: v.boolean(),
          can_upload_user_card_background: v.boolean(),
          post_count: v.pipe(v.number(), v.integer()),
          topic_count: v.pipe(v.number(), v.integer()),
          can_be_deleted: v.boolean(),
          can_delete_all_posts: v.boolean(),
          staff_only_settings: v.optional(v.array(v.string())),
          locale: v.nullable(v.string()),
          muted_category_ids: v.array(v.any()),
          regular_category_ids: v.array(v.any()),
          watched_tags: v.array(v.any()),
          watching_first_post_tags: v.array(v.any()),
          tracked_tags: v.array(v.any()),
          muted_tags: v.array(v.any()),
          tracked_category_ids: v.array(v.any()),
          watched_category_ids: v.array(v.any()),
          watched_first_post_category_ids: v.array(v.any()),
          system_avatar_upload_id: v.nullable(v.string()),
          system_avatar_template: v.string(),
          associated_account_avatars: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              upload_id: v.pipe(v.number(), v.integer()),
              avatar_template: v.string(),
            }),
          ),
          selected_user_associated_account_id: v.nullable(v.pipe(v.number(), v.integer())),
          muted_usernames: v.array(v.any()),
          ignored_usernames: v.array(v.any()),
          allowed_pm_usernames: v.array(v.any()),
          mailing_list_posts_per_day: v.pipe(v.number(), v.integer()),
          can_change_bio: v.boolean(),
          can_change_location: v.boolean(),
          can_change_website: v.boolean(),
          can_change_tracking_preferences: v.boolean(),
          user_api_keys: v.nullable(v.string()),
          user_passkeys: v.optional(v.array(v.any())),
          sidebar_tags: v.optional(v.array(v.any())),
          sidebar_category_ids: v.optional(v.array(v.any())),
          display_sidebar_tags: v.optional(v.boolean()),
          can_pick_theme_with_custom_homepage: v.optional(v.boolean()),
          user_auth_tokens: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              client_ip: v.string(),
              location: v.string(),
              browser: v.string(),
              device: v.string(),
              os: v.string(),
              icon: v.string(),
              created_at: v.string(),
              seen_at: v.string(),
              is_active: v.boolean(),
            }),
          ),
          user_notification_schedule: v.strictObject({
            enabled: v.boolean(),
            day_0_start_time: v.pipe(v.number(), v.integer()),
            day_0_end_time: v.pipe(v.number(), v.integer()),
            day_1_start_time: v.pipe(v.number(), v.integer()),
            day_1_end_time: v.pipe(v.number(), v.integer()),
            day_2_start_time: v.pipe(v.number(), v.integer()),
            day_2_end_time: v.pipe(v.number(), v.integer()),
            day_3_start_time: v.pipe(v.number(), v.integer()),
            day_3_end_time: v.pipe(v.number(), v.integer()),
            day_4_start_time: v.pipe(v.number(), v.integer()),
            day_4_end_time: v.pipe(v.number(), v.integer()),
            day_5_start_time: v.pipe(v.number(), v.integer()),
            day_5_end_time: v.pipe(v.number(), v.integer()),
            day_6_start_time: v.pipe(v.number(), v.integer()),
            day_6_end_time: v.pipe(v.number(), v.integer()),
          }),
          use_logo_small_as_avatar: v.boolean(),
          featured_user_badge_ids: v.array(v.any()),
          invited_by: v.nullable(v.string()),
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
          group_users: v.array(
            v.strictObject({
              group_id: v.pipe(v.number(), v.integer()),
              user_id: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              owner: v.optional(v.boolean()),
            }),
          ),
          user_option: v.strictObject({
            user_id: v.pipe(v.number(), v.integer()),
            mailing_list_mode: v.boolean(),
            mailing_list_mode_frequency: v.pipe(v.number(), v.integer()),
            email_digests: v.boolean(),
            email_level: v.pipe(v.number(), v.integer()),
            email_messages_level: v.pipe(v.number(), v.integer()),
            external_links_in_new_tab: v.boolean(),
            bookmark_auto_delete_preference: v.optional(v.pipe(v.number(), v.integer())),
            color_scheme_id: v.nullable(v.string()),
            dark_scheme_id: v.nullable(v.string()),
            dynamic_favicon: v.boolean(),
            enable_quoting: v.boolean(),
            enable_smart_lists: v.boolean(),
            enable_markdown_monospace_font: v.boolean(),
            digest_after_minutes: v.pipe(v.number(), v.integer()),
            automatically_unpin_topics: v.boolean(),
            auto_track_topics_after_msecs: v.pipe(v.number(), v.integer()),
            notification_level_when_replying: v.pipe(v.number(), v.integer()),
            new_topic_duration_minutes: v.pipe(v.number(), v.integer()),
            email_previous_replies: v.pipe(v.number(), v.integer()),
            email_in_reply_to: v.boolean(),
            like_notification_frequency: v.pipe(v.number(), v.integer()),
            notify_on_linked_posts: v.boolean(),
            push_notification_level: v.string(),
            enable_upcoming_change_available_notifications: v.boolean(),
            include_tl0_in_digests: v.boolean(),
            theme_ids: v.array(v.any()),
            theme_key_seq: v.pipe(v.number(), v.integer()),
            allow_private_messages: v.boolean(),
            enable_allowed_pm_users: v.boolean(),
            homepage_id: v.nullable(v.string()),
            hide_profile_and_presence: v.boolean(),
            hide_profile: v.boolean(),
            hide_presence: v.boolean(),
            text_size: v.string(),
            text_size_seq: v.pipe(v.number(), v.integer()),
            title_count_mode: v.string(),
            timezone: v.nullable(v.string()),
            skip_new_user_tips: v.boolean(),
            default_calendar: v.optional(v.string()),
            oldest_search_log_date: v.optional(v.nullable(v.string())),
            sidebar_link_to_filtered_list: v.optional(v.boolean()),
            sidebar_show_count_of_new_items: v.optional(v.boolean()),
            watched_precedence_over_muted: v.optional(v.boolean()),
            seen_popups: v.optional(v.nullable(v.array(v.any()))),
            composition_mode: v.optional(v.pipe(v.number(), v.integer())),
            interface_color_mode: v.pipe(v.number(), v.integer()),
            automatically_translate: v.boolean(),
            understood_languages: v.array(v.string()),
            hidden_composer_toolbar_buttons: v.array(v.string()),
            show_original_content: v.boolean(),
            send_shortcut: v.string(),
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
      v.object({
        username: v.string(),
        name: v.optional(v.string()),
        external_ids: v.optional(v.object({})),
      }),
    )
    .output(v.strictObject({ success: v.string(), user: v.object({}) })),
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
        user_badges: v.array(v.any()),
        user: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          avatar_template: v.string(),
          last_posted_at: v.nullable(v.string()),
          last_seen_at: v.nullable(v.string()),
          created_at: v.string(),
          ignored: v.boolean(),
          muted: v.boolean(),
          available_profile_flag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          pending_profile_flag_id: v.optional(v.pipe(v.number(), v.integer())),
          pending_profile_report_id: v.optional(v.pipe(v.number(), v.integer())),
          pending_profile_report_flag_count: v.optional(v.pipe(v.number(), v.integer())),
          can_report_profile_by_email: v.optional(v.boolean()),
          can_submit_profile_dsa_notice: v.optional(v.boolean()),
          can_ignore_user: v.boolean(),
          can_ignore_users: v.optional(v.boolean()),
          can_mute_user: v.boolean(),
          can_mute_users: v.optional(v.boolean()),
          can_send_private_messages: v.boolean(),
          can_send_private_message_to_user: v.boolean(),
          trust_level: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          admin: v.boolean(),
          title: v.nullable(v.string()),
          badge_count: v.pipe(v.number(), v.integer()),
          second_factor_backup_enabled: v.optional(v.boolean()),
          user_fields: v.optional(
            v.strictObject({ '1': v.nullable(v.string()), '2': v.nullable(v.string()) }),
          ),
          custom_fields: v.partial(v.strictObject({ first_name: v.nullable(v.string()) })),
          time_read: v.pipe(v.number(), v.integer()),
          recent_time_read: v.pipe(v.number(), v.integer()),
          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
          primary_group_name: v.nullable(v.string()),
          flair_group_id: v.nullable(v.pipe(v.number(), v.integer())),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          featured_topic: v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            title: v.string(),
            fancy_title: v.string(),
            slug: v.string(),
            posts_count: v.pipe(v.number(), v.integer()),
          }),
          staged: v.boolean(),
          can_edit: v.boolean(),
          can_edit_avatar: v.boolean(),
          can_upload_avatar: v.boolean(),
          can_edit_username: v.boolean(),
          can_edit_email: v.boolean(),
          can_edit_name: v.boolean(),
          uploaded_avatar_id: v.nullable(v.pipe(v.number(), v.integer())),
          has_title_badges: v.boolean(),
          pending_count: v.pipe(v.number(), v.integer()),
          pending_posts_count: v.optional(v.pipe(v.number(), v.integer())),
          profile_view_count: v.pipe(v.number(), v.integer()),
          second_factor_enabled: v.boolean(),
          can_upload_profile_header: v.boolean(),
          can_upload_user_card_background: v.boolean(),
          post_count: v.pipe(v.number(), v.integer()),
          topic_count: v.pipe(v.number(), v.integer()),
          can_be_deleted: v.boolean(),
          can_delete_all_posts: v.boolean(),
          staff_only_settings: v.optional(v.array(v.string())),
          locale: v.nullable(v.string()),
          muted_category_ids: v.array(v.any()),
          regular_category_ids: v.array(v.any()),
          watched_tags: v.array(v.any()),
          watching_first_post_tags: v.array(v.any()),
          tracked_tags: v.array(v.any()),
          muted_tags: v.array(v.any()),
          tracked_category_ids: v.array(v.any()),
          watched_category_ids: v.array(v.any()),
          watched_first_post_category_ids: v.array(v.any()),
          system_avatar_upload_id: v.nullable(v.string()),
          system_avatar_template: v.string(),
          associated_account_avatars: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              upload_id: v.pipe(v.number(), v.integer()),
              avatar_template: v.string(),
            }),
          ),
          selected_user_associated_account_id: v.nullable(v.pipe(v.number(), v.integer())),
          muted_usernames: v.array(v.any()),
          ignored_usernames: v.array(v.any()),
          allowed_pm_usernames: v.array(v.any()),
          mailing_list_posts_per_day: v.pipe(v.number(), v.integer()),
          can_change_bio: v.boolean(),
          can_change_location: v.boolean(),
          can_change_website: v.boolean(),
          can_change_tracking_preferences: v.boolean(),
          user_api_keys: v.nullable(v.string()),
          user_passkeys: v.optional(v.array(v.any())),
          sidebar_tags: v.optional(v.array(v.any())),
          sidebar_category_ids: v.optional(v.array(v.any())),
          display_sidebar_tags: v.optional(v.boolean()),
          can_pick_theme_with_custom_homepage: v.optional(v.boolean()),
          user_auth_tokens: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              client_ip: v.string(),
              location: v.string(),
              browser: v.string(),
              device: v.string(),
              os: v.string(),
              icon: v.string(),
              created_at: v.string(),
              seen_at: v.string(),
              is_active: v.boolean(),
            }),
          ),
          user_notification_schedule: v.strictObject({
            enabled: v.boolean(),
            day_0_start_time: v.pipe(v.number(), v.integer()),
            day_0_end_time: v.pipe(v.number(), v.integer()),
            day_1_start_time: v.pipe(v.number(), v.integer()),
            day_1_end_time: v.pipe(v.number(), v.integer()),
            day_2_start_time: v.pipe(v.number(), v.integer()),
            day_2_end_time: v.pipe(v.number(), v.integer()),
            day_3_start_time: v.pipe(v.number(), v.integer()),
            day_3_end_time: v.pipe(v.number(), v.integer()),
            day_4_start_time: v.pipe(v.number(), v.integer()),
            day_4_end_time: v.pipe(v.number(), v.integer()),
            day_5_start_time: v.pipe(v.number(), v.integer()),
            day_5_end_time: v.pipe(v.number(), v.integer()),
            day_6_start_time: v.pipe(v.number(), v.integer()),
            day_6_end_time: v.pipe(v.number(), v.integer()),
          }),
          use_logo_small_as_avatar: v.boolean(),
          featured_user_badge_ids: v.array(v.any()),
          invited_by: v.nullable(v.string()),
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
          group_users: v.array(
            v.strictObject({
              group_id: v.pipe(v.number(), v.integer()),
              user_id: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              owner: v.optional(v.boolean()),
            }),
          ),
          user_option: v.strictObject({
            user_id: v.pipe(v.number(), v.integer()),
            mailing_list_mode: v.boolean(),
            mailing_list_mode_frequency: v.pipe(v.number(), v.integer()),
            email_digests: v.boolean(),
            email_level: v.pipe(v.number(), v.integer()),
            email_messages_level: v.pipe(v.number(), v.integer()),
            external_links_in_new_tab: v.boolean(),
            bookmark_auto_delete_preference: v.optional(v.pipe(v.number(), v.integer())),
            color_scheme_id: v.nullable(v.string()),
            dark_scheme_id: v.nullable(v.string()),
            dynamic_favicon: v.boolean(),
            enable_quoting: v.boolean(),
            enable_smart_lists: v.boolean(),
            enable_markdown_monospace_font: v.boolean(),
            digest_after_minutes: v.pipe(v.number(), v.integer()),
            automatically_unpin_topics: v.boolean(),
            auto_track_topics_after_msecs: v.pipe(v.number(), v.integer()),
            notification_level_when_replying: v.pipe(v.number(), v.integer()),
            new_topic_duration_minutes: v.pipe(v.number(), v.integer()),
            email_previous_replies: v.pipe(v.number(), v.integer()),
            email_in_reply_to: v.boolean(),
            like_notification_frequency: v.pipe(v.number(), v.integer()),
            notify_on_linked_posts: v.boolean(),
            push_notification_level: v.string(),
            enable_upcoming_change_available_notifications: v.boolean(),
            include_tl0_in_digests: v.boolean(),
            theme_ids: v.array(v.any()),
            theme_key_seq: v.pipe(v.number(), v.integer()),
            allow_private_messages: v.boolean(),
            enable_allowed_pm_users: v.boolean(),
            homepage_id: v.nullable(v.string()),
            hide_profile_and_presence: v.boolean(),
            hide_profile: v.boolean(),
            hide_presence: v.boolean(),
            text_size: v.string(),
            text_size_seq: v.pipe(v.number(), v.integer()),
            title_count_mode: v.string(),
            timezone: v.nullable(v.string()),
            skip_new_user_tips: v.boolean(),
            default_calendar: v.optional(v.string()),
            oldest_search_log_date: v.optional(v.nullable(v.string())),
            sidebar_link_to_filtered_list: v.optional(v.boolean()),
            sidebar_show_count_of_new_items: v.optional(v.boolean()),
            watched_precedence_over_muted: v.optional(v.boolean()),
            seen_popups: v.optional(v.nullable(v.array(v.any()))),
            composition_mode: v.optional(v.pipe(v.number(), v.integer())),
            interface_color_mode: v.pipe(v.number(), v.integer()),
            automatically_translate: v.boolean(),
            understood_languages: v.array(v.string()),
            hidden_composer_toolbar_buttons: v.array(v.string()),
            show_original_content: v.boolean(),
            send_shortcut: v.string(),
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
    .input(v.object({ provider: v.string(), external_id: v.string() }))
    .output(
      v.strictObject({
        user_badges: v.array(v.any()),
        user: v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          avatar_template: v.string(),
          last_posted_at: v.nullable(v.string()),
          last_seen_at: v.nullable(v.string()),
          created_at: v.string(),
          ignored: v.boolean(),
          muted: v.boolean(),
          available_profile_flag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
          pending_profile_flag_id: v.optional(v.pipe(v.number(), v.integer())),
          pending_profile_report_id: v.optional(v.pipe(v.number(), v.integer())),
          pending_profile_report_flag_count: v.optional(v.pipe(v.number(), v.integer())),
          can_report_profile_by_email: v.optional(v.boolean()),
          can_submit_profile_dsa_notice: v.optional(v.boolean()),
          can_ignore_user: v.boolean(),
          can_ignore_users: v.optional(v.boolean()),
          can_mute_user: v.boolean(),
          can_mute_users: v.optional(v.boolean()),
          can_send_private_messages: v.boolean(),
          can_send_private_message_to_user: v.boolean(),
          trust_level: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          admin: v.boolean(),
          title: v.nullable(v.string()),
          badge_count: v.pipe(v.number(), v.integer()),
          second_factor_backup_enabled: v.optional(v.boolean()),
          user_fields: v.optional(
            v.strictObject({ '1': v.nullable(v.string()), '2': v.nullable(v.string()) }),
          ),
          custom_fields: v.partial(v.strictObject({ first_name: v.nullable(v.string()) })),
          time_read: v.pipe(v.number(), v.integer()),
          recent_time_read: v.pipe(v.number(), v.integer()),
          primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
          primary_group_name: v.nullable(v.string()),
          flair_group_id: v.nullable(v.pipe(v.number(), v.integer())),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          featured_topic: v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            title: v.string(),
            fancy_title: v.string(),
            slug: v.string(),
            posts_count: v.pipe(v.number(), v.integer()),
          }),
          staged: v.boolean(),
          can_edit: v.boolean(),
          can_edit_avatar: v.boolean(),
          can_upload_avatar: v.boolean(),
          can_edit_username: v.boolean(),
          can_edit_email: v.boolean(),
          can_edit_name: v.boolean(),
          uploaded_avatar_id: v.nullable(v.pipe(v.number(), v.integer())),
          has_title_badges: v.boolean(),
          pending_count: v.pipe(v.number(), v.integer()),
          pending_posts_count: v.optional(v.pipe(v.number(), v.integer())),
          profile_view_count: v.pipe(v.number(), v.integer()),
          second_factor_enabled: v.boolean(),
          can_upload_profile_header: v.boolean(),
          can_upload_user_card_background: v.boolean(),
          post_count: v.pipe(v.number(), v.integer()),
          topic_count: v.pipe(v.number(), v.integer()),
          can_be_deleted: v.boolean(),
          can_delete_all_posts: v.boolean(),
          staff_only_settings: v.optional(v.array(v.string())),
          locale: v.nullable(v.string()),
          muted_category_ids: v.array(v.any()),
          regular_category_ids: v.array(v.any()),
          watched_tags: v.array(v.any()),
          watching_first_post_tags: v.array(v.any()),
          tracked_tags: v.array(v.any()),
          muted_tags: v.array(v.any()),
          tracked_category_ids: v.array(v.any()),
          watched_category_ids: v.array(v.any()),
          watched_first_post_category_ids: v.array(v.any()),
          system_avatar_upload_id: v.nullable(v.string()),
          system_avatar_template: v.string(),
          associated_account_avatars: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              upload_id: v.pipe(v.number(), v.integer()),
              avatar_template: v.string(),
            }),
          ),
          selected_user_associated_account_id: v.nullable(v.pipe(v.number(), v.integer())),
          muted_usernames: v.array(v.any()),
          ignored_usernames: v.array(v.any()),
          allowed_pm_usernames: v.array(v.any()),
          mailing_list_posts_per_day: v.pipe(v.number(), v.integer()),
          can_change_bio: v.boolean(),
          can_change_location: v.boolean(),
          can_change_website: v.boolean(),
          can_change_tracking_preferences: v.boolean(),
          user_api_keys: v.nullable(v.string()),
          user_passkeys: v.optional(v.array(v.any())),
          sidebar_tags: v.optional(v.array(v.any())),
          sidebar_category_ids: v.optional(v.array(v.any())),
          display_sidebar_tags: v.optional(v.boolean()),
          can_pick_theme_with_custom_homepage: v.optional(v.boolean()),
          user_auth_tokens: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              client_ip: v.string(),
              location: v.string(),
              browser: v.string(),
              device: v.string(),
              os: v.string(),
              icon: v.string(),
              created_at: v.string(),
              seen_at: v.string(),
              is_active: v.boolean(),
            }),
          ),
          user_notification_schedule: v.strictObject({
            enabled: v.boolean(),
            day_0_start_time: v.pipe(v.number(), v.integer()),
            day_0_end_time: v.pipe(v.number(), v.integer()),
            day_1_start_time: v.pipe(v.number(), v.integer()),
            day_1_end_time: v.pipe(v.number(), v.integer()),
            day_2_start_time: v.pipe(v.number(), v.integer()),
            day_2_end_time: v.pipe(v.number(), v.integer()),
            day_3_start_time: v.pipe(v.number(), v.integer()),
            day_3_end_time: v.pipe(v.number(), v.integer()),
            day_4_start_time: v.pipe(v.number(), v.integer()),
            day_4_end_time: v.pipe(v.number(), v.integer()),
            day_5_start_time: v.pipe(v.number(), v.integer()),
            day_5_end_time: v.pipe(v.number(), v.integer()),
            day_6_start_time: v.pipe(v.number(), v.integer()),
            day_6_end_time: v.pipe(v.number(), v.integer()),
          }),
          use_logo_small_as_avatar: v.boolean(),
          featured_user_badge_ids: v.array(v.any()),
          invited_by: v.nullable(v.string()),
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
          group_users: v.array(
            v.strictObject({
              group_id: v.pipe(v.number(), v.integer()),
              user_id: v.pipe(v.number(), v.integer()),
              notification_level: v.pipe(v.number(), v.integer()),
              owner: v.optional(v.boolean()),
            }),
          ),
          user_option: v.strictObject({
            user_id: v.pipe(v.number(), v.integer()),
            mailing_list_mode: v.boolean(),
            mailing_list_mode_frequency: v.pipe(v.number(), v.integer()),
            email_digests: v.boolean(),
            email_level: v.pipe(v.number(), v.integer()),
            email_messages_level: v.pipe(v.number(), v.integer()),
            external_links_in_new_tab: v.boolean(),
            bookmark_auto_delete_preference: v.optional(v.pipe(v.number(), v.integer())),
            color_scheme_id: v.nullable(v.string()),
            dark_scheme_id: v.nullable(v.string()),
            dynamic_favicon: v.boolean(),
            enable_quoting: v.boolean(),
            enable_smart_lists: v.boolean(),
            enable_markdown_monospace_font: v.boolean(),
            digest_after_minutes: v.pipe(v.number(), v.integer()),
            automatically_unpin_topics: v.boolean(),
            auto_track_topics_after_msecs: v.pipe(v.number(), v.integer()),
            notification_level_when_replying: v.pipe(v.number(), v.integer()),
            new_topic_duration_minutes: v.pipe(v.number(), v.integer()),
            email_previous_replies: v.pipe(v.number(), v.integer()),
            email_in_reply_to: v.boolean(),
            like_notification_frequency: v.pipe(v.number(), v.integer()),
            notify_on_linked_posts: v.boolean(),
            push_notification_level: v.string(),
            enable_upcoming_change_available_notifications: v.boolean(),
            include_tl0_in_digests: v.boolean(),
            theme_ids: v.array(v.any()),
            theme_key_seq: v.pipe(v.number(), v.integer()),
            allow_private_messages: v.boolean(),
            enable_allowed_pm_users: v.boolean(),
            homepage_id: v.nullable(v.string()),
            hide_profile_and_presence: v.boolean(),
            hide_profile: v.boolean(),
            hide_presence: v.boolean(),
            text_size: v.string(),
            text_size_seq: v.pipe(v.number(), v.integer()),
            title_count_mode: v.string(),
            timezone: v.nullable(v.string()),
            skip_new_user_tips: v.boolean(),
            default_calendar: v.optional(v.string()),
            oldest_search_log_date: v.optional(v.nullable(v.string())),
            sidebar_link_to_filtered_list: v.optional(v.boolean()),
            sidebar_show_count_of_new_items: v.optional(v.boolean()),
            watched_precedence_over_muted: v.optional(v.boolean()),
            seen_popups: v.optional(v.nullable(v.array(v.any()))),
            composition_mode: v.optional(v.pipe(v.number(), v.integer())),
            interface_color_mode: v.pipe(v.number(), v.integer()),
            automatically_translate: v.boolean(),
            understood_languages: v.array(v.string()),
            hidden_composer_toolbar_buttons: v.array(v.string()),
            show_original_content: v.boolean(),
            send_shortcut: v.string(),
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
      v.object({
        username: v.string(),
        upload_id: v.optional(v.pipe(v.number(), v.integer())),
        associated_account_id: v.optional(v.pipe(v.number(), v.integer())),
        type: v.string(),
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
            id: v.pipe(v.number(), v.integer()),
            likes_received: v.pipe(v.number(), v.integer()),
            likes_given: v.pipe(v.number(), v.integer()),
            topics_entered: v.pipe(v.number(), v.integer()),
            topic_count: v.pipe(v.number(), v.integer()),
            post_count: v.pipe(v.number(), v.integer()),
            posts_read: v.pipe(v.number(), v.integer()),
            days_visited: v.pipe(v.number(), v.integer()),
            user: v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              username: v.string(),
              name: v.nullable(v.string()),
              avatar_template: v.string(),
              title: v.nullable(v.string()),
            }),
          }),
        ),
        meta: v.strictObject({
          last_updated_at: v.nullable(v.string()),
          total_rows_directory_items: v.pipe(v.number(), v.integer()),
          load_more_directory_items: v.string(),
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
        delete_posts: v.optional(v.boolean()),
        block_email: v.optional(v.boolean()),
        block_urls: v.optional(v.boolean()),
        block_ip: v.optional(v.boolean()),
      }),
    )
    .output(v.strictObject({ deleted: v.boolean() })),
  putAdminUsersIdActivateJson: oc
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
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
  putAdminUsersIdDeactivateJson: oc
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
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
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
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) })),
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
        gravatar_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
        gravatar_avatar_template: v.nullable(v.string()),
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
            excerpt: v.string(),
            action_type: v.pipe(v.number(), v.integer()),
            created_at: v.string(),
            avatar_template: v.string(),
            acting_avatar_template: v.string(),
            slug: v.string(),
            topic_id: v.pipe(v.number(), v.integer()),
            target_user_id: v.pipe(v.number(), v.integer()),
            target_name: v.nullable(v.string()),
            target_username: v.string(),
            post_number: v.pipe(v.number(), v.integer()),
            post_id: v.nullable(v.string()),
            username: v.string(),
            name: v.nullable(v.string()),
            user_id: v.pipe(v.number(), v.integer()),
            acting_username: v.string(),
            acting_name: v.nullable(v.string()),
            acting_user_id: v.pipe(v.number(), v.integer()),
            title: v.string(),
            deleted: v.boolean(),
            hidden: v.nullable(v.string()),
            post_type: v.nullable(v.string()),
            action_code: v.nullable(v.string()),
            category_id: v.pipe(v.number(), v.integer()),
            closed: v.boolean(),
            archived: v.boolean(),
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
    .input(v.strictObject({ login: v.string() }))
    .output(v.strictObject({ success: v.string(), user_found: v.boolean() })),
  putUsersPasswordResetTokenJson: oc
    .route({
      method: 'PUT',
      path: '/users/password-reset/{token}.json',
      tags: ['Users'],
      summary: 'Change password',
      successDescription: 'success response',
    })
    .input(v.object({ token: v.string(), username: v.string(), password: v.string() })),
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
        email: v.string(),
        secondary_emails: v.array(v.any()),
        unconfirmed_emails: v.array(v.any()),
        associated_accounts: v.array(v.any()),
      }),
    ),
}
