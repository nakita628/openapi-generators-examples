import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  AnalyticsResponseSchema,
  BoardSchema,
  FollowUserSchema,
  LinkedBusinessSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsAnalyticsResponseSchema,
  TopPinsSortBySchema,
  TopVideoPinsAnalyticsResponseSchema,
  TopVideoPinsSortBySchema,
  UserFollowingFeedTypeSchema,
  UserWebsiteSchema,
  UserWebsiteVerificationSchema,
  WebsiteVerificationMethodSchema,
} from '../components'

const t = initTRPC.create()

export const userAccountRouter = t.router({
  getUserAccount: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalytics: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z.array(QuerymetrictypesItemsSchema).exactOptional(),
        split_field: z
          .enum(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT'])
          .default('NO_SPLIT')
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(AnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopPins: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        sort_by: TopPinsSortBySchema,
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z.array(QuerymetrictypesItemsSchema).exactOptional(),
        num_of_pins: z.int().min(1).max(50).default(10).exactOptional(),
        created_in_last_n_days: z.literal(30).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(TopPinsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopVideoPins: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z.array(QueryvideopinmetrictypesItemsSchema).exactOptional(),
        num_of_pins: z.int().min(1).max(50).default(10).exactOptional(),
        created_in_last_n_days: z.literal(30).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(TopVideoPinsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountBusinesses: t.procedure.output(z.array(LinkedBusinessSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserAccountFollowers: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(FollowUserSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowing: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        explicit_following: z.boolean().default(false).exactOptional(),
        feed_type: UserFollowingFeedTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(FollowUserSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowingBoards: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        explicit_following: z.boolean().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountFollowingUsername: t.procedure
    .input(
      z.object({
        username: z.string().regex(/(?!^\d+$)^.+$/),
        auto_follow: z
          .boolean()
          .meta({
            description:
              '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
          })
          .exactOptional(),
      }),
    )
    .output(FollowUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsites: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserWebsiteSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountWebsites: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        verification_method: WebsiteVerificationMethodSchema.default('METATAG')
          .meta({ description: 'Method used to verify website ownership.' })
          .exactOptional(),
        website: z
          .string()
          .meta({ description: 'Website with path or domain only' })
          .exactOptional(),
      }),
    )
    .output(UserWebsiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserAccountWebsites: t.procedure
    .input(z.object({ website: z.string() }))
    .output(UserWebsiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsitesVerification: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
    .output(UserWebsiteVerificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
