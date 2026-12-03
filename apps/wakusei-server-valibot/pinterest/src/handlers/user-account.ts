import { os } from '@orpc/server'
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
      from_claimed_content: v.optional(
        v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
      ),
      pin_format: v.optional(
        v.optional(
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
      ),
      app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
      content_type: v.optional(v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL')),
      source: v.optional(v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL')),
      metric_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QuerymetrictypesItemsSchema),
        ),
      ),
      split_field: v.optional(
        v.optional(
          v.picklist(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT']),
          'NO_SPLIT',
        ),
      ),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
      from_claimed_content: v.optional(
        v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
      ),
      pin_format: v.optional(
        v.optional(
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
      ),
      app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
      content_type: v.optional(v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL')),
      source: v.optional(v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL')),
      metric_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QuerymetrictypesItemsSchema),
        ),
      ),
      num_of_pins: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      created_in_last_n_days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [30] }),
          v.transform((input) => Number(input)),
          v.literal(30),
        ),
      ),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
      from_claimed_content: v.optional(
        v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
      ),
      pin_format: v.optional(
        v.optional(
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
      ),
      app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
      content_type: v.optional(v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL')),
      source: v.optional(v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL')),
      metric_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QueryvideopinmetrictypesItemsSchema),
        ),
      ),
      num_of_pins: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      created_in_last_n_days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [30] }),
          v.transform((input) => Number(input)),
          v.literal(30),
        ),
      ),
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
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
  .output(v.array(LinkedBusinessSchema))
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
    v.object({
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(FollowUserSchema) }),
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      explicit_following: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      feed_type: v.optional(UserFollowingFeedTypeSchema),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(FollowUserSchema) }),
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      explicit_following: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }))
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
    v.object({
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(UserWebsiteSchema) }),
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      verification_method: v.optional(
        v.pipe(
          v.optional(WebsiteVerificationMethodSchema, 'METATAG'),
          v.description('Method used to verify website ownership.'),
        ),
      ),
      website: v.optional(v.pipe(v.string(), v.description('Website with path or domain only'))),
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
  .input(v.object({ website: v.string() }))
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
    v.object({
      ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
    }),
  )
  .output(UserWebsiteVerificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
