import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OAuthClientSchemaSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthClientsRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_name: Schema.String.annotate({
            description: 'Human-readable name of the client application',
          }),
          client_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's homepage",
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "URL of the client application's logo",
            }),
          ),
          redirect_uris: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
          client_type: Schema.optionalKey(
            Schema.Literals(['public', 'confidential']).annotate({
              description:
                "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
              description:
                "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
              description:
                'OAuth grant types the client will use (defaults to both if not specified)',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.Literal('code')).annotate({
              description: 'OAuth response types the client will use',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Space-separated list of scope values' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access token' }),
          ),
          token_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of token issued',
              jsonSchemaExamples: ['Bearer'],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Lifetime in seconds of the access token',
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Refresh token (if applicable)' }),
          ),
          scope: Schema.optionalKey(Schema.String.annotate({ description: 'Authorized scopes' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response_type: Schema.Literal('code'),
          client_id: Schema.String,
          redirect_uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          scope: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          code_challenge: Schema.String,
          code_challenge_method: Schema.Literal('S256'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorizationsAuthorizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          client: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
              name: Schema.optionalKey(Schema.String),
              uri: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              logo_uri: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
          user: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ),
              ),
            }),
          ),
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizationsAuthorizationIdConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String,
          action: Schema.Literals(['approve', 'deny']).annotate({
            description: 'Whether to approve or deny the authorization',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirect_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
