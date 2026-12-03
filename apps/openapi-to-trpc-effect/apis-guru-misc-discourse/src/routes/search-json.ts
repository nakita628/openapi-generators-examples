import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            categories: Schema.Array(Schema.Unknown),
            grouped_search_result: Schema.StructWithRest(
              Schema.Struct({
                can_create_topic: Schema.Boolean,
                category_ids: Schema.Array(Schema.Unknown),
                error: Schema.NullOr(Schema.String),
                group_ids: Schema.Array(Schema.Unknown),
                more_categories: Schema.NullOr(Schema.String),
                more_full_page_results: Schema.NullOr(Schema.String),
                more_posts: Schema.NullOr(Schema.String),
                more_users: Schema.NullOr(Schema.String),
                post_ids: Schema.Array(Schema.Unknown),
                search_log_id: Schema.Number.check(Schema.isInt()),
                tag_ids: Schema.Array(Schema.Unknown),
                term: Schema.String,
                user_ids: Schema.Array(Schema.Unknown),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'can_create_topic',
                    'category_ids',
                    'error',
                    'group_ids',
                    'more_categories',
                    'more_full_page_results',
                    'more_posts',
                    'more_users',
                    'post_ids',
                    'search_log_id',
                    'tag_ids',
                    'term',
                    'user_ids',
                  ].includes(key),
                ),
              ),
            ),
            groups: Schema.Array(Schema.Unknown),
            posts: Schema.Array(Schema.Unknown),
            tags: Schema.Array(Schema.Unknown),
            users: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['categories', 'grouped_search_result', 'groups', 'posts', 'tags', 'users'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
