import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AccountDevicesSchema,
  AccountNonceSchema,
  AccountSchema,
  AddressSchema,
  AppConfigSchema,
  BookmarkSchema,
  BtPlanListItemSchema,
  BtPlansSchema,
  DeviceAuthorizationCodeSchema,
  DeviceSchema,
  EeBtEligibilitySchema,
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinResponseSchema,
  EntitlementSchema,
  ItemClipFilesListSchema,
  ItemDetailSchema,
  ItemDownloadableListSchema,
  ItemListSchema,
  ItemScheduleListSchema,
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
  MediaFileSchema,
  NextPlaybackItemSchema,
  PageSchema,
  PaymentMethodSchema,
  PlanSchema,
  ProfileDetailSchema,
  ProfileSummarySchema,
  PurchaseSchema,
  RokuPlansSchema,
  SamsungPreviewSchema,
  SearchResultsSchema,
  SubscriptionDetailsSchema,
  UserRatingSchema,
  WatchedSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['account'],
      description:
        'Get the details of an account along with the profiles and entitlements under it.',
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
      }),
    )
    .output(AccountSchema),
  patchAccount: oc
    .route({
      method: 'PATCH',
      path: '/account',
      tags: ['account'],
      description:
        'Update the details of an account.\n\nWith the exception of the address, this supports partial updates, so you can send just the\nproperties you wish to update.\n\nWhen the address is provided any properties which are omitted from the address will be cleared.\n',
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
        address: v.optional(AddressSchema),
        defaultPaymentInstrumentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
            ),
          ),
        ),
        defaultPaymentMethodId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the payment method to use by default for account transactions.',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(v.string(), v.description('The first name of the account holder.')),
        ),
        lastName: v.optional(
          v.pipe(v.string(), v.description('The last name of the account holder.')),
        ),
        minRatingPlaybackGuard: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
            ),
          ),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments an account should be placed under'),
          ),
        ),
        trackingEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether usage tracking is associated with an account or anonymous.'),
          ),
        ),
      }),
    ),
  getAccountBillingMethods: oc
    .route({
      method: 'GET',
      path: '/account/billing/methods',
      tags: ['account'],
      description: 'Get the available payment methods under an account.',
      successDescription: 'The list of available payment methods.',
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
      }),
    )
    .output(v.array(PaymentMethodSchema)),
  postAccountBillingMethods: oc
    .route({
      method: 'POST',
      path: '/account/billing/methods',
      tags: ['account'],
      description: 'Add a new payment method to an account.',
      successDescription: 'The created payment method.',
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
        makeDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
            ),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
          ),
        ),
        type: v.pipe(v.literal('Card'), v.description('The type of payment method.')),
      }),
    )
    .output(PaymentMethodSchema),
  getAccountBillingMethodsId: oc
    .route({
      method: 'GET',
      path: '/account/billing/methods/{id}',
      tags: ['account'],
      description: 'Get a payment method under an account.',
      successDescription: 'The payment method requested.',
    })
    .input(
      v.object({
        id: v.string(),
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
    .output(PaymentMethodSchema),
  deleteAccountBillingMethodsId: oc
    .route({
      method: 'DELETE',
      path: '/account/billing/methods/{id}',
      tags: ['account'],
      description: 'Remove a payment method from an account.',
      successStatus: 204,
      successDescription: 'Payment method removed.',
    })
    .input(
      v.object({
        id: v.string(),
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
    ),
  getAccountBillingPurchases: oc
    .route({
      method: 'GET',
      path: '/account/billing/purchases',
      tags: ['account'],
      description: 'Get a list of all purchases made under an account.',
      successDescription: 'A list of all purchases made under the account.',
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
      }),
    )
    .output(v.array(PurchaseSchema)),
  postAccountBillingPurchases: oc
    .route({
      method: 'POST',
      path: '/account/billing/purchases',
      tags: ['account'],
      description:
        'Purchase a plan or item offer.\nThe result of a successful transaction is a new entitlement.\n',
      successDescription: 'The entitlement for the purchased plan or item.',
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
        itemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
            ),
          ),
        ),
        offerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
            ),
          ),
        ),
        paymentMethodId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
            ),
          ),
        ),
        planId: v.optional(
          v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
        ),
      }),
    )
    .output(EntitlementSchema),
  putAccountBillingSubscriptionsId: oc
    .route({
      method: 'PUT',
      path: '/account/billing/subscriptions/{id}',
      tags: ['account'],
      description:
        'Renew a cancelled subscription or switch subscription to a different plan.\n\nWhen renewing a cancelled subscription membership, hit this endpoint with\nthe id of subscription to renew.\n\nTo switch plans provide the id of the current active subscription membership\nof the account, and in the query specify the id of the plan to switch to.\n',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.string(),
        planId: v.optional(v.string()),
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
    ),
  deleteAccountBillingSubscriptionsId: oc
    .route({
      method: 'DELETE',
      path: '/account/billing/subscriptions/{id}',
      tags: ['account'],
      description:
        'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.string(),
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
    ),
  getAccountDevices: oc
    .route({
      method: 'GET',
      path: '/account/devices',
      tags: ['account'],
      description:
        'Get all devices registered under this account.\n\nAlso includes information around device registration and deregistration limits.\n',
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
      }),
    )
    .output(AccountDevicesSchema),
  postAccountDevices: oc
    .route({
      method: 'POST',
      path: '/account/devices',
      tags: ['account'],
      description:
        'Register a playback device under an account.\n\nIf a device with the same id already exists a `409` conflict will be returned.\n',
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
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this device e.g. serial number.'),
        ),
        name: v.pipe(v.string(), v.description('A human recognisable name for this device.')),
        type: v.pipe(v.string(), v.description('The device type e.g. web_browser.')),
      }),
    )
    .output(DeviceSchema),
  postAccountDevicesAuthorization: oc
    .route({
      method: 'POST',
      path: '/account/devices/authorization',
      tags: ['account'],
      description:
        'Authorize a device from a generated device authorization code.\n\nThis is the second step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThis endpoint then authorizes the device associated with the code to sign in\nto a user account. Typically this endpoint will be called from a page\npresented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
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
        code: v.pipe(v.string(), v.description('The generated device authorization code.')),
      }),
    ),
  getAccountDevicesId: oc
    .route({
      method: 'GET',
      path: '/account/devices/{id}',
      tags: ['account'],
      description: 'Get a registered device.',
    })
    .input(
      v.object({
        id: v.string(),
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
    .output(DeviceSchema),
  deleteAccountDevicesId: oc
    .route({
      method: 'DELETE',
      path: '/account/devices/{id}',
      tags: ['account'],
      description: 'Deregister a playback device from an account.',
      successStatus: 204,
      successDescription: 'Device deregistered.',
    })
    .input(
      v.object({
        id: v.string(),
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
    ),
  putAccountDevicesIdName: oc
    .route({
      method: 'PUT',
      path: '/account/devices/{id}/name',
      tags: ['account'],
      description: 'Rename a device',
      successStatus: 204,
      successDescription: 'Device renamed.',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.string(),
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
    ),
  getAccountEntitlements: oc
    .route({
      method: 'GET',
      path: '/account/entitlements',
      tags: ['account'],
      description:
        'Get all entitlements under the account.\n\nThis list is returned under the call to get account information so a call here is\nonly required when wishing to refresh a local copy of entitlements.\n',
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
      }),
    )
    .output(v.array(EntitlementSchema)),
  getAccountItemsIdVideos: oc
    .route({
      method: 'GET',
      path: '/account/items/{id}/videos',
      tags: ['account'],
      description:
        "Get the video files associated with an item given maximum resolution, device type\nand one or more delivery types.\n\nThis endpoint accepts an Account Catalog token, however if when requesting\nplayback files you receive an *403 status code with error code 1* then the file\nyou're requesting is classification restricted. This means you should switch\nto target the `/account/items/{id}/videos-guarded` endpoint, passing it an Account\nPlayback token. If not already obtained, this token can be requested via the\n`/itv/pinauthorization` endpoint with an account level pin.\n\nFor convenience you may also access free / public files through this endpoint\ninstead of the /items/{id}/videos endpoint, when authenticated.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n",
      successDescription:
        'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
    })
    .input(
      v.object({
        id: v.string(),
        delivery: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['stream', 'progressive', 'download'])),
        ),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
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
    .output(v.array(MediaFileSchema)),
  getAccountItemsIdVideosGuarded: oc
    .route({
      method: 'GET',
      path: '/account/items/{id}/videos-guarded',
      tags: ['account'],
      description:
        'Get the video files associated with an item given maximum resolution, device type\nand one or more delivery types.\n\nThis endpoint is identical to the `/account/items/{id}/videos` however it expects\nan Account Playback token. This token, and in association this endpoint, is specifically\nfor use when playback files are classification restricted and require an account\nlevel pin to access them.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      successDescription:
        'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
    })
    .input(
      v.object({
        id: v.string(),
        delivery: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['stream', 'progressive', 'download'])),
        ),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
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
    .output(v.array(MediaFileSchema)),
  getAccountNonce: oc
    .route({
      method: 'GET',
      path: '/account/nonce',
      tags: ['account'],
      description:
        'Generate a new account nonce.\n\nA nonce may be required to help sign a response from a third party\nservice which will be passed back to these services.\n\nFor example a Facebook single-sign-on request initiated by a client\napplication may first get a nonce from here to include in the request.\nFacebook will then include the nonce in the auth token it issues. This\ntoken can be passed back to our services and the nonce checked for validity.\n',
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
      }),
    )
    .output(AccountNonceSchema),
  putAccountPassword: oc
    .route({
      method: 'PUT',
      path: '/account/password',
      tags: ['account'],
      description: 'Change the password of an account.\n\nThe expected token scope is Settings.\n',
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
        password: v.pipe(v.string(), v.description('The new password for the account.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
      }),
    ),
  putAccountPin: oc
    .route({
      method: 'PUT',
      path: '/account/pin',
      tags: ['account'],
      description: 'Change the pin of an account.',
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
        pin: v.pipe(v.string(), v.description('The new pin to set.')),
      }),
    ),
  getAccountProfile: oc
    .route({
      method: 'GET',
      path: '/account/profile',
      tags: ['profile'],
      description:
        'Get the details of the active profile, including watched, bookmarked and rated items.',
      successDescription: 'Details of the active profile.',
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
      }),
    )
    .output(ProfileDetailSchema),
  getAccountProfileBookmarks: oc
    .route({
      method: 'GET',
      path: '/account/profile/bookmarks',
      tags: ['profile'],
      description:
        'Get the map of bookmarked item ids (itemId => creationDate) under the active profile.',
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
      }),
    )
    .output(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  getAccountProfileBookmarksList: oc
    .route({
      method: 'GET',
      path: '/account/profile/bookmarks/list',
      tags: ['profile'],
      description: 'Returns the list of bookmarked items under the active profile.',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
        page: v.optional(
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
        ),
        page_size: v.optional(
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
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
    .output(ItemListSchema),
  getAccountProfileBookmarksItemId: oc
    .route({
      method: 'GET',
      path: '/account/profile/bookmarks/{itemId}',
      tags: ['profile'],
      description: 'Get the bookmark for an item under the active profile.',
    })
    .input(
      v.object({
        itemId: v.string(),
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
    .output(BookmarkSchema),
  putAccountProfileBookmarksItemId: oc
    .route({
      method: 'PUT',
      path: '/account/profile/bookmarks/{itemId}',
      tags: ['profile'],
      description:
        "Bookmark an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      successDescription: 'Bookmark created.',
    })
    .input(
      v.object({
        itemId: v.string(),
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
    .output(BookmarkSchema),
  deleteAccountProfileBookmarksItemId: oc
    .route({
      method: 'DELETE',
      path: '/account/profile/bookmarks/{itemId}',
      tags: ['profile'],
      description: 'Unbookmark an item under the active profile.',
      successStatus: 204,
      successDescription: 'Bookmark deleted.',
    })
    .input(
      v.object({
        itemId: v.string(),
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
    ),
  getAccountProfileContinueWatchingList: oc
    .route({
      method: 'GET',
      path: '/account/profile/continue-watching/list',
      tags: ['profile'],
      description:
        'Returns a list of items which have been watched but not completed under the active\nprofile.\n\nMultiple episodes under the same show may be watched or in progress, however only a\nsingle item belonging to a particular show will be included in the returned list.\n\nThe next episode to continue watching for a particular show will be the most recent\nincompletely watched episode, or the next episode following the most recently\ncompletely watched episode. Based on the specified `show_item_type` type, either the next\nepisode, the season of the next episode, or the show will be included in the list.\n',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
        show_item_type: v.optional(
          v.optional(v.picklist(['episode', 'season', 'show']), 'episode'),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['episode', 'season', 'show'])),
              ),
              [],
            ),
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
    .output(ItemListSchema),
  getAccountProfileItemsItemIdNext: oc
    .route({
      method: 'GET',
      path: '/account/profile/items/{itemId}/next',
      tags: ['profile'],
      description:
        'Returns the next item to play given a source item id.\n\nFor an unwatched show it returns the first episode available to the account.\n\nFor a watched show it returns the last incompletely watched episode by the profile,\nor the episode that immediately follows the last completely watched episode \nor nothing.\n\nFor an episode it always returns the immediately following episode, if available to\nthe account, or nothing.\n\nIf the response does not contain a `next` property then no item was found.\n',
      successDescription: 'The detail of the next item to play.',
    })
    .input(
      v.object({
        itemId: v.string(),
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['parent', 'ancestors'])),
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
    .output(NextPlaybackItemSchema),
  getAccountProfileRatings: oc
    .route({
      method: 'GET',
      path: '/account/profile/ratings',
      tags: ['profile'],
      description:
        'Get the map of rated item ids (itemId => rating out of 10) under the active profile.',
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
      }),
    )
    .output(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    ),
  getAccountProfileRatingsList: oc
    .route({
      method: 'GET',
      path: '/account/profile/ratings/list',
      tags: ['profile'],
      description: 'Returns the list of rated items under the active profile.',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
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
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        order_by: v.optional(v.optional(v.picklist(['date-added', 'date-modified']), 'date-added')),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
    .output(ItemListSchema),
  getAccountProfileRatingsItemId: oc
    .route({
      method: 'GET',
      path: '/account/profile/ratings/{itemId}',
      tags: ['profile'],
      description: 'Get the rating info for an item under the active profile.',
    })
    .input(
      v.object({
        itemId: v.string(),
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
    .output(UserRatingSchema),
  putAccountProfileRatingsItemId: oc
    .route({
      method: 'PUT',
      path: '/account/profile/ratings/{itemId}',
      tags: ['profile'],
      description:
        "Rate an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      successDescription: 'OK.',
    })
    .input(
      v.object({
        itemId: v.string(),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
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
    .output(UserRatingSchema),
  getAccountProfileWatched: oc
    .route({
      method: 'GET',
      path: '/account/profile/watched',
      tags: ['profile'],
      description:
        'Get the map of watched item ids (itemId => last playhead position) under the active profile.',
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
      }),
    )
    .output(v.record(v.string(), WatchedSchema)),
  deleteAccountProfileWatched: oc
    .route({
      method: 'DELETE',
      path: '/account/profile/watched',
      tags: ['profile'],
      description:
        'Remove the watched status of items under the active profile. Passing in\nspecific `itemId`s to the `item_ids` query parameter will cause only these\nitems to be removed. **If this list is missing all watched items will be\nremoved**\n',
      successStatus: 204,
      successDescription: 'Watched statuses deleted.',
    })
    .input(
      v.object({
        item_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('itemId to delete')),
            ),
            v.minLength(1),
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
    ),
  getAccountProfileWatchedList: oc
    .route({
      method: 'GET',
      path: '/account/profile/watched/list',
      tags: ['profile'],
      description: 'Returns the list of watched items under the active profile.',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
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
        completed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        order_by: v.optional(v.optional(v.picklist(['date-added', 'date-modified']), 'date-added')),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
    .output(ItemListSchema),
  getAccountProfileWatchedItemId: oc
    .route({
      method: 'GET',
      path: '/account/profile/watched/{itemId}',
      tags: ['profile'],
      description: 'Get the watched status info for an item under the active profile.',
    })
    .input(
      v.object({
        itemId: v.string(),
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
    .output(WatchedSchema),
  putAccountProfileWatchedItemId: oc
    .route({
      method: 'PUT',
      path: '/account/profile/watched/{itemId}',
      tags: ['profile'],
      description:
        "Record the watched playhead position of a video under the active profile.\n\nCan be used later to resume a video from where it was last watched.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      successDescription: 'OK.',
    })
    .input(
      v.object({
        itemId: v.string(),
        position: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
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
    .output(WatchedSchema),
  postAccountProfiles: oc
    .route({
      method: 'POST',
      path: '/account/profiles',
      tags: ['account'],
      description: 'Create a new profile under the active account.',
      successStatus: 201,
      successDescription: 'Details of the created profile.',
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
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The unique name of the profile.'),
        ),
        pinEnabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
            ),
          ),
        ),
        purchaseEnabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether the profile can make purchases with the account payment options.',
            ),
          ),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments a profile should be placed under'),
          ),
        ),
      }),
    )
    .output(ProfileDetailSchema),
  getAccountProfilesId: oc
    .route({
      method: 'GET',
      path: '/account/profiles/{id}',
      tags: ['account'],
      description: 'Get the summary of a profile with a specific id under the active account.',
    })
    .input(
      v.object({
        id: v.string(),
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
    .output(ProfileSummarySchema),
  deleteAccountProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/account/profiles/{id}',
      tags: ['account'],
      description:
        'Delete a profile with a specific id under the active account.\n\nNote that you cannot delete the primary profile.\n',
      successStatus: 204,
      successDescription: 'Profile deleted.',
    })
    .input(
      v.object({
        id: v.string(),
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
    ),
  patchAccountProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/account/profiles/{id}',
      tags: ['account'],
      description:
        'Update the summary of a profile with a specific id under the active account.\n\nThis supports partial updates so you can send just the properties you wish to update.\n',
      successStatus: 204,
      successDescription: 'Profile updated.',
    })
    .input(
      v.object({
        id: v.string(),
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
        heroAutoplay: v.optional(
          v.pipe(v.boolean(), v.description('Sets the Hero row clip auto playback enabled')),
        ),
        heroWithAudio: v.optional(
          v.pipe(v.boolean(), v.description('Sets the Hero row clip auto playback audio enabled')),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The unique name of the profile.'),
          ),
        ),
        pinEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
            ),
          ),
        ),
        purchaseEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the profile can make purchases with the account payment options.',
            ),
          ),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments a profile should be placed under'),
          ),
        ),
      }),
    ),
  postAccountRequestEmailVerification: oc
    .route({
      method: 'POST',
      path: '/account/request-email-verification',
      tags: ['account'],
      description:
        "Request that the email address tied to an account be verified.\n\nThis will send a verification email to the email address of the primary profile containing\na link which, once clicked, completes the verification process via the /verify-email endpoint.\n\nNote that when an account is created this email is sent automatically so there's no need\nto call this directly.\n\nIf the user doesn't click the link before it expires then this endpoint can be called\nto request a new verification email. In the future it may also be used if we add support\nfor changing an account email address.\n",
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
      }),
    ),
  postAuthorization: oc
    .route({
      method: 'POST',
      path: '/authorization',
      tags: ['authorization'],
      description:
        'Request one or more `Account` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restricted endpoints\nwill require a specific token type (e.g Account) with a specific scope (e.g. Catalog)\nbefore access is granted.\n\nFor convenience, where a Profile level token with the same scope exists it will also be returned.\n\nAuthorization with pin is not supported on this endpoint anymore. Use `/itv/pinauthorization`\nendpoint instead.\n',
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
        email: v.pipe(v.string(), v.description('The email associated with the account.')),
        password: v.pipe(v.string(), v.description('The password associated with the account.')),
        scopes: v.pipe(
          v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
          v.description(
            'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
          ),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema)),
  deleteAuthorization: oc
    .route({
      method: 'DELETE',
      path: '/authorization',
      tags: ['authorization'],
      description:
        'When a user signs out of an application we need to clear some\nbasic cookies we assigned them during token authorization.\n',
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
      }),
    ),
  postAuthorizationDevice: oc
    .route({
      method: 'POST',
      path: '/authorization/device',
      tags: ['authorization'],
      description:
        'Get Catalog tokens for an account using a device authorization code.\nWhere a Profile level token of Catalog scope exists it will also be returned.\n\nThis is the final step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThe code is subsequently used to authorize the device to sign in to a given\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, this endpoint will allow the device to sign in without\nneeding to provide the credentials of the user.\n',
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
        code: v.pipe(v.string(), v.description('The generated device authorization code.')),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the device e.g. serial number.'),
        ),
        scopes: v.pipe(
          v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
          v.description('The scope(s) of the token(s) required.'),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema)),
  postAuthorizationDeviceCode: oc
    .route({
      method: 'POST',
      path: '/authorization/device/code',
      tags: ['authorization'],
      description:
        'Get a generated device authorization code.\n\nThis is the first step in the process of authorizing a device by pin code.\nThe device will make a request to this endpoint providing a unique identifier\nfor the device such as a serial number. This endpoint will then return a\ngenerated code which is tied to the given device.\n\nThe code may subsequently be used to authorize the device to sign in to an\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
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
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this device e.g. serial number.'),
        ),
        name: v.pipe(v.string(), v.description('A human recognisable name for this device.')),
        type: v.pipe(v.string(), v.description('The device type e.g. web_browser.')),
      }),
    )
    .output(DeviceAuthorizationCodeSchema),
  postAuthorizationProfile: oc
    .route({
      method: 'POST',
      path: '/authorization/profile',
      tags: ['authorization'],
      description:
        'Request one or more `Profile` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restriced endpoints\nwill require a specific token type (e.g Profile) with a specific scope (e.g. Catalog)\nbefore access is granted.\n',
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
        pin: v.optional(
          v.pipe(v.string(), v.description('The pin associated with this profile, if any.')),
        ),
        profileId: v.pipe(
          v.string(),
          v.description('The id of the profile the token should grant access rights to.'),
        ),
        scopes: v.pipe(
          v.array(v.picklist(['Catalog', 'Commerce', 'Settings'])),
          v.description('The scope(s) of the token(s) required.'),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema)),
  postAuthorizationRefresh: oc
    .route({
      method: 'POST',
      path: '/authorization/refresh',
      tags: ['authorization'],
      description:
        'Refresh an account or profile level authorization token which is marked as refreshable.',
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
        token: v.pipe(v.string(), v.description('The token to refresh.')),
      }),
    )
    .output(AccessTokenSchema),
  postAuthorizationSso: oc
    .route({
      method: 'POST',
      path: '/authorization/sso',
      tags: ['authorization'],
      description: 'Exchange a third party single-sign-on token for our own authorization tokens.',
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
        linkAccounts: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
            ),
          ),
        ),
        provider: v.pipe(
          v.literal('Facebook'),
          v.description('The third party single-sign-on provider.'),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
            v.description(
              'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
            ),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
          ),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema)),
  getBtPlanToken: oc
    .route({
      method: 'GET',
      path: '/bt/plan/{token}',
      tags: ['bt'],
      description:
        'Returns all the plans available for BT flow including additional description data.',
      successDescription: 'Available plan for current user.',
    })
    .input(v.object({ token: v.string(), lang: v.optional(v.string()) }))
    .output(BtPlanListItemSchema),
  getBtPlans: oc
    .route({
      method: 'GET',
      path: '/bt/plans',
      tags: ['bt'],
      description:
        'Returns all the plans available for BT flow including additional description data.',
      successDescription: 'List of available plans.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(BtPlansSchema),
  postBtTokenAssign: oc
    .route({
      method: 'POST',
      path: '/bt/token/assign',
      tags: ['bt'],
      description:
        'Assigns an UserToken to a profile on the ITV side. Currently throws an exception.',
      successStatus: 201,
    })
    .input(
      v.object({
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
        token: v.pipe(v.string(), v.description('The validated userToken.')),
      }),
    ),
  getBtTokenValidate: oc
    .route({
      method: 'GET',
      path: '/bt/token/validate',
      tags: ['bt'],
      description: 'Checks a provided token for BT eligible user.\n',
      successDescription: 'The token is eligeble for BT.',
    })
    .input(
      v.object({
        id: v.string(),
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
    ),
  getCheckSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/check-subscription/{id}',
      tags: ['support'],
      description: 'Returns the details of subscription data for a user with specified id.',
      successDescription: 'The data requested',
    })
    .input(v.object({ id: v.string() }))
    .output(SubscriptionDetailsSchema),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['app'],
      description:
        "Get the global configuration for an application. Should be called during app statup.\n\nThis includes things like device and playback rules, classifications,\nsitemap and subscriptions.\n\nYou have the option to select specific configuration objects using the 'include'\nparameter, or if unspecified, getting all configuration.\n",
      successDescription: 'The list of available pages',
    })
    .input(
      v.object({
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'classification',
                'playback',
                'sitemap',
                'navigation',
                'subscription',
                'general',
                'display',
                'i18n',
                'linear',
              ]),
            ),
          ),
        ),
        system: v.optional(v.string()),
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
    .output(AppConfigSchema),
  getEeBtEligibility: oc
    .route({
      method: 'GET',
      path: '/ee-bt/eligibility',
      tags: ['ee', 'bt'],
      description: 'Check whether or not a user is eligible for switching to Bt or EE offers.',
      successDescription: 'Success, returns eligibility data.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(EeBtEligibilitySchema),
  postEeMsisdn: oc
    .route({
      method: 'POST',
      path: '/ee/msisdn',
      tags: ['ee'],
      description: 'Assigns a msisdn to a profile on ITV side.',
      successStatus: 201,
    })
    .input(
      v.object({
        lang: v.optional(v.string()),
        eeProductId: v.pipe(v.string(), v.description('Product id from /ee/offers')),
        msisdn: v.pipe(v.string(), v.description('The validated msisdn.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
        trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
      }),
    ),
  postEeOffers: oc
    .route({
      method: 'POST',
      path: '/ee/offers',
      tags: ['ee'],
      description:
        'Returns eligible partner specific offers for the querying partner for an EE MSISDN.\nThis call is supposed to be called after we have MSISDN accired.\nThis call should be followed by POST /ee/msisdn.\n',
      successDescription: 'The list of eligible offers value.',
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
        accessToken: v.pipe(
          v.string(),
          v.description('EE API authorization Token received from GET /ee/token/create.'),
        ),
        msisdn: v.pipe(v.string(), v.description('The msisdn.')),
        trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader.'))),
      }),
    )
    .output(EeOffersResponseSchema),
  postEePin: oc
    .route({
      method: 'POST',
      path: '/ee/pin',
      tags: ['ee'],
      description:
        'Validate PIN request created by calling POST /ee/pin This call is to validate MSISDN entered by a user not comming through EE network. This call should be called after PUT /ee/pin. This call should be followed by POST /ee/offers.',
      successDescription: 'The validation status - success.',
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
        accessToken: v.pipe(
          v.string(),
          v.description('EE API authorization Token received from GET /ee/token/create.'),
        ),
        pin: v.pipe(v.string(), v.description('The pin entered by a user. 6 digits')),
        pinReference: v.pipe(v.string(), v.description('The pinReference.')),
        trackingHeader: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
            ),
          ),
        ),
      }),
    )
    .output(EeValidatePinResponseSchema),
  putEePin: oc
    .route({
      method: 'PUT',
      path: '/ee/pin',
      tags: ['ee'],
      description:
        'Creates a PIN request that will send an SMS to the given msisdn.\nThis call is to validate MSISDN entered by a user not comming through EE network.\nThis call should be followed by POST ee/pin.\n',
      successDescription: 'The PIN reference value.',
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
        accessToken: v.pipe(
          v.string(),
          v.description('EE API authorization Token received from GET /ee/token/create.'),
        ),
        msisdn: v.pipe(v.string(), v.description('The msisdn.')),
        trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader'))),
      }),
    )
    .output(EeCreatePinResponseSchema),
  getEePlans: oc
    .route({
      method: 'GET',
      path: '/ee/plans',
      tags: ['ee'],
      description:
        'Returns all the plans available for EE flow including additional description data.',
      successDescription: 'List of available plans.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(EePlansSchema),
  getEePlansId: oc
    .route({
      method: 'GET',
      path: '/ee/plans/{id}',
      tags: ['ee'],
      description:
        'Returns the plan description for EE flow including additional description data.',
      successDescription: 'List of available plans.',
    })
    .input(v.object({ id: v.string(), lang: v.optional(v.string()) }))
    .output(EePlanListItemSchema),
  getEeTokenCreate: oc
    .route({
      method: 'GET',
      path: '/ee/token/create',
      tags: ['ee'],
      description:
        'Returns a token for later calls to EE API. TTL is one hour. Recommended is FE refreshes this token before each call.',
      successDescription: 'The token.',
    })
    .output(EeCreateTokenResponseSchema),
  getItemsId: oc
    .route({
      method: 'GET',
      path: '/items/{id}',
      tags: ['content'],
      description: 'Returns the details of an item with the specified id.',
      successDescription: 'The item requested',
    })
    .input(
      v.object({
        id: v.string(),
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['all', 'children', 'ancestors', 'parent'])),
        select_season: v.optional(v.picklist(['first', 'latest'])),
        use_custom_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    .output(ItemDetailSchema),
  getItemsIdChildren: oc
    .route({
      method: 'GET',
      path: '/items/{id}/children',
      tags: ['content'],
      description:
        'Returns the List of child summary items under an item.\n\nIf the item is a Season then the children will be episodes and ordered by episode number.\n\nIf the item is a Show then the children will be Seasons and ordered by season number.\n\nReturns 404 if no children found.\n',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
        id: v.string(),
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
        max_rating: v.optional(v.string()),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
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
    .output(ItemListSchema),
  getItemsIdRelated: oc
    .route({
      method: 'GET',
      path: '/items/{id}/related',
      tags: ['content'],
      description:
        'Returns the list of items related to the parent item.\n\nNote for now, due to the size of the list being unknown, only a single page will be returned.\n',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
        id: v.string(),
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
    .output(ItemListSchema),
  getItemsIdVideos: oc
    .route({
      method: 'GET',
      path: '/items/{id}/videos',
      tags: ['content'],
      description:
        'Get the free / public video files associated with an item given maximum resolution,\ndevice type and one or more delivery types.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      successDescription:
        'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
    })
    .input(
      v.object({
        id: v.string(),
        delivery: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['stream', 'progressive', 'download'])),
        ),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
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
    .output(v.array(MediaFileSchema)),
  getItemsItemIdNext: oc
    .route({
      method: 'GET',
      path: '/items/{itemId}/next',
      tags: ['content'],
      description:
        'Identical to GET /account/profile/items/{itemId}/next route but for users\nthat are not logged in i.e. this endpoint does not require authorisation\n',
      successDescription: 'The detail of the next item to play.',
    })
    .input(
      v.object({
        itemId: v.string(),
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['parent', 'ancestors'])),
        device: v.optional(v.optional(v.string(), 'web_browser')),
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
    .output(NextPlaybackItemSchema),
  postItvBillinghistoryPlatform: oc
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
    .output(ItvBillingHistorySchema),
  postItvCardsPlatform: oc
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
    .output(ItvCardDetailsSchema),
  putItvCardsPlatform: oc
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
    ),
  postItvChangeemail: oc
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
    ),
  postItvChangemarketing: oc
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
    ),
  postItvDeleteaccount: oc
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
    ),
  getItvEntitlementsCurrent: oc
    .route({
      method: 'GET',
      path: '/itv/entitlements/current',
      tags: ['itv'],
      description: 'Returns current entitlement.',
      successDescription: 'Current entitlement.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvEntitlementCurrentSchema),
  getItvEntitlementsHistory: oc
    .route({
      method: 'GET',
      path: '/itv/entitlements/history',
      tags: ['itv'],
      description: 'Returns the state of subscription for any payment platform.',
      successDescription: 'Details of current subscription.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvEntitlementsHistorySchema),
  getItvFeatureFlagFeature: oc
    .route({
      method: 'GET',
      path: '/itv/featureFlag/{feature}',
      tags: ['itv'],
      description:
        'Gets info whether or not a feature is enabled or disabled using a feature flag. Feature flags are set as a custom field within PM. It also supports custom feature flag data if needed. Such data can be return as well.',
      successDescription: 'Request succeeded.',
    })
    .input(v.object({ feature: v.string(), lang: v.optional(v.string()) }))
    .output(ItvFeatureFlagSchema),
  postItvGooglepaySubscription: oc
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
    ),
  getItvHadEntitlements: oc
    .route({
      method: 'GET',
      path: '/itv/had/entitlements',
      tags: ['itv'],
      description: 'Check whether the user has been previously entitled.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvHadEntitlementSchema),
  postItvItemsClips: oc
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
    .output(ItemClipFilesListSchema),
  postItvItemsDownloadable: oc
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
    .output(ItemDownloadableListSchema),
  getItvItemsummaryExternalId: oc
    .route({
      method: 'GET',
      path: '/itv/itemsummary/{externalId}',
      tags: ['itv'],
      description: 'Redirects to corresponding Axis Item details page.',
    })
    .input(v.object({ externalId: v.string() })),
  getItvPage: oc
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
    .output(PageSchema),
  postItvPinauthorization: oc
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
    .output(v.array(AccessTokenSchema)),
  postItvPlanPlatform: oc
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
    ),
  getItvPlansPlatform: oc
    .route({
      method: 'GET',
      path: '/itv/plans/{platform}',
      tags: ['itv'],
      description: 'Returns the plans available for specified payment platform.',
      successDescription: 'List of available plans.',
    })
    .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
    .output(ItvPlansSchema),
  getItvProfile: oc
    .route({
      method: 'GET',
      path: '/itv/profile',
      tags: ['itv'],
      description: 'Returns the ITV profile object.',
      successDescription: 'The ITV profile object.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(v.object({})),
  putItvProfile: oc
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
    ),
  getItvProfileRecommendationList: oc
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
            v.array(
              v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('item type name')),
            ),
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
    .output(ItemListSchema),
  postItvProfiletoken: oc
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
    .output(ItvProfileTokenSchema),
  getItvPurchasePlatform: oc
    .route({
      method: 'GET',
      path: '/itv/purchase/{platform}',
      tags: ['itv'],
      description: 'Returns the details of current subscription for specified payment platform.',
      successDescription: 'Details of current subscription.',
    })
    .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
    .output(ItvCurrentSubscriptionSchema),
  postItvPurchasePlatform: oc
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
    .output(ItvPurchaseSchema),
  deleteItvPurchasePlatform: oc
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
    ),
  postItvPurchasePlatformStrong: oc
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
    .output(ItvPurchaseStrongResponseSchema),
  postItvPurchasePlatformWithoffer: oc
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
    .output(ItvPurchaseWithOfferResponseSchema),
  postItvResubscribePlatform: oc
    .route({
      method: 'POST',
      path: '/itv/resubscribe/{platform}',
      tags: ['itv'],
      description: 'Resubscription for a user.',
      successDescription: 'Success. The response body is the updated plan information.',
    })
    .input(v.object({ platform: v.string(), planId: v.string(), lang: v.optional(v.string()) }))
    .output(v.object({})),
  getItvRokuPlans: oc
    .route({
      method: 'GET',
      path: '/itv/roku/plans',
      tags: ['itv'],
      description: 'Gets available Roku plans.',
      successDescription: 'Details of available Roku plans.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(RokuPlansSchema),
  postItvRokuTransactionTransactionid: oc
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
    ),
  getItvSaveOffer: oc
    .route({
      method: 'GET',
      path: '/itv/save-offer',
      tags: ['itv'],
      description:
        'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
      successDescription: 'Avalable save offer plan, if any.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvGetDiscountResponseSchema),
  postItvSaveOffer: oc
    .route({
      method: 'POST',
      path: '/itv/save-offer',
      tags: ['itv'],
      description:
        'Activates the discount for a user. Only Stripe platform is currently supported.',
      successStatus: 204,
      successDescription:
        'Authentication  passes, the user has an active subscription and the coupon id is valid. The response body is the updated subscription object.',
    })
    .input(v.object({ lang: v.optional(v.string()) })),
  getItvSubscriptionFullpricerenewal: oc
    .route({
      method: 'GET',
      path: '/itv/subscription/fullpricerenewal',
      tags: ['itv'],
      description: 'Returns full price renewal state and reason for specific user.',
      successDescription: 'full price renewal state and reason for specific user.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvSubscriptionFullPriceRenewalSchema),
  getItvSubscriptionStatusPlatform: oc
    .route({
      method: 'GET',
      path: '/itv/subscription/status/{platform}',
      tags: ['itv'],
      description: 'Returns status of latest payment intent.',
      successDescription: 'Status of the latest payment intent',
    })
    .input(v.object({ platform: v.string(), lang: v.optional(v.string()) }))
    .output(ItvSubscriptionStatusResponseSchema),
  getItvSubscriptionstate: oc
    .route({
      method: 'GET',
      path: '/itv/subscriptionstate',
      tags: ['itv'],
      description: 'Returns the state of subscription for any payment platform.',
      successDescription: 'Details of current subscription.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvSubscriptionStateSchema),
  getItvUpcominginvoice: oc
    .route({
      method: 'GET',
      path: '/itv/upcominginvoice',
      tags: ['itv'],
      description: 'Returns an upcoming invoice',
      successDescription: 'Avalable save offer plan, if any.',
    })
    .input(v.object({ lang: v.optional(v.string()) }))
    .output(ItvGetDiscountResponseSchema),
  putItvUpdateIntentStrongPlatform: oc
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
    .output(ItvUpdateIntentStrongResponseSchema),
  putItvUpdatePaymentStrongPlatform: oc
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
    ),
  getItvVoucherPlanIdVoucherId: oc
    .route({
      method: 'GET',
      path: '/itv/voucher/{planId}/{voucherId}',
      tags: ['itv'],
      description:
        'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
      successDescription: 'Avalable voucher, if any.',
    })
    .input(v.object({ voucherId: v.string(), planId: v.string(), lang: v.optional(v.string()) }))
    .output(ItvVoucherSchema),
  postItvVoucherPlatform: oc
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
    .output(ItvVoucherSchema),
  getLists: oc
    .route({
      method: 'GET',
      path: '/lists',
      tags: ['content'],
      description: 'Returns an array of item lists with their first page of content resolved.',
      successDescription: 'The array of item lists requested.',
    })
    .input(
      v.object({
        ids: v.pipe(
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
        page_size: v.optional(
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
        max_rating: v.optional(v.string()),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
    .output(v.array(ItemListSchema)),
  getListsId: oc
    .route({
      method: 'GET',
      path: '/lists/{id}',
      tags: ['content'],
      description: 'Returns a list of items under the specified item list',
      successDescription: 'The list of items requested.',
    })
    .input(
      v.object({
        id: v.string(),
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
        max_rating: v.optional(v.string()),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
        param: v.optional(v.string()),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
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
    .output(ItemListSchema),
  getPage: oc
    .route({
      method: 'GET',
      path: '/page',
      tags: ['app'],
      description:
        'Returns a page with the specified id.\n\nIf targeting the search page you must url encode the search term as a parameter\nusing the `q` key. For example if your browser path looks like `/search?q=the`\nthen what you pass to this endpoint would look like `/page?path=/search%3Fq%3Dthe`.\n',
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
    .output(PageSchema),
  getPlansId: oc
    .route({
      method: 'GET',
      path: '/plans/{id}',
      tags: ['content'],
      description: 'Returns the details of a Plan with the specified id.',
      successDescription: 'The Plan requested.',
    })
    .input(
      v.object({
        id: v.string(),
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
    .output(PlanSchema),
  postRegister: oc
    .route({
      method: 'POST',
      path: '/register',
      tags: ['registration'],
      description:
        'Register a new user, creating them an account.\n\nRegistration, when successful, will return an array of access tokens so the user is\nimmediately signed in.\n\nIt returns Catalog and Commerce scoped tokens for both Account and Profile.\nThe Commerce ones are intended to allow the purchase of a subscription plan\nin the step after registration, without the user being prompted to enter\ntheir username and password again.\n\nAn email will also be sent with a link they need to click to confirm their\nemail address. This confirmation is done via the /verify-email endpoint.\n',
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
        email: v.string(),
        firstName: v.optional(v.string()),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            ),
          ),
        ),
        lastName: v.optional(v.string()),
        marketing: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to receive marketing material or not. Default to true.'),
          ),
        ),
        password: v.string(),
        pin: v.optional(v.pipe(v.string(), v.description('The primary account pin.'))),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments to apply to the primary profile.'),
          ),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema)),
  postRequestPasswordReset: oc
    .route({
      method: 'POST',
      path: '/request-password-reset',
      tags: ['support'],
      description:
        'Request the password of an account\'s primary profile be reset.\n\nShould be called when a user has forgotten their password.\n\nThis will send an email with a password reset link to the email address of the\nprimary profile of an account.\n\nThe link, once clicked, should take the user to the "reset-password" page of the\nwebsite. Here they will enter their new password and submit to the /reset-password\nendpoint here, along with the password reset token provided in the original link.\n',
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
        email: v.pipe(
          v.string(),
          v.description(
            'The email address of the primary account profile to reset the password for.',
          ),
        ),
      }),
    ),
  postResetPassword: oc
    .route({
      method: 'POST',
      path: '/reset-password',
      tags: ['support'],
      description:
        'When a user requests to reset their password via the /request-password-reset endpoint, an\nemail is sent to the email address of the primary profile of the account. This email contains a link\nwith a reset token as query parameter. The link should take the user to the "reset-password"\npage of the website.\n\nFrom the reset-password page a user should enter the new password they wish to use. \nIt should then be submitted to this endpoint,\nalong with the reset token from the email link. \nThe token should be provided in the body as resetToken property.\n',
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
        password: v.pipe(v.string(), v.description('The new password for the account.')),
        resetToken: v.pipe(v.string(), v.description('The ITV reset token.')),
      }),
    ),
  getSamsungPreview: oc
    .route({
      method: 'GET',
      path: '/samsung-preview',
      tags: ['itv'],
      description:
        "Returns public preview for Samsung based on the page '/samsung-preview' configured in PresentationManager.\nThere is a hard limit of max 40 items to be returned. It splits evenly items count into the page rows, remaining items are added into the first row.\n",
      successDescription: 'The samsung public preview requested.',
    })
    .output(SamsungPreviewSchema),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      tags: ['content'],
      description:
        "Returns schedules for a defined set of channels over a requested period.\n\nSchedules are requested in hour blocks and returned grouped by the channel\nthey belong to.\n\nFor example, to load 12 hours of schedules for channels `4343` and `5234`,\non 21/2/2017 starting from 08:00.\n\n```\nchannels=4343,5234\ndate=2017-02-21\nhour=8\nduration=12\n```\n\nPlease remember that `date` and `hour` combined represent a normal datetime, \nso they should be converted to UTC on the client - this will help to avoid \nissues with EPG schedules near midnight.\n\nIf a channel id is passed which doesn't exist then this endpoint will\nreturn an empty schedule list for it. If instead we returned 404,\nthis would invalidate all other channel schedules in the same request\nwhich would be unfriendly for clients presenting these channel schedules.\n",
      successDescription:
        'An array of schedule lists for each channel requested.\n\nThe order of the channels will match the order of channel ids passed during the request.\n',
    })
    .input(
      v.object({
        channels: v.pipe(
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
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        hour: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 23 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(23),
        ),
        duration: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -24, maximum: 24 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(-24),
          v.maxValue(24),
        ),
        intersect: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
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
    .output(v.array(ItemScheduleListSchema)),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['content'],
      description: 'Search the catalog of items and people.',
      successDescription: 'OK.',
    })
    .input(
      v.object({
        term: v.string(),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['tv', 'movies', 'people', 'other'])),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_results: v.optional(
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
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
    .output(SearchResultsSchema),
  postVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/verify-email',
      tags: ['support'],
      description:
        'When an account is created an email is sent to the email address of the new account.\nThis contains a link, which once clicked, verifies the email address of the account is correct.\n\nThe link contains a token as a query parameter which should be passed as the authorization\nbearer token to this endpoint to complete email verification.\n\nThe token has en expiry, so if the link is not clicked before it expires, the account holder\nmay need to request a new verification email be sent. This can be done via the endpoint\n/account/request-email-verification.\n',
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
      }),
    ),
}
