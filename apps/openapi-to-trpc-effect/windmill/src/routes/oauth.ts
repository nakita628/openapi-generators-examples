import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthLoginCallbackClientName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String,
          code: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bot_token: Schema.String.annotate({
            description: 'xoxb-... bot token obtained at api.slack.com/apps',
          }),
          team_id: Schema.String,
          team_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectCallbackClientName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String,
          code: Schema.String,
          state: Schema.String,
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListLogins: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth: Schema.Array(
            Schema.Struct({ type: Schema.String, display_name: Schema.optionalKey(Schema.String) }),
          ),
          saml: Schema.optionalKey(Schema.String),
          auto_login: Schema.optionalKey(
            Schema.String.annotate({
              description: 'provider type to auto-redirect to on login (oauth key or "saml")',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListConnects: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            supports_client_credentials: Schema.Boolean,
            supports_authorization_code: Schema.Boolean.annotate({
              description:
                'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
            }),
            has_shared_credentials: Schema.Boolean.annotate({
              description:
                'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
            }),
            shares_client_credentials: Schema.Boolean.annotate({
              description:
                "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthGetConnectClient: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extra_params: Schema.optionalKey(Schema.Struct({})),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          grant_types: Schema.optionalKey(Schema.Array(Schema.String)),
          client_credentials_configured: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTestClientCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'client name, the key of the entry in the instance OAuth setting',
          }),
          entry: Schema.Struct({}).annotate({
            description: 'the entry as stored in the instance OAuth setting',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
