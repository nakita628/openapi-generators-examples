import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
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
    type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'from_claimed_content?': type("'OTHER' | 'CLAIMED' | 'BOTH'"),
      'pin_format?': type(
        "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
      ),
      'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
      'content_type?': type("'ALL' | 'PAID' | 'ORGANIC'"),
      'source?': type("'ALL' | 'YOUR_PINS' | 'OTHER_PINS'"),
      'metric_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QuerymetrictypesItemsSchema).array(),
        ),
      ),
      'split_field?': type("'NO_SPLIT' | 'APP_TYPE' | 'OWNED_CONTENT' | 'SOURCE' | 'PIN_FORMAT'"),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      sort_by: TopPinsSortBySchema,
      'from_claimed_content?': type("'OTHER' | 'CLAIMED' | 'BOTH'"),
      'pin_format?': type(
        "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
      ),
      'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
      'content_type?': type("'ALL' | 'PAID' | 'ORGANIC'"),
      'source?': type("'ALL' | 'YOUR_PINS' | 'OTHER_PINS'"),
      'metric_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QuerymetrictypesItemsSchema).array(),
        ),
      ),
      'num_of_pins?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'created_in_last_n_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('30'),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      sort_by: TopVideoPinsSortBySchema,
      'from_claimed_content?': type("'OTHER' | 'CLAIMED' | 'BOTH'"),
      'pin_format?': type(
        "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
      ),
      'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
      'content_type?': type("'ALL' | 'PAID' | 'ORGANIC'"),
      'source?': type("'ALL' | 'YOUR_PINS' | 'OTHER_PINS'"),
      'metric_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QueryvideopinmetrictypesItemsSchema).array(),
        ),
      ),
      'num_of_pins?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'created_in_last_n_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('30'),
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
  .output(type(LinkedBusinessSchema).array())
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
    type({
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(FollowUserSchema).array() }))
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
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'explicit_following?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feed_type?': UserFollowingFeedTypeSchema,
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(FollowUserSchema).array() }))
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
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'explicit_following?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() }))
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
    type({
      username: type('string').and(/(?!^\d+$)^.+$/),
      'auto_follow?': type('boolean').describe(
        '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
      ),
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
    type({
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(UserWebsiteSchema).array() }))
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
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'verification_method?': WebsiteVerificationMethodSchema.describe(
        'Method used to verify website ownership.',
      ),
      'website?': type('string').describe('Website with path or domain only'),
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
  .input(type({ website: type('string') }))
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
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(UserWebsiteVerificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
