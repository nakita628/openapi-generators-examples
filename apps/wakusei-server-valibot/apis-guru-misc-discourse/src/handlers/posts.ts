import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPostsIdJson = os
  .route({
    method: 'GET',
    path: '/posts/{id}.json',
    tags: ['Posts'],
    summary: 'Retrieve a single post',
    successDescription: 'latest posts',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        actions_summary: v.array(
          v.partial(v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) })),
        ),
        admin: v.boolean(),
        avatar_template: v.string(),
        can_delete: v.boolean(),
        can_edit: v.boolean(),
        can_recover: v.boolean(),
        can_view_edit_history: v.boolean(),
        can_wiki: v.boolean(),
        cooked: v.string(),
        created_at: v.string(),
        deleted_at: v.nullable(v.string()),
        display_username: v.nullable(v.string()),
        edit_reason: v.nullable(v.string()),
        flair_bg_color: v.nullable(v.string()),
        flair_color: v.nullable(v.string()),
        flair_name: v.nullable(v.string()),
        flair_url: v.nullable(v.string()),
        hidden: v.boolean(),
        id: v.pipe(v.number(), v.integer()),
        incoming_link_count: v.pipe(v.number(), v.integer()),
        moderator: v.boolean(),
        name: v.nullable(v.string()),
        post_number: v.pipe(v.number(), v.integer()),
        post_type: v.pipe(v.number(), v.integer()),
        primary_group_name: v.nullable(v.string()),
        quote_count: v.pipe(v.number(), v.integer()),
        raw: v.string(),
        readers_count: v.pipe(v.number(), v.integer()),
        reads: v.pipe(v.number(), v.integer()),
        reply_count: v.pipe(v.number(), v.integer()),
        reply_to_post_number: v.nullable(v.string()),
        reviewable_id: v.nullable(v.string()),
        reviewable_score_count: v.pipe(v.number(), v.integer()),
        reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
        score: v.pipe(v.number(), v.integer()),
        staff: v.boolean(),
        topic_id: v.pipe(v.number(), v.integer()),
        topic_slug: v.string(),
        trust_level: v.pipe(v.number(), v.integer()),
        updated_at: v.string(),
        user_deleted: v.boolean(),
        user_id: v.pipe(v.number(), v.integer()),
        user_title: v.nullable(v.string()),
        username: v.string(),
        version: v.pipe(v.number(), v.integer()),
        wiki: v.boolean(),
        yours: v.boolean(),
      }),
    ),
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
      post: v.optional(v.object({ edit_reason: v.optional(v.string()), raw: v.string() })),
    }),
  )
  .output(
    v.partial(
      v.object({
        post: v.partial(
          v.object({
            actions_summary: v.array(
              v.partial(v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) })),
            ),
            admin: v.boolean(),
            avatar_template: v.string(),
            can_delete: v.boolean(),
            can_edit: v.boolean(),
            can_recover: v.boolean(),
            can_view_edit_history: v.boolean(),
            can_wiki: v.boolean(),
            cooked: v.string(),
            created_at: v.string(),
            deleted_at: v.nullable(v.string()),
            display_username: v.nullable(v.string()),
            draft_sequence: v.pipe(v.number(), v.integer()),
            edit_reason: v.nullable(v.string()),
            flair_bg_color: v.nullable(v.string()),
            flair_color: v.nullable(v.string()),
            flair_url: v.nullable(v.string()),
            hidden: v.boolean(),
            id: v.pipe(v.number(), v.integer()),
            incoming_link_count: v.pipe(v.number(), v.integer()),
            moderator: v.boolean(),
            name: v.nullable(v.string()),
            post_number: v.pipe(v.number(), v.integer()),
            post_type: v.pipe(v.number(), v.integer()),
            primary_group_name: v.nullable(v.string()),
            quote_count: v.pipe(v.number(), v.integer()),
            readers_count: v.pipe(v.number(), v.integer()),
            reads: v.pipe(v.number(), v.integer()),
            reply_count: v.pipe(v.number(), v.integer()),
            reply_to_post_number: v.nullable(v.string()),
            reviewable_id: v.nullable(v.string()),
            reviewable_score_count: v.pipe(v.number(), v.integer()),
            reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
            score: v.number(),
            staff: v.boolean(),
            topic_id: v.pipe(v.number(), v.integer()),
            topic_slug: v.string(),
            trust_level: v.pipe(v.number(), v.integer()),
            updated_at: v.string(),
            user_deleted: v.boolean(),
            user_id: v.pipe(v.number(), v.integer()),
            user_title: v.nullable(v.string()),
            username: v.string(),
            version: v.pipe(v.number(), v.integer()),
            wiki: v.boolean(),
            yours: v.boolean(),
          }),
        ),
      }),
    ),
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

export const putPostsIdLockedJson = os
  .route({
    method: 'PUT',
    path: '/posts/{id}/locked.json',
    tags: ['Posts'],
    summary: 'Lock a post from being edited',
    successDescription: 'post updated',
  })
  .input(v.object({ id: v.string(), locked: v.string() }))
  .output(v.partial(v.object({ locked: v.boolean() })))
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
          actions_summary: v.array(
            v.strictObject({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
          ),
          admin: v.boolean(),
          avatar_template: v.string(),
          bookmarked: v.boolean(),
          can_delete: v.boolean(),
          can_edit: v.boolean(),
          can_recover: v.boolean(),
          can_view_edit_history: v.boolean(),
          can_wiki: v.boolean(),
          cooked: v.string(),
          created_at: v.string(),
          deleted_at: v.nullable(v.string()),
          display_username: v.nullable(v.string()),
          edit_reason: v.nullable(v.string()),
          flair_bg_color: v.nullable(v.string()),
          flair_color: v.nullable(v.string()),
          flair_name: v.nullable(v.string()),
          flair_url: v.nullable(v.string()),
          hidden: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          incoming_link_count: v.pipe(v.number(), v.integer()),
          moderator: v.boolean(),
          name: v.nullable(v.string()),
          post_number: v.pipe(v.number(), v.integer()),
          post_type: v.pipe(v.number(), v.integer()),
          primary_group_name: v.nullable(v.string()),
          quote_count: v.pipe(v.number(), v.integer()),
          readers_count: v.pipe(v.number(), v.integer()),
          reads: v.pipe(v.number(), v.integer()),
          reply_count: v.pipe(v.number(), v.integer()),
          reply_to_post_number: v.pipe(v.number(), v.integer()),
          reply_to_user: v.strictObject({
            avatar_template: v.string(),
            name: v.optional(v.string()),
            username: v.string(),
          }),
          reviewable_id: v.nullable(v.string()),
          reviewable_score_count: v.pipe(v.number(), v.integer()),
          reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
          score: v.pipe(v.number(), v.integer()),
          staff: v.boolean(),
          topic_id: v.pipe(v.number(), v.integer()),
          topic_slug: v.string(),
          trust_level: v.pipe(v.number(), v.integer()),
          updated_at: v.string(),
          user_deleted: v.boolean(),
          user_id: v.pipe(v.number(), v.integer()),
          user_title: v.nullable(v.string()),
          username: v.string(),
          version: v.pipe(v.number(), v.integer()),
          wiki: v.boolean(),
          yours: v.boolean(),
        }),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
