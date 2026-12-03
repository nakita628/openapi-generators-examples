import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeletedObjectSchema,
  OAuthApplicationSchema,
  OAuthApplicationWithSecretSchema,
  OAuthApplicationsSchema,
} from '../components'

const t = initTRPC.create()

export const oauthApplicationsRouter = t.router({
  getOauthApplications: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order_by: z.string().default('+created_at').exactOptional(),
        name_query: z.string().exactOptional(),
        client_id_metadata_document: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(OAuthApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplications: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description:
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
          })
          .exactOptional(),
        client_id_metadata_document_url: z
          .string()
          .meta({
            description:
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            examples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
          })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .nullable()
          .meta({ description: 'An array of redirect URIs of the new OAuth application' })
          .exactOptional(),
        callback_url: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'The callback URL of the new OAuth application', deprecated: true })
          .exactOptional(),
        scopes: z
          .string()
          .max(1024)
          .nullable()
          .default('profile email')
          .meta({
            description:
              "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
            examples: ['profile email public_metadata'],
          })
          .exactOptional(),
        consent_screen_enabled: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description: 'True to enable a consent screen to display in the authentication flow.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .default(false)
          .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
          .exactOptional(),
        audience_uri: z
          .string()
          .nullable()
          .meta({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          })
          .exactOptional(),
        token_exchange_enabled: z
          .boolean()
          .meta({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          })
          .exactOptional(),
        adopt_audience_resource: z
          .boolean()
          .meta({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          })
          .exactOptional(),
        device_authorization_grant_enabled: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          })
          .exactOptional(),
      }),
    )
    .output(OAuthApplicationWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthApplicationsOauthApplicationId: t.procedure
    .input(z.object({ oauth_application_id: z.string() }))
    .output(OAuthApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthApplicationsOauthApplicationId: t.procedure
    .input(z.object({ oauth_application_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauthApplicationsOauthApplicationId: t.procedure
    .input(
      z.object({
        oauth_application_id: z.string(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name of the OAuth application.\nMax length: 256' })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .nullable()
          .meta({ description: 'An array of redirect URIs of the new OAuth application' })
          .exactOptional(),
        callback_url: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'The new callback URL of the OAuth application', deprecated: true })
          .exactOptional(),
        scopes: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            examples: ['profile email offline_access public_metadata private_metadata'],
          })
          .exactOptional(),
        consent_screen_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
          .exactOptional(),
        audience_uri: z
          .string()
          .nullable()
          .meta({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          })
          .exactOptional(),
        token_exchange_enabled: z
          .boolean()
          .meta({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          })
          .exactOptional(),
        adopt_audience_resource: z
          .boolean()
          .meta({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          })
          .exactOptional(),
        device_authorization_grant_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
          })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          })
          .exactOptional(),
      }),
    )
    .output(OAuthApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOauthApplicationsOauthApplicationIdLogo: t.procedure
    .input(z.object({ oauth_application_id: z.string() }))
    .output(OAuthApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRotateSecret: t.procedure
    .input(z.object({ oauth_application_id: z.string() }))
    .output(OAuthApplicationWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRevokeToken: t.procedure
    .input(
      z.object({
        oauth_application_id: z.string(),
        token: z
          .string()
          .meta({
            description:
              'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsAccessTokensVerify: t.procedure
    .input(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'The access token to verify.', examples: ['XXXXXXXXXXXXXX'] })
          .exactOptional(),
        secret: z
          .string()
          .meta({
            description:
              'The access token to verify. This is deprecated, use `access_token` instead.',
            examples: ['XXXXXXXXXXXXXX'],
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .output(
      z.union([
        z.strictObject({
          object: z
            .literal('clerk_idp_oauth_access_token')
            .meta({ examples: ['clerk_idp_oauth_access_token'] }),
          id: z
            .string()
            .regex(/^oat_[0-9A-Fa-f]{32}$/)
            .meta({ examples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'] }),
          client_id: z.string().meta({ examples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          subject: z
            .string()
            .regex(/^user_\w{27}$/)
            .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
          aud: z
            .array(z.string())
            .meta({
              description: 'The audiences of the access token. Omitted when no audience is set.',
              examples: [['https://api.example.com']],
            })
            .exactOptional(),
          act: z
            .object({
              iss: z.string().exactOptional(),
              sub: z.string(),
              act: z.object({ iss: z.string().exactOptional(), sub: z.string() }).exactOptional(),
            })
            .meta({
              description:
                'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
              examples: [
                {
                  iss: 'https://clerk.example.com',
                  sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                  act: {
                    iss: 'https://clerk.example.com',
                    sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El',
                  },
                },
              ],
            })
            .exactOptional(),
          org_id: z
            .string()
            .meta({
              description:
                'The default organization of the grant. Omitted when the grant has none.',
            })
            .exactOptional(),
          granted_orgs: z
            .array(z.object({ id: z.string().min(1), name: z.string() }))
            .meta({
              description:
                'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
            })
            .exactOptional(),
          revoked: z.boolean().meta({ examples: [false] }),
          revocation_reason: z
            .string()
            .nullable()
            .meta({ examples: ['Revoked by user'] }),
          expired: z.boolean().meta({ examples: [false] }),
          expiration: z
            .number()
            .nullable()
            .meta({ examples: [1716883200] }),
          created_at: z.number().meta({ examples: [1716883200] }),
          updated_at: z.number().meta({ examples: [1716883200] }),
        }),
        z.strictObject({
          active: z
            .literal(false)
            .meta({
              description: 'Indicates that a JWT access token is not active (expired)',
              examples: [false],
            }),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
