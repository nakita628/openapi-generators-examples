import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessTokenSchema, DeviceAuthorizationCodeSchema } from '../components'

export const postAuthorization = os
  .route({
    method: 'POST',
    path: '/authorization',
    tags: ['authorization'],
    description:
      'Request one or more `Account` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restricted endpoints\nwill require a specific token type (e.g Account) with a specific scope (e.g. Catalog)\nbefore access is granted.\n\nFor convenience, where a Profile level token with the same scope exists it will also be returned.\n\nAuthorization with pin is not supported on this endpoint anymore. Use `/itv/pinauthorization`\nendpoint instead.\n',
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
      email: type('string').describe('The email associated with the account.'),
      password: type('string').describe('The password associated with the account.'),
      scopes: type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
        .array()
        .describe(
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
        ),
    }),
  )
  .output(type(AccessTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthorization = os
  .route({
    method: 'DELETE',
    path: '/authorization',
    tags: ['authorization'],
    description:
      'When a user signs out of an application we need to clear some\nbasic cookies we assigned them during token authorization.\n',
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

export const postAuthorizationDevice = os
  .route({
    method: 'POST',
    path: '/authorization/device',
    tags: ['authorization'],
    description:
      'Get Catalog tokens for an account using a device authorization code.\nWhere a Profile level token of Catalog scope exists it will also be returned.\n\nThis is the final step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThe code is subsequently used to authorize the device to sign in to a given\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, this endpoint will allow the device to sign in without\nneeding to provide the credentials of the user.\n',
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
      id: type('string').describe('The unique identifier for the device e.g. serial number.'),
      scopes: type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
        .array()
        .describe('The scope(s) of the token(s) required.'),
    }),
  )
  .output(type(AccessTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizationDeviceCode = os
  .route({
    method: 'POST',
    path: '/authorization/device/code',
    tags: ['authorization'],
    description:
      'Get a generated device authorization code.\n\nThis is the first step in the process of authorizing a device by pin code.\nThe device will make a request to this endpoint providing a unique identifier\nfor the device such as a serial number. This endpoint will then return a\ngenerated code which is tied to the given device.\n\nThe code may subsequently be used to authorize the device to sign in to an\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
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
  .output(DeviceAuthorizationCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizationProfile = os
  .route({
    method: 'POST',
    path: '/authorization/profile',
    tags: ['authorization'],
    description:
      'Request one or more `Profile` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restriced endpoints\nwill require a specific token type (e.g Profile) with a specific scope (e.g. Catalog)\nbefore access is granted.\n',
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
      'pin?': type('string').describe('The pin associated with this profile, if any.'),
      profileId: type('string').describe(
        'The id of the profile the token should grant access rights to.',
      ),
      scopes: type("'Catalog' | 'Commerce' | 'Settings'")
        .array()
        .describe('The scope(s) of the token(s) required.'),
    }),
  )
  .output(type(AccessTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizationRefresh = os
  .route({
    method: 'POST',
    path: '/authorization/refresh',
    tags: ['authorization'],
    description:
      'Refresh an account or profile level authorization token which is marked as refreshable.',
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
      token: type('string').describe('The token to refresh.'),
    }),
  )
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizationSso = os
  .route({
    method: 'POST',
    path: '/authorization/sso',
    tags: ['authorization'],
    description: 'Exchange a third party single-sign-on token for our own authorization tokens.',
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
      'linkAccounts?': type('boolean').describe(
        'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
      ),
      provider: type("'Facebook'").describe('The third party single-sign-on provider.'),
      'scopes?': type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
        .array()
        .describe(
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
        ),
      token: type('string').describe(
        'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
      ),
    }),
  )
  .output(type(AccessTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
