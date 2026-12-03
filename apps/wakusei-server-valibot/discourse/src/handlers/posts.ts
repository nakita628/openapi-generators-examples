import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.string(),
      locked: v.pipe(v.string(), v.description('Whether to lock the post (true/false)')),
    }),
  )
  .output(v.object({ locked: v.pipe(v.boolean(), v.description('Whether the post is locked')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
