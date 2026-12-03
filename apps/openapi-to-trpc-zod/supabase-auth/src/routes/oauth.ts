import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OAuthClientSchemaSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthClientsRegister: t.procedure
    .input(
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
        client_type: z
          .enum(['public', 'confidential'])
          .meta({
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client will use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
      }),
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .output(
      z.object({
        access_token: z.string().meta({ description: 'The access token' }).exactOptional(),
        token_type: z
          .string()
          .meta({ description: 'Type of token issued', examples: ['Bearer'] })
          .exactOptional(),
        expires_in: z
          .int()
          .meta({ description: 'Lifetime in seconds of the access token' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: 'Refresh token (if applicable)' })
          .exactOptional(),
        scope: z.string().meta({ description: 'Authorized scopes' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(
      z.object({
        response_type: z.literal('code'),
        client_id: z.string(),
        redirect_uri: z.url(),
        scope: z.string().exactOptional(),
        state: z.string().exactOptional(),
        code_challenge: z.string(),
        code_challenge_method: z.literal('S256'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorizationsAuthorizationId: t.procedure
    .input(z.object({ authorization_id: z.string() }))
    .output(
      z.object({
        authorization_id: z.string().exactOptional(),
        redirect_uri: z.url().exactOptional(),
        client: z
          .object({
            id: z.uuid().exactOptional(),
            name: z.string().exactOptional(),
            uri: z.url().exactOptional(),
            logo_uri: z.url().exactOptional(),
          })
          .exactOptional(),
        user: z
          .object({ id: z.uuid().exactOptional(), email: z.email().exactOptional() })
          .exactOptional(),
        scope: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizationsAuthorizationIdConsent: t.procedure
    .input(
      z.object({
        authorization_id: z.string(),
        action: z
          .enum(['approve', 'deny'])
          .meta({ description: 'Whether to approve or deny the authorization' }),
      }),
    )
    .output(z.object({ redirect_url: z.url().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
