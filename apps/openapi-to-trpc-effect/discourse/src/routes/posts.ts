import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const postsRouter = t.router({
  getPostsIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          username: Schema.String,
          avatar_template: Schema.String,
          created_at: Schema.String,
          cooked: Schema.String,
          post_number: Schema.Number.check(Schema.isInt()),
          post_type: Schema.Number.check(Schema.isInt()),
          posts_count: Schema.Number.check(Schema.isInt()),
          updated_at: Schema.String,
          reply_count: Schema.Number.check(Schema.isInt()),
          reply_to_post_number: Schema.NullOr(Schema.String),
          quote_count: Schema.Number.check(Schema.isInt()),
          incoming_link_count: Schema.Number.check(Schema.isInt()),
          reads: Schema.Number.check(Schema.isInt()),
          readers_count: Schema.Number.check(Schema.isInt()),
          score: Schema.Number,
          yours: Schema.Boolean,
          topic_id: Schema.Number.check(Schema.isInt()),
          topic_slug: Schema.String,
          primary_group_name: Schema.NullOr(Schema.String),
          flair_name: Schema.NullOr(Schema.String),
          flair_url: Schema.NullOr(Schema.String),
          flair_bg_color: Schema.NullOr(Schema.String),
          flair_color: Schema.NullOr(Schema.String),
          flair_group_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          version: Schema.Number.check(Schema.isInt()),
          can_edit: Schema.Boolean,
          can_delete: Schema.Boolean,
          can_recover: Schema.Boolean,
          can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
          can_wiki: Schema.Boolean,
          user_title: Schema.NullOr(Schema.String),
          bookmarked: Schema.Boolean,
          raw: Schema.String,
          actions_summary: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()).annotate({
                  description: '`2`: like, `3`, `4`, `6`, `7`, `8`: flag',
                }),
                count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                acted: Schema.optionalKey(Schema.Boolean),
                can_undo: Schema.optionalKey(Schema.Boolean),
                can_act: Schema.optionalKey(Schema.Boolean),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'count', 'acted', 'can_undo', 'can_act'].includes(key),
                ),
              ),
            ),
          ),
          moderator: Schema.Boolean,
          admin: Schema.Boolean,
          staff: Schema.Boolean,
          user_id: Schema.Number.check(Schema.isInt()),
          hidden: Schema.Boolean,
          trust_level: Schema.Number.check(Schema.isInt()),
          deleted_at: Schema.NullOr(Schema.String),
          user_deleted: Schema.Boolean,
          edit_reason: Schema.NullOr(Schema.String),
          can_view_edit_history: Schema.Boolean,
          wiki: Schema.Boolean,
          reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
          reviewable_score_count: Schema.Number.check(Schema.isInt()),
          reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
          post_url: Schema.String,
          mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          post: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({ raw: Schema.String, edit_reason: Schema.optionalKey(Schema.String) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['raw', 'edit_reason'].includes(key)),
              ),
            ),
          ),
          bypass_bump: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            post: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                avatar_template: Schema.String,
                created_at: Schema.String,
                cooked: Schema.String,
                post_number: Schema.Number.check(Schema.isInt()),
                post_type: Schema.Number.check(Schema.isInt()),
                posts_count: Schema.Number.check(Schema.isInt()),
                updated_at: Schema.String,
                reply_count: Schema.Number.check(Schema.isInt()),
                reply_to_post_number: Schema.NullOr(Schema.String),
                quote_count: Schema.Number.check(Schema.isInt()),
                incoming_link_count: Schema.Number.check(Schema.isInt()),
                reads: Schema.Number.check(Schema.isInt()),
                readers_count: Schema.Number.check(Schema.isInt()),
                score: Schema.Number,
                yours: Schema.Boolean,
                topic_id: Schema.Number.check(Schema.isInt()),
                topic_slug: Schema.String,
                primary_group_name: Schema.NullOr(Schema.String),
                flair_name: Schema.NullOr(Schema.String),
                flair_url: Schema.NullOr(Schema.String),
                flair_bg_color: Schema.NullOr(Schema.String),
                flair_color: Schema.NullOr(Schema.String),
                flair_group_id: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                ),
                badges_granted: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                version: Schema.Number.check(Schema.isInt()),
                can_edit: Schema.Boolean,
                can_delete: Schema.Boolean,
                can_recover: Schema.Boolean,
                can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
                can_wiki: Schema.Boolean,
                user_title: Schema.NullOr(Schema.String),
                bookmarked: Schema.Boolean,
                raw: Schema.String,
                actions_summary: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      can_act: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
                    ),
                  ),
                ),
                moderator: Schema.Boolean,
                admin: Schema.Boolean,
                staff: Schema.Boolean,
                user_id: Schema.Number.check(Schema.isInt()),
                draft_sequence: Schema.Number.check(Schema.isInt()),
                hidden: Schema.Boolean,
                trust_level: Schema.Number.check(Schema.isInt()),
                deleted_at: Schema.NullOr(Schema.String),
                user_deleted: Schema.Boolean,
                edit_reason: Schema.NullOr(Schema.String),
                can_view_edit_history: Schema.Boolean,
                wiki: Schema.Boolean,
                reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                reviewable_score_count: Schema.Number.check(Schema.isInt()),
                reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                post_url: Schema.String,
                post_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'username',
                    'avatar_template',
                    'created_at',
                    'cooked',
                    'post_number',
                    'post_type',
                    'posts_count',
                    'updated_at',
                    'reply_count',
                    'reply_to_post_number',
                    'quote_count',
                    'incoming_link_count',
                    'reads',
                    'readers_count',
                    'score',
                    'yours',
                    'topic_id',
                    'topic_slug',
                    'primary_group_name',
                    'flair_name',
                    'flair_url',
                    'flair_bg_color',
                    'flair_color',
                    'flair_group_id',
                    'badges_granted',
                    'version',
                    'can_edit',
                    'can_delete',
                    'can_recover',
                    'can_see_hidden_post',
                    'can_wiki',
                    'user_title',
                    'bookmarked',
                    'raw',
                    'actions_summary',
                    'moderator',
                    'admin',
                    'staff',
                    'user_id',
                    'draft_sequence',
                    'hidden',
                    'trust_level',
                    'deleted_at',
                    'user_deleted',
                    'edit_reason',
                    'can_view_edit_history',
                    'wiki',
                    'reviewable_id',
                    'reviewable_score_count',
                    'reviewable_score_pending_count',
                    'post_url',
                    'post_localizations',
                    'mentioned_users',
                    'name',
                    'display_username',
                  ].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['post'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostsIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          force_destroy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIdRepliesJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.NullOr(Schema.String),
            username: Schema.String,
            avatar_template: Schema.String,
            created_at: Schema.String,
            cooked: Schema.String,
            post_number: Schema.Number.check(Schema.isInt()),
            post_type: Schema.Number.check(Schema.isInt()),
            posts_count: Schema.Number.check(Schema.isInt()),
            updated_at: Schema.String,
            reply_count: Schema.Number.check(Schema.isInt()),
            reply_to_post_number: Schema.Number.check(Schema.isInt()),
            quote_count: Schema.Number.check(Schema.isInt()),
            incoming_link_count: Schema.Number.check(Schema.isInt()),
            reads: Schema.Number.check(Schema.isInt()),
            readers_count: Schema.Number.check(Schema.isInt()),
            score: Schema.Number,
            yours: Schema.Boolean,
            topic_id: Schema.Number.check(Schema.isInt()),
            topic_slug: Schema.String,
            display_username: Schema.NullOr(Schema.String),
            primary_group_name: Schema.NullOr(Schema.String),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_group_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            version: Schema.Number.check(Schema.isInt()),
            can_edit: Schema.Boolean,
            can_delete: Schema.Boolean,
            can_recover: Schema.Boolean,
            can_see_hidden_post: Schema.Boolean,
            can_wiki: Schema.Boolean,
            user_title: Schema.NullOr(Schema.String),
            reply_to_user: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                username: Schema.String,
                name: Schema.optionalKey(Schema.String),
                avatar_template: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'name', 'avatar_template'].includes(key),
                ),
              ),
            ),
            bookmarked: Schema.Boolean,
            actions_summary: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ id: Schema.Number.check(Schema.isInt()), can_act: Schema.Boolean }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
                ),
              ),
            ),
            moderator: Schema.Boolean,
            admin: Schema.Boolean,
            staff: Schema.Boolean,
            user_id: Schema.Number.check(Schema.isInt()),
            hidden: Schema.Boolean,
            trust_level: Schema.Number.check(Schema.isInt()),
            deleted_at: Schema.NullOr(Schema.String),
            user_deleted: Schema.Boolean,
            edit_reason: Schema.NullOr(Schema.String),
            can_view_edit_history: Schema.Boolean,
            wiki: Schema.Boolean,
            reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            reviewable_score_count: Schema.Number.check(Schema.isInt()),
            reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
            post_url: Schema.String,
          }),
        ).check(Schema.isUnique()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsIdLockedJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locked: Schema.String.annotate({ description: 'Whether to lock the post (true/false)' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locked: Schema.Boolean.annotate({ description: 'Whether the post is locked' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
