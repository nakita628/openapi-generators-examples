import { os } from '@orpc/server'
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

export const getUserAccount = os
  .route({
    method: 'GET',
    path: '/user_account',
    tags: ['user_account'],
    summary: 'Get user account',
    description:
      'Get account information for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\n[Understanding Business Access]: https://developers.pinterest.com/docs/getting-started/using-business-access/ "Understanding Business Access"\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access] for more information.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountAnalytics = os
  .route({
    method: 'GET',
    path: '/user_account/analytics',
    tags: ['user_account'],
    summary: 'Get user account analytics',
    description:
      'Get analytics for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
    successDescription: 'The request has succeeded.',
  })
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
      metric_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuerymetrictypesItemsSchema),
          ),
        )
        .exactOptional(),
      split_field: z
        .enum(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT'])
        .default('NO_SPLIT')
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(AnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountAnalyticsTopPins = os
  .route({
    method: 'GET',
    path: '/user_account/analytics/top_pins',
    tags: ['user_account'],
    summary: 'Get user account top pins analytics',
    description:
      'Gets analytics data about a user\'s top pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
    successDescription: 'The request has succeeded.',
  })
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
      metric_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuerymetrictypesItemsSchema),
          ),
        )
        .exactOptional(),
      num_of_pins: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(10)
        .exactOptional(),
      created_in_last_n_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.literal(30),
        )
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(TopPinsAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountAnalyticsTopVideoPins = os
  .route({
    method: 'GET',
    path: '/user_account/analytics/top_video_pins',
    tags: ['user_account'],
    summary: 'Get user account top video pins analytics',
    description:
      'Gets analytics data about a user\'s top video pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
    successDescription: 'The request has succeeded.',
  })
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
      metric_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueryvideopinmetrictypesItemsSchema),
          ),
        )
        .exactOptional(),
      num_of_pins: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(10)
        .exactOptional(),
      created_in_last_n_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.literal(30),
        )
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(TopVideoPinsAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountBusinesses = os
  .route({
    method: 'GET',
    path: '/user_account/businesses',
    tags: ['user_account'],
    summary: 'List linked businesses',
    description: 'Get a list of your linked business accounts.',
    successDescription: 'The request has succeeded.',
  })
  .output(z.array(LinkedBusinessSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountFollowers = os
  .route({
    method: 'GET',
    path: '/user_account/followers',
    tags: ['user_account'],
    summary: 'List followers',
    description: 'Get a list of your followers.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(FollowUserSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountFollowing = os
  .route({
    method: 'GET',
    path: '/user_account/following',
    tags: ['user_account'],
    summary: 'List following',
    description: 'Get a list of who a certain user follows.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      explicit_following: z.stringbool().default(false).exactOptional(),
      feed_type: UserFollowingFeedTypeSchema.exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(FollowUserSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountFollowingBoards = os
  .route({
    method: 'GET',
    path: '/user_account/following/boards',
    tags: ['user_account'],
    summary: 'List following boards',
    description:
      'Get a list of the boards a user follows. The request returns a board summary object array.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      explicit_following: z.stringbool().default(false).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserAccountFollowingUsername = os
  .route({
    method: 'POST',
    path: '/user_account/following/{username}',
    tags: ['user_account'],
    summary: 'Follow user',
    description: 'Use this request, as a signed-in user, to follow another user.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountWebsites = os
  .route({
    method: 'GET',
    path: '/user_account/websites',
    tags: ['user_account'],
    summary: 'Get user websites',
    description: 'Get user websites, claimed or not',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(UserWebsiteSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserAccountWebsites = os
  .route({
    method: 'POST',
    path: '/user_account/websites',
    tags: ['user_account'],
    summary: 'Verify website',
    description: 'Verify a website as a signed-in user.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      verification_method: WebsiteVerificationMethodSchema.default('METATAG')
        .meta({ description: 'Method used to verify website ownership.' })
        .exactOptional(),
      website: z.string().meta({ description: 'Website with path or domain only' }).exactOptional(),
    }),
  )
  .output(UserWebsiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserAccountWebsites = os
  .route({
    method: 'DELETE',
    path: '/user_account/websites',
    tags: ['user_account'],
    summary: 'Unverify website',
    description: 'Unverify a website verified by the signed-in user.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ website: z.string() }))
  .output(UserWebsiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountWebsitesVerification = os
  .route({
    method: 'GET',
    path: '/user_account/websites/verification',
    tags: ['user_account'],
    summary: 'Get user verification code for website claiming',
    description: 'Get verification code for user to install on the website to claim it.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(UserWebsiteVerificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
