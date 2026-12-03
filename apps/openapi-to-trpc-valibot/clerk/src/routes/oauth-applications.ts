import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        order_by: v.optional(v.string(), '+created_at'),
        name_query: v.optional(v.string()),
        client_id_metadata_document: v.optional(v.boolean(), false),
      }),
    )
    .output(OAuthApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplications: t.procedure
    .input(
      v.object({
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
            ),
          ),
        ),
        client_id_metadata_document_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            ),
            v.metadata({ examples: ['https://mcp-client.example.com/oauth/client-metadata.json'] }),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('An array of redirect URIs of the new OAuth application'),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('The callback URL of the new OAuth application'),
            v.metadata({ deprecated: true }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))), 'profile email'),
          v.description(
            "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
          ),
          v.metadata({ examples: ['profile email public_metadata'] }),
        ),
        consent_screen_enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('True to enable a consent screen to display in the authentication flow.'),
        ),
        pkce_required: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
        ),
        audience_uri: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            ),
          ),
        ),
        token_exchange_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            ),
          ),
        ),
        adopt_audience_resource: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            ),
          ),
        ),
        device_authorization_grant_enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          ),
        ),
        public: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            ),
          ),
        ),
      }),
    )
    .output(OAuthApplicationWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthApplicationsOauthApplicationId: t.procedure
    .input(v.object({ oauth_application_id: v.string() }))
    .output(OAuthApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthApplicationsOauthApplicationId: t.procedure
    .input(v.object({ oauth_application_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauthApplicationsOauthApplicationId: t.procedure
    .input(
      v.object({
        oauth_application_id: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The new name of the OAuth application.\nMax length: 256'),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('An array of redirect URIs of the new OAuth application'),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('The new callback URL of the OAuth application'),
            v.metadata({ deprecated: true }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            ),
            v.metadata({
              examples: ['profile email offline_access public_metadata private_metadata'],
            }),
          ),
        ),
        consent_screen_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
            ),
          ),
        ),
        pkce_required: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
          ),
        ),
        audience_uri: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            ),
          ),
        ),
        token_exchange_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            ),
          ),
        ),
        adopt_audience_resource: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            ),
          ),
        ),
        device_authorization_grant_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
            ),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            ),
          ),
        ),
      }),
    )
    .output(OAuthApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOauthApplicationsOauthApplicationIdLogo: t.procedure
    .input(v.object({ oauth_application_id: v.string() }))
    .output(OAuthApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRotateSecret: t.procedure
    .input(v.object({ oauth_application_id: v.string() }))
    .output(OAuthApplicationWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsOauthApplicationIdRevokeToken: t.procedure
    .input(
      v.object({
        oauth_application_id: v.string(),
        token: v.pipe(
          v.string(),
          v.description(
            'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthApplicationsAccessTokensVerify: t.procedure
    .input(
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.description('The access token to verify.'),
            v.metadata({ examples: ['XXXXXXXXXXXXXX'] }),
          ),
          secret: v.pipe(
            v.string(),
            v.description(
              'The access token to verify. This is deprecated, use `access_token` instead.',
            ),
            v.metadata({ examples: ['XXXXXXXXXXXXXX'], deprecated: true }),
          ),
        }),
      ),
    )
    .output(
      v.union([
        v.strictObject({
          object: v.pipe(
            v.literal('clerk_idp_oauth_access_token'),
            v.metadata({ examples: ['clerk_idp_oauth_access_token'] }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^oat_[0-9A-Fa-f]{32}$/)),
            v.metadata({ examples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.regex(/^user_\w{27}$/)),
            v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          ),
          scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
          aud: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The audiences of the access token. Omitted when no audience is set.'),
              v.metadata({ examples: [['https://api.example.com']] }),
            ),
          ),
          act: v.optional(
            v.pipe(
              v.object({
                iss: v.optional(v.string()),
                sub: v.string(),
                act: v.optional(v.object({ iss: v.optional(v.string()), sub: v.string() })),
              }),
              v.description(
                'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
              ),
              v.metadata({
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
              }),
            ),
          ),
          org_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The default organization of the grant. Omitted when the grant has none.',
              ),
            ),
          ),
          granted_orgs: v.optional(
            v.pipe(
              v.array(v.object({ id: v.pipe(v.string(), v.minCodePoints(1)), name: v.string() })),
              v.description(
                'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
              ),
            ),
          ),
          revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          revocation_reason: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Revoked by user'] }),
          ),
          expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expiration: v.pipe(v.nullable(v.number()), v.metadata({ examples: [1716883200] })),
          created_at: v.pipe(v.number(), v.metadata({ examples: [1716883200] })),
          updated_at: v.pipe(v.number(), v.metadata({ examples: [1716883200] })),
        }),
        v.strictObject({
          active: v.pipe(
            v.literal(false),
            v.description('Indicates that a JWT access token is not active (expired)'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
