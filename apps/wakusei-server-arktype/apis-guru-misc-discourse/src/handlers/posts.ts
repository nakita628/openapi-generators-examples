import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPostsIdJson = os
  .route({
    method: 'GET',
    path: '/posts/{id}.json',
    tags: ['Posts'],
    summary: 'Retrieve a single post',
    successDescription: 'latest posts',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'actions_summary?': type(type({ 'can_act?': 'boolean', 'id?': 'number.integer' })).array(),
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
      'raw?': 'string',
      'readers_count?': 'number.integer',
      'reads?': 'number.integer',
      'reply_count?': 'number.integer',
      'reply_to_post_number?': 'string | null',
      'reviewable_id?': 'string | null',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsIdJson = os
  .route({
    method: 'PUT',
    path: '/posts/{id}.json',
    tags: ['Posts'],
    summary: 'Update a single post',
    successDescription: 'post updated',
  })
  .input(type({ id: type('string'), 'post?': type({ 'edit_reason?': 'string', raw: 'string' }) }))
  .output(
    type({
      'post?': type({
        'actions_summary?': type(type({ 'can_act?': 'boolean', 'id?': 'number.integer' })).array(),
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
        'draft_sequence?': 'number.integer',
        'edit_reason?': 'string | null',
        'flair_bg_color?': 'string | null',
        'flair_color?': 'string | null',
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
        'readers_count?': 'number.integer',
        'reads?': 'number.integer',
        'reply_count?': 'number.integer',
        'reply_to_post_number?': 'string | null',
        'reviewable_id?': 'string | null',
        'reviewable_score_count?': 'number.integer',
        'reviewable_score_pending_count?': 'number.integer',
        'score?': 'number',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostsIdJson = os
  .route({
    method: 'DELETE',
    path: '/posts/{id}.json',
    tags: ['Posts'],
    summary: 'delete a single post',
    successDescription: 'success response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'force_destroy?': type('boolean').describe(
        'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsIdLockedJson = os
  .route({
    method: 'PUT',
    path: '/posts/{id}/locked.json',
    tags: ['Posts'],
    summary: 'Lock a post from being edited',
    successDescription: 'post updated',
  })
  .input(type({ id: type('string'), locked: type('string') }))
  .output(type({ 'locked?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsIdRepliesJson = os
  .route({
    method: 'GET',
    path: '/posts/{id}/replies.json',
    tags: ['Posts'],
    summary: 'List replies to a post',
    successDescription: 'post replies',
  })
  .input(type({ id: type('string') }))
  .output(
    type(
      type(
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
          display_username: 'string | null',
          edit_reason: 'string | null',
          flair_bg_color: 'string | null',
          flair_color: 'string | null',
          flair_name: 'string | null',
          flair_url: 'string | null',
          hidden: 'boolean',
          id: 'number.integer',
          incoming_link_count: 'number.integer',
          moderator: 'boolean',
          name: 'string | null',
          post_number: 'number.integer',
          post_type: 'number.integer',
          primary_group_name: 'string | null',
          quote_count: 'number.integer',
          readers_count: 'number.integer',
          reads: 'number.integer',
          reply_count: 'number.integer',
          reply_to_post_number: 'number.integer',
          reply_to_user: type({
            avatar_template: 'string',
            'name?': 'string',
            username: 'string',
            '+': 'reject',
          }),
          reviewable_id: 'string | null',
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
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
