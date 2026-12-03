import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        tag: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        tags_exclude: z.string().exactOptional(),
        username: z.string().exactOptional(),
        state: z.enum(['fresh', 'rising', 'all']).exactOptional(),
        top: z.int32().min(1).exactOptional(),
        collection_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(ArticleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesLatest: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        article: z
          .object({
            body_markdown: z.string().exactOptional(),
            canonical_url: z.string().nullable().exactOptional(),
            description: z.string().exactOptional(),
            main_image: z.string().nullable().exactOptional(),
            organization_id: z.int().nullable().exactOptional(),
            published: z.boolean().default(false).exactOptional(),
            series: z.string().nullable().exactOptional(),
            tags: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(z.object({ id: z.int32().min(1), note: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(z.object({ username: z.string(), slug: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(z.object({ a_id: z.string().exactOptional(), p_id: z.string().exactOptional() }))
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDisplayAds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDisplayAds: t.procedure
    .input(
      z.object({
        approved: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the ad (required)' }),
        creator_id: z
          .int()
          .meta({ description: 'Identifies the user who created the ad.' })
          .exactOptional(),
        display_to: z
          .enum(['all', 'logged_in', 'logged_out'])
          .default('all')
          .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'For internal use, helps distinguish ads from one another' }),
        organization_id: z
          .int()
          .meta({ description: 'Identifies the organization to which the ad belongs' })
          .exactOptional(),
        placement_area: z
          .enum([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ])
          .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
        published: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        tag_list: z
          .string()
          .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
          .exactOptional(),
        type_of: z
          .enum(['in_house', 'community', 'external'])
          .default('in_house')
          .meta({
            description:
              "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisplayAdsId: t.procedure.input(z.object({ id: z.int32().min(1) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiDisplayAdsId: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        approved: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the ad (required)' }),
        creator_id: z
          .int()
          .meta({ description: 'Identifies the user who created the ad.' })
          .exactOptional(),
        display_to: z
          .enum(['all', 'logged_in', 'logged_out'])
          .default('all')
          .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'For internal use, helps distinguish ads from one another' }),
        organization_id: z
          .int()
          .meta({
            description:
              "Identifies the organization to which the ad belongs, required for 'community' type ads",
          })
          .exactOptional(),
        placement_area: z
          .enum([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ])
          .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
        published: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        tag_list: z
          .string()
          .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDisplayAdsIdUnpublish: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowersUsers: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .object({
            id: z.int32().exactOptional(),
            name: z.string().meta({ description: "The follower's name" }).exactOptional(),
            path: z
              .string()
              .meta({ description: "A path to the follower's profile" })
              .exactOptional(),
            profile_image: z
              .string()
              .meta({ description: 'Profile image (640x640)' })
              .exactOptional(),
            type_of: z.string().meta({ description: 'user_follower by default' }).exactOptional(),
            user_id: z.int32().meta({ description: "The follower's user id" }).exactOptional(),
          })
          .meta({ description: 'A follower' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure.output(z.array(FollowedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrganizationsUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameArticles: t.procedure
    .input(
      z.object({
        username: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsernameUsers: t.procedure
    .input(
      z.object({
        username: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure.output(z.array(PageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPages: t.procedure
    .input(
      z.object({
        body_json: z
          .string()
          .meta({ description: 'For JSON pages, the JSON body' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the ad (required)' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'For internal use, helps similar pages from one another' })
          .exactOptional(),
        is_top_level_path: z
          .boolean()
          .meta({
            description:
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' })
          .exactOptional(),
        template: z
          .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
          .default('contained')
          .meta({ description: 'Controls what kind of layout the page is rendered in' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the page' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        body_json: z
          .string()
          .nullable()
          .meta({ description: 'For JSON pages, the JSON body' })
          .exactOptional(),
        body_markdown: z
          .string()
          .nullable()
          .meta({ description: 'The text (in markdown) of the ad (required)' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'For internal use, helps similar pages from one another' }),
        is_top_level_path: z
          .boolean()
          .meta({
            description:
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
        social_image: z.object({}).nullable().exactOptional(),
        template: z
          .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
          .default('contained')
          .meta({ description: 'Controls what kind of layout the page is rendered in' }),
        title: z.string().meta({ description: 'Title of the page' }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(PodcastEpisodeIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      z.object({
        category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: z.int32(),
        reactable_type: z.enum(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      z.object({
        category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: z.int32(),
        reactable_type: z.enum(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUsersIdUnpublish: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVideos: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(24).exactOptional(),
      }),
    )
    .output(z.array(VideoArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
