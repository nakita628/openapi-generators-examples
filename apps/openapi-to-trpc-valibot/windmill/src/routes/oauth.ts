import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthLoginCallbackClientName: t.procedure
    .input(
      v.object({
        client_name: v.string(),
        code: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackCallback: t.procedure
    .input(v.object({ code: v.string(), state: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackInstance: t.procedure
    .input(
      v.object({
        bot_token: v.pipe(
          v.string(),
          v.description('xoxb-... bot token obtained at api.slack.com/apps'),
        ),
        team_id: v.string(),
        team_name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectCallbackClientName: t.procedure
    .input(
      v.object({
        client_name: v.string(),
        code: v.string(),
        state: v.string(),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            ),
          ),
        ),
      }),
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListLogins: t.procedure
    .output(
      v.object({
        oauth: v.array(v.object({ type: v.string(), display_name: v.optional(v.string()) })),
        saml: v.optional(v.string()),
        auto_login: v.optional(
          v.pipe(
            v.string(),
            v.description('provider type to auto-redirect to on login (oauth key or "saml")'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListConnects: t.procedure
    .output(
      v.array(
        v.object({
          name: v.string(),
          supports_client_credentials: v.boolean(),
          supports_authorization_code: v.pipe(
            v.boolean(),
            v.description(
              'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
            ),
          ),
          has_shared_credentials: v.pipe(
            v.boolean(),
            v.description(
              'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
            ),
          ),
          shares_client_credentials: v.pipe(
            v.boolean(),
            v.description(
              "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthGetConnectClient: t.procedure
    .input(v.object({ client: v.string() }))
    .output(
      v.partial(
        v.object({
          extra_params: v.object({}),
          scopes: v.array(v.string()),
          grant_types: v.array(v.string()),
          client_credentials_configured: v.pipe(
            v.boolean(),
            v.description(
              'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTestClientCredentials: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('client name, the key of the entry in the instance OAuth setting'),
        ),
        entry: v.pipe(
          v.object({}),
          v.description('the entry as stored in the instance OAuth setting'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
