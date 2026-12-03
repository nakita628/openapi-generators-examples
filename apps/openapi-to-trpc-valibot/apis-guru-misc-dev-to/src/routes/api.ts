import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  postApiAdminUsers: t.procedure.input(UserInviteParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticles: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        tag: v.optional(v.string()),
        tags: v.optional(v.string()),
        tags_exclude: v.optional(v.string()),
        username: v.optional(v.string()),
        state: v.optional(v.picklist(['fresh', 'rising', 'all'])),
        top: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        collection_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(ArticleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesLatest: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        article: v.optional(
          v.object({
            body_markdown: v.optional(v.string()),
            canonical_url: v.optional(v.nullable(v.string())),
            description: v.optional(v.string()),
            main_image: v.optional(v.nullable(v.string())),
            organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            published: v.optional(v.boolean(), false),
            series: v.optional(v.nullable(v.string())),
            tags: v.optional(v.string()),
            title: v.optional(v.string()),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        note: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(v.object({ username: v.string(), slug: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(v.partial(v.object({ a_id: v.string(), p_id: v.string() })))
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisplayAds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDisplayAds: t.procedure
    .input(
      v.object({
        approved: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Ad must be both published and approved to be in rotation'),
          ),
        ),
        body_markdown: v.pipe(
          v.string(),
          v.description('The text (in markdown) of the ad (required)'),
        ),
        creator_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Identifies the user who created the ad.'),
          ),
        ),
        display_to: v.pipe(
          v.optional(v.picklist(['all', 'logged_in', 'logged_out']), 'all'),
          v.description('Potentially limits visitors to whom the ad is visible'),
        ),
        name: v.pipe(
          v.string(),
          v.description('For internal use, helps distinguish ads from one another'),
        ),
        organization_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Identifies the organization to which the ad belongs'),
          ),
        ),
        placement_area: v.pipe(
          v.picklist([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ]),
          v.description('Identifies which area of site layout the ad can appear in'),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Ad must be both published and approved to be in rotation'),
          ),
        ),
        tag_list: v.optional(
          v.pipe(
            v.string(),
            v.description('Tags on which this ad can be displayed (blank is all/any tags)'),
          ),
        ),
        type_of: v.pipe(
          v.optional(v.picklist(['in_house', 'community', 'external']), 'in_house'),
          v.description(
            "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisplayAdsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        approved: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Ad must be both published and approved to be in rotation'),
          ),
        ),
        body_markdown: v.pipe(
          v.string(),
          v.description('The text (in markdown) of the ad (required)'),
        ),
        creator_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Identifies the user who created the ad.'),
          ),
        ),
        display_to: v.pipe(
          v.optional(v.picklist(['all', 'logged_in', 'logged_out']), 'all'),
          v.description('Potentially limits visitors to whom the ad is visible'),
        ),
        name: v.pipe(
          v.string(),
          v.description('For internal use, helps distinguish ads from one another'),
        ),
        organization_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Identifies the organization to which the ad belongs, required for 'community' type ads",
            ),
          ),
        ),
        placement_area: v.pipe(
          v.picklist([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ]),
          v.description('Identifies which area of site layout the ad can appear in'),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Ad must be both published and approved to be in rotation'),
          ),
        ),
        tag_list: v.optional(
          v.pipe(
            v.string(),
            v.description('Tags on which this ad can be displayed (blank is all/any tags)'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsIdUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowersUsers: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              name: v.pipe(v.string(), v.description("The follower's name")),
              path: v.pipe(v.string(), v.description("A path to the follower's profile")),
              profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
              type_of: v.pipe(v.string(), v.description('user_follower by default')),
              user_id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The follower's user id"),
              ),
            }),
          ),
          v.description('A follower'),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure.output(v.array(FollowedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrganizationsUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameArticles: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameUsers: t.procedure
    .input(
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure.output(v.array(PageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPages: t.procedure
    .input(
      v.object({
        body_json: v.optional(v.pipe(v.string(), v.description('For JSON pages, the JSON body'))),
        body_markdown: v.optional(
          v.pipe(v.string(), v.description('The text (in markdown) of the ad (required)')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('For internal use, helps similar pages from one another'),
          ),
        ),
        is_top_level_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('Used to link to this page in URLs, must be unique and URL-safe'),
          ),
        ),
        template: v.pipe(
          v.optional(
            v.picklist(['contained', 'full_within_layout', 'nav_bar_included', 'json']),
            'contained',
          ),
          v.description('Controls what kind of layout the page is rendered in'),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the page'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        body_json: v.optional(
          v.pipe(v.nullable(v.string()), v.description('For JSON pages, the JSON body')),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The text (in markdown) of the ad (required)'),
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('For internal use, helps similar pages from one another'),
        ),
        is_top_level_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            ),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.description('Used to link to this page in URLs, must be unique and URL-safe'),
        ),
        social_image: v.optional(v.nullable(v.object({}))),
        template: v.pipe(
          v.optional(
            v.picklist(['contained', 'full_within_layout', 'nav_bar_included', 'json']),
            'contained',
          ),
          v.description('Controls what kind of layout the page is rendered in'),
        ),
        title: v.pipe(v.string(), v.description('Title of the page')),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(PodcastEpisodeIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      v.object({
        category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reactable_type: v.picklist(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      v.object({
        category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reactable_type: v.picklist(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          10,
        ),
      }),
    )
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          24,
        ),
      }),
    )
    .output(v.array(VideoArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
