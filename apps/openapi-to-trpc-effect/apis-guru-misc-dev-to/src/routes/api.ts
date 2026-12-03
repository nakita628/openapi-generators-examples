import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ArticleIndexSchema,
  ArticleSchema,
  CommentSchema,
  FollowedTagSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  TagSchema,
  UserInviteParamSchema,
  UserSchema,
  VideoArticleSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAdminUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserInviteParamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          tag: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          tags_exclude: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['fresh', 'rising', 'all'])),
          top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          collection_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(Schema.toStandardSchemaV1(ArticleSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          article: Schema.Struct({
            body_markdown: Schema.optionalKey(Schema.String),
            canonical_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            description: Schema.optionalKey(Schema.String),
            main_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
            organization_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            published: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            series: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          a_id: Schema.optionalKey(Schema.String),
          p_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisplayAds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDisplayAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          body_markdown: Schema.String.annotate({
            description: 'The text (in markdown) of the ad (required)',
          }),
          creator_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Identifies the user who created the ad.',
            }),
          ),
          display_to: Schema.Literals(['all', 'logged_in', 'logged_out'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ description: 'Potentially limits visitors to whom the ad is visible' }),
          name: Schema.String.annotate({
            description: 'For internal use, helps distinguish ads from one another',
          }),
          organization_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Identifies the organization to which the ad belongs',
            }),
          ),
          placement_area: Schema.Literals([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ]).annotate({ description: 'Identifies which area of site layout the ad can appear in' }),
          published: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          tag_list: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tags on which this ad can be displayed (blank is all/any tags)',
            }),
          ),
          type_of: Schema.Literals(['in_house', 'community', 'external'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('in_house')))
            .annotate({
              description:
                "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisplayAdsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          body_markdown: Schema.String.annotate({
            description: 'The text (in markdown) of the ad (required)',
          }),
          creator_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Identifies the user who created the ad.',
            }),
          ),
          display_to: Schema.Literals(['all', 'logged_in', 'logged_out'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ description: 'Potentially limits visitors to whom the ad is visible' }),
          name: Schema.String.annotate({
            description: 'For internal use, helps distinguish ads from one another',
          }),
          organization_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Identifies the organization to which the ad belongs, required for 'community' type ads",
            }),
          ),
          placement_area: Schema.Literals([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ]).annotate({ description: 'Identifies which area of site layout the ad can appear in' }),
          published: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          tag_list: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tags on which this ad can be displayed (blank is all/any tags)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowersUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The follower's name" }),
            ),
            path: Schema.optionalKey(
              Schema.String.annotate({ description: "A path to the follower's profile" }),
            ),
            profile_image: Schema.optionalKey(
              Schema.String.annotate({ description: 'Profile image (640x640)' }),
            ),
            type_of: Schema.optionalKey(
              Schema.String.annotate({ description: 'user_follower by default' }),
            ),
            user_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: "The follower's user id",
              }),
            ),
          }).annotate({ description: 'A follower' }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FollowedTagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(PageSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_json: Schema.optionalKey(
            Schema.String.annotate({ description: 'For JSON pages, the JSON body' }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text (in markdown) of the ad (required)' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For internal use, helps similar pages from one another',
            }),
          ),
          is_top_level_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Used to link to this page in URLs, must be unique and URL-safe',
            }),
          ),
          template: Schema.Literals(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
            .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          body_json: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'For JSON pages, the JSON body' }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The text (in markdown) of the ad (required)',
            }),
          ),
          description: Schema.String.annotate({
            description: 'For internal use, helps similar pages from one another',
          }),
          is_top_level_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            }),
          ),
          slug: Schema.String.annotate({
            description: 'Used to link to this page in URLs, must be unique and URL-safe',
          }),
          social_image: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          template: Schema.Literals(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
            .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
          title: Schema.String.annotate({ description: 'Title of the page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PodcastEpisodeIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
          reactable_id: Schema.Number.check(Schema.isInt32()),
          reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
          reactable_id: Schema.Number.check(Schema.isInt32()),
          reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(24))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoArticleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
