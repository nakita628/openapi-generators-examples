import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      cardToken: z.string().meta({ description: 'The credit card token.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      email: z.string().meta({ description: 'New email address for account/profile.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      emailOptIn: z
        .boolean()
        .meta({ description: 'Updated marketing preferences for account/profile.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
  .input(z.object({ lang: z.string().exactOptional() }))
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
  .input(z.object({ lang: z.string().exactOptional() }))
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
  .input(z.object({ feature: z.string(), lang: z.string().exactOptional() }))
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
    z.object({
      lang: z.string().exactOptional(),
      purchaseToken: z.string().meta({ description: 'the unique identifier for this purchase' }),
      subscriptionItem: z
        .string()
        .meta({ description: 'the SKU of the item from the play console' }),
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
  .input(z.object({ lang: z.string().exactOptional() }))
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      ids: z.string().meta({ description: 'Comma-separated list of AXIS item ids.' }),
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      ids: z.string().meta({ description: 'Comma-separated list of AXIS item ids.' }),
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
  .input(z.object({ externalId: z.string() }))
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
    z.object({
      path: z.string(),
      list_page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(12)
        .exactOptional(),
      list_page_size_large: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
      max_list_prefetch: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(15),
        )
        .default(2)
        .exactOptional(),
      item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
      item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
      text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
      max_rating: z.string().exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      cookieType: z
        .enum(['Session', 'Persistent'])
        .meta({
          description:
            "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        })
        .exactOptional(),
      pin: z.string().meta({ description: 'The 4-digit parental control pin.' }),
      scopes: z
        .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
        .meta({ description: 'The scope(s) of the token(s) required.' })
        .exactOptional(),
    }),
  )
  .output(z.array(AccessTokenSchema))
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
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
  .input(z.object({ platform: z.string(), lang: z.string().exactOptional() }))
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
  .input(z.object({ lang: z.string().exactOptional() }))
  .output(z.object({}))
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      dateOfBirth: z.string().meta({ description: 'The date of birth.' }).exactOptional(),
      email: z.string().meta({ description: 'The email address.' }).exactOptional(),
      firstName: z.string().meta({ description: 'Last name.' }).exactOptional(),
      lastName: z.string().meta({ description: 'First name.' }).exactOptional(),
      postcode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      title: z.string().meta({ description: 'The title.' }).exactOptional(),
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
    z.object({
      item_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).meta({ description: 'item type name' })),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(50),
        )
        .default(12)
        .exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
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
    z.object({
      lang: z.string().exactOptional(),
      password: z.string().meta({ description: 'The password.' }),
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
  .input(z.object({ platform: z.string(), lang: z.string().exactOptional() }))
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      cardToken: z.string().meta({ description: 'The credit card token.' }),
      planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      voucher: z.string().meta({ description: 'A coupon/voucher for a discount.' }).exactOptional(),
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      paymentMethodFromToken: z
        .string()
        .meta({ description: 'A paymentMethodFromToken.' })
        .exactOptional(),
      paymentMethodId: z
        .string()
        .meta({ description: 'A paymentMethodId from Stripe.' })
        .exactOptional(),
      planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
      voucher: z.string().meta({ description: 'A coupon/voucher for a discount.' }).exactOptional(),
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      couponId: z
        .string()
        .meta({
          description:
            'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
        }),
      paymentMethodFromToken: z
        .string()
        .meta({ description: 'A paymentMethodFromToken.' })
        .exactOptional(),
      paymentMethodId: z
        .string()
        .meta({ description: 'A paymentMethodId from Stripe.' })
        .exactOptional(),
      planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
  .input(z.object({ platform: z.string(), planId: z.string(), lang: z.string().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvRokuPlans = os
  .route({
    method: 'GET',
    path: '/itv/roku/plans',
    tags: ['itv'],
    description: 'Gets available Roku plans.',
    successDescription: 'Details of available Roku plans.',
  })
  .input(z.object({ lang: z.string().exactOptional() }))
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
    z.object({
      transactionid: z.string(),
      lang: z.string().exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
  .input(z.object({ lang: z.string().exactOptional() }))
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
  .input(z.object({ lang: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItvSubscriptionFullpricerenewal = os
  .route({
    method: 'GET',
    path: '/itv/subscription/fullpricerenewal',
    tags: ['itv'],
    description: 'Returns full price renewal state and reason for specific user.',
    successDescription: 'full price renewal state and reason for specific user.',
  })
  .input(z.object({ lang: z.string().exactOptional() }))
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
  .input(z.object({ platform: z.string(), lang: z.string().exactOptional() }))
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
  .input(z.object({ lang: z.string().exactOptional() }))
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
  .input(z.object({ lang: z.string().exactOptional() }))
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      paymentMethodFromToken: z
        .string()
        .meta({ description: 'A paymentMethodFromToken.' })
        .exactOptional(),
      paymentMethodId: z
        .string()
        .meta({ description: 'The paymentMethodId from Stripe.' })
        .exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      paymentMethodFromToken: z
        .string()
        .meta({ description: 'A paymentMethodFromToken.' })
        .exactOptional(),
      paymentMethodId: z
        .string()
        .meta({ description: 'The paymentMethodId from Stripe.' })
        .exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token.' }),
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
  .input(z.object({ voucherId: z.string(), planId: z.string(), lang: z.string().exactOptional() }))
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
    z.object({
      platform: z.string(),
      lang: z.string().exactOptional(),
      voucher: z.string().meta({ description: 'The voucher.' }),
    }),
  )
  .output(ItvVoucherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
