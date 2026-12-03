import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessTokenSchema, DeviceAuthorizationCodeSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  postAuthorization: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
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
    .output(v.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorization: t.procedure
    .input(
      v.partial(
        v.object({
          ff: v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          lang: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationDevice: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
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
    .output(v.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationDeviceCode: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this device e.g. serial number.'),
        ),
        name: v.pipe(v.string(), v.description('A human recognisable name for this device.')),
        type: v.pipe(v.string(), v.description('The device type e.g. web_browser.')),
      }),
    )
    .output(DeviceAuthorizationCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationProfile: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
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
    .output(v.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationRefresh: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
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
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationSso: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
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
    .output(v.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
