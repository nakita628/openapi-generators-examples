import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ClientTypeEnumSchema,
  CompatibilityModeEnumSchema,
  DigestAlgorithmEnumSchema,
  EncryptionAlgorithmEnumSchema,
  ForceBindingEnumSchema,
  GoogleWorkspaceProviderGroupRequestSchema,
  GoogleWorkspaceProviderGroupSchema,
  GoogleWorkspaceProviderRequestSchema,
  GoogleWorkspaceProviderSchema,
  GoogleWorkspaceProviderUserRequestSchema,
  GoogleWorkspaceProviderUserSchema,
  GrantTypeEnumSchema,
  IssuerModeEnumSchema,
  LDAPAPIAccessModeSchema,
  LDAPProviderRequestSchema,
  LDAPProviderSchema,
  MicrosoftEntraProviderGroupRequestSchema,
  MicrosoftEntraProviderGroupSchema,
  MicrosoftEntraProviderRequestSchema,
  MicrosoftEntraProviderSchema,
  MicrosoftEntraProviderUserRequestSchema,
  MicrosoftEntraProviderUserSchema,
  OAuth2DynamicClientRegistrationRequestSchema,
  OAuth2DynamicClientRegistrationSchema,
  OAuth2ProviderLogoutMethodEnumSchema,
  OAuth2ProviderRequestSchema,
  OAuth2ProviderSchema,
  OAuth2ProviderSetupURLsSchema,
  OutgoingSyncDeleteActionSchema,
  PaginatedGoogleWorkspaceProviderGroupListSchema,
  PaginatedGoogleWorkspaceProviderListSchema,
  PaginatedGoogleWorkspaceProviderUserListSchema,
  PaginatedLDAPProviderListSchema,
  PaginatedMicrosoftEntraProviderGroupListSchema,
  PaginatedMicrosoftEntraProviderListSchema,
  PaginatedMicrosoftEntraProviderUserListSchema,
  PaginatedOAuth2DynamicClientRegistrationListSchema,
  PaginatedOAuth2ProviderListSchema,
  PaginatedProviderListSchema,
  PaginatedProxyProviderListSchema,
  PaginatedRACProviderListSchema,
  PaginatedRadiusProviderListSchema,
  PaginatedSAMLProviderListSchema,
  PaginatedSCIMProviderGroupListSchema,
  PaginatedSCIMProviderListSchema,
  PaginatedSCIMProviderUserListSchema,
  PaginatedSSFProviderListSchema,
  PaginatedWSFederationProviderListSchema,
  PolicyEngineModeSchema,
  PropertyMappingPreviewSchema,
  ProviderSchema,
  ProxyModeSchema,
  ProxyProviderRequestSchema,
  ProxyProviderSchema,
  RACProviderAuthModeEnumSchema,
  RACProviderRequestSchema,
  RACProviderSchema,
  RadiusProviderRequestSchema,
  RadiusProviderSchema,
  RedirectURIRequestSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLProviderRequestSchema,
  SAMLProviderSchema,
  SCIMAuthenticationModeEnumSchema,
  SCIMProviderGroupRequestSchema,
  SCIMProviderGroupSchema,
  SCIMProviderRequestSchema,
  SCIMProviderSchema,
  SCIMProviderUserRequestSchema,
  SCIMProviderUserSchema,
  SSFProviderRequestSchema,
  SSFProviderSchema,
  SignatureAlgorithmEnumSchema,
  SubModeEnumSchema,
  SyncObjectModelEnumSchema,
  SyncObjectResultSchema,
  SyncStatusSchema,
  TypeCreateSchema,
  UsedBySchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderRequestSchema,
  WSFederationProviderSchema,
} from '../components'

