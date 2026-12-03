import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const postsRouter = t.router({
  getPostsIdJson: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsIdJson: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostsIdJson: t.procedure
    .input(
      z.object({
        id: z.int(),
        force_destroy: z
          .boolean()
          .meta({
            description:
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIdRepliesJson: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsIdLockedJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        locked: z.string().meta({ description: 'Whether to lock the post (true/false)' }),
      }),
    )
    .output(z.object({ locked: z.boolean().meta({ description: 'Whether the post is locked' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
