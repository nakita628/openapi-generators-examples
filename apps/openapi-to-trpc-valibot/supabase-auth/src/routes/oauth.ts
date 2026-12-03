import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OAuthClientSchemaSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthClientsRegister: t.procedure
    .input(
      v.object({
        client_name: v.pipe(
          v.string(),
          v.description('Human-readable name of the client application'),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Array of redirect URIs used by the client (maximum 10)'),
        ),
        client_type: v.optional(
          v.pipe(
            v.picklist(['public', 'confidential']),
            v.description(
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description(
              'OAuth grant types the client will use (defaults to both if not specified)',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.literal('code')),
            v.description('OAuth response types the client will use'),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Space-separated list of scope values')),
        ),
      }),
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.description('The access token')),
          token_type: v.pipe(
            v.string(),
            v.description('Type of token issued'),
            v.metadata({ examples: ['Bearer'] }),
          ),
          expires_in: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Lifetime in seconds of the access token'),
          ),
          refresh_token: v.pipe(v.string(), v.description('Refresh token (if applicable)')),
          scope: v.pipe(v.string(), v.description('Authorized scopes')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.pipe(v.string(), v.url()),
        scope: v.optional(v.string()),
        state: v.optional(v.string()),
        code_challenge: v.string(),
        code_challenge_method: v.literal('S256'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorizationsAuthorizationId: t.procedure
    .input(v.object({ authorization_id: v.string() }))
    .output(
      v.partial(
        v.object({
          authorization_id: v.string(),
          redirect_uri: v.pipe(v.string(), v.url()),
          client: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              name: v.string(),
              uri: v.pipe(v.string(), v.url()),
              logo_uri: v.pipe(v.string(), v.url()),
            }),
          ),
          user: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              email: v.pipe(v.string(), v.email()),
            }),
          ),
          scope: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizationsAuthorizationIdConsent: t.procedure
    .input(
      v.object({
        authorization_id: v.string(),
        action: v.pipe(
          v.picklist(['approve', 'deny']),
          v.description('Whether to approve or deny the authorization'),
        ),
      }),
    )
    .output(v.partial(v.object({ redirect_url: v.pipe(v.string(), v.url()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