export const getProvidersAll = os
  .route({
    method: 'GET',
    path: '/providers/all/',
    tags: ['providers'],
    description: 'Provider Viewset',
  })
  .input(
    type({
      'application__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'backchannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersAllId = os
  .route({
    method: 'GET',
    path: '/providers/all/{id}/',
    tags: ['providers'],
    description: 'Provider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersAllId = os
  .route({
    method: 'DELETE',
    path: '/providers/all/{id}/',
    tags: ['providers'],
    description: 'Provider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersAllIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/all/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersAllTypes = os
  .route({
    method: 'GET',
    path: '/providers/all/types/',
    tags: ['providers'],
    description: 'Get all creatable types',
  })
  .output(type(TypeCreateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspace = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
  })
  .input(
    type({
      'delegated_subject?': type('string'),
      'exclude_users_service_account?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'group_filters?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedGoogleWorkspaceProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersGoogleWorkspace = os
  .route({
    method: 'POST',
    path: '/providers/google_workspace/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
    successStatus: 201,
  })
  .input(GoogleWorkspaceProviderRequestSchema)
  .output(GoogleWorkspaceProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceId = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GoogleWorkspaceProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersGoogleWorkspaceId = os
  .route({
    method: 'PUT',
    path: '/providers/google_workspace/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'property_mappings?': type('string.uuid[]'),
      'property_mappings_group?': type('string.uuid[]').describe(
        'Property mappings used for group creation/updating.',
      ),
      delegated_subject: type('string.email')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
      credentials: type({ '[string]': 'unknown' }),
      'scopes?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'exclude_users_service_account?': type('boolean'),
      'group_filters?': type('string.uuid[]').describe(
        'Group filters used to define sync-scope for groups.',
      ),
      'user_delete_action?': OutgoingSyncDeleteActionSchema,
      'group_delete_action?': OutgoingSyncDeleteActionSchema,
      default_group_email_domain: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'Controls the number of objects synced in a single task',
      ),
      'sync_page_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Timeout for synchronization of a single page'),
      'dry_run?': type('boolean').describe(
        'When enabled, provider will not modify or create objects in the remote system.',
      ),
      'discovery_enabled?': type('boolean').describe(
        'When enabled, authentik will attempt to discover existing resources in the remote system.',
      ),
    }),
  )
  .output(GoogleWorkspaceProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersGoogleWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/providers/google_workspace/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersGoogleWorkspaceId = os
  .route({
    method: 'PATCH',
    path: '/providers/google_workspace/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'property_mappings?': type('string.uuid[]'),
      'property_mappings_group?': type('string.uuid[]').describe(
        'Property mappings used for group creation/updating.',
      ),
      'delegated_subject?': type('string.email')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
      'credentials?': type({ '[string]': 'unknown' }),
      'scopes?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'exclude_users_service_account?': type('boolean'),
      'group_filters?': type('string.uuid[]').describe(
        'Group filters used to define sync-scope for groups.',
      ),
      'user_delete_action?': OutgoingSyncDeleteActionSchema,
      'group_delete_action?': OutgoingSyncDeleteActionSchema,
      'default_group_email_domain?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'Controls the number of objects synced in a single task',
      ),
      'sync_page_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Timeout for synchronization of a single page'),
      'dry_run?': type('boolean').describe(
        'When enabled, provider will not modify or create objects in the remote system.',
      ),
      'discovery_enabled?': type('boolean').describe(
        'When enabled, authentik will attempt to discover existing resources in the remote system.',
      ),
    }),
  )
  .output(GoogleWorkspaceProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersGoogleWorkspaceIdSyncObject = os
  .route({
    method: 'POST',
    path: '/providers/google_workspace/{id}/sync/object/',
    tags: ['providers'],
    description: 'Sync/Re-sync a single user/group object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'override_dry_run?': type('boolean'),
    }),
  )
  .output(SyncObjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceIdSyncStatus = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace/{id}/sync/status/',
    tags: ['providers'],
    description: "Get provider's sync status",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroups = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderGroup Viewset',
  })
  .input(
    type({
      'group__group_uuid?': type('string.uuid'),
      'group__name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedGoogleWorkspaceProviderGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersGoogleWorkspaceGroups = os
  .route({
    method: 'POST',
    path: '/providers/google_workspace_groups/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderGroup Viewset',
    successStatus: 201,
  })
  .input(GoogleWorkspaceProviderGroupRequestSchema)
  .output(GoogleWorkspaceProviderGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroupsId = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderGroup Viewset',
  })
  .input(type({ id: type('string.uuid') }))
  .output(GoogleWorkspaceProviderGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersGoogleWorkspaceGroupsId = os
  .route({
    method: 'DELETE',
    path: '/providers/google_workspace_groups/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderGroup Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsers = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderUser Viewset',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'user__username?': type('string'),
    }),
  )
  .output(PaginatedGoogleWorkspaceProviderUserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersGoogleWorkspaceUsers = os
  .route({
    method: 'POST',
    path: '/providers/google_workspace_users/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderUser Viewset',
    successStatus: 201,
  })
  .input(GoogleWorkspaceProviderUserRequestSchema)
  .output(GoogleWorkspaceProviderUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsersId = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderUser Viewset',
  })
  .input(type({ id: type('string.uuid') }))
  .output(GoogleWorkspaceProviderUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersGoogleWorkspaceUsersId = os
  .route({
    method: 'DELETE',
    path: '/providers/google_workspace_users/{id}/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderUser Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersLdap = os
  .route({
    method: 'GET',
    path: '/providers/ldap/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    type({
      'application__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'authorization_flow__slug__iexact?': type('string'),
      'base_dn__iexact?': type('string'),
      'certificate__kp_uuid__iexact?': type('string.uuid'),
      'certificate__name__iexact?': type('string'),
      'gid_start_number__iexact?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'tls_server_name__iexact?': type('string'),
      'uid_start_number__iexact?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedLDAPProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersLdap = os
  .route({
    method: 'POST',
    path: '/providers/ldap/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
    successStatus: 201,
  })
  .input(LDAPProviderRequestSchema)
  .output(LDAPProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersLdapId = os
  .route({
    method: 'GET',
    path: '/providers/ldap/{id}/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(LDAPProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersLdapId = os
  .route({
    method: 'PUT',
    path: '/providers/ldap/{id}/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      invalidation_flow: type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'base_dn?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('DN under which objects are accessible.'),
      'certificate?': type('string.uuid | null'),
      'tls_server_name?': type('string'),
      'uid_start_number?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      ),
      'gid_start_number?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      ),
      'search_mode?': LDAPAPIAccessModeSchema,
      'bind_mode?': LDAPAPIAccessModeSchema,
      'mfa_support?': type('boolean').describe(
        'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      ),
    }),
  )
  .output(LDAPProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersLdapId = os
  .route({
    method: 'DELETE',
    path: '/providers/ldap/{id}/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersLdapId = os
  .route({
    method: 'PATCH',
    path: '/providers/ldap/{id}/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'invalidation_flow?': type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'base_dn?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('DN under which objects are accessible.'),
      'certificate?': type('string.uuid | null'),
      'tls_server_name?': type('string'),
      'uid_start_number?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      ),
      'gid_start_number?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      ),
      'search_mode?': LDAPAPIAccessModeSchema,
      'bind_mode?': LDAPAPIAccessModeSchema,
      'mfa_support?': type('boolean').describe(
        'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      ),
    }),
  )
  .output(LDAPProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersLdapIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/ldap/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntra = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
  })
  .input(
    type({
      'exclude_users_service_account?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'group_filters?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedMicrosoftEntraProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersMicrosoftEntra = os
  .route({
    method: 'POST',
    path: '/providers/microsoft_entra/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
    successStatus: 201,
  })
  .input(MicrosoftEntraProviderRequestSchema)
  .output(MicrosoftEntraProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraId = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(MicrosoftEntraProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersMicrosoftEntraId = os
  .route({
    method: 'PUT',
    path: '/providers/microsoft_entra/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'property_mappings?': type('string.uuid[]'),
      'property_mappings_group?': type('string.uuid[]').describe(
        'Property mappings used for group creation/updating.',
      ),
      client_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      client_secret: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      tenant_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'exclude_users_service_account?': type('boolean'),
      'group_filters?': type('string.uuid[]').describe(
        'Group filters used to define sync-scope for groups.',
      ),
      'user_delete_action?': OutgoingSyncDeleteActionSchema,
      'group_delete_action?': OutgoingSyncDeleteActionSchema,
      'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'Controls the number of objects synced in a single task',
      ),
      'discovery_enabled?': type('boolean').describe(
        'When enabled, authentik will attempt to discover existing resources in the remote system.',
      ),
      'sync_page_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Timeout for synchronization of a single page'),
      'dry_run?': type('boolean').describe(
        'When enabled, provider will not modify or create objects in the remote system.',
      ),
    }),
  )
  .output(MicrosoftEntraProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersMicrosoftEntraId = os
  .route({
    method: 'DELETE',
    path: '/providers/microsoft_entra/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersMicrosoftEntraId = os
  .route({
    method: 'PATCH',
    path: '/providers/microsoft_entra/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'property_mappings?': type('string.uuid[]'),
      'property_mappings_group?': type('string.uuid[]').describe(
        'Property mappings used for group creation/updating.',
      ),
      'client_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'tenant_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'exclude_users_service_account?': type('boolean'),
      'group_filters?': type('string.uuid[]').describe(
        'Group filters used to define sync-scope for groups.',
      ),
      'user_delete_action?': OutgoingSyncDeleteActionSchema,
      'group_delete_action?': OutgoingSyncDeleteActionSchema,
      'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'Controls the number of objects synced in a single task',
      ),
      'discovery_enabled?': type('boolean').describe(
        'When enabled, authentik will attempt to discover existing resources in the remote system.',
      ),
      'sync_page_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Timeout for synchronization of a single page'),
      'dry_run?': type('boolean').describe(
        'When enabled, provider will not modify or create objects in the remote system.',
      ),
    }),
  )
  .output(MicrosoftEntraProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersMicrosoftEntraIdSyncObject = os
  .route({
    method: 'POST',
    path: '/providers/microsoft_entra/{id}/sync/object/',
    tags: ['providers'],
    description: 'Sync/Re-sync a single user/group object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'override_dry_run?': type('boolean'),
    }),
  )
  .output(SyncObjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraIdSyncStatus = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra/{id}/sync/status/',
    tags: ['providers'],
    description: "Get provider's sync status",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroups = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderGroup Viewset',
  })
  .input(
    type({
      'group__group_uuid?': type('string.uuid'),
      'group__name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedMicrosoftEntraProviderGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersMicrosoftEntraGroups = os
  .route({
    method: 'POST',
    path: '/providers/microsoft_entra_groups/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderGroup Viewset',
    successStatus: 201,
  })
  .input(MicrosoftEntraProviderGroupRequestSchema)
  .output(MicrosoftEntraProviderGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroupsId = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderGroup Viewset',
  })
  .input(type({ id: type('string.uuid') }))
  .output(MicrosoftEntraProviderGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersMicrosoftEntraGroupsId = os
  .route({
    method: 'DELETE',
    path: '/providers/microsoft_entra_groups/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderGroup Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsers = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderUser Viewset',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'user__username?': type('string'),
    }),
  )
  .output(PaginatedMicrosoftEntraProviderUserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersMicrosoftEntraUsers = os
  .route({
    method: 'POST',
    path: '/providers/microsoft_entra_users/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderUser Viewset',
    successStatus: 201,
  })
  .input(MicrosoftEntraProviderUserRequestSchema)
  .output(MicrosoftEntraProviderUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsersId = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderUser Viewset',
  })
  .input(type({ id: type('string.uuid') }))
  .output(MicrosoftEntraProviderUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersMicrosoftEntraUsersId = os
  .route({
    method: 'DELETE',
    path: '/providers/microsoft_entra_users/{id}/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderUser Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2 = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
  })
  .input(
    type({
      'access_code_validity?': type('string'),
      'access_token_validity?': type('string'),
      'application?': type('string.uuid'),
      'authorization_flow?': type('string.uuid'),
      'client_id?': type('string'),
      'client_type?': ClientTypeEnumSchema.describe(
        'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
      ),
      'include_claims_in_id_token?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'issuer_mode?': IssuerModeEnumSchema.describe(
        'Configure how the issuer field of the ID Token should be filled.\n\n',
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'property_mappings?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'refresh_token_validity?': type('string'),
      'search?': type('string'),
      'signing_key?': type('string.uuid'),
      'sub_mode?': SubModeEnumSchema.describe(
        'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
      ),
    }),
  )
  .output(PaginatedOAuth2ProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersOauth2 = os
  .route({
    method: 'POST',
    path: '/providers/oauth2/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
    successStatus: 201,
  })
  .input(OAuth2ProviderRequestSchema)
  .output(OAuth2ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2Dcr = os
  .route({
    method: 'GET',
    path: '/providers/oauth2-dcr/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedOAuth2DynamicClientRegistrationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersOauth2Dcr = os
  .route({
    method: 'POST',
    path: '/providers/oauth2-dcr/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    successStatus: 201,
  })
  .input(OAuth2DynamicClientRegistrationRequestSchema)
  .output(OAuth2DynamicClientRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2DcrPbmUuid = os
  .route({
    method: 'GET',
    path: '/providers/oauth2-dcr/{pbm_uuid}/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
  })
  .input(type({ pbm_uuid: type('string.uuid') }))
  .output(OAuth2DynamicClientRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersOauth2DcrPbmUuid = os
  .route({
    method: 'PUT',
    path: '/providers/oauth2-dcr/{pbm_uuid}/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
  })
  .input(
    type({
      pbm_uuid: type('string.uuid'),
      provider: type('number.integer'),
      'default_application_group?': type('string').describe(
        'Group to assign to automatically created applications.',
      ),
      'override_authorization_flow?': type('string.uuid | null').describe(
        'Authorization flow applied to dynamically registered clients.',
      ),
      'override_invalidation_flow?': type('string.uuid | null'),
      'override_property_mappings?': type('string.uuid[]').describe(
        'Scope mappings applied to dynamically registered clients.',
      ),
      'access_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        ),
      'allowed_grant_types?': type(GrantTypeEnumSchema)
        .array()
        .describe('If empty, all grant types are allowed.'),
      'policy_engine_mode?': PolicyEngineModeSchema,
    }),
  )
  .output(OAuth2DynamicClientRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersOauth2DcrPbmUuid = os
  .route({
    method: 'DELETE',
    path: '/providers/oauth2-dcr/{pbm_uuid}/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ pbm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersOauth2DcrPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/providers/oauth2-dcr/{pbm_uuid}/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
  })
  .input(
    type({
      pbm_uuid: type('string.uuid'),
      'provider?': type('number.integer'),
      'default_application_group?': type('string').describe(
        'Group to assign to automatically created applications.',
      ),
      'override_authorization_flow?': type('string.uuid | null').describe(
        'Authorization flow applied to dynamically registered clients.',
      ),
      'override_invalidation_flow?': type('string.uuid | null'),
      'override_property_mappings?': type('string.uuid[]').describe(
        'Scope mappings applied to dynamically registered clients.',
      ),
      'access_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        ),
      'allowed_grant_types?': type(GrantTypeEnumSchema)
        .array()
        .describe('If empty, all grant types are allowed.'),
      'policy_engine_mode?': PolicyEngineModeSchema,
    }),
  )
  .output(OAuth2DynamicClientRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2Id = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/{id}/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(OAuth2ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersOauth2Id = os
  .route({
    method: 'PUT',
    path: '/providers/oauth2/{id}/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      invalidation_flow: type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'client_type?': ClientTypeEnumSchema.describe(
        'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
      ),
      'grant_types?': type(GrantTypeEnumSchema).array(),
      'client_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'access_code_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'access_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_threshold?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
        ),
      'include_claims_in_id_token?': type('boolean').describe(
        "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      ),
      'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
      'encryption_key?': type('string.uuid | null').describe(
        'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
      ),
      redirect_uris: type(RedirectURIRequestSchema).array(),
      'logout_uri?': type('string.url'),
      'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
        'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
      ),
      'sub_mode?': SubModeEnumSchema.describe(
        'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
      ),
      'issuer_mode?': IssuerModeEnumSchema.describe(
        'Configure how the issuer field of the ID Token should be filled.',
      ),
      'jwt_federation_sources?': type('string.uuid[]'),
      'jwt_federation_providers?': type('number.integer[]'),
    }),
  )
  .output(OAuth2ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersOauth2Id = os
  .route({
    method: 'DELETE',
    path: '/providers/oauth2/{id}/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersOauth2Id = os
  .route({
    method: 'PATCH',
    path: '/providers/oauth2/{id}/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'invalidation_flow?': type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'client_type?': ClientTypeEnumSchema.describe(
        'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
      ),
      'grant_types?': type(GrantTypeEnumSchema).array(),
      'client_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'access_code_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'access_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_threshold?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
        ),
      'include_claims_in_id_token?': type('boolean').describe(
        "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      ),
      'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
      'encryption_key?': type('string.uuid | null').describe(
        'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
      ),
      'redirect_uris?': type(RedirectURIRequestSchema).array(),
      'logout_uri?': type('string.url'),
      'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
        'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
      ),
      'sub_mode?': SubModeEnumSchema.describe(
        'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
      ),
      'issuer_mode?': IssuerModeEnumSchema.describe(
        'Configure how the issuer field of the ID Token should be filled.',
      ),
      'jwt_federation_sources?': type('string.uuid[]'),
      'jwt_federation_providers?': type('number.integer[]'),
    }),
  )
  .output(OAuth2ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2IdPreviewUser = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/{id}/preview_user/',
    tags: ['providers'],
    description: 'Preview user data for provider',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PropertyMappingPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2IdSetupUrls = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/{id}/setup_urls/',
    tags: ['providers'],
    description: 'Get Providers setup URLs',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(OAuth2ProviderSetupURLsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2IdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProxy = os
  .route({
    method: 'GET',
    path: '/providers/proxy/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    type({
      'application__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'authorization_flow__slug__iexact?': type('string'),
      'basic_auth_enabled__iexact?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'basic_auth_password_attribute__iexact?': type('string'),
      'basic_auth_user_attribute__iexact?': type('string'),
      'certificate__kp_uuid__iexact?': type('string.uuid'),
      'certificate__name__iexact?': type('string'),
      'cookie_domain__iexact?': type('string'),
      'external_host__iexact?': type('string'),
      'internal_host__iexact?': type('string'),
      'internal_host_ssl_validation__iexact?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'mode__iexact?': type('string'),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'property_mappings__iexact?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'search?': type('string'),
      'skip_path_regex__iexact?': type('string'),
    }),
  )
  .output(PaginatedProxyProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersProxy = os
  .route({
    method: 'POST',
    path: '/providers/proxy/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
    successStatus: 201,
  })
  .input(ProxyProviderRequestSchema)
  .output(ProxyProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProxyId = os
  .route({
    method: 'GET',
    path: '/providers/proxy/{id}/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProxyProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersProxyId = os
  .route({
    method: 'PUT',
    path: '/providers/proxy/{id}/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      invalidation_flow: type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'internal_host?': type('string.url'),
      external_host: type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'internal_host_ssl_validation?': type('boolean').describe(
        'Validate SSL Certificates of upstream servers',
      ),
      'certificate?': type('string.uuid | null'),
      'skip_path_regex?': type('string').describe(
        'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      ),
      'basic_auth_enabled?': type('boolean').describe(
        'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      ),
      'basic_auth_password_attribute?': type('string').describe(
        'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      ),
      'basic_auth_user_attribute?': type('string').describe(
        "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      ),
      'mode?': ProxyModeSchema.describe(
        'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
      ),
      'intercept_header_auth?': type('boolean').describe(
        'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      ),
      'cookie_domain?': type('string'),
      'jwt_federation_sources?': type('string.uuid[]'),
      'jwt_federation_providers?': type('number.integer[]'),
      'access_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
    }),
  )
  .output(ProxyProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersProxyId = os
  .route({
    method: 'DELETE',
    path: '/providers/proxy/{id}/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersProxyId = os
  .route({
    method: 'PATCH',
    path: '/providers/proxy/{id}/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'invalidation_flow?': type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'internal_host?': type('string.url'),
      'external_host?': type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'internal_host_ssl_validation?': type('boolean').describe(
        'Validate SSL Certificates of upstream servers',
      ),
      'certificate?': type('string.uuid | null'),
      'skip_path_regex?': type('string').describe(
        'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      ),
      'basic_auth_enabled?': type('boolean').describe(
        'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      ),
      'basic_auth_password_attribute?': type('string').describe(
        'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      ),
      'basic_auth_user_attribute?': type('string').describe(
        "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      ),
      'mode?': ProxyModeSchema.describe(
        'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
      ),
      'intercept_header_auth?': type('boolean').describe(
        'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      ),
      'cookie_domain?': type('string'),
      'jwt_federation_sources?': type('string.uuid[]'),
      'jwt_federation_providers?': type('number.integer[]'),
      'access_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'refresh_token_validity?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
    }),
  )
  .output(ProxyProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProxyIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/proxy/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRac = os
  .route({
    method: 'GET',
    path: '/providers/rac/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
  })
  .input(
    type({
      'application__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedRACProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersRac = os
  .route({
    method: 'POST',
    path: '/providers/rac/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
    successStatus: 201,
  })
  .input(RACProviderRequestSchema)
  .output(RACProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRacId = os
  .route({
    method: 'GET',
    path: '/providers/rac/{id}/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RACProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersRacId = os
  .route({
    method: 'PUT',
    path: '/providers/rac/{id}/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      'property_mappings?': type('string.uuid[]'),
      'settings?': type({ '[string]': 'unknown' }),
      'access_group?': type('string.uuid | null').describe(
        'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
      ),
      'maximum_connections?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      ),
      'auth_mode?': RACProviderAuthModeEnumSchema,
      'connection_expiry?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
        ),
      'delete_token_on_disconnect?': type('boolean').describe(
        'When set to true, connection tokens will be deleted upon disconnect.',
      ),
    }),
  )
  .output(RACProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersRacId = os
  .route({
    method: 'DELETE',
    path: '/providers/rac/{id}/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersRacId = os
  .route({
    method: 'PATCH',
    path: '/providers/rac/{id}/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'settings?': type({ '[string]': 'unknown' }),
      'access_group?': type('string.uuid | null').describe(
        'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
      ),
      'maximum_connections?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      ),
      'auth_mode?': RACProviderAuthModeEnumSchema,
      'connection_expiry?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
        ),
      'delete_token_on_disconnect?': type('boolean').describe(
        'When set to true, connection tokens will be deleted upon disconnect.',
      ),
    }),
  )
  .output(RACProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRacIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/rac/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRadius = os
  .route({
    method: 'GET',
    path: '/providers/radius/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    type({
      'application__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'authorization_flow__slug__iexact?': type('string'),
      'client_networks__iexact?': type('string'),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedRadiusProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersRadius = os
  .route({
    method: 'POST',
    path: '/providers/radius/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
    successStatus: 201,
  })
  .input(RadiusProviderRequestSchema)
  .output(RadiusProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRadiusId = os
  .route({
    method: 'GET',
    path: '/providers/radius/{id}/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RadiusProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersRadiusId = os
  .route({
    method: 'PUT',
    path: '/providers/radius/{id}/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      invalidation_flow: type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'client_networks?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
        ),
      'shared_secret?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Shared secret between clients and server to hash packets.'),
      'mfa_support?': type('boolean').describe(
        'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      ),
      'certificate?': type('string.uuid | null'),
    }),
  )
  .output(RadiusProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersRadiusId = os
  .route({
    method: 'DELETE',
    path: '/providers/radius/{id}/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersRadiusId = os
  .route({
    method: 'PATCH',
    path: '/providers/radius/{id}/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'invalidation_flow?': type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'client_networks?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
        ),
      'shared_secret?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Shared secret between clients and server to hash packets.'),
      'mfa_support?': type('boolean').describe(
        'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      ),
      'certificate?': type('string.uuid | null'),
    }),
  )
  .output(RadiusProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRadiusIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/radius/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSaml = os
  .route({
    method: 'GET',
    path: '/providers/saml/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
  })
  .input(
    type({
      'acs_url?': type('string'),
      'assertion_valid_not_before?': type('string'),
      'assertion_valid_not_on_or_after?': type('string'),
      'audience?': type('string'),
      'authentication_flow?': type('string.uuid'),
      'authn_context_class_ref_mapping?': type('string.uuid'),
      'authorization_flow?': type('string.uuid'),
      'backchannel_application?': type('string.uuid'),
      'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      'default_relay_state?': type('string'),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
        'Block cipher used to encrypt the assertion.\n\n',
      ),
      'encryption_kp?': type('string.uuid'),
      'ignore_force_authn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'invalidation_flow?': type('string.uuid'),
      'is_backchannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'issuer_override?': type('string'),
      'jwt_federation_providers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'logout_method?': SAMLLogoutMethodsSchema.describe(
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
      ),
      'name?': type('string'),
      'name_id_mapping?': type('string.uuid'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'property_mappings?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'search?': type('string'),
      'session_valid_not_on_or_after?': type('string'),
      'sign_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sign_logout_request?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sign_logout_response?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'sign_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signing_kp?': type('string.uuid'),
      'sls_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the logout response back to the Service Provider.\n\n',
      ),
      'sls_url?': type('string'),
      'sp_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the response back to the Service Provider.\n\n',
      ),
      'verification_kp?': type('string.uuid'),
    }),
  )
  .output(PaginatedSAMLProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersSaml = os
  .route({
    method: 'POST',
    path: '/providers/saml/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
    successStatus: 201,
  })
  .input(SAMLProviderRequestSchema)
  .output(SAMLProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSamlId = os
  .route({
    method: 'GET',
    path: '/providers/saml/{id}/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SAMLProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersSamlId = os
  .route({
    method: 'PUT',
    path: '/providers/saml/{id}/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      invalidation_flow: type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      acs_url: type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'sls_url?': type('string.url').describe(
        'Single Logout Service URL where the logout response should be sent.',
      ),
      'audience?': type('string').describe(
        'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      ),
      'issuer_override?': type('string').describe(
        'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      ),
      'assertion_valid_not_before?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        ),
      'assertion_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'session_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'name_id_mapping?': type('string.uuid | null').describe(
        'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      ),
      'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
        'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      ),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signing_kp?': type('string.uuid | null').describe(
        'Keypair used to sign outgoing Responses going to the Service Provider.',
      ),
      'verification_kp?': type('string.uuid | null').describe(
        "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      ),
      'encryption_kp?': type('string.uuid | null').describe(
        'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      ),
      'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
        'Block cipher used to encrypt the assertion.',
      ),
      'sign_assertion?': type('boolean'),
      'sign_response?': type('boolean'),
      'sign_logout_request?': type('boolean'),
      'sign_logout_response?': type('boolean'),
      'ignore_force_authn?': type('boolean').describe(
        'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      ),
      'sp_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the response back to the Service Provider.',
      ),
      'sls_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the logout response back to the Service Provider.',
      ),
      'logout_method?': SAMLLogoutMethodsSchema.describe(
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
      ),
      'default_relay_state?': type('string').describe(
        'Default relay_state value for IDP-initiated logins',
      ),
      'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      'jwt_federation_providers?': type('number.integer[]').describe(
        'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      ),
    }),
  )
  .output(SAMLProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersSamlId = os
  .route({
    method: 'DELETE',
    path: '/providers/saml/{id}/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersSamlId = os
  .route({
    method: 'PATCH',
    path: '/providers/saml/{id}/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'invalidation_flow?': type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'acs_url?': type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'sls_url?': type('string.url').describe(
        'Single Logout Service URL where the logout response should be sent.',
      ),
      'audience?': type('string').describe(
        'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      ),
      'issuer_override?': type('string').describe(
        'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      ),
      'assertion_valid_not_before?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        ),
      'assertion_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'session_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'name_id_mapping?': type('string.uuid | null').describe(
        'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      ),
      'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
        'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      ),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signing_kp?': type('string.uuid | null').describe(
        'Keypair used to sign outgoing Responses going to the Service Provider.',
      ),
      'verification_kp?': type('string.uuid | null').describe(
        "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      ),
      'encryption_kp?': type('string.uuid | null').describe(
        'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      ),
      'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
        'Block cipher used to encrypt the assertion.',
      ),
      'sign_assertion?': type('boolean'),
      'sign_response?': type('boolean'),
      'sign_logout_request?': type('boolean'),
      'sign_logout_response?': type('boolean'),
      'ignore_force_authn?': type('boolean').describe(
        'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      ),
      'sp_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the response back to the Service Provider.',
      ),
      'sls_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the logout response back to the Service Provider.',
      ),
      'logout_method?': SAMLLogoutMethodsSchema.describe(
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
      ),
      'default_relay_state?': type('string').describe(
        'Default relay_state value for IDP-initiated logins',
      ),
      'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      'jwt_federation_providers?': type('number.integer[]').describe(
        'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      ),
    }),
  )
  .output(SAMLProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSamlIdMetadata = os
  .route({
    method: 'GET',
    path: '/providers/saml/{id}/metadata/',
    tags: ['providers'],
    description: 'Return metadata as XML string',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force_binding?': ForceBindingEnumSchema.describe(
        'Optionally force the metadata to only include one binding.',
      ),
    }),
  )
  .output(SAMLMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSamlIdPreviewUser = os
  .route({
    method: 'GET',
    path: '/providers/saml/{id}/preview_user/',
    tags: ['providers'],
    description: 'Preview user data for provider',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PropertyMappingPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSamlIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/saml/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersSamlImportMetadata = os
  .route({
    method: 'POST',
    path: '/providers/saml/import_metadata/',
    tags: ['providers'],
    description: 'Create provider from SAML Metadata',
    successStatus: 201,
  })
  .output(SAMLProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScim = os
  .route({
    method: 'GET',
    path: '/providers/scim/',
    tags: ['providers'],
    description: 'SCIMProvider Viewset',
  })
  .input(
    type({
      'exclude_users_service_account?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'group_filters?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'url?': type('string'),
    }),
  )
  .output(PaginatedSCIMProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersScim = os
  .route({
    method: 'POST',
    path: '/providers/scim/',
    tags: ['providers'],
    description: 'SCIMProvider Viewset',
    successStatus: 201,
  })
  .input(SCIMProviderRequestSchema)
  .output(SCIMProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimId = os
  .route({
    method: 'GET',
    path: '/providers/scim/{id}/',
    tags: ['providers'],
    description: 'SCIMProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SCIMProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersScimId = os
  .route({
    method: 'PUT',
    path: '/providers/scim/{id}/',
    tags: ['providers'],
    description: 'SCIMProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'property_mappings?': type('string.uuid[]'),
      'property_mappings_group?': type('string.uuid[]').describe(
        'Property mappings used for group creation/updating.',
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Base URL to SCIM requests, usually ends in /v2'),
      'verify_certificates?': type('boolean'),
      'token?': type('string').describe('Authentication token'),
      'auth_mode?': SCIMAuthenticationModeEnumSchema,
      'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
      'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
      'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
      'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
        'Additional OAuth parameters, such as grant_type',
      ),
      'compatibility_mode?': CompatibilityModeEnumSchema.describe(
        'Alter authentik behavior for vendor-specific SCIM implementations.',
      ),
      'service_provider_config_cache_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.'),
      'exclude_users_service_account?': type('boolean'),
      'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'Controls the number of objects synced in a single task',
      ),
      'sync_page_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Timeout for synchronization of a single page'),
      'discovery_enabled?': type('boolean').describe(
        'When enabled, authentik will attempt to discover existing resources in the remote system.',
      ),
      'group_filters?': type('string.uuid[]').describe(
        'Group filters used to define sync-scope for groups.',
      ),
      'dry_run?': type('boolean').describe(
        'When enabled, provider will not modify or create objects in the remote system.',
      ),
    }),
  )
  .output(SCIMProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersScimId = os
  .route({
    method: 'DELETE',
    path: '/providers/scim/{id}/',
    tags: ['providers'],
    description: 'SCIMProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersScimId = os
  .route({
    method: 'PATCH',
    path: '/providers/scim/{id}/',
    tags: ['providers'],
    description: 'SCIMProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'property_mappings?': type('string.uuid[]'),
      'property_mappings_group?': type('string.uuid[]').describe(
        'Property mappings used for group creation/updating.',
      ),
      'url?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Base URL to SCIM requests, usually ends in /v2'),
      'verify_certificates?': type('boolean'),
      'token?': type('string').describe('Authentication token'),
      'auth_mode?': SCIMAuthenticationModeEnumSchema,
      'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
      'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
      'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
      'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
        'Additional OAuth parameters, such as grant_type',
      ),
      'compatibility_mode?': CompatibilityModeEnumSchema.describe(
        'Alter authentik behavior for vendor-specific SCIM implementations.',
      ),
      'service_provider_config_cache_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.'),
      'exclude_users_service_account?': type('boolean'),
      'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'Controls the number of objects synced in a single task',
      ),
      'sync_page_timeout?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Timeout for synchronization of a single page'),
      'discovery_enabled?': type('boolean').describe(
        'When enabled, authentik will attempt to discover existing resources in the remote system.',
      ),
      'group_filters?': type('string.uuid[]').describe(
        'Group filters used to define sync-scope for groups.',
      ),
      'dry_run?': type('boolean').describe(
        'When enabled, provider will not modify or create objects in the remote system.',
      ),
    }),
  )
  .output(SCIMProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersScimIdSyncObject = os
  .route({
    method: 'POST',
    path: '/providers/scim/{id}/sync/object/',
    tags: ['providers'],
    description: 'Sync/Re-sync a single user/group object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'override_dry_run?': type('boolean'),
    }),
  )
  .output(SyncObjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimIdSyncStatus = os
  .route({
    method: 'GET',
    path: '/providers/scim/{id}/sync/status/',
    tags: ['providers'],
    description: "Get provider's sync status",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroups = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/',
    tags: ['providers'],
    description: 'SCIMProviderGroup Viewset',
  })
  .input(
    type({
      'group__group_uuid?': type('string.uuid'),
      'group__name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedSCIMProviderGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersScimGroups = os
  .route({
    method: 'POST',
    path: '/providers/scim_groups/',
    tags: ['providers'],
    description: 'SCIMProviderGroup Viewset',
    successStatus: 201,
  })
  .input(SCIMProviderGroupRequestSchema)
  .output(SCIMProviderGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroupsId = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/{id}/',
    tags: ['providers'],
    description: 'SCIMProviderGroup Viewset',
  })
  .input(type({ id: type('string.uuid') }))
  .output(SCIMProviderGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersScimGroupsId = os
  .route({
    method: 'DELETE',
    path: '/providers/scim_groups/{id}/',
    tags: ['providers'],
    description: 'SCIMProviderGroup Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsers = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/',
    tags: ['providers'],
    description: 'SCIMProviderUser Viewset',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'user__username?': type('string'),
    }),
  )
  .output(PaginatedSCIMProviderUserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersScimUsers = os
  .route({
    method: 'POST',
    path: '/providers/scim_users/',
    tags: ['providers'],
    description: 'SCIMProviderUser Viewset',
    successStatus: 201,
  })
  .input(SCIMProviderUserRequestSchema)
  .output(SCIMProviderUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsersId = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/{id}/',
    tags: ['providers'],
    description: 'SCIMProviderUser Viewset',
  })
  .input(type({ id: type('string.uuid') }))
  .output(SCIMProviderUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersScimUsersId = os
  .route({
    method: 'DELETE',
    path: '/providers/scim_users/{id}/',
    tags: ['providers'],
    description: 'SCIMProviderUser Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSsf = os
  .route({
    method: 'GET',
    path: '/providers/ssf/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
  })
  .input(
    type({
      'application__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedSSFProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersSsf = os
  .route({
    method: 'POST',
    path: '/providers/ssf/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
    successStatus: 201,
  })
  .input(SSFProviderRequestSchema)
  .output(SSFProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSsfId = os
  .route({
    method: 'GET',
    path: '/providers/ssf/{id}/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SSFProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersSsfId = os
  .route({
    method: 'PUT',
    path: '/providers/ssf/{id}/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
      'oidc_auth_providers?': type('number.integer[]'),
      'event_retention?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'push_verify_certificates?': type('boolean'),
    }),
  )
  .output(SSFProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersSsfId = os
  .route({
    method: 'DELETE',
    path: '/providers/ssf/{id}/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersSsfId = os
  .route({
    method: 'PATCH',
    path: '/providers/ssf/{id}/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'signing_key?': type('string.uuid').describe('Key used to sign the SSF Events.'),
      'oidc_auth_providers?': type('number.integer[]'),
      'event_retention?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'push_verify_certificates?': type('boolean'),
    }),
  )
  .output(SSFProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSsfIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/ssf/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfed = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
  })
  .input(
    type({
      'acs_url?': type('string'),
      'assertion_valid_not_before?': type('string'),
      'assertion_valid_not_on_or_after?': type('string'),
      'audience?': type('string'),
      'authentication_flow?': type('string.uuid'),
      'authn_context_class_ref_mapping?': type('string.uuid'),
      'authorization_flow?': type('string.uuid'),
      'backchannel_application?': type('string.uuid'),
      'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      'default_relay_state?': type('string'),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
        'Block cipher used to encrypt the assertion.\n\n',
      ),
      'encryption_kp?': type('string.uuid'),
      'ignore_force_authn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'invalidation_flow?': type('string.uuid'),
      'is_backchannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'issuer_override?': type('string'),
      'jwt_federation_providers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'logout_method?': SAMLLogoutMethodsSchema.describe(
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
      ),
      'name?': type('string'),
      'name_id_mapping?': type('string.uuid'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'property_mappings?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'saml_version?': WSFedSAMLVersionEnumSchema.describe(
        'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
      ),
      'search?': type('string'),
      'session_valid_not_on_or_after?': type('string'),
      'sign_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sign_logout_request?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sign_logout_response?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'sign_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signing_kp?': type('string.uuid'),
      'sls_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the logout response back to the Service Provider.\n\n',
      ),
      'sls_url?': type('string'),
      'sp_binding?': SAMLBindingsEnumSchema.describe(
        'This determines how authentik sends the response back to the Service Provider.\n\n',
      ),
      'verification_kp?': type('string.uuid'),
    }),
  )
  .output(PaginatedWSFederationProviderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersWsfed = os
  .route({
    method: 'POST',
    path: '/providers/wsfed/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
    successStatus: 201,
  })
  .input(WSFederationProviderRequestSchema)
  .output(WSFederationProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfedId = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/{id}/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WSFederationProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProvidersWsfedId = os
  .route({
    method: 'PUT',
    path: '/providers/wsfed/{id}/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
      invalidation_flow: type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      reply_url: type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      wtrealm: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'assertion_valid_not_before?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        ),
      'assertion_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'session_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'name_id_mapping?': type('string.uuid | null').describe(
        'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      ),
      'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
        'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      ),
      'saml_version?': WSFedSAMLVersionEnumSchema.describe(
        'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
      ),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signing_kp?': type('string.uuid | null').describe(
        'Keypair used to sign outgoing Responses going to the Service Provider.',
      ),
      'encryption_kp?': type('string.uuid | null').describe(
        'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      ),
      'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
        'Block cipher used to encrypt the assertion.',
      ),
      'sign_assertion?': type('boolean'),
      'sign_logout_request?': type('boolean'),
      'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
    }),
  )
  .output(WSFederationProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersWsfedId = os
  .route({
    method: 'DELETE',
    path: '/providers/wsfed/{id}/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersWsfedId = os
  .route({
    method: 'PATCH',
    path: '/providers/wsfed/{id}/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      ),
      'authorization_flow?': type('string.uuid').describe(
        'Flow used when authorizing this provider.',
      ),
      'invalidation_flow?': type('string.uuid').describe(
        'Flow used ending the session from a provider.',
      ),
      'property_mappings?': type('string.uuid[]'),
      'reply_url?': type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'wtrealm?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'assertion_valid_not_before?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        ),
      'assertion_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'session_valid_not_on_or_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        ),
      'name_id_mapping?': type('string.uuid | null').describe(
        'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      ),
      'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
        'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      ),
      'saml_version?': WSFedSAMLVersionEnumSchema.describe(
        'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
      ),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signing_kp?': type('string.uuid | null').describe(
        'Keypair used to sign outgoing Responses going to the Service Provider.',
      ),
      'encryption_kp?': type('string.uuid | null').describe(
        'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      ),
      'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
        'Block cipher used to encrypt the assertion.',
      ),
      'sign_assertion?': type('boolean'),
      'sign_logout_request?': type('boolean'),
      'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
    }),
  )
  .output(WSFederationProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfedIdMetadata = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/{id}/metadata/',
    tags: ['providers'],
    description: 'Return metadata as XML string',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force_binding?': ForceBindingEnumSchema.describe(
        'Optionally force the metadata to only include one binding.',
      ),
    }),
  )
  .output(SAMLMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfedIdPreviewUser = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/{id}/preview_user/',
    tags: ['providers'],
    description: 'Preview user data for provider',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PropertyMappingPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfedIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
