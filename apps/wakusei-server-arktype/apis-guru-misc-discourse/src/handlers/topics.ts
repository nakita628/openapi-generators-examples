import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTopicsPrivateMessagesSentUsernameJson = os
  .route({
    method: 'GET',
    path: '/topics/private-messages-sent/{username}.json',
    tags: ['Private Messages'],
    summary: 'Get a list of private messages sent for a user',
    successDescription: 'private messages',
  })
  .input(type({ username: type('string') }))
  .output(
    type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'allowed_user_count?': 'number.integer',
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'string | null',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string | null',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'participants?': 'unknown[]',
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'title?': 'string',
            'unpinned?': 'string | null',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string | null',
          'username?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsPrivateMessagesUsernameJson = os
  .route({
    method: 'GET',
    path: '/topics/private-messages/{username}.json',
    tags: ['Private Messages'],
    summary: 'Get a list of private messages for a user',
    successDescription: 'private messages',
  })
  .input(type({ username: type('string') }))
  .output(
    type({
      'primary_groups?': 'unknown[]',
      'topic_list?': type({
        'can_create_topic?': 'boolean',
        'draft?': 'string | null',
        'draft_key?': 'string',
        'draft_sequence?': 'number.integer',
        'per_page?': 'number.integer',
        'topics?': type(
          type({
            'allowed_user_count?': 'number.integer',
            'archetype?': 'string',
            'archived?': 'boolean',
            'bookmarked?': 'boolean',
            'bumped?': 'boolean',
            'bumped_at?': 'string',
            'category_id?': 'string | null',
            'closed?': 'boolean',
            'created_at?': 'string',
            'fancy_title?': 'string',
            'featured_link?': 'string | null',
            'has_summary?': 'boolean',
            'highest_post_number?': 'number.integer',
            'id?': 'number.integer',
            'image_url?': 'string | null',
            'last_posted_at?': 'string',
            'last_poster_username?': 'string',
            'last_read_post_number?': 'number.integer',
            'like_count?': 'number.integer',
            'liked?': 'boolean',
            'notification_level?': 'number.integer',
            'participants?': type(
              type({
                'description?': 'string | null',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'pinned?': 'boolean',
            'pinned_globally?': 'boolean',
            'posters?': type(
              type({
                'description?': 'string',
                'extras?': 'string',
                'primary_group_id?': 'string | null',
                'user_id?': 'number.integer',
              }),
            ).array(),
            'posts_count?': 'number.integer',
            'reply_count?': 'number.integer',
            'slug?': 'string',
            'title?': 'string',
            'unpinned?': 'string | null',
            'unread_posts?': 'number.integer',
            'unseen?': 'boolean',
            'views?': 'number.integer',
            'visible?': 'boolean',
          }),
        ).array(),
      }),
      'users?': type(
        type({
          'avatar_template?': 'string',
          'id?': 'number.integer',
          'name?': 'string',
          'username?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
