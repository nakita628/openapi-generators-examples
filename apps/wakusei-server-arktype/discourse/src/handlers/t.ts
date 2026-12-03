import { os } from '@orpc/server'
import { type } from 'arktype'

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
      'post_stream?': type({
        'posts?': type(
          type({
            'id?': 'number.integer',
            'name?': 'string | null',
            'username?': 'string',
            'avatar_template?': 'string',
            'created_at?': 'string',
            'cooked?': 'string',
            'post_number?': 'number.integer',
            'post_type?': 'number.integer',
            'updated_at?': 'string',
            'reply_count?': 'number.integer',
            'reply_to_post_number?': 'string | null',
            'quote_count?': 'number.integer',
            'incoming_link_count?': 'number.integer',
            'reads?': 'number.integer',
            'readers_count?': 'number.integer',
            'score?': 'number',
            'yours?': 'boolean',
            'topic_id?': 'number.integer',
            'topic_slug?': 'string',
            'display_username?': 'string | null',
            'primary_group_name?': 'string | null',
            'flair_name?': 'string | null',
            'flair_url?': 'string | null',
            'flair_bg_color?': 'string | null',
            'flair_color?': 'string | null',
            'version?': 'number.integer',
            'can_edit?': 'boolean',
            'can_delete?': 'boolean',
            'can_recover?': 'boolean',
            'can_wiki?': 'boolean',
            'read?': 'boolean',
            'user_title?': 'string | null',
            'actions_summary?': type(
              type({ 'id?': 'number.integer', 'can_act?': 'boolean' }),
            ).array(),
            'moderator?': 'boolean',
            'admin?': 'boolean',
            'staff?': 'boolean',
            'user_id?': 'number.integer',
            'hidden?': 'boolean',
            'trust_level?': 'number.integer',
            'deleted_at?': 'string | null',
            'user_deleted?': 'boolean',
            'edit_reason?': 'string | null',
            'can_view_edit_history?': 'boolean',
            'wiki?': 'boolean',
            'reviewable_id?': 'number.integer',
            'reviewable_score_count?': 'number.integer',
            'reviewable_score_pending_count?': 'number.integer',
          }),
        ).array(),
      }),
      'id?': 'number.integer',
    }),
  )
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
      post_stream: type({
        posts: type(
          type({
            id: 'number.integer',
            name: 'string',
            username: 'string',
            avatar_template: 'string',
            created_at: 'string',
            cooked: 'string',
            post_number: 'number.integer',
            post_type: 'number.integer',
            updated_at: 'string',
            reply_count: 'number.integer',
            reply_to_post_number: 'string | null',
            quote_count: 'number.integer',
            incoming_link_count: 'number.integer',
            reads: 'number.integer',
            readers_count: 'number.integer',
            score: 'number',
            yours: 'boolean',
            topic_id: 'number.integer',
            topic_slug: 'string',
            display_username: 'string',
            primary_group_name: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            version: 'number.integer',
            can_edit: 'boolean',
            can_delete: 'boolean',
            can_recover: 'boolean',
            'can_see_hidden_post?': 'boolean',
            can_wiki: 'boolean',
            link_counts: type(
              type({
                url: 'string',
                internal: 'boolean',
                reflection: 'boolean',
                title: 'string',
                clicks: 'number.integer',
                '+': 'reject',
              }),
            ).array(),
            read: 'boolean',
            user_title: 'string | null',
            bookmarked: 'boolean',
            actions_summary: type(
              type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
            ).array(),
            moderator: 'boolean',
            admin: 'boolean',
            staff: 'boolean',
            user_id: 'number.integer',
            hidden: 'boolean',
            trust_level: 'number.integer',
            deleted_at: 'string | null',
            user_deleted: 'boolean',
            edit_reason: 'string | null',
            can_view_edit_history: 'boolean',
            wiki: 'boolean',
            reviewable_id: 'number.integer',
            reviewable_score_count: 'number.integer',
            reviewable_score_pending_count: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        stream: 'unknown[]',
        '+': 'reject',
      }),
      timeline_lookup: 'unknown[]',
      suggested_topics: type(
        type({
          id: 'number.integer',
          title: 'string',
          fancy_title: 'string',
          slug: 'string',
          posts_count: 'number.integer',
          reply_count: 'number.integer',
          highest_post_number: 'number.integer',
          image_url: 'string | null',
          created_at: 'string',
          last_posted_at: 'string | null',
          bumped: 'boolean',
          bumped_at: 'string',
          archetype: 'string',
          unseen: 'boolean',
          pinned: 'boolean',
          unpinned: 'string | null',
          excerpt: 'string',
          visible: 'boolean',
          closed: 'boolean',
          archived: 'boolean',
          bookmarked: 'string | null',
          liked: 'string | null',
          tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
          tags_descriptions: type({ '+': 'reject' }),
          like_count: 'number.integer',
          views: 'number.integer',
          category_id: 'number.integer',
          featured_link: 'string | null',
          posters: type(
            type({
              extras: 'string',
              description: 'string',
              user: type({
                id: 'number.integer',
                username: 'string',
                name: 'string',
                avatar_template: 'string',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
      tags_descriptions: type({ '+': 'reject' }),
      id: 'number.integer',
      title: 'string',
      fancy_title: 'string',
      posts_count: 'number.integer',
      created_at: 'string',
      views: 'number.integer',
      reply_count: 'number.integer',
      like_count: 'number.integer',
      last_posted_at: 'string | null',
      visible: 'boolean',
      closed: 'boolean',
      archived: 'boolean',
      has_summary: 'boolean',
      archetype: 'string',
      slug: 'string',
      category_id: 'number.integer',
      word_count: 'number.integer | null',
      deleted_at: 'string | null',
      user_id: 'number.integer',
      featured_link: 'string | null',
      pinned_globally: 'boolean',
      pinned_at: 'string | null',
      pinned_until: 'string | null',
      image_url: 'string | null',
      slow_mode_seconds: 'number.integer',
      draft: 'string | null',
      draft_key: 'string',
      draft_sequence: 'number.integer',
      unpinned: 'string | null',
      pinned: 'boolean',
      'current_post_number?': 'number.integer',
      highest_post_number: 'number.integer | null',
      deleted_by: 'string | null',
      has_deleted: 'boolean',
      actions_summary: type(
        type({
          id: 'number.integer',
          count: 'number.integer',
          hidden: 'boolean',
          can_act: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      chunk_size: 'number.integer',
      bookmarked: 'boolean',
      bookmarks: 'unknown[]',
      topic_timer: 'string | null',
      message_bus_last_id: 'number.integer',
      participant_count: 'number.integer',
      show_read_indicator: 'boolean',
      thumbnails: 'string | null',
      slow_mode_enabled_until: 'string | null',
      details: type({
        can_edit: 'boolean',
        notification_level: 'number.integer',
        can_move_posts: 'boolean',
        can_delete: 'boolean',
        can_remove_allowed_users: 'boolean',
        can_create_post: 'boolean',
        can_reply_as_new_topic: 'boolean',
        'can_invite_to?': 'boolean',
        'can_invite_via_email?': 'boolean',
        'can_flag_topic?': 'boolean',
        can_convert_topic: 'boolean',
        can_review_topic: 'boolean',
        can_close_topic: 'boolean',
        can_archive_topic: 'boolean',
        can_split_merge_topic: 'boolean',
        can_edit_staff_notes: 'boolean',
        can_toggle_topic_visibility: 'boolean',
        can_pin_unpin_topic: 'boolean',
        'can_banner_topic?': 'boolean',
        can_moderate_category: 'boolean',
        can_remove_self_id: 'number.integer',
        'participants?': type(
          type({
            id: 'number.integer',
            username: 'string',
            name: 'string',
            avatar_template: 'string',
            post_count: 'number.integer',
            primary_group_name: 'string | null',
            flair_name: 'string | null',
            flair_url: 'string | null',
            flair_color: 'string | null',
            flair_bg_color: 'string | null',
            'flair_group_id?': 'number.integer | null',
            admin: 'boolean',
            moderator: 'boolean',
            trust_level: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        created_by: type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        last_poster: type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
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
      'topic?': type({ 'title?': 'string', 'category_id?': 'number.integer' }),
    }),
  )
  .output(
    type({
      'basic_topic?': type({
        'id?': 'number.integer',
        'title?': 'string',
        'fancy_title?': 'string',
        'slug?': 'string',
        'posts_count?': 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdInviteJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/invite.json',
    tags: ['Topics', 'Invites'],
    summary: 'Invite to topic',
    successDescription: 'topic updated',
  })
  .input(type({ id: type('string'), 'user?': type('string'), 'email?': type('string') }))
  .output(
    type({
      'user?': type({
        'id?': 'number.integer',
        'username?': 'string',
        'name?': 'string',
        'avatar_template?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdInviteGroupJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/invite-group.json',
    tags: ['Topics', 'Invites'],
    summary: 'Invite group to topic',
    successDescription: 'invites to a PM',
  })
  .input(
    type({
      id: type('string'),
      'group?': type('string').describe('The name of the group to invite'),
      'should_notify?': type('boolean').describe(
        'Whether to notify the group, it defaults to true',
      ),
    }),
  )
  .output(type({ 'group?': type({ 'id?': 'number.integer', 'name?': 'string' }) }))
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
      status: type("'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'"),
      enabled: type("'true' | 'false'"),
      'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
    }),
  )
  .output(type({ 'success?': 'string', 'topic_status_update?': 'string | null' }))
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
      'time?': type('string'),
      'status_type?': type('string'),
      'based_on_last_post?': type('boolean'),
      'category_id?': type('number.integer'),
    }),
  )
  .output(
    type({
      'success?': 'string',
      'execute_at?': 'string',
      'duration?': 'string | null',
      'based_on_last_post?': 'boolean',
      'closed?': 'boolean',
      'category_id?': 'number.integer | null',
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
