import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CustomOAuthProviderSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  OAuthClientSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  UserSchemaSchema,
} from '../components'

export const postAdminGenerateLink = os
  .route({
    method: 'POST',
    path: '/admin/generate_link',
    tags: ['admin'],
    summary: 'Generate a link to send in an email message.',
    successDescription: 'User profile and generated link information.',
  })
  .input(
    z.object({
      type: z.enum(['magiclink', 'signup', 'recovery', 'email_change_current', 'email_change_new']),
      email: z.email(),
      new_email: z.email().exactOptional(),
      password: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
      redirect_to: z.url().exactOptional(),
    }),
  )
  .output(
    z.looseObject({
      action_link: z.url().exactOptional(),
      email_otp: z.string().exactOptional(),
      hashed_token: z.string().exactOptional(),
      verification_type: z.string().exactOptional(),
      redirect_to: z.url().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminAudit = os
  .route({
    method: 'GET',
    path: '/admin/audit',
    tags: ['admin'],
    summary: 'Fetch audit log events.',
    successDescription: 'List of audit logs.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        id: z.uuid().exactOptional(),
        payload: z
          .object({
            actor_id: z.string().exactOptional(),
            actor_via_sso: z
              .boolean()
              .meta({
                description:
                  'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
              })
              .exactOptional(),
            actor_username: z.string().exactOptional(),
            actor_name: z.string().exactOptional(),
            traits: z.object({}).exactOptional(),
            action: z
              .string()
              .meta({
                description:
                  'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
              })
              .exactOptional(),
            log_type: z
              .string()
              .meta({
                description:
                  'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
              })
              .exactOptional(),
          })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        ip_address: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsers = os
  .route({
    method: 'GET',
    path: '/admin/users',
    tags: ['admin'],
    summary: 'Fetch a listing of users.',
    successDescription: 'A page of users.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      aud: z.string().meta({ deprecated: true }).exactOptional(),
      users: z.array(UserSchemaSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersUserId = os
  .route({
    method: 'GET',
    path: '/admin/users/{userId}',
    tags: ['admin'],
    summary: 'Fetch user account data for a user.',
    successDescription: "User's account data.",
  })
  .input(z.object({ userId: z.uuid() }))
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersUserId = os
  .route({
    method: 'PUT',
    path: '/admin/users/{userId}',
    tags: ['admin'],
    summary: "Update user's account data.",
    successDescription: "User's account data was updated.",
  })
  .input(
    z.object({
      userId: z.uuid(),
      id: z.uuid().exactOptional(),
      aud: z.string().meta({ deprecated: true }).exactOptional(),
      role: z.string().exactOptional(),
      email: z
        .string()
        .meta({
          description:
            "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
        })
        .exactOptional(),
      email_confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
      phone: z
        .string()
        .meta({
          description:
            "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
        })
        .exactOptional(),
      phone_confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
      confirmation_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
      confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
      recovery_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
      new_email: z.email().exactOptional(),
      email_change_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
      new_phone: z.string().exactOptional(),
      phone_change_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
      reauthentication_sent_at: z.iso.datetime({ offset: true }).exactOptional(),
      last_sign_in_at: z.iso.datetime({ offset: true }).exactOptional(),
      app_metadata: z.object({}).exactOptional(),
      user_metadata: z.object({}).exactOptional(),
      factors: z.array(MFAFactorSchemaSchema).exactOptional(),
      identities: z.array(IdentitySchemaSchema).exactOptional(),
      banned_until: z.iso.datetime({ offset: true }).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).exactOptional(),
      deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
      is_anonymous: z.boolean().exactOptional(),
    }),
  )
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/admin/users/{userId}',
    tags: ['admin'],
    summary: 'Delete a user.',
    successDescription: 'Empty JSON object. No user data is returned after hard or soft deletion.',
  })
  .input(
    z.object({
      userId: z.uuid(),
      should_soft_delete: z
        .boolean()
        .default(false)
        .meta({
          description: 'Soft delete the user instead of permanently deleting their account.',
        })
        .exactOptional(),
    }),
  )
  .output(z.strictObject({}).meta({ examples: [{}] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersUserIdFactors = os
  .route({
    method: 'GET',
    path: '/admin/users/{userId}/factors',
    tags: ['admin'],
    summary: 'List all of the MFA factors for a user.',
    successDescription: "User's MFA factors.",
  })
  .input(z.object({ userId: z.uuid() }))
  .output(z.array(MFAFactorSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersUserIdFactorsFactorId = os
  .route({
    method: 'PUT',
    path: '/admin/users/{userId}/factors/{factorId}',
    tags: ['admin'],
    summary: "Update a user's MFA factor.",
    successDescription: "User's MFA factor.",
  })
  .input(z.object({ userId: z.uuid(), factorId: z.uuid() }))
  .output(MFAFactorSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersUserIdFactorsFactorId = os
  .route({
    method: 'DELETE',
    path: '/admin/users/{userId}/factors/{factorId}',
    tags: ['admin'],
    summary: "Remove a user's MFA factor.",
    successDescription: "User's MFA factor.",
  })
  .input(z.object({ userId: z.uuid(), factorId: z.uuid() }))
  .output(MFAFactorSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSsoProviders = os
  .route({
    method: 'GET',
    path: '/admin/sso/providers',
    tags: ['admin'],
    summary: 'Fetch a list of all registered SSO providers.',
    successDescription: 'A list of all providers.',
  })
  .output(z.object({ items: z.array(SSOProviderSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminSsoProviders = os
  .route({
    method: 'POST',
    path: '/admin/sso/providers',
    tags: ['admin'],
    summary: 'Register a new SSO provider.',
    successDescription: 'SSO provider was created.',
  })
  .input(
    z.object({
      type: z.literal('saml'),
      metadata_url: z.url().exactOptional(),
      metadata_xml: z.string().exactOptional(),
      domains: z.array(z.hostname()).exactOptional(),
      attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
      dedicated_scope: z
        .boolean()
        .meta({
          description:
            "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        })
        .exactOptional(),
    }),
  )
  .output(SSOProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSsoProvidersSsoProviderId = os
  .route({
    method: 'GET',
    path: '/admin/sso/providers/{ssoProviderId}',
    tags: ['admin'],
    summary: 'Fetch SSO provider details.',
    successDescription: 'SSO provider exists with these details.',
  })
  .input(z.object({ ssoProviderId: z.uuid() }))
  .output(SSOProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminSsoProvidersSsoProviderId = os
  .route({
    method: 'PUT',
    path: '/admin/sso/providers/{ssoProviderId}',
    tags: ['admin'],
    summary: 'Update details about a SSO provider.',
    description:
      'You can only update only one of `metadata_url` or `metadata_xml` at once. The SAML Metadata represented by these updates must advertize the same Identity Provider EntityID. Do not include the `domains` or `attribute_mapping` property to keep the existing database values. `dedicated_scope` cannot be changed once the provider is created, and this request fails if it is included.\n',
    successDescription: 'SSO provider details were updated.',
  })
  .input(
    z.object({
      ssoProviderId: z.uuid(),
      metadata_url: z.url().exactOptional(),
      metadata_xml: z.string().exactOptional(),
      domains: z.array(z.string().regex(/[a-z0-9-]+([.][a-z0-9-]+)*/)).exactOptional(),
      attribute_mapping: SAMLAttributeMappingSchemaSchema.exactOptional(),
    }),
  )
  .output(SSOProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminSsoProvidersSsoProviderId = os
  .route({
    method: 'DELETE',
    path: '/admin/sso/providers/{ssoProviderId}',
    tags: ['admin'],
    summary: 'Remove an SSO provider.',
    successDescription: 'SSO provider was removed.',
  })
  .input(z.object({ ssoProviderId: z.uuid() }))
  .output(SSOProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminOauthClients = os
  .route({
    method: 'GET',
    path: '/admin/oauth/clients',
    tags: ['admin', 'oauth-server'],
    summary: 'List OAuth clients (admin)',
    description:
      'Retrieves a list of all registered OAuth clients. Only available when OAuth server is enabled.\n',
    successDescription: 'List of OAuth clients',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(z.object({ clients: z.array(OAuthClientSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminOauthClients = os
  .route({
    method: 'POST',
    path: '/admin/oauth/clients',
    tags: ['admin', 'oauth-server'],
    summary: 'Register OAuth client (admin)',
    description:
      'Manually register a new OAuth client (admin endpoint). Only available when OAuth server is enabled.\n',
    successStatus: 201,
    successDescription: 'OAuth client created',
  })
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
          description: 'OAuth grant types the client will use (defaults to both if not specified)',
        })
        .exactOptional(),
      response_types: z
        .array(z.literal('code'))
        .meta({ description: 'OAuth response types the client can use' })
        .exactOptional(),
      scope: z
        .string()
        .meta({ description: 'Space-separated list of scope values' })
        .exactOptional(),
    }),
  )
  .output(OAuthClientSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminOauthClientsClientId = os
  .route({
    method: 'GET',
    path: '/admin/oauth/clients/{client_id}',
    tags: ['admin', 'oauth-server'],
    summary: 'Get OAuth client details (admin)',
    description:
      'Retrieves details of a specific OAuth client. Only available when OAuth server is enabled.\n',
    successDescription: 'OAuth client details',
  })
  .input(z.object({ client_id: z.string() }))
  .output(OAuthClientSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminOauthClientsClientId = os
  .route({
    method: 'PUT',
    path: '/admin/oauth/clients/{client_id}',
    tags: ['admin', 'oauth-server'],
    summary: 'Update OAuth client (admin)',
    description:
      'Updates an existing OAuth client registration. Only the provided fields will be updated. Only available when OAuth server is enabled.\n',
    successDescription: 'OAuth client updated successfully',
  })
  .input(
    z.object({
      client_id: z.string(),
      client_name: z
        .string()
        .meta({ description: 'Human-readable name of the client application' })
        .exactOptional(),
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
        .meta({ description: 'Array of redirect URIs used by the client' })
        .exactOptional(),
      grant_types: z
        .array(z.enum(['authorization_code', 'refresh_token']))
        .meta({ description: 'OAuth grant types the client is authorized to use' })
        .exactOptional(),
      token_endpoint_auth_method: z
        .enum(['none', 'client_secret_basic', 'client_secret_post'])
        .meta({
          description:
            "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
        })
        .exactOptional(),
    }),
  )
  .output(OAuthClientSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminOauthClientsClientId = os
  .route({
    method: 'DELETE',
    path: '/admin/oauth/clients/{client_id}',
    tags: ['admin', 'oauth-server'],
    summary: 'Delete OAuth client (admin)',
    description:
      'Removes an OAuth client registration. Only available when OAuth server is enabled.\n',
    successStatus: 204,
    successDescription: 'OAuth client deleted',
  })
  .input(z.object({ client_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminOauthClientsClientIdRegenerateSecret = os
  .route({
    method: 'POST',
    path: '/admin/oauth/clients/{client_id}/regenerate_secret',
    tags: ['admin', 'oauth-server'],
    summary: 'Regenerate OAuth client secret (admin)',
    description:
      'Regenerates the client secret for a confidential OAuth client. Only available when OAuth server is enabled. This endpoint can only be used for confidential clients, not public clients.\n',
    successDescription: 'OAuth client secret regenerated successfully',
  })
  .input(z.object({ client_id: z.string() }))
  .output(OAuthClientSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminCustomProviders = os
  .route({
    method: 'GET',
    path: '/admin/custom-providers',
    tags: ['admin', 'oauth-client'],
    summary: 'List all custom OIDC/OAuth providers',
    description:
      'Retrieves a list of all custom OAuth 2.0 and OIDC provider configurations. Optionally filter by provider type. Only available when custom OIDC/OAuth providers are enabled (set `GOTRUE_CUSTOM_OAUTH_ENABLED=true` for self-hosted or enable in Supabase Dashboard).\n',
    successDescription: 'List of custom OIDC/OAuth providers',
  })
  .input(z.object({ type: z.enum(['oauth2', 'oidc']).exactOptional() }))
  .output(z.object({ providers: z.array(CustomOAuthProviderSchemaSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminCustomProviders = os
  .route({
    method: 'POST',
    path: '/admin/custom-providers',
    tags: ['admin', 'oauth-client'],
    summary: 'Create a new custom OIDC/OAuth provider',
    description:
      "Creates a new custom OAuth 2.0 or OIDC provider configuration. Required fields differ based on provider_type. Only available when custom OIDC/OAuth providers are enabled. For OIDC providers, the server fetches and validates the OpenID Connect discovery document from the issuer's well-known endpoint (or the provided discovery_url) at creation time. This ensures the issuer is reachable and correctly configured before the provider is stored.\n",
    successStatus: 201,
    successDescription: 'Custom OIDC/OAuth provider created successfully',
  })
  .input(
    z.object({
      provider_type: z.enum(['oauth2', 'oidc']).meta({ description: 'Type of OAuth provider' }),
      identifier: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .meta({
          description:
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          examples: ['mycompany'],
        }),
      name: z
        .string()
        .meta({ description: 'Human-readable display name', examples: ['My Company SSO'] }),
      client_id: z.string().meta({ description: 'OAuth client ID from the provider' }),
      client_secret: z
        .string()
        .meta({
          description:
            "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
        })
        .exactOptional(),
      client_auth_method: z
        .enum(['client_secret', 'private_key_jwt'])
        .default('client_secret')
        .meta({
          description:
            "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
        })
        .exactOptional(),
      client_assertion_audience: z
        .string()
        .max(2048)
        .meta({
          description:
            "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
        })
        .exactOptional(),
      acceptable_client_ids: z
        .array(z.string())
        .meta({ description: 'Additional acceptable client IDs for token validation' })
        .exactOptional(),
      scopes: z
        .array(z.string())
        .meta({
          description:
            "OAuth scopes to request (OIDC providers will automatically include 'openid')",
          examples: [['email', 'profile']],
        })
        .exactOptional(),
      pkce_enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Enable PKCE (Proof Key for Code Exchange)' })
        .exactOptional(),
      attribute_mapping: z
        .any()
        .meta({
          description:
            'Map provider claims to user attributes (cannot map to protected system fields)',
          examples: [{ email: 'user_email', name: 'full_name' }],
        })
        .exactOptional(),
      custom_claims_allowlist: z
        .array(z.string())
        .meta({
          description:
            "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
          examples: [['groups', 'org_id']],
        })
        .exactOptional(),
      authorization_params: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
          examples: [{ prompt: 'consent' }],
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether the provider is enabled' })
        .exactOptional(),
      email_optional: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether email is optional for users from this provider' })
        .exactOptional(),
      issuer: z
        .url()
        .meta({
          description: 'OIDC issuer URL (required for provider_type: oidc)',
          examples: ['https://accounts.google.com'],
        })
        .exactOptional(),
      discovery_url: z
        .url()
        .meta({
          description:
            'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
        })
        .exactOptional(),
      skip_nonce_check: z
        .boolean()
        .default(false)
        .meta({ description: 'Skip nonce validation for OIDC (not recommended for production)' })
        .exactOptional(),
      authorization_url: z
        .url()
        .meta({
          description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
          examples: ['https://provider.com/oauth/authorize'],
        })
        .exactOptional(),
      token_url: z
        .url()
        .meta({
          description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
          examples: ['https://provider.com/oauth/token'],
        })
        .exactOptional(),
      userinfo_url: z
        .url()
        .meta({
          description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
          examples: ['https://provider.com/oauth/userinfo'],
        })
        .exactOptional(),
      jwks_uri: z
        .url()
        .meta({ description: 'JWKS URI for token validation (optional for OAuth2)' })
        .exactOptional(),
    }),
  )
  .output(CustomOAuthProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminCustomProvidersIdentifier = os
  .route({
    method: 'GET',
    path: '/admin/custom-providers/{identifier}',
    tags: ['admin', 'oauth-client'],
    summary: 'Get custom OIDC/OAuth provider details',
    description:
      'Retrieves details of a specific custom OIDC/OAuth provider. Only available when custom OIDC/OAuth providers are enabled.\n',
    successDescription: 'Custom OIDC/OAuth provider details',
  })
  .input(z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) }))
  .output(CustomOAuthProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminCustomProvidersIdentifier = os
  .route({
    method: 'PUT',
    path: '/admin/custom-providers/{identifier}',
    tags: ['admin', 'oauth-client'],
    summary: 'Update custom OIDC/OAuth provider',
    description:
      'Updates an existing custom OIDC/OAuth provider. All fields are optional. Only provided fields will be updated. Only available when custom OIDC/OAuth providers are enabled. When `issuer` or `discovery_url` is changed on an OIDC provider, the server re-fetches and validates the discovery document before persisting.\n',
    successDescription: 'Custom OIDC/OAuth provider updated successfully',
  })
  .input(
    z.object({
      identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/),
      name: z.string().meta({ description: 'Human-readable display name' }).exactOptional(),
      client_id: z.string().meta({ description: 'OAuth client ID' }).exactOptional(),
      client_secret: z
        .string()
        .meta({
          description:
            "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
        })
        .exactOptional(),
      client_auth_method: z
        .enum(['client_secret', 'private_key_jwt'])
        .meta({
          description:
            "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
        })
        .exactOptional(),
      client_assertion_audience: z
        .string()
        .max(2048)
        .meta({
          description:
            "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
        })
        .exactOptional(),
      acceptable_client_ids: z
        .array(z.string())
        .meta({ description: 'Additional acceptable client IDs' })
        .exactOptional(),
      scopes: z.array(z.string()).meta({ description: 'OAuth scopes to request' }).exactOptional(),
      pkce_enabled: z.boolean().meta({ description: 'Enable PKCE' }).exactOptional(),
      attribute_mapping: z
        .any()
        .meta({ description: 'Map provider claims to user attributes' })
        .exactOptional(),
      custom_claims_allowlist: z
        .array(z.string())
        .meta({
          description:
            "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        })
        .exactOptional(),
      authorization_params: z
        .record(z.string(), z.string())
        .meta({
          description: 'Additional authorization request parameters as string key-value pairs',
        })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Whether the provider is enabled' }).exactOptional(),
      email_optional: z
        .boolean()
        .meta({ description: 'Whether email is optional' })
        .exactOptional(),
      issuer: z.url().meta({ description: 'OIDC issuer URL (for OIDC providers)' }).exactOptional(),
      discovery_url: z
        .url()
        .meta({ description: 'OIDC discovery URL (for OIDC providers)' })
        .exactOptional(),
      skip_nonce_check: z
        .boolean()
        .meta({ description: 'Skip nonce validation for OIDC' })
        .exactOptional(),
      authorization_url: z
        .url()
        .meta({ description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)' })
        .exactOptional(),
      token_url: z
        .url()
        .meta({ description: 'OAuth 2.0 token endpoint (for OAuth2 providers)' })
        .exactOptional(),
      userinfo_url: z
        .url()
        .meta({ description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)' })
        .exactOptional(),
      jwks_uri: z
        .url()
        .meta({ description: 'JWKS URI for token validation (for OAuth2 providers)' })
        .exactOptional(),
    }),
  )
  .output(CustomOAuthProviderSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminCustomProvidersIdentifier = os
  .route({
    method: 'DELETE',
    path: '/admin/custom-providers/{identifier}',
    tags: ['admin', 'oauth-client'],
    summary: 'Delete custom OIDC/OAuth provider',
    description:
      'Permanently removes a custom OIDC/OAuth provider configuration. Only available when custom OIDC/OAuth providers are enabled.\n',
    successStatus: 204,
    successDescription: 'Custom OIDC/OAuth provider deleted successfully (no content)',
  })
  .input(z.object({ identifier: z.string().regex(/^custom:[a-zA-Z0-9_-]+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
