import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthLoginCallbackClientName: t.procedure
    .input(
      z.object({
        client_name: z.string(),
        code: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackCallback: t.procedure
    .input(z.object({ code: z.string(), state: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackInstance: t.procedure
    .input(
      z.object({
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectCallbackClientName: t.procedure
    .input(
      z.object({
        client_name: z.string(),
        code: z.string(),
        state: z.string(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
          })
          .exactOptional(),
      }),
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListLogins: t.procedure
    .output(
      z.object({
        oauth: z.array(z.object({ type: z.string(), display_name: z.string().exactOptional() })),
        saml: z.string().exactOptional(),
        auto_login: z
          .string()
          .meta({ description: 'provider type to auto-redirect to on login (oauth key or "saml")' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListConnects: t.procedure
    .output(
      z.array(
        z.object({
          name: z.string(),
          supports_client_credentials: z.boolean(),
          supports_authorization_code: z
            .boolean()
            .meta({
              description:
                'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
            }),
          has_shared_credentials: z
            .boolean()
            .meta({
              description:
                'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
            }),
          shares_client_credentials: z
            .boolean()
            .meta({
              description:
                "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthGetConnectClient: t.procedure
    .input(z.object({ client: z.string() }))
    .output(
      z.object({
        extra_params: z.object({}).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        grant_types: z.array(z.string()).exactOptional(),
        client_credentials_configured: z
          .boolean()
          .meta({
            description:
              'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTestClientCredentials: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'client name, the key of the entry in the instance OAuth setting' }),
        entry: z
          .object({})
          .meta({ description: 'the entry as stored in the instance OAuth setting' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
