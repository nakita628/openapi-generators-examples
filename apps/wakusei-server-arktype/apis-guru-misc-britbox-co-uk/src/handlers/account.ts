import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountDevicesSchema,
  AccountNonceSchema,
  AccountSchema,
  AddressSchema,
  BookmarkSchema,
  DeviceSchema,
  EntitlementSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  PaymentMethodSchema,
  ProfileDetailSchema,
  ProfileSummarySchema,
  PurchaseSchema,
  UserRatingSchema,
  WatchedSchema,
} from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['account'],
    description: 'Get the details of an account along with the profiles and entitlements under it.',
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
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccount = os
  .route({
    method: 'PATCH',
    path: '/account',
    tags: ['account'],
    description:
      'Update the details of an account.\n\nWith the exception of the address, this supports partial updates, so you can send just the\nproperties you wish to update.\n\nWhen the address is provided any properties which are omitted from the address will be cleared.\n',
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
      'address?': AddressSchema,
      'defaultPaymentInstrumentId?': type('string').describe(
        'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      ),
      'defaultPaymentMethodId?': type('string').describe(
        'The id of the payment method to use by default for account transactions.',
      ),
      'firstName?': type('string').describe('The first name of the account holder.'),
      'lastName?': type('string').describe('The last name of the account holder.'),
      'minRatingPlaybackGuard?': type('string').describe(
        'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      ),
      'segments?': type('string[]').describe('The segments an account should be placed under'),
      'trackingEnabled?': type('boolean').describe(
        'Whether usage tracking is associated with an account or anonymous.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountBillingMethods = os
  .route({
    method: 'GET',
    path: '/account/billing/methods',
    tags: ['account'],
    description: 'Get the available payment methods under an account.',
    successDescription: 'The list of available payment methods.',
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
    }),
  )
  .output(type(PaymentMethodSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountBillingMethods = os
  .route({
    method: 'POST',
    path: '/account/billing/methods',
    tags: ['account'],
    description: 'Add a new payment method to an account.',
    successDescription: 'The created payment method.',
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
      'makeDefault?': type('boolean').describe(
        'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
      ),
      token: type('string').describe(
        'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
      ),
      type: type("'Card'").describe('The type of payment method.'),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountBillingMethodsId = os
  .route({
    method: 'GET',
    path: '/account/billing/methods/{id}',
    tags: ['account'],
    description: 'Get a payment method under an account.',
    successDescription: 'The payment method requested.',
  })
  .input(
    type({
      id: type('string'),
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
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountBillingMethodsId = os
  .route({
    method: 'DELETE',
    path: '/account/billing/methods/{id}',
    tags: ['account'],
    description: 'Remove a payment method from an account.',
    successStatus: 204,
    successDescription: 'Payment method removed.',
  })
  .input(
    type({
      id: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountBillingPurchases = os
  .route({
    method: 'GET',
    path: '/account/billing/purchases',
    tags: ['account'],
    description: 'Get a list of all purchases made under an account.',
    successDescription: 'A list of all purchases made under the account.',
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
    }),
  )
  .output(type(PurchaseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountBillingPurchases = os
  .route({
    method: 'POST',
    path: '/account/billing/purchases',
    tags: ['account'],
    description:
      'Purchase a plan or item offer.\nThe result of a successful transaction is a new entitlement.\n',
    successDescription: 'The entitlement for the purchased plan or item.',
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
      'itemId?': type('string').describe(
        'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      ),
      'offerId?': type('string').describe(
        'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      ),
      'paymentMethodId?': type('string').describe(
        'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
      ),
      'planId?': type('string').describe('The identifier of the plan to purchase.'),
    }),
  )
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountBillingSubscriptionsId = os
  .route({
    method: 'PUT',
    path: '/account/billing/subscriptions/{id}',
    tags: ['account'],
    description:
      'Renew a cancelled subscription or switch subscription to a different plan.\n\nWhen renewing a cancelled subscription membership, hit this endpoint with\nthe id of subscription to renew.\n\nTo switch plans provide the id of the current active subscription membership\nof the account, and in the query specify the id of the plan to switch to.\n',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      'planId?': type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountBillingSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/account/billing/subscriptions/{id}',
    tags: ['account'],
    description:
      'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountDevices = os
  .route({
    method: 'GET',
    path: '/account/devices',
    tags: ['account'],
    description:
      'Get all devices registered under this account.\n\nAlso includes information around device registration and deregistration limits.\n',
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
    }),
  )
  .output(AccountDevicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountDevices = os
  .route({
    method: 'POST',
    path: '/account/devices',
    tags: ['account'],
    description:
      'Register a playback device under an account.\n\nIf a device with the same id already exists a `409` conflict will be returned.\n',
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
      id: type('string').describe('The unique identifier for this device e.g. serial number.'),
      name: type('string').describe('A human recognisable name for this device.'),
      type: type('string').describe('The device type e.g. web_browser.'),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountDevicesAuthorization = os
  .route({
    method: 'POST',
    path: '/account/devices/authorization',
    tags: ['account'],
    description:
      'Authorize a device from a generated device authorization code.\n\nThis is the second step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThis endpoint then authorizes the device associated with the code to sign in\nto a user account. Typically this endpoint will be called from a page\npresented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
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
      code: type('string').describe('The generated device authorization code.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountDevicesId = os
  .route({
    method: 'GET',
    path: '/account/devices/{id}',
    tags: ['account'],
    description: 'Get a registered device.',
  })
  .input(
    type({
      id: type('string'),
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
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountDevicesId = os
  .route({
    method: 'DELETE',
    path: '/account/devices/{id}',
    tags: ['account'],
    description: 'Deregister a playback device from an account.',
    successStatus: 204,
    successDescription: 'Device deregistered.',
  })
  .input(
    type({
      id: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountDevicesIdName = os
  .route({
    method: 'PUT',
    path: '/account/devices/{id}/name',
    tags: ['account'],
    description: 'Rename a device',
    successStatus: 204,
    successDescription: 'Device renamed.',
  })
  .input(
    type({
      id: type('string'),
      name: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountEntitlements = os
  .route({
    method: 'GET',
    path: '/account/entitlements',
    tags: ['account'],
    description:
      'Get all entitlements under the account.\n\nThis list is returned under the call to get account information so a call here is\nonly required when wishing to refresh a local copy of entitlements.\n',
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
    }),
  )
  .output(type(EntitlementSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountItemsIdVideos = os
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
    type({
      id: type('string'),
      delivery: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'stream' | 'progressive' | 'download'").array(),
        ),
      ),
      resolution: type("'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'"),
      'formats?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
        ),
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
  .output(type(MediaFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountItemsIdVideosGuarded = os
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
    type({
      id: type('string'),
      delivery: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'stream' | 'progressive' | 'download'").array(),
        ),
      ),
      resolution: type("'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'"),
      'formats?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
        ),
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
  .output(type(MediaFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountNonce = os
  .route({
    method: 'GET',
    path: '/account/nonce',
    tags: ['account'],
    description:
      'Generate a new account nonce.\n\nA nonce may be required to help sign a response from a third party\nservice which will be passed back to these services.\n\nFor example a Facebook single-sign-on request initiated by a client\napplication may first get a nonce from here to include in the request.\nFacebook will then include the nonce in the auth token it issues. This\ntoken can be passed back to our services and the nonce checked for validity.\n',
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
    }),
  )
  .output(AccountNonceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountPassword = os
  .route({
    method: 'PUT',
    path: '/account/password',
    tags: ['account'],
    description: 'Change the password of an account.\n\nThe expected token scope is Settings.\n',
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
      password: type('string').describe('The new password for the account.'),
      profileToken: type('string').describe('The ITV profile token.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountPin = os
  .route({
    method: 'PUT',
    path: '/account/pin',
    tags: ['account'],
    description: 'Change the pin of an account.',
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
      pin: type('string').describe('The new pin to set.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfile = os
  .route({
    method: 'GET',
    path: '/account/profile',
    tags: ['profile'],
    description:
      'Get the details of the active profile, including watched, bookmarked and rated items.',
    successDescription: 'Details of the active profile.',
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
    }),
  )
  .output(ProfileDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileBookmarks = os
  .route({
    method: 'GET',
    path: '/account/profile/bookmarks',
    tags: ['profile'],
    description:
      'Get the map of bookmarked item ids (itemId => creationDate) under the active profile.',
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
    }),
  )
  .output(
    type({
      '[string]': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileBookmarksList = os
  .route({
    method: 'GET',
    path: '/account/profile/bookmarks/list',
    tags: ['profile'],
    description: 'Returns the list of bookmarked items under the active profile.',
    successDescription: 'The list of items requested.',
  })
  .input(
    type({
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
      'order?': type("'asc' | 'desc'"),
      'item_type?': type(
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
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

export const getAccountProfileBookmarksItemId = os
  .route({
    method: 'GET',
    path: '/account/profile/bookmarks/{itemId}',
    tags: ['profile'],
    description: 'Get the bookmark for an item under the active profile.',
  })
  .input(
    type({
      itemId: type('string'),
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
  .output(BookmarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountProfileBookmarksItemId = os
  .route({
    method: 'PUT',
    path: '/account/profile/bookmarks/{itemId}',
    tags: ['profile'],
    description:
      "Bookmark an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
    successDescription: 'Bookmark created.',
  })
  .input(
    type({
      itemId: type('string'),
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
  .output(BookmarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProfileBookmarksItemId = os
  .route({
    method: 'DELETE',
    path: '/account/profile/bookmarks/{itemId}',
    tags: ['profile'],
    description: 'Unbookmark an item under the active profile.',
    successStatus: 204,
    successDescription: 'Bookmark deleted.',
  })
  .input(
    type({
      itemId: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileContinueWatchingList = os
  .route({
    method: 'GET',
    path: '/account/profile/continue-watching/list',
    tags: ['profile'],
    description:
      'Returns a list of items which have been watched but not completed under the active\nprofile.\n\nMultiple episodes under the same show may be watched or in progress, however only a\nsingle item belonging to a particular show will be included in the returned list.\n\nThe next episode to continue watching for a particular show will be the most recent\nincompletely watched episode, or the next episode following the most recently\ncompletely watched episode. Based on the specified `show_item_type` type, either the next\nepisode, the season of the next episode, or the show will be included in the list.\n',
    successDescription: 'The list of items requested.',
  })
  .input(
    type({
      'show_item_type?': type("'episode' | 'season' | 'show'"),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'episode' | 'season' | 'show'").array(),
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
  .output(ItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileItemsItemIdNext = os
  .route({
    method: 'GET',
    path: '/account/profile/items/{itemId}/next',
    tags: ['profile'],
    description:
      'Returns the next item to play given a source item id.\n\nFor an unwatched show it returns the first episode available to the account.\n\nFor a watched show it returns the last incompletely watched episode by the profile,\nor the episode that immediately follows the last completely watched episode \nor nothing.\n\nFor an episode it always returns the immediately following episode, if available to\nthe account, or nothing.\n\nIf the response does not contain a `next` property then no item was found.\n',
    successDescription: 'The detail of the next item to play.',
  })
  .input(
    type({
      itemId: type('string'),
      'max_rating?': type('string'),
      'expand?': type("'parent' | 'ancestors'"),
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
  .output(NextPlaybackItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileRatings = os
  .route({
    method: 'GET',
    path: '/account/profile/ratings',
    tags: ['profile'],
    description:
      'Get the map of rated item ids (itemId => rating out of 10) under the active profile.',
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
    }),
  )
  .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileRatingsList = os
  .route({
    method: 'GET',
    path: '/account/profile/ratings/list',
    tags: ['profile'],
    description: 'Returns the list of rated items under the active profile.',
    successDescription: 'The list of items requested.',
  })
  .input(
    type({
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
      'order?': type("'asc' | 'desc'"),
      'order_by?': type("'date-added' | 'date-modified'"),
      'item_type?': type(
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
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

export const getAccountProfileRatingsItemId = os
  .route({
    method: 'GET',
    path: '/account/profile/ratings/{itemId}',
    tags: ['profile'],
    description: 'Get the rating info for an item under the active profile.',
  })
  .input(
    type({
      itemId: type('string'),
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
  .output(UserRatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountProfileRatingsItemId = os
  .route({
    method: 'PUT',
    path: '/account/profile/ratings/{itemId}',
    tags: ['profile'],
    description:
      "Rate an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
    successDescription: 'OK.',
  })
  .input(
    type({
      itemId: type('string'),
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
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
  .output(UserRatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileWatched = os
  .route({
    method: 'GET',
    path: '/account/profile/watched',
    tags: ['profile'],
    description:
      'Get the map of watched item ids (itemId => last playhead position) under the active profile.',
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
    }),
  )
  .output(type({ '[string]': WatchedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProfileWatched = os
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
    type({
      'item_ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('itemId to delete'),
            ).array(),
          ).and(type('unknown[] >= 1')),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfileWatchedList = os
  .route({
    method: 'GET',
    path: '/account/profile/watched/list',
    tags: ['profile'],
    description: 'Returns the list of watched items under the active profile.',
    successDescription: 'The list of items requested.',
  })
  .input(
    type({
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
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type("'asc' | 'desc'"),
      'order_by?': type("'date-added' | 'date-modified'"),
      'item_type?': type(
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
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

export const getAccountProfileWatchedItemId = os
  .route({
    method: 'GET',
    path: '/account/profile/watched/{itemId}',
    tags: ['profile'],
    description: 'Get the watched status info for an item under the active profile.',
  })
  .input(
    type({
      itemId: type('string'),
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
  .output(WatchedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountProfileWatchedItemId = os
  .route({
    method: 'PUT',
    path: '/account/profile/watched/{itemId}',
    tags: ['profile'],
    description:
      "Record the watched playhead position of a video under the active profile.\n\nCan be used later to resume a video from where it was last watched.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
    successDescription: 'OK.',
  })
  .input(
    type({
      itemId: type('string'),
      position: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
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
  .output(WatchedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProfiles = os
  .route({
    method: 'POST',
    path: '/account/profiles',
    tags: ['account'],
    description: 'Create a new profile under the active account.',
    successStatus: 201,
    successDescription: 'Details of the created profile.',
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
      'languageCode?': type('string').describe(
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The unique name of the profile.'),
      'pinEnabled?': type('boolean').describe(
        'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
      ),
      'purchaseEnabled?': type('boolean').describe(
        'Whether the profile can make purchases with the account payment options.',
      ),
      'segments?': type('string[]').describe('The segments a profile should be placed under'),
    }),
  )
  .output(ProfileDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProfilesId = os
  .route({
    method: 'GET',
    path: '/account/profiles/{id}',
    tags: ['account'],
    description: 'Get the summary of a profile with a specific id under the active account.',
  })
  .input(
    type({
      id: type('string'),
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
  .output(ProfileSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProfilesId = os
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
    type({
      id: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountProfilesId = os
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
    type({
      id: type('string'),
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
      'heroAutoplay?': type('boolean').describe('Sets the Hero row clip auto playback enabled'),
      'heroWithAudio?': type('boolean').describe(
        'Sets the Hero row clip auto playback audio enabled',
      ),
      'languageCode?': type('string').describe(
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The unique name of the profile.'),
      'pinEnabled?': type('boolean').describe(
        'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
      ),
      'purchaseEnabled?': type('boolean').describe(
        'Whether the profile can make purchases with the account payment options.',
      ),
      'segments?': type('string[]').describe('The segments a profile should be placed under'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountRequestEmailVerification = os
  .route({
    method: 'POST',
    path: '/account/request-email-verification',
    tags: ['account'],
    description:
      "Request that the email address tied to an account be verified.\n\nThis will send a verification email to the email address of the primary profile containing\na link which, once clicked, completes the verification process via the /verify-email endpoint.\n\nNote that when an account is created this email is sent automatically so there's no need\nto call this directly.\n\nIf the user doesn't click the link before it expires then this endpoint can be called\nto request a new verification email. In the future it may also be used if we add support\nfor changing an account email address.\n",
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
