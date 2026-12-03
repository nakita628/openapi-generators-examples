import { os } from '@orpc/server'
import { type } from 'arktype'

export const putTIdJson = os
  .route({
    method: 'PUT',
    path: '/t/-/{id}.json',
    tags: ['Topics'],
    summary: 'Update a topic',
    successDescription: 'topic updated',
  })
  .input(
    type({
      id: type('string'),
      'topic?': type({ 'category_id?': 'number.integer', 'title?': 'string' }),
    }),
  )
  .output(
    type({
      'basic_topic?': type({
        'fancy_title?': 'string',
        'id?': 'number.integer',
        'posts_count?': 'number.integer',
        'slug?': 'string',
        'title?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTExternalIdExternalIdJson = os
  .route({
    method: 'GET',
    path: '/t/external_id/{external_id}.json',
    tags: ['Topics'],
    summary: 'Get topic by external_id',
  })
  .input(type({ external_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTIdJson = os
  .route({
    method: 'GET',
    path: '/t/{id}.json',
    tags: ['Topics'],
    summary: 'Get a single topic',
    successDescription: 'specific posts',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      actions_summary: type(
        type({
          can_act: 'boolean',
          count: 'number.integer',
          hidden: 'boolean',
          id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      archetype: 'string',
      archived: 'boolean',
      bookmarked: 'boolean',
      bookmarks: 'unknown[]',
      category_id: 'number.integer',
      chunk_size: 'number.integer',
      closed: 'boolean',
      created_at: 'string',
      'current_post_number?': 'number.integer',
      deleted_at: 'string | null',
      deleted_by: 'string | null',
      details: type({
        can_archive_topic: 'boolean',
        can_close_topic: 'boolean',
        can_convert_topic: 'boolean',
        can_create_post: 'boolean',
        can_delete: 'boolean',
        can_edit: 'boolean',
        can_edit_staff_notes: 'boolean',
        'can_flag_topic?': 'boolean',
        'can_invite_to?': 'boolean',
        'can_invite_via_email?': 'boolean',
        can_moderate_category: 'boolean',
        can_move_posts: 'boolean',
        can_pin_unpin_topic: 'boolean',
        can_remove_allowed_users: 'boolean',
        can_remove_self_id: 'number.integer',
        can_reply_as_new_topic: 'boolean',
        can_review_topic: 'boolean',
        can_split_merge_topic: 'boolean',
        can_toggle_topic_visibility: 'boolean',
        created_by: type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
        last_poster: type({
          avatar_template: 'string',
          id: 'number.integer',
          name: 'string',
          username: 'string',
          '+': 'reject',
        }),
        notification_level: 'number.integer',
        'participants?': type(
          type({
            admin: 'boolean',
            avatar_template: 'string',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            id: 'number.integer',
            moderator: 'boolean',
            name: 'string',
            post_count: 'number.integer',
            primary_group_name: 'string | null',
            trust_level: 'number.integer',
            username: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      draft: 'string | null',
      draft_key: 'string',
      draft_sequence: 'number.integer',
      fancy_title: 'string',
      featured_link: 'string | null',
      has_deleted: 'boolean',
      has_summary: 'boolean',
      highest_post_number: 'number.integer | null',
      id: 'number.integer',
      image_url: 'string | null',
      last_posted_at: 'string | null',
      like_count: 'number.integer',
      message_bus_last_id: 'number.integer',
      participant_count: 'number.integer',
      pinned: 'boolean',
      pinned_at: 'string | null',
      pinned_globally: 'boolean',
      pinned_until: 'string | null',
      post_stream: type({
        posts: type(
          type({
            actions_summary: type(
              type({ can_act: 'boolean', id: 'number.integer', '+': 'reject' }),
            ).array(),
            admin: 'boolean',
            avatar_template: 'string',
            bookmarked: 'boolean',
            can_delete: 'boolean',
            can_edit: 'boolean',
            can_recover: 'boolean',
            can_view_edit_history: 'boolean',
            can_wiki: 'boolean',
            cooked: 'string',
            created_at: 'string',
            deleted_at: 'string | null',
            display_username: 'string',
            edit_reason: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            hidden: 'boolean',
            id: 'number.integer',
            incoming_link_count: 'number.integer',
            link_counts: type(
              type({
                clicks: 'number.integer',
                internal: 'boolean',
                reflection: 'boolean',
                title: 'string',
                url: 'string',
                '+': 'reject',
              }),
            ).array(),
            moderator: 'boolean',
            name: 'string',
            post_number: 'number.integer',
            post_type: 'number.integer',
            primary_group_name: 'string | null',
            quote_count: 'number.integer',
            read: 'boolean',
            readers_count: 'number.integer',
            reads: 'number.integer',
            reply_count: 'number.integer',
            reply_to_post_number: 'string | null',
            reviewable_id: 'number.integer',
            reviewable_score_count: 'number.integer',
            reviewable_score_pending_count: 'number.integer',
            score: 'number.integer',
            staff: 'boolean',
            topic_id: 'number.integer',
            topic_slug: 'string',
            trust_level: 'number.integer',
            updated_at: 'string',
            user_deleted: 'boolean',
            user_id: 'number.integer',
            user_title: 'string | null',
            username: 'string',
            version: 'number.integer',
            wiki: 'boolean',
            yours: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        stream: 'unknown[]',
        '+': 'reject',
      }),
      posts_count: 'number.integer',
      reply_count: 'number.integer',
      show_read_indicator: 'boolean',
      slow_mode_enabled_until: 'string | null',
      slow_mode_seconds: 'number.integer',
      slug: 'string',
      suggested_topics: type(
        type({
          archetype: 'string',
          archived: 'boolean',
          bookmarked: 'string | null',
          bumped: 'boolean',
          bumped_at: 'string',
          category_id: 'number.integer',
          closed: 'boolean',
          created_at: 'string',
          excerpt: 'string',
          fancy_title: 'string',
          featured_link: 'string | null',
          highest_post_number: 'number.integer',
          id: 'number.integer',
          image_url: 'string | null',
          last_posted_at: 'string | null',
          like_count: 'number.integer',
          liked: 'string | null',
          pinned: 'boolean',
          posters: type(
            type({
              description: 'string',
              extras: 'string',
              user: type({
                avatar_template: 'string',
                id: 'number.integer',
                name: 'string',
                username: 'string',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          posts_count: 'number.integer',
          reply_count: 'number.integer',
          slug: 'string',
          tags: 'unknown[]',
          tags_descriptions: type({ '+': 'reject' }),
          title: 'string',
          unpinned: 'string | null',
          unseen: 'boolean',
          views: 'number.integer',
          visible: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      tags: 'unknown[]',
      tags_descriptions: type({ '+': 'reject' }),
      thumbnails: 'string | null',
      timeline_lookup: 'unknown[]',
      title: 'string',
      topic_timer: 'string | null',
      unpinned: 'string | null',
      user_id: 'number.integer',
      views: 'number.integer',
      visible: 'boolean',
      word_count: 'number.integer | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTIdJson = os
  .route({
    method: 'DELETE',
    path: '/t/{id}.json',
    tags: ['Topics'],
    summary: 'Remove a topic',
    successDescription: 'specific posts',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTIdBookmarkJson = os
  .route({
    method: 'PUT',
    path: '/t/{id}/bookmark.json',
    tags: ['Topics'],
    summary: 'Bookmark topic',
    successDescription: 'topic updated',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTIdChangeTimestampJson = os
  .route({
    method: 'PUT',
    path: '/t/{id}/change-timestamp.json',
    tags: ['Topics'],
    summary: 'Update topic timestamp',
    successDescription: 'topic updated',
  })
  .input(type({ id: type('string'), timestamp: type('string') }))
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdInviteJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/invite.json',
    tags: ['Topics', 'Invites'],
    summary: 'Invite to topic',
    successDescription: 'topic updated',
  })
  .input(type({ id: type('string'), 'email?': type('string'), 'user?': type('string') }))
  .output(
    type({
      'user?': type({
        'avatar_template?': 'string',
        'id?': 'number.integer',
        'name?': 'string',
        'username?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdNotificationsJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/notifications.json',
    tags: ['Topics'],
    summary: 'Set notification level',
    successDescription: 'topic updated',
  })
  .input(type({ id: type('string'), notification_level: type("'0' | '1' | '2' | '3'") }))
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTIdPostsJson = os
  .route({
    method: 'GET',
    path: '/t/{id}/posts.json',
    tags: ['Topics'],
    summary: 'Get specific posts from a topic',
    successDescription: 'specific posts',
  })
  .input(type({ id: type('string'), 'post_ids[]': type('number.integer') }))
  .output(
    type({
      'id?': 'number.integer',
      'post_stream?': type({
        'posts?': type(
          type({
            'actions_summary?': type(
              type({ 'can_act?': 'boolean', 'id?': 'number.integer' }),
            ).array(),
            'admin?': 'boolean',
            'avatar_template?': 'string',
            'can_delete?': 'boolean',
            'can_edit?': 'boolean',
            'can_recover?': 'boolean',
            'can_view_edit_history?': 'boolean',
            'can_wiki?': 'boolean',
            'cooked?': 'string',
            'created_at?': 'string',
            'deleted_at?': 'string | null',
            'display_username?': 'string | null',
            'edit_reason?': 'string | null',
            'flair_bg_color?': 'string | null',
            'flair_color?': 'string | null',
            'flair_name?': 'string | null',
            'flair_url?': 'string | null',
            'hidden?': 'boolean',
            'id?': 'number.integer',
            'incoming_link_count?': 'number.integer',
            'moderator?': 'boolean',
            'name?': 'string | null',
            'post_number?': 'number.integer',
            'post_type?': 'number.integer',
            'primary_group_name?': 'string | null',
            'quote_count?': 'number.integer',
            'read?': 'boolean',
            'readers_count?': 'number.integer',
            'reads?': 'number.integer',
            'reply_count?': 'number.integer',
            'reply_to_post_number?': 'string | null',
            'reviewable_id?': 'number.integer',
            'reviewable_score_count?': 'number.integer',
            'reviewable_score_pending_count?': 'number.integer',
            'score?': 'number.integer',
            'staff?': 'boolean',
            'topic_id?': 'number.integer',
            'topic_slug?': 'string',
            'trust_level?': 'number.integer',
            'updated_at?': 'string',
            'user_deleted?': 'boolean',
            'user_id?': 'number.integer',
            'user_title?': 'string | null',
            'username?': 'string',
            'version?': 'number.integer',
            'wiki?': 'boolean',
            'yours?': 'boolean',
          }),
        ).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTIdStatusJson = os
  .route({
    method: 'PUT',
    path: '/t/{id}/status.json',
    tags: ['Topics'],
    summary: 'Update the status of a topic',
    successDescription: 'topic updated',
  })
  .input(
    type({
      id: type('string'),
      enabled: type("'true' | 'false'"),
      status: type("'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'"),
      'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
    }),
  )
  .output(type({ 'success?': 'string', 'topic_status_update?': 'string | null' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdTimerJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/timer.json',
    tags: ['Topics'],
    summary: 'Create topic timer',
    successDescription: 'topic updated',
  })
  .input(
    type({
      id: type('string'),
      'based_on_last_post?': type('boolean'),
      'category_id?': type('number.integer'),
      'status_type?': type('string'),
      'time?': type('string'),
    }),
  )
  .output(
    type({
      'based_on_last_post?': 'boolean',
      'category_id?': 'string | null',
      'closed?': 'boolean',
      'duration?': 'string | null',
      'execute_at?': 'string',
      'success?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
