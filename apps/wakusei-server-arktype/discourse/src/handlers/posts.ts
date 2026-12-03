import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPostsIdJson = os
  .route({
    method: 'GET',
    path: '/posts/{id}.json',
    tags: ['Posts'],
    summary: 'Retrieve a single post',
    description:
      'This endpoint can be used to get the number of likes on a post using the\n`actions_summary` property in the response. `actions_summary` responses\nwith the id of `2` signify a `like`. If there are no `actions_summary`\nitems with the id of `2`, that means there are 0 likes. Other ids likely\nrefer to various different flag types.\n',
    successDescription: 'single reviewable post',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      id: 'number.integer',
      username: 'string',
      avatar_template: 'string',
      created_at: 'string',
      cooked: 'string',
      post_number: 'number.integer',
      post_type: 'number.integer',
      posts_count: 'number.integer',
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
      primary_group_name: 'string | null',
      flair_name: 'string | null',
      flair_url: 'string | null',
      flair_bg_color: 'string | null',
      flair_color: 'string | null',
      'flair_group_id?': 'number.integer | null',
      version: 'number.integer',
      can_edit: 'boolean',
      can_delete: 'boolean',
      can_recover: 'boolean',
      'can_see_hidden_post?': 'boolean',
      can_wiki: 'boolean',
      user_title: 'string | null',
      bookmarked: 'boolean',
      raw: 'string',
      actions_summary: type(
        type({
          id: type('number.integer').describe('`2`: like, `3`, `4`, `6`, `7`, `8`: flag'),
          'count?': 'number.integer',
          'acted?': 'boolean',
          'can_undo?': 'boolean',
          'can_act?': 'boolean',
          '+': 'reject',
        }),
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
      reviewable_id: 'number.integer | null',
      reviewable_score_count: 'number.integer',
      reviewable_score_pending_count: 'number.integer',
      post_url: 'string',
      'mentioned_users?': 'unknown[]',
      'name?': 'string | null',
      'display_username?': 'string | null',
      '+': 'delete',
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
  .input(
    type({
      id: type('string'),
      'post?': type({ raw: 'string', 'edit_reason?': 'string', '+': 'reject' }),
      'bypass_bump?': type('boolean').describe(
        'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
      ),
    }),
  )
  .output(
    type({
      post: type({
        id: 'number.integer',
        username: 'string',
        avatar_template: 'string',
        created_at: 'string',
        cooked: 'string',
        post_number: 'number.integer',
        post_type: 'number.integer',
        posts_count: 'number.integer',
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
        primary_group_name: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        'flair_group_id?': 'number.integer | null',
        'badges_granted?': 'unknown[]',
        version: 'number.integer',
        can_edit: 'boolean',
        can_delete: 'boolean',
        can_recover: 'boolean',
        'can_see_hidden_post?': 'boolean',
        can_wiki: 'boolean',
        user_title: 'string | null',
        bookmarked: 'boolean',
        raw: 'string',
        actions_summary: type(
          type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
        ).array(),
        moderator: 'boolean',
        admin: 'boolean',
        staff: 'boolean',
        user_id: 'number.integer',
        draft_sequence: 'number.integer',
        hidden: 'boolean',
        trust_level: 'number.integer',
        deleted_at: 'string | null',
        user_deleted: 'boolean',
        edit_reason: 'string | null',
        can_view_edit_history: 'boolean',
        wiki: 'boolean',
        reviewable_id: 'number.integer | null',
        reviewable_score_count: 'number.integer',
        reviewable_score_pending_count: 'number.integer',
        post_url: 'string',
        'post_localizations?': 'unknown[]',
        'mentioned_users?': 'unknown[]',
        'name?': 'string | null',
        'display_username?': 'string | null',
        '+': 'reject',
      }),
      '+': 'reject',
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
      type({
        id: 'number.integer',
        name: 'string | null',
        username: 'string',
        avatar_template: 'string',
        created_at: 'string',
        cooked: 'string',
        post_number: 'number.integer',
        post_type: 'number.integer',
        posts_count: 'number.integer',
        updated_at: 'string',
        reply_count: 'number.integer',
        reply_to_post_number: 'number.integer',
        quote_count: 'number.integer',
        incoming_link_count: 'number.integer',
        reads: 'number.integer',
        readers_count: 'number.integer',
        score: 'number',
        yours: 'boolean',
        topic_id: 'number.integer',
        topic_slug: 'string',
        display_username: 'string | null',
        primary_group_name: 'string | null',
        flair_name: 'string | null',
        flair_url: 'string | null',
        flair_bg_color: 'string | null',
        flair_color: 'string | null',
        'flair_group_id?': 'number.integer | null',
        version: 'number.integer',
        can_edit: 'boolean',
        can_delete: 'boolean',
        can_recover: 'boolean',
        can_see_hidden_post: 'boolean',
        can_wiki: 'boolean',
        user_title: 'string | null',
        reply_to_user: type({
          'id?': 'number.integer',
          username: 'string',
          'name?': 'string',
          avatar_template: 'string',
          '+': 'reject',
        }),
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
        reviewable_id: 'number.integer | null',
        reviewable_score_count: 'number.integer',
        reviewable_score_pending_count: 'number.integer',
        post_url: 'string',
      }),
    )
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(
    type({
      id: type('string'),
      locked: type('string').describe('Whether to lock the post (true/false)'),
    }),
  )
  .output(type({ locked: type('boolean').describe('Whether the post is locked') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
