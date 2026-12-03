import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      type: "'magiclink' | 'signup' | 'recovery' | 'email_change_current' | 'email_change_new'",
      email: 'string.email',
      'new_email?': 'string.email',
      'password?': 'string',
      'data?': type({}),
      'redirect_to?': 'string.url',
    }),
  )
  .output(
    type({
      'action_link?': 'string.url',
      'email_otp?': 'string',
      'hashed_token?': 'string',
      'verification_type?': 'string',
      'redirect_to?': 'string.url',
      '+': 'delete',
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(
    type(
      type({
        'id?': 'string.uuid',
        'payload?': type({
          'actor_id?': 'string',
          'actor_via_sso?': type('boolean').describe(
            'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
          ),
          'actor_username?': 'string',
          'actor_name?': 'string',
          'traits?': type({}),
          'action?': type('string').describe(
            'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
          ),
          'log_type?': type('string').describe(
            'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
          ),
        }),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ip_address?': 'string',
      }),
    ).array(),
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type({ 'aud?': 'string', 'users?': type(UserSchemaSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersUserId = os
  .route({
    method: 'GET',
    path: '/admin/users/{userId}',
    tags: ['admin'],
    summary: 'Fetch user account data for a user.',
    successDescription: "User's account data.",
  })
  .input(type({ userId: type('string.uuid') }))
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
    type({
      userId: type('string.uuid'),
      'id?': type('string.uuid'),
      'aud?': type('string'),
      'role?': type('string'),
      'email?': type('string').describe(
        "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
      ),
      'email_confirmed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'phone?': type('string').describe(
        "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
      ),
      'phone_confirmed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'confirmation_sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'confirmed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'recovery_sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'new_email?': type('string.email'),
      'email_change_sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'new_phone?': type('string'),
      'phone_change_sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reauthentication_sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_sign_in_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'app_metadata?': type({}),
      'user_metadata?': type({}),
      'factors?': type(MFAFactorSchemaSchema).array(),
      'identities?': type(IdentitySchemaSchema).array(),
      'banned_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'deleted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_anonymous?': type('boolean'),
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
    type({
      userId: type('string.uuid'),
      'should_soft_delete?': type('boolean').describe(
        'Soft delete the user instead of permanently deleting their account.',
      ),
    }),
  )
  .output(type({ '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersUserIdFactors = os
  .route({
    method: 'GET',
    path: '/admin/users/{userId}/factors',
    tags: ['admin'],
    summary: 'List all of the MFA factors for a user.',
    successDescription: "User's MFA factors.",
  })
  .input(type({ userId: type('string.uuid') }))
  .output(type(MFAFactorSchemaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersUserIdFactorsFactorId = os
  .route({
    method: 'PUT',
    path: '/admin/users/{userId}/factors/{factorId}',
    tags: ['admin'],
    summary: "Update a user's MFA factor.",
    successDescription: "User's MFA factor.",
  })
  .input(type({ userId: type('string.uuid'), factorId: type('string.uuid') }))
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
  .input(type({ userId: type('string.uuid'), factorId: type('string.uuid') }))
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
  .output(type({ 'items?': type(SSOProviderSchemaSchema).array() }))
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
    type({
      type: "'saml'",
      'metadata_url?': 'string.url',
      'metadata_xml?': 'string',
      'domains?': type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).array(),
      'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
      'dedicated_scope?': type('boolean').describe(
        "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
      ),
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
  .input(type({ ssoProviderId: type('string.uuid') }))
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
    type({
      ssoProviderId: type('string.uuid'),
      'metadata_url?': type('string.url'),
      'metadata_xml?': type('string'),
      'domains?': type(type('string').and(/[a-z0-9-]+([.][a-z0-9-]+)*/)).array(),
      'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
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
  .input(type({ ssoProviderId: type('string.uuid') }))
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type({ 'clients?': type(OAuthClientSchemaSchema).array() }))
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
    type({
      client_name: type('string').describe('Human-readable name of the client application'),
      'client_uri?': type('string.url').describe("URL of the client application's homepage"),
      'logo_uri?': type('string.url').describe("URL of the client application's logo"),
      redirect_uris: type('string.url[]').describe(
        'Array of redirect URIs used by the client (maximum 10)',
      ),
      'client_type?': type("'public' | 'confidential'").describe(
        "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
      ),
      'token_endpoint_auth_method?': type(
        "'none' | 'client_secret_basic' | 'client_secret_post'",
      ).describe(
        "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
      ),
      'grant_types?': type("'authorization_code' | 'refresh_token'")
        .array()
        .describe('OAuth grant types the client will use (defaults to both if not specified)'),
      'response_types?': type("'code'[]").describe('OAuth response types the client can use'),
      'scope?': type('string').describe('Space-separated list of scope values'),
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
  .input(type({ client_id: type('string') }))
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
    type({
      client_id: type('string'),
      'client_name?': type('string').describe('Human-readable name of the client application'),
      'client_uri?': type('string.url').describe("URL of the client application's homepage"),
      'logo_uri?': type('string.url').describe("URL of the client application's logo"),
      'redirect_uris?': type('string.url[]').describe('Array of redirect URIs used by the client'),
      'grant_types?': type("'authorization_code' | 'refresh_token'")
        .array()
        .describe('OAuth grant types the client is authorized to use'),
      'token_endpoint_auth_method?': type(
        "'none' | 'client_secret_basic' | 'client_secret_post'",
      ).describe(
        "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
      ),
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
  .input(type({ client_id: type('string') }))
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
  .input(type({ client_id: type('string') }))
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
  .input(type({ 'type?': type("'oauth2' | 'oidc'") }))
  .output(type({ 'providers?': type(CustomOAuthProviderSchemaSchema).array() }))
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
    type({
      provider_type: type("'oauth2' | 'oidc'").describe('Type of OAuth provider'),
      identifier: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .describe(
          "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
        ),
      name: type('string').describe('Human-readable display name'),
      client_id: type('string').describe('OAuth client ID from the provider'),
      'client_secret?': type('string').describe(
        "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
      ),
      'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
        "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
      ),
      'client_assertion_audience?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
        ),
      'acceptable_client_ids?': type('string[]').describe(
        'Additional acceptable client IDs for token validation',
      ),
      'scopes?': type('string[]').describe(
        "OAuth scopes to request (OIDC providers will automatically include 'openid')",
      ),
      'pkce_enabled?': type('boolean').describe('Enable PKCE (Proof Key for Code Exchange)'),
      'attribute_mapping?': type('unknown').describe(
        'Map provider claims to user attributes (cannot map to protected system fields)',
      ),
      'custom_claims_allowlist?': type('string[]').describe(
        "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      ),
      'authorization_params?': type({ '[string]': 'string' }).describe(
        'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
      ),
      'enabled?': type('boolean').describe('Whether the provider is enabled'),
      'email_optional?': type('boolean').describe(
        'Whether email is optional for users from this provider',
      ),
      'issuer?': type('string.url').describe('OIDC issuer URL (required for provider_type: oidc)'),
      'discovery_url?': type('string.url').describe(
        'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
      ),
      'skip_nonce_check?': type('boolean').describe(
        'Skip nonce validation for OIDC (not recommended for production)',
      ),
      'authorization_url?': type('string.url').describe(
        'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
      ),
      'token_url?': type('string.url').describe(
        'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
      ),
      'userinfo_url?': type('string.url').describe(
        'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
      ),
      'jwks_uri?': type('string.url').describe(
        'JWKS URI for token validation (optional for OAuth2)',
      ),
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
  .input(type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) }))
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
    type({
      identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/),
      'name?': type('string').describe('Human-readable display name'),
      'client_id?': type('string').describe('OAuth client ID'),
      'client_secret?': type('string').describe(
        "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
      ),
      'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
        "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
      ),
      'client_assertion_audience?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
        ),
      'acceptable_client_ids?': type('string[]').describe('Additional acceptable client IDs'),
      'scopes?': type('string[]').describe('OAuth scopes to request'),
      'pkce_enabled?': type('boolean').describe('Enable PKCE'),
      'attribute_mapping?': type('unknown').describe('Map provider claims to user attributes'),
      'custom_claims_allowlist?': type('string[]').describe(
        "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      ),
      'authorization_params?': type({ '[string]': 'string' }).describe(
        'Additional authorization request parameters as string key-value pairs',
      ),
      'enabled?': type('boolean').describe('Whether the provider is enabled'),
      'email_optional?': type('boolean').describe('Whether email is optional'),
      'issuer?': type('string.url').describe('OIDC issuer URL (for OIDC providers)'),
      'discovery_url?': type('string.url').describe('OIDC discovery URL (for OIDC providers)'),
      'skip_nonce_check?': type('boolean').describe('Skip nonce validation for OIDC'),
      'authorization_url?': type('string.url').describe(
        'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
      ),
      'token_url?': type('string.url').describe('OAuth 2.0 token endpoint (for OAuth2 providers)'),
      'userinfo_url?': type('string.url').describe(
        'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
      ),
      'jwks_uri?': type('string.url').describe(
        'JWKS URI for token validation (for OAuth2 providers)',
      ),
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
  .input(type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
