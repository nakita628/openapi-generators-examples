import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessTokenSchema, DeviceAuthorizationCodeSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  postAuthorization: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        cookieType: z
          .enum(['Session', 'Persistent'])
          .meta({
            description:
              "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email associated with the account.' }),
        password: z.string().meta({ description: 'The password associated with the account.' }),
        scopes: z
          .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
          .meta({
            description:
              'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
          }),
      }),
    )
    .output(z.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorization: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationDevice: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        code: z.string().meta({ description: 'The generated device authorization code.' }),
        id: z
          .string()
          .meta({ description: 'The unique identifier for the device e.g. serial number.' }),
        scopes: z
          .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
          .meta({ description: 'The scope(s) of the token(s) required.' }),
      }),
    )
    .output(z.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationDeviceCode: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique identifier for this device e.g. serial number.' }),
        name: z.string().meta({ description: 'A human recognisable name for this device.' }),
        type: z.string().meta({ description: 'The device type e.g. web_browser.' }),
      }),
    )
    .output(DeviceAuthorizationCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationProfile: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        cookieType: z
          .enum(['Session', 'Persistent'])
          .meta({
            description:
              "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
          })
          .exactOptional(),
        pin: z
          .string()
          .meta({ description: 'The pin associated with this profile, if any.' })
          .exactOptional(),
        profileId: z
          .string()
          .meta({ description: 'The id of the profile the token should grant access rights to.' }),
        scopes: z
          .array(z.enum(['Catalog', 'Commerce', 'Settings']))
          .meta({ description: 'The scope(s) of the token(s) required.' }),
      }),
    )
    .output(z.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationRefresh: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        cookieType: z
          .enum(['Session', 'Persistent'])
          .meta({
            description:
              "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
          })
          .exactOptional(),
        token: z.string().meta({ description: 'The token to refresh.' }),
      }),
    )
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationSso: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        cookieType: z
          .enum(['Session', 'Persistent'])
          .meta({
            description:
              "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
          })
          .exactOptional(),
        linkAccounts: z
          .boolean()
          .meta({
            description:
              'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
          })
          .exactOptional(),
        provider: z
          .literal('Facebook')
          .meta({ description: 'The third party single-sign-on provider.' }),
        scopes: z
          .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
          .meta({
            description:
              'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
          }),
      }),
    )
    .output(z.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
