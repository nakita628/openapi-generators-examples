import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalytics: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        from_claimed_content: v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        pin_format: v.optional(
          v.picklist([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]),
          'ALL',
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        content_type: v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL'),
        source: v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL'),
        metric_types: v.optional(v.array(QuerymetrictypesItemsSchema)),
        split_field: v.optional(
          v.picklist(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT']),
          'NO_SPLIT',
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(AnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopPins: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        sort_by: TopPinsSortBySchema,
        from_claimed_content: v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        pin_format: v.optional(
          v.picklist([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]),
          'ALL',
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        content_type: v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL'),
        source: v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL'),
        metric_types: v.optional(v.array(QuerymetrictypesItemsSchema)),
        num_of_pins: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 10),
        created_in_last_n_days: v.optional(v.literal(30)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(TopPinsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopVideoPins: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        pin_format: v.optional(
          v.picklist([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]),
          'ALL',
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        content_type: v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL'),
        source: v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL'),
        metric_types: v.optional(v.array(QueryvideopinmetrictypesItemsSchema)),
        num_of_pins: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 10),
        created_in_last_n_days: v.optional(v.literal(30)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(TopVideoPinsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountBusinesses: t.procedure.output(v.array(LinkedBusinessSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserAccountFollowers: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(FollowUserSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowing: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        explicit_following: v.optional(v.boolean(), false),
        feed_type: v.optional(UserFollowingFeedTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(FollowUserSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowingBoards: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        explicit_following: v.optional(v.boolean(), false),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountFollowingUsername: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)),
        auto_follow: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
            ),
          ),
        ),
      }),
    )
    .output(FollowUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsites: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(UserWebsiteSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountWebsites: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        verification_method: v.pipe(
          v.optional(WebsiteVerificationMethodSchema, 'METATAG'),
          v.description('Method used to verify website ownership.'),
        ),
        website: v.optional(v.pipe(v.string(), v.description('Website with path or domain only'))),
      }),
    )
    .output(UserWebsiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserAccountWebsites: t.procedure
    .input(v.object({ website: v.string() }))
    .output(UserWebsiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsitesVerification: t.procedure
    .input(
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    )
    .output(UserWebsiteVerificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
