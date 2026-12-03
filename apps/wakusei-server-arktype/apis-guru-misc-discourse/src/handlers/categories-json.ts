import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCategoriesJson = os
  .route({
    method: 'GET',
    path: '/categories.json',
    tags: ['Categories'],
    summary: 'Retrieves a list of categories',
    successDescription: 'success response',
  })
  .input(
    type({
      'include_subcategories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true'),
    }),
  )
  .output(
    type({
      category_list: type({
        can_create_category: 'boolean',
        can_create_topic: 'boolean',
        categories: type(
          type({
            can_edit: 'boolean',
            color: 'string',
            default_list_filter: 'string',
            default_top_period: 'string',
            default_view: 'string | null',
            description: 'string | null',
            description_excerpt: 'string | null',
            description_text: 'string | null',
            has_children: 'boolean',
            id: 'number.integer',
            'is_uncategorized?': 'boolean',
            minimum_required_tags: 'number.integer',
            name: 'string',
            navigate_to_first_post_after_read: 'boolean',
            notification_level: 'number.integer',
            num_featured_topics: 'number.integer',
            permission: 'number.integer',
            position: 'number.integer',
            post_count: 'number.integer',
            read_restricted: 'boolean',
            show_subcategory_list: 'boolean',
            slug: 'string',
            sort_ascending: 'string | null',
            sort_order: 'string | null',
            subcategory_ids: 'unknown[]',
            'subcategory_list?': 'unknown[] | null',
            subcategory_list_style: 'string',
            text_color: 'string',
            topic_count: 'number.integer',
            topic_template: 'string | null',
            topic_url: 'string | null',
            topics_all_time: 'number.integer',
            topics_day: 'number.integer',
            topics_month: 'number.integer',
            topics_week: 'number.integer',
            topics_year: 'number.integer',
            uploaded_background: 'string | null',
            uploaded_logo: 'string | null',
            uploaded_logo_dark: 'string | null',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategoriesJson = os
  .route({
    method: 'POST',
    path: '/categories.json',
    tags: ['Categories'],
    summary: 'Creates a category',
    successDescription: 'success response',
  })
  .input(
    type({
      'allow_badges?': 'boolean',
      'color?': 'string',
      'form_template_ids?': 'unknown[]',
      name: 'string',
      'parent_category_id?': 'number.integer',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'slug?': 'string',
      'text_color?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      '+': 'reject',
    }),
  )
  .output(
    type({
      category: type({
        all_topics_wiki: 'boolean',
        allow_badges: 'boolean',
        'allow_global_tags?': 'boolean',
        allow_unlimited_owner_edits_on_first_post: 'boolean',
        'allowed_tag_groups?': 'unknown[]',
        'allowed_tags?': 'unknown[]',
        auto_close_based_on_last_post: 'boolean',
        auto_close_hours: 'string | null',
        available_groups: 'unknown[]',
        can_delete: 'boolean',
        can_edit: 'boolean',
        color: 'string',
        custom_fields: type({ '+': 'reject' }),
        default_list_filter: 'string',
        default_slow_mode_seconds: 'string | null',
        default_top_period: 'string',
        default_view: 'string | null',
        description: 'string | null',
        description_excerpt: 'string | null',
        description_text: 'string | null',
        email_in: 'string | null',
        email_in_allow_strangers: 'boolean',
        'form_template_ids?': 'unknown[]',
        group_permissions: type(
          type({ group_name: 'string', permission_type: 'number.integer', '+': 'reject' }),
        ).array(),
        has_children: 'string | null',
        id: 'number.integer',
        mailinglist_mirror: 'boolean',
        minimum_required_tags: 'number.integer',
        name: 'string',
        navigate_to_first_post_after_read: 'boolean',
        notification_level: 'number.integer',
        num_featured_topics: 'number.integer',
        permission: 'number.integer | null',
        position: 'number.integer',
        post_count: 'number.integer',
        read_only_banner: 'string | null',
        read_restricted: 'boolean',
        required_tag_groups: type(
          type({ min_count: 'number.integer', name: 'string', '+': 'reject' }),
        ).array(),
        search_priority: 'number.integer',
        show_subcategory_list: 'boolean',
        slug: 'string',
        sort_ascending: 'string | null',
        sort_order: 'string | null',
        subcategory_list_style: 'string',
        text_color: 'string',
        topic_count: 'number.integer',
        topic_featured_link_allowed: 'boolean',
        topic_template: 'string | null',
        topic_url: 'string | null',
        uploaded_background: 'string | null',
        uploaded_logo: 'string | null',
        uploaded_logo_dark: 'string | null',
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
