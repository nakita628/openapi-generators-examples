import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      cardToken: type('string').describe('The credit card token.'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      email: type('string').describe('New email address for account/profile.'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      emailOptIn: type('boolean').describe('Updated marketing preferences for account/profile.'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      profileToken: type('string').describe('The ITV profile token.'),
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
  .input(type({ 'lang?': type('string') }))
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
  .input(type({ 'lang?': type('string') }))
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
  .input(type({ feature: type('string'), 'lang?': type('string') }))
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
    type({
      'lang?': type('string'),
      purchaseToken: type('string').describe('the unique identifier for this purchase'),
      subscriptionItem: type('string').describe('the SKU of the item from the play console'),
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
  .input(type({ 'lang?': type('string') }))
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      ids: type('string').describe('Comma-separated list of AXIS item ids.'),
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      ids: type('string').describe('Comma-separated list of AXIS item ids.'),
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
  .input(type({ externalId: type('string') }))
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
    type({
      path: type('string'),
      'list_page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'list_page_size_large?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_list_prefetch?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 15',
        ),
      'item_detail_expand?': type("'all' | 'children' | 'ancestors'"),
      'item_detail_select_season?': type("'first' | 'latest'"),
      'text_entry_format?': type("'markdown' | 'html'"),
      'max_rating?': type('string'),
      'device?': type('string'),
      'sub?': type('string'),
      'segments?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      'cookieType?': type("'Session' | 'Persistent'").describe(
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      ),
      pin: type('string').describe('The 4-digit parental control pin.'),
      'scopes?': type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
        .array()
        .describe('The scope(s) of the token(s) required.'),
    }),
  )
  .output(type(AccessTokenSchema).array())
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      planId: type('string').describe('The identifier of the plan to purchase.'),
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
  .input(type({ platform: type('string'), 'lang?': type('string') }))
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
  .input(type({ 'lang?': type('string') }))
  .output(type({}))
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      'dateOfBirth?': type('string').describe('The date of birth.'),
      'email?': type('string').describe('The email address.'),
      'firstName?': type('string').describe('Last name.'),
      'lastName?': type('string').describe('First name.'),
      'postcode?': type('string').describe('The postal code.'),
      profileToken: type('string').describe('The ITV profile token.'),
      'title?': type('string').describe('The title.'),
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
    type({
      'item_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('item type name'),
          ).array(),
        ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'device?': type('string'),
      'sub?': type('string'),
      'segments?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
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
  .input(type({ 'lang?': type('string'), password: type('string').describe('The password.') }))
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
  .input(type({ platform: type('string'), 'lang?': type('string') }))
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      cardToken: type('string').describe('The credit card token.'),
      planId: type('string').describe('The identifier of the plan to purchase.'),
      profileToken: type('string').describe('The ITV profile token.'),
      'voucher?': type('string').describe('A coupon/voucher for a discount.'),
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
      'paymentMethodId?': type('string').describe('A paymentMethodId from Stripe.'),
      planId: type('string').describe('The identifier of the plan to purchase.'),
      profileToken: type('string').describe('The ITV profile token.'),
      'voucher?': type('string').describe('A coupon/voucher for a discount.'),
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      couponId: type('string').describe(
        'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
      ),
      'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
      'paymentMethodId?': type('string').describe('A paymentMethodId from Stripe.'),
      planId: type('string').describe('The identifier of the plan to purchase.'),
      profileToken: type('string').describe('The ITV profile token.'),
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
  .input(type({ platform: type('string'), planId: type('string'), 'lang?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvRokuPlans = os
  .route({
    method: 'GET',
    path: '/itv/roku/plans',
    tags: ['itv'],
    description: 'Gets available Roku plans.',
    successDescription: 'Details of available Roku plans.',
  })
  .input(type({ 'lang?': type('string') }))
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
    type({
      transactionid: type('string'),
      'lang?': type('string'),
      profileToken: type('string').describe('The ITV profile token.'),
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
  .input(type({ 'lang?': type('string') }))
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
  .input(type({ 'lang?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvSubscriptionFullpricerenewal = os
  .route({
    method: 'GET',
    path: '/itv/subscription/fullpricerenewal',
    tags: ['itv'],
    description: 'Returns full price renewal state and reason for specific user.',
    successDescription: 'full price renewal state and reason for specific user.',
  })
  .input(type({ 'lang?': type('string') }))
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
  .input(type({ platform: type('string'), 'lang?': type('string') }))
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
  .input(type({ 'lang?': type('string') }))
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
  .input(type({ 'lang?': type('string') }))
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
      'paymentMethodId?': type('string').describe('The paymentMethodId from Stripe.'),
      profileToken: type('string').describe('The ITV profile token.'),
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
      'paymentMethodId?': type('string').describe('The paymentMethodId from Stripe.'),
      profileToken: type('string').describe('The ITV profile token.'),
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
  .input(type({ voucherId: type('string'), planId: type('string'), 'lang?': type('string') }))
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
    type({
      platform: type('string'),
      'lang?': type('string'),
      voucher: type('string').describe('The voucher.'),
    }),
  )
  .output(ItvVoucherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
