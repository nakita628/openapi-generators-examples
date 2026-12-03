import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  ItemClipFilesListSchema,
  ItemDownloadableListSchema,
  ItemListSchema,
  ItvBillingHistorySchema,
  ItvCardDetailsSchema,
  ItvCurrentSubscriptionSchema,
  ItvEntitlementCurrentSchema,
  ItvEntitlementsHistorySchema,
  ItvFeatureFlagSchema,
  ItvGetDiscountResponseSchema,
  ItvHadEntitlementSchema,
  ItvPlansSchema,
  ItvProfileTokenSchema,
  ItvPurchaseSchema,
  ItvPurchaseStrongResponseSchema,
  ItvPurchaseWithOfferResponseSchema,
  ItvSubscriptionFullPriceRenewalSchema,
  ItvSubscriptionStateSchema,
  ItvSubscriptionStatusResponseSchema,
  ItvUpdateIntentStrongResponseSchema,
  ItvVoucherSchema,
  PageSchema,
  RokuPlansSchema,
} from '../components'

export const postItvBillinghistoryPlatform = os
  .route({
    method: 'POST',
    path: '/itv/billinghistory/{platform}',
    tags: ['itv'],
    description: 'Returns the list of billing records for specified payment platform.',
    successDescription: 'List of billing records.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .output(ItvBillingHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvCardsPlatform = os
  .route({
    method: 'POST',
    path: '/itv/cards/{platform}',
    tags: ['itv'],
    description: 'Get payment card details.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .output(ItvCardDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItvCardsPlatform = os
  .route({
    method: 'PUT',
    path: '/itv/cards/{platform}',
    tags: ['itv'],
    description: 'Change payment card details.',
    successStatus: 204,
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      cardToken: v.pipe(v.string(), v.description('The credit card token.')),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvChangeemail = os
  .route({
    method: 'POST',
    path: '/itv/changeemail',
    tags: ['itv'],
    description:
      'Change email address related to account/profile.\n\nThe expected token scope is Settings.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      email: v.pipe(v.string(), v.description('New email address for account/profile.')),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvChangemarketing = os
  .route({
    method: 'POST',
    path: '/itv/changemarketing',
    tags: ['itv'],
    description:
      'Change marketing preferences related to account/profile.\n\nThe expected token scope is Settings.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      emailOptIn: v.pipe(
        v.boolean(),
        v.description('Updated marketing preferences for account/profile.'),
      ),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvDeleteaccount = os
  .route({
    method: 'POST',
    path: '/itv/deleteaccount',
    tags: ['itv'],
    description:
      'Delete account in compliance with GDPR.\n\nThe expected token scope is Settings.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvEntitlementsCurrent = os
  .route({
    method: 'GET',
    path: '/itv/entitlements/current',
    tags: ['itv'],
    description: 'Returns current entitlement.',
    successDescription: 'Current entitlement.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvEntitlementCurrentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvEntitlementsHistory = os
  .route({
    method: 'GET',
    path: '/itv/entitlements/history',
    tags: ['itv'],
    description: 'Returns the state of subscription for any payment platform.',
    successDescription: 'Details of current subscription.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvEntitlementsHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvFeatureFlagFeature = os
  .route({
    method: 'GET',
    path: '/itv/featureFlag/{feature}',
    tags: ['itv'],
    description:
      'Gets info whether or not a feature is enabled or disabled using a feature flag. Feature flags are set as a custom field within PM. It also supports custom feature flag data if needed. Such data can be return as well.',
    successDescription: 'Request succeeded.',
  })
  .input(v.object({ feature: v.string(), lang: v.optional(v.string()) }))
  .output(ItvFeatureFlagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvGooglepaySubscription = os
  .route({
    method: 'POST',
    path: '/itv/googlepay/subscription',
    tags: ['itv'],
    description: 'Get the list of recommended items under the active profile.',
    successStatus: 204,
  })
  .input(
    v.object({
      lang: v.optional(v.string()),
      purchaseToken: v.pipe(v.string(), v.description('the unique identifier for this purchase')),
      subscriptionItem: v.pipe(
        v.string(),
        v.description('the SKU of the item from the play console'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvHadEntitlements = os
  .route({
    method: 'GET',
    path: '/itv/had/entitlements',
    tags: ['itv'],
    description: 'Check whether the user has been previously entitled.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvHadEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvItemsClips = os
  .route({
    method: 'POST',
    path: '/itv/items/clips',
    tags: ['content'],
    description: 'Get the media clip files associated with items.\n',
    successDescription: 'The item id with clip files',
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      ids: v.pipe(v.string(), v.description('Comma-separated list of AXIS item ids.')),
    }),
  )
  .output(ItemClipFilesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvItemsDownloadable = os
  .route({
    method: 'POST',
    path: '/itv/items/downloadable',
    tags: ['content'],
    description: 'Returns the details of an item with the specified id.',
    successDescription: 'The item requested',
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      ids: v.pipe(v.string(), v.description('Comma-separated list of AXIS item ids.')),
    }),
  )
  .output(ItemDownloadableListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvItemsummaryExternalId = os
  .route({
    method: 'GET',
    path: '/itv/itemsummary/{externalId}',
    tags: ['itv'],
    description: 'Redirects to corresponding Axis Item details page.',
  })
  .input(v.object({ externalId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvPage = os
  .route({
    method: 'GET',
    path: '/itv/page',
    tags: ['app'],
    description:
      'Returns a page with the specified id.\n\nThis is a cut down version for low memory devices.123\n\nIf targeting the search page you must url encode the search term as a parameter\nusing the `q` key. For example if your browser path looks like `/search?q=the`\nthen what you pass to this endpoint would look like `/itv/page?path=/search%3Fq%3Dthe`.\n',
    successDescription: 'The page requested.',
  })
  .input(
    v.object({
      path: v.string(),
      list_page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
      ),
      list_page_size_large: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      max_list_prefetch: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 15 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(15),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      ),
      item_detail_expand: v.optional(v.picklist(['all', 'children', 'ancestors'])),
      item_detail_select_season: v.optional(v.picklist(['first', 'latest'])),
      text_entry_format: v.optional(v.optional(v.picklist(['markdown', 'html']), 'markdown')),
      max_rating: v.optional(v.string()),
      device: v.optional(v.optional(v.string(), 'web_browser')),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvPinauthorization = os
  .route({
    method: 'POST',
    path: '/itv/pinauthorization',
    tags: ['itv'],
    description:
      'Provides authorization with parental control pin.\n\nReturns an array containing account token with Playback scope.\n\nRequires access token with Catalog scope.\n\nPin must be a 4-digit string\n',
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      cookieType: v.optional(
        v.pipe(
          v.picklist(['Session', 'Persistent']),
          v.description(
            "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
          ),
        ),
      ),
      pin: v.pipe(v.string(), v.description('The 4-digit parental control pin.')),
      scopes: v.optional(
        v.pipe(
          v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
          v.description('The scope(s) of the token(s) required.'),
        ),
      ),
    }),
  )
  .output(v.array(AccessTokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvPlanPlatform = os
  .route({
    method: 'POST',
    path: '/itv/plan/{platform}',
    tags: ['itv'],
    description: 'Upgrades the plan for the current user.',
    successDescription: 'Upgrade succeeded.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvPlansPlatform = os
  .route({
    method: 'GET',
    path: '/itv/plans/{platform}',
    tags: ['itv'],
    description: 'Returns the plans available for specified payment platform.',
    successDescription: 'List of available plans.',
  })
  .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
  .output(ItvPlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvProfile = os
  .route({
    method: 'GET',
    path: '/itv/profile',
    tags: ['itv'],
    description: 'Returns the ITV profile object.',
    successDescription: 'The ITV profile object.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItvProfile = os
  .route({
    method: 'PUT',
    path: '/itv/profile',
    tags: ['itv'],
    description: 'Update ITV profile.\n\nThe expected token scope is Settings.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      dateOfBirth: v.optional(v.pipe(v.string(), v.description('The date of birth.'))),
      email: v.optional(v.pipe(v.string(), v.description('The email address.'))),
      firstName: v.optional(v.pipe(v.string(), v.description('Last name.'))),
      lastName: v.optional(v.pipe(v.string(), v.description('First name.'))),
      postcode: v.optional(v.pipe(v.string(), v.description('The postal code.'))),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      title: v.optional(v.pipe(v.string(), v.description('The title.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvProfileRecommendationList = os
  .route({
    method: 'GET',
    path: '/itv/profile/recommendation/list',
    tags: ['itv'],
    description: 'Get the list of recommended items under the active profile.',
    successDescription: 'The list of items requested.',
  })
  .input(
    v.object({
      item_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('item type name'))),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
      ),
      device: v.optional(v.optional(v.string(), 'web_browser')),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .output(ItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvProfiletoken = os
  .route({
    method: 'POST',
    path: '/itv/profiletoken',
    tags: ['itv'],
    description: 'Returns the ITV profile token.',
    successDescription: 'The ITV profile token.',
  })
  .input(
    v.object({
      lang: v.optional(v.string()),
      password: v.pipe(v.string(), v.description('The password.')),
    }),
  )
  .output(ItvProfileTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvPurchasePlatform = os
  .route({
    method: 'GET',
    path: '/itv/purchase/{platform}',
    tags: ['itv'],
    description: 'Returns the details of current subscription for specified payment platform.',
    successDescription: 'Details of current subscription.',
  })
  .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
  .output(ItvCurrentSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvPurchasePlatform = os
  .route({
    method: 'POST',
    path: '/itv/purchase/{platform}',
    tags: ['itv'],
    description:
      'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
    successDescription: 'Details of purchased subscription.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      cardToken: v.pipe(v.string(), v.description('The credit card token.')),
      planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      voucher: v.optional(v.pipe(v.string(), v.description('A coupon/voucher for a discount.'))),
    }),
  )
  .output(ItvPurchaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItvPurchasePlatform = os
  .route({
    method: 'DELETE',
    path: '/itv/purchase/{platform}',
    tags: ['itv'],
    description:
      'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvPurchasePlatformStrong = os
  .route({
    method: 'POST',
    path: '/itv/purchase/{platform}/strong',
    tags: ['itv'],
    description:
      'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
    successDescription: 'Details of purchased subscription.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      paymentMethodFromToken: v.optional(
        v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
      ),
      paymentMethodId: v.optional(
        v.pipe(v.string(), v.description('A paymentMethodId from Stripe.')),
      ),
      planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      voucher: v.optional(v.pipe(v.string(), v.description('A coupon/voucher for a discount.'))),
    }),
  )
  .output(ItvPurchaseStrongResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvPurchasePlatformWithoffer = os
  .route({
    method: 'POST',
    path: '/itv/purchase/{platform}/withoffer',
    tags: ['itv'],
    description:
      'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
    successDescription: 'Details of purchased subscription.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      couponId: v.pipe(
        v.string(),
        v.description(
          'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
        ),
      ),
      paymentMethodFromToken: v.optional(
        v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
      ),
      paymentMethodId: v.optional(
        v.pipe(v.string(), v.description('A paymentMethodId from Stripe.')),
      ),
      planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .output(ItvPurchaseWithOfferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvResubscribePlatform = os
  .route({
    method: 'POST',
    path: '/itv/resubscribe/{platform}',
    tags: ['itv'],
    description: 'Resubscription for a user.',
    successDescription: 'Success. The response body is the updated plan information.',
  })
  .input(v.object({ platform: v.string(), planId: v.string(), lang: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvRokuPlans = os
  .route({
    method: 'GET',
    path: '/itv/roku/plans',
    tags: ['itv'],
    description: 'Gets available Roku plans.',
    successDescription: 'Details of available Roku plans.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(RokuPlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvRokuTransactionTransactionid = os
  .route({
    method: 'POST',
    path: '/itv/roku/transaction/{transactionid}',
    tags: ['itv'],
    description: 'Sends request to execute specified transaction.',
    successDescription: 'OK.',
  })
  .input(
    v.object({
      transactionid: v.string(),
      lang: v.optional(v.string()),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvSaveOffer = os
  .route({
    method: 'GET',
    path: '/itv/save-offer',
    tags: ['itv'],
    description:
      'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
    successDescription: 'Avalable save offer plan, if any.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvGetDiscountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvSaveOffer = os
  .route({
    method: 'POST',
    path: '/itv/save-offer',
    tags: ['itv'],
    description: 'Activates the discount for a user. Only Stripe platform is currently supported.',
    successStatus: 204,
    successDescription:
      'Authentication  passes, the user has an active subscription and the coupon id is valid. The response body is the updated subscription object.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvSubscriptionFullpricerenewal = os
  .route({
    method: 'GET',
    path: '/itv/subscription/fullpricerenewal',
    tags: ['itv'],
    description: 'Returns full price renewal state and reason for specific user.',
    successDescription: 'full price renewal state and reason for specific user.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvSubscriptionFullPriceRenewalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvSubscriptionStatusPlatform = os
  .route({
    method: 'GET',
    path: '/itv/subscription/status/{platform}',
    tags: ['itv'],
    description: 'Returns status of latest payment intent.',
    successDescription: 'Status of the latest payment intent',
  })
  .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
  .output(ItvSubscriptionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvSubscriptionstate = os
  .route({
    method: 'GET',
    path: '/itv/subscriptionstate',
    tags: ['itv'],
    description: 'Returns the state of subscription for any payment platform.',
    successDescription: 'Details of current subscription.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvSubscriptionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvUpcominginvoice = os
  .route({
    method: 'GET',
    path: '/itv/upcominginvoice',
    tags: ['itv'],
    description: 'Returns an upcoming invoice',
    successDescription: 'Avalable save offer plan, if any.',
  })
  .input(v.object({ lang: v.optional(v.string()) }))
  .output(ItvGetDiscountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItvUpdateIntentStrongPlatform = os
  .route({
    method: 'PUT',
    path: '/itv/updateIntent/strong/{platform}',
    tags: ['itv'],
    description: 'Change payment method details.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      paymentMethodFromToken: v.optional(
        v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
      ),
      paymentMethodId: v.optional(
        v.pipe(v.string(), v.description('The paymentMethodId from Stripe.')),
      ),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .output(ItvUpdateIntentStrongResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItvUpdatePaymentStrongPlatform = os
  .route({
    method: 'PUT',
    path: '/itv/updatePayment/strong/{platform}',
    tags: ['itv'],
    description: 'Change payment method details.',
    successStatus: 204,
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      paymentMethodFromToken: v.optional(
        v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
      ),
      paymentMethodId: v.optional(
        v.pipe(v.string(), v.description('The paymentMethodId from Stripe.')),
      ),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvVoucherPlanIdVoucherId = os
  .route({
    method: 'GET',
    path: '/itv/voucher/{planId}/{voucherId}',
    tags: ['itv'],
    description:
      'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
    successDescription: 'Avalable voucher, if any.',
  })
  .input(v.object({ voucherId: v.string(), planId: v.string(), lang: v.optional(v.string()) }))
  .output(ItvVoucherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItvVoucherPlatform = os
  .route({
    method: 'POST',
    path: '/itv/voucher/{platform}',
    tags: ['itv'],
    description: 'Validates the coupon/voucher for specified payment platform.',
    successDescription: 'Details of requested coupon/voucher.',
  })
  .input(
    v.object({
      platform: v.string(),
      lang: v.optional(v.string()),
      voucher: v.pipe(v.string(), v.description('The voucher.')),
    }),
  )
  .output(ItvVoucherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
