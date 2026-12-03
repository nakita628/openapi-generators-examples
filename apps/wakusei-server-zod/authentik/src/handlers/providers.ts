import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      application__isnull: z.stringbool().exactOptional(),
      backchannel: z.stringbool().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersAllTypes = os
  .route({
    method: 'GET',
    path: '/providers/all/types/',
    tags: ['providers'],
    description: 'Get all creatable types',
  })
  .output(z.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspace = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
  })
  .input(
    z.object({
      delegated_subject: z.string().exactOptional(),
      exclude_users_service_account: z.stringbool().exactOptional(),
      group_filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      property_mappings: z.array(z.uuid()).exactOptional(),
      property_mappings_group: z
        .array(z.uuid())
        .meta({ description: 'Property mappings used for group creation/updating.' })
        .exactOptional(),
      delegated_subject: z.email().min(1).max(254),
      credentials: z.record(z.string(), z.any()),
      scopes: z.string().min(1).exactOptional(),
      exclude_users_service_account: z.boolean().exactOptional(),
      group_filters: z
        .array(z.uuid())
        .meta({ description: 'Group filters used to define sync-scope for groups.' })
        .exactOptional(),
      user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      default_group_email_domain: z.string().min(1),
      sync_page_size: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: 'Controls the number of objects synced in a single task' })
        .exactOptional(),
      sync_page_timeout: z
        .string()
        .min(1)
        .meta({ description: 'Timeout for synchronization of a single page' })
        .exactOptional(),
      dry_run: z
        .boolean()
        .meta({
          description:
            'When enabled, provider will not modify or create objects in the remote system.',
        })
        .exactOptional(),
      discovery_enabled: z
        .boolean()
        .meta({
          description:
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      property_mappings_group: z
        .array(z.uuid())
        .meta({ description: 'Property mappings used for group creation/updating.' })
        .exactOptional(),
      delegated_subject: z.email().min(1).max(254).exactOptional(),
      credentials: z.record(z.string(), z.any()).exactOptional(),
      scopes: z.string().min(1).exactOptional(),
      exclude_users_service_account: z.boolean().exactOptional(),
      group_filters: z
        .array(z.uuid())
        .meta({ description: 'Group filters used to define sync-scope for groups.' })
        .exactOptional(),
      user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      default_group_email_domain: z.string().min(1).exactOptional(),
      sync_page_size: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: 'Controls the number of objects synced in a single task' })
        .exactOptional(),
      sync_page_timeout: z
        .string()
        .min(1)
        .meta({ description: 'Timeout for synchronization of a single page' })
        .exactOptional(),
      dry_run: z
        .boolean()
        .meta({
          description:
            'When enabled, provider will not modify or create objects in the remote system.',
        })
        .exactOptional(),
      discovery_enabled: z
        .boolean()
        .meta({
          description:
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: z.string().min(1),
      override_dry_run: z.boolean().default(false).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroups = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderGroup Viewset',
  })
  .input(
    z.object({
      group__group_uuid: z.uuid().exactOptional(),
      group__name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsers = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderUser Viewset',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      user__username: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersLdap = os
  .route({
    method: 'GET',
    path: '/providers/ldap/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    z.object({
      application__isnull: z.stringbool().exactOptional(),
      authorization_flow__slug__iexact: z.string().exactOptional(),
      base_dn__iexact: z.string().exactOptional(),
      certificate__kp_uuid__iexact: z.uuid().exactOptional(),
      certificate__name__iexact: z.string().exactOptional(),
      gid_start_number__iexact: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name__iexact: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      tls_server_name__iexact: z.string().exactOptional(),
      uid_start_number__iexact: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      base_dn: z
        .string()
        .min(1)
        .meta({ description: 'DN under which objects are accessible.' })
        .exactOptional(),
      certificate: z.uuid().nullable().exactOptional(),
      tls_server_name: z.string().exactOptional(),
      uid_start_number: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
        })
        .exactOptional(),
      gid_start_number: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
        })
        .exactOptional(),
      search_mode: LDAPAPIAccessModeSchema.exactOptional(),
      bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
      mfa_support: z
        .boolean()
        .meta({
          description:
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      base_dn: z
        .string()
        .min(1)
        .meta({ description: 'DN under which objects are accessible.' })
        .exactOptional(),
      certificate: z.uuid().nullable().exactOptional(),
      tls_server_name: z.string().exactOptional(),
      uid_start_number: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
        })
        .exactOptional(),
      gid_start_number: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
        })
        .exactOptional(),
      search_mode: LDAPAPIAccessModeSchema.exactOptional(),
      bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
      mfa_support: z
        .boolean()
        .meta({
          description:
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntra = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
  })
  .input(
    z.object({
      exclude_users_service_account: z.stringbool().exactOptional(),
      group_filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      property_mappings: z.array(z.uuid()).exactOptional(),
      property_mappings_group: z
        .array(z.uuid())
        .meta({ description: 'Property mappings used for group creation/updating.' })
        .exactOptional(),
      client_id: z.string().min(1),
      client_secret: z.string().min(1).meta({ writeOnly: true }),
      tenant_id: z.string().min(1),
      exclude_users_service_account: z.boolean().exactOptional(),
      group_filters: z
        .array(z.uuid())
        .meta({ description: 'Group filters used to define sync-scope for groups.' })
        .exactOptional(),
      user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      sync_page_size: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: 'Controls the number of objects synced in a single task' })
        .exactOptional(),
      discovery_enabled: z
        .boolean()
        .meta({
          description:
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
        })
        .exactOptional(),
      sync_page_timeout: z
        .string()
        .min(1)
        .meta({ description: 'Timeout for synchronization of a single page' })
        .exactOptional(),
      dry_run: z
        .boolean()
        .meta({
          description:
            'When enabled, provider will not modify or create objects in the remote system.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      property_mappings_group: z
        .array(z.uuid())
        .meta({ description: 'Property mappings used for group creation/updating.' })
        .exactOptional(),
      client_id: z.string().min(1).exactOptional(),
      client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
      tenant_id: z.string().min(1).exactOptional(),
      exclude_users_service_account: z.boolean().exactOptional(),
      group_filters: z
        .array(z.uuid())
        .meta({ description: 'Group filters used to define sync-scope for groups.' })
        .exactOptional(),
      user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
      sync_page_size: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: 'Controls the number of objects synced in a single task' })
        .exactOptional(),
      discovery_enabled: z
        .boolean()
        .meta({
          description:
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
        })
        .exactOptional(),
      sync_page_timeout: z
        .string()
        .min(1)
        .meta({ description: 'Timeout for synchronization of a single page' })
        .exactOptional(),
      dry_run: z
        .boolean()
        .meta({
          description:
            'When enabled, provider will not modify or create objects in the remote system.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: z.string().min(1),
      override_dry_run: z.boolean().default(false).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroups = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderGroup Viewset',
  })
  .input(
    z.object({
      group__group_uuid: z.uuid().exactOptional(),
      group__name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsers = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderUser Viewset',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      user__username: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2 = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
  })
  .input(
    z.object({
      access_code_validity: z.string().exactOptional(),
      access_token_validity: z.string().exactOptional(),
      application: z.uuid().exactOptional(),
      authorization_flow: z.uuid().exactOptional(),
      client_id: z.string().exactOptional(),
      client_type: ClientTypeEnumSchema.meta({
        description:
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
      }).exactOptional(),
      include_claims_in_id_token: z.stringbool().exactOptional(),
      issuer_mode: IssuerModeEnumSchema.meta({
        description: 'Configure how the issuer field of the ID Token should be filled.\n\n',
      }).exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      property_mappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      refresh_token_validity: z.string().exactOptional(),
      search: z.string().exactOptional(),
      signing_key: z.uuid().exactOptional(),
      sub_mode: SubModeEnumSchema.meta({
        description:
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
      }).exactOptional(),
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
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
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
    z.object({
      pbm_uuid: z.uuid(),
      provider: z.int(),
      default_application_group: z
        .string()
        .meta({ description: 'Group to assign to automatically created applications.' })
        .exactOptional(),
      override_authorization_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
        .exactOptional(),
      override_invalidation_flow: z.uuid().nullable().exactOptional(),
      override_property_mappings: z
        .array(z.uuid())
        .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
        .exactOptional(),
      access_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      allowed_grant_types: z
        .array(GrantTypeEnumSchema)
        .meta({ description: 'If empty, all grant types are allowed.' })
        .exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersOauth2DcrPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/providers/oauth2-dcr/{pbm_uuid}/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
  })
  .input(
    z.object({
      pbm_uuid: z.uuid(),
      provider: z.int().exactOptional(),
      default_application_group: z
        .string()
        .meta({ description: 'Group to assign to automatically created applications.' })
        .exactOptional(),
      override_authorization_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
        .exactOptional(),
      override_invalidation_flow: z.uuid().nullable().exactOptional(),
      override_property_mappings: z
        .array(z.uuid())
        .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
        .exactOptional(),
      access_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      allowed_grant_types: z
        .array(GrantTypeEnumSchema)
        .meta({ description: 'If empty, all grant types are allowed.' })
        .exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      client_type: ClientTypeEnumSchema.meta({
        description:
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
      }).exactOptional(),
      grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
      client_id: z.string().min(1).max(255).exactOptional(),
      client_secret: z.string().max(255).exactOptional(),
      access_code_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      access_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_threshold: z
        .string()
        .min(1)
        .meta({
          description:
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      include_claims_in_id_token: z
        .boolean()
        .meta({
          description:
            "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
        })
        .exactOptional(),
      signing_key: z
        .uuid()
        .nullable()
        .meta({ description: 'Key used to sign the tokens.' })
        .exactOptional(),
      encryption_key: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        })
        .exactOptional(),
      redirect_uris: z.array(RedirectURIRequestSchema),
      logout_uri: z.url().exactOptional(),
      logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
        description:
          'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
      }).exactOptional(),
      sub_mode: SubModeEnumSchema.meta({
        description:
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
      }).exactOptional(),
      issuer_mode: IssuerModeEnumSchema.meta({
        description: 'Configure how the issuer field of the ID Token should be filled.',
      }).exactOptional(),
      jwt_federation_sources: z.array(z.uuid()).exactOptional(),
      jwt_federation_providers: z.array(z.int()).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      client_type: ClientTypeEnumSchema.meta({
        description:
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
      }).exactOptional(),
      grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
      client_id: z.string().min(1).max(255).exactOptional(),
      client_secret: z.string().max(255).exactOptional(),
      access_code_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      access_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_threshold: z
        .string()
        .min(1)
        .meta({
          description:
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      include_claims_in_id_token: z
        .boolean()
        .meta({
          description:
            "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
        })
        .exactOptional(),
      signing_key: z
        .uuid()
        .nullable()
        .meta({ description: 'Key used to sign the tokens.' })
        .exactOptional(),
      encryption_key: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        })
        .exactOptional(),
      redirect_uris: z.array(RedirectURIRequestSchema).exactOptional(),
      logout_uri: z.url().exactOptional(),
      logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
        description:
          'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
      }).exactOptional(),
      sub_mode: SubModeEnumSchema.meta({
        description:
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
      }).exactOptional(),
      issuer_mode: IssuerModeEnumSchema.meta({
        description: 'Configure how the issuer field of the ID Token should be filled.',
      }).exactOptional(),
      jwt_federation_sources: z.array(z.uuid()).exactOptional(),
      jwt_federation_providers: z.array(z.int()).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProxy = os
  .route({
    method: 'GET',
    path: '/providers/proxy/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    z.object({
      application__isnull: z.stringbool().exactOptional(),
      authorization_flow__slug__iexact: z.string().exactOptional(),
      basic_auth_enabled__iexact: z.stringbool().exactOptional(),
      basic_auth_password_attribute__iexact: z.string().exactOptional(),
      basic_auth_user_attribute__iexact: z.string().exactOptional(),
      certificate__kp_uuid__iexact: z.uuid().exactOptional(),
      certificate__name__iexact: z.string().exactOptional(),
      cookie_domain__iexact: z.string().exactOptional(),
      external_host__iexact: z.string().exactOptional(),
      internal_host__iexact: z.string().exactOptional(),
      internal_host_ssl_validation__iexact: z.stringbool().exactOptional(),
      mode__iexact: z.string().exactOptional(),
      name__iexact: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      property_mappings__iexact: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      skip_path_regex__iexact: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      internal_host: z.url().exactOptional(),
      external_host: z.url().min(1),
      internal_host_ssl_validation: z
        .boolean()
        .meta({ description: 'Validate SSL Certificates of upstream servers' })
        .exactOptional(),
      certificate: z.uuid().nullable().exactOptional(),
      skip_path_regex: z
        .string()
        .meta({
          description:
            'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
        })
        .exactOptional(),
      basic_auth_enabled: z
        .boolean()
        .meta({
          description:
            'Set a custom HTTP-Basic Authentication header based on values from authentik.',
        })
        .exactOptional(),
      basic_auth_password_attribute: z
        .string()
        .meta({
          description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
        })
        .exactOptional(),
      basic_auth_user_attribute: z
        .string()
        .meta({
          description:
            "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
        })
        .exactOptional(),
      mode: ProxyModeSchema.meta({
        description:
          'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
      }).exactOptional(),
      intercept_header_auth: z
        .boolean()
        .meta({
          description:
            'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
        })
        .exactOptional(),
      cookie_domain: z.string().exactOptional(),
      jwt_federation_sources: z.array(z.uuid()).exactOptional(),
      jwt_federation_providers: z.array(z.int()).exactOptional(),
      access_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      internal_host: z.url().exactOptional(),
      external_host: z.url().min(1).exactOptional(),
      internal_host_ssl_validation: z
        .boolean()
        .meta({ description: 'Validate SSL Certificates of upstream servers' })
        .exactOptional(),
      certificate: z.uuid().nullable().exactOptional(),
      skip_path_regex: z
        .string()
        .meta({
          description:
            'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
        })
        .exactOptional(),
      basic_auth_enabled: z
        .boolean()
        .meta({
          description:
            'Set a custom HTTP-Basic Authentication header based on values from authentik.',
        })
        .exactOptional(),
      basic_auth_password_attribute: z
        .string()
        .meta({
          description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
        })
        .exactOptional(),
      basic_auth_user_attribute: z
        .string()
        .meta({
          description:
            "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
        })
        .exactOptional(),
      mode: ProxyModeSchema.meta({
        description:
          'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
      }).exactOptional(),
      intercept_header_auth: z
        .boolean()
        .meta({
          description:
            'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
        })
        .exactOptional(),
      cookie_domain: z.string().exactOptional(),
      jwt_federation_sources: z.array(z.uuid()).exactOptional(),
      jwt_federation_providers: z.array(z.int()).exactOptional(),
      access_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      refresh_token_validity: z
        .string()
        .min(1)
        .meta({
          description:
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRac = os
  .route({
    method: 'GET',
    path: '/providers/rac/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
  })
  .input(
    z.object({
      application__isnull: z.stringbool().exactOptional(),
      name__iexact: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      settings: z.record(z.string(), z.any()).exactOptional(),
      access_group: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        })
        .exactOptional(),
      maximum_connections: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
        })
        .exactOptional(),
      auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
      connection_expiry: z
        .string()
        .min(1)
        .meta({
          description:
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      delete_token_on_disconnect: z
        .boolean()
        .meta({
          description: 'When set to true, connection tokens will be deleted upon disconnect.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      settings: z.record(z.string(), z.any()).exactOptional(),
      access_group: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        })
        .exactOptional(),
      maximum_connections: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
        })
        .exactOptional(),
      auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
      connection_expiry: z
        .string()
        .min(1)
        .meta({
          description:
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      delete_token_on_disconnect: z
        .boolean()
        .meta({
          description: 'When set to true, connection tokens will be deleted upon disconnect.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRadius = os
  .route({
    method: 'GET',
    path: '/providers/radius/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    z.object({
      application__isnull: z.stringbool().exactOptional(),
      authorization_flow__slug__iexact: z.string().exactOptional(),
      client_networks__iexact: z.string().exactOptional(),
      name__iexact: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      client_networks: z
        .string()
        .min(1)
        .meta({
          description:
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
        })
        .exactOptional(),
      shared_secret: z
        .string()
        .min(1)
        .meta({ description: 'Shared secret between clients and server to hash packets.' })
        .exactOptional(),
      mfa_support: z
        .boolean()
        .meta({
          description:
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        })
        .exactOptional(),
      certificate: z.uuid().nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      client_networks: z
        .string()
        .min(1)
        .meta({
          description:
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
        })
        .exactOptional(),
      shared_secret: z
        .string()
        .min(1)
        .meta({ description: 'Shared secret between clients and server to hash packets.' })
        .exactOptional(),
      mfa_support: z
        .boolean()
        .meta({
          description:
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        })
        .exactOptional(),
      certificate: z.uuid().nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSaml = os
  .route({
    method: 'GET',
    path: '/providers/saml/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
  })
  .input(
    z.object({
      acs_url: z.string().exactOptional(),
      assertion_valid_not_before: z.string().exactOptional(),
      assertion_valid_not_on_or_after: z.string().exactOptional(),
      audience: z.string().exactOptional(),
      authentication_flow: z.uuid().exactOptional(),
      authn_context_class_ref_mapping: z.uuid().exactOptional(),
      authorization_flow: z.uuid().exactOptional(),
      backchannel_application: z.uuid().exactOptional(),
      default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
      default_relay_state: z.string().exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
        description: 'Block cipher used to encrypt the assertion.\n\n',
      }).exactOptional(),
      encryption_kp: z.uuid().exactOptional(),
      ignore_force_authn: z.stringbool().exactOptional(),
      invalidation_flow: z.uuid().exactOptional(),
      is_backchannel: z.stringbool().exactOptional(),
      issuer_override: z.string().exactOptional(),
      jwt_federation_providers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      logout_method: SAMLLogoutMethodsSchema.meta({
        description:
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
      }).exactOptional(),
      name: z.string().exactOptional(),
      name_id_mapping: z.uuid().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      property_mappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      session_valid_not_on_or_after: z.string().exactOptional(),
      sign_assertion: z.stringbool().exactOptional(),
      sign_logout_request: z.stringbool().exactOptional(),
      sign_logout_response: z.stringbool().exactOptional(),
      sign_response: z.stringbool().exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signing_kp: z.uuid().exactOptional(),
      sls_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the logout response back to the Service Provider.\n\n',
      }).exactOptional(),
      sls_url: z.string().exactOptional(),
      sp_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the response back to the Service Provider.\n\n',
      }).exactOptional(),
      verification_kp: z.uuid().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      acs_url: z.url().min(1),
      sls_url: z
        .url()
        .meta({
          description: 'Single Logout Service URL where the logout response should be sent.',
        })
        .exactOptional(),
      audience: z
        .string()
        .meta({
          description:
            'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
        })
        .exactOptional(),
      issuer_override: z
        .string()
        .meta({
          description:
            'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
        })
        .exactOptional(),
      assertion_valid_not_before: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        })
        .exactOptional(),
      assertion_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      session_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      name_id_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        })
        .exactOptional(),
      authn_context_class_ref_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        })
        .exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signing_kp: z
        .uuid()
        .nullable()
        .meta({
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        })
        .exactOptional(),
      verification_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        })
        .exactOptional(),
      encryption_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        })
        .exactOptional(),
      encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
        description: 'Block cipher used to encrypt the assertion.',
      }).exactOptional(),
      sign_assertion: z.boolean().exactOptional(),
      sign_response: z.boolean().exactOptional(),
      sign_logout_request: z.boolean().exactOptional(),
      sign_logout_response: z.boolean().exactOptional(),
      ignore_force_authn: z
        .boolean()
        .meta({
          description:
            'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
        })
        .exactOptional(),
      sp_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the response back to the Service Provider.',
      }).exactOptional(),
      sls_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the logout response back to the Service Provider.',
      }).exactOptional(),
      logout_method: SAMLLogoutMethodsSchema.meta({
        description:
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
      }).exactOptional(),
      default_relay_state: z
        .string()
        .meta({ description: 'Default relay_state value for IDP-initiated logins' })
        .exactOptional(),
      default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
      jwt_federation_providers: z
        .array(z.int())
        .meta({
          description:
            'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      acs_url: z.url().min(1).exactOptional(),
      sls_url: z
        .url()
        .meta({
          description: 'Single Logout Service URL where the logout response should be sent.',
        })
        .exactOptional(),
      audience: z
        .string()
        .meta({
          description:
            'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
        })
        .exactOptional(),
      issuer_override: z
        .string()
        .meta({
          description:
            'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
        })
        .exactOptional(),
      assertion_valid_not_before: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        })
        .exactOptional(),
      assertion_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      session_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      name_id_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        })
        .exactOptional(),
      authn_context_class_ref_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        })
        .exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signing_kp: z
        .uuid()
        .nullable()
        .meta({
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        })
        .exactOptional(),
      verification_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        })
        .exactOptional(),
      encryption_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        })
        .exactOptional(),
      encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
        description: 'Block cipher used to encrypt the assertion.',
      }).exactOptional(),
      sign_assertion: z.boolean().exactOptional(),
      sign_response: z.boolean().exactOptional(),
      sign_logout_request: z.boolean().exactOptional(),
      sign_logout_response: z.boolean().exactOptional(),
      ignore_force_authn: z
        .boolean()
        .meta({
          description:
            'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
        })
        .exactOptional(),
      sp_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the response back to the Service Provider.',
      }).exactOptional(),
      sls_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the logout response back to the Service Provider.',
      }).exactOptional(),
      logout_method: SAMLLogoutMethodsSchema.meta({
        description:
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
      }).exactOptional(),
      default_relay_state: z
        .string()
        .meta({ description: 'Default relay_state value for IDP-initiated logins' })
        .exactOptional(),
      default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
      jwt_federation_providers: z
        .array(z.int())
        .meta({
          description:
            'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      download: z.stringbool().exactOptional(),
      force_binding: ForceBindingEnumSchema.meta({
        description: 'Optionally force the metadata to only include one binding.',
      }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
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
    z.object({
      exclude_users_service_account: z.stringbool().exactOptional(),
      group_filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      url: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      property_mappings: z.array(z.uuid()).exactOptional(),
      property_mappings_group: z
        .array(z.uuid())
        .meta({ description: 'Property mappings used for group creation/updating.' })
        .exactOptional(),
      url: z
        .string()
        .min(1)
        .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
      verify_certificates: z.boolean().exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token', writeOnly: true })
        .exactOptional(),
      auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
      auth_basic_user: z
        .string()
        .meta({ description: 'Username used for Basic authentication' })
        .exactOptional(),
      auth_basic_password: z
        .string()
        .meta({ description: 'Password used for Basic authentication', writeOnly: true })
        .exactOptional(),
      auth_oauth: z
        .uuid()
        .nullable()
        .meta({ description: 'OAuth Source used for authentication' })
        .exactOptional(),
      auth_oauth_params: z
        .record(z.string(), z.any())
        .meta({ description: 'Additional OAuth parameters, such as grant_type' })
        .exactOptional(),
      compatibility_mode: CompatibilityModeEnumSchema.meta({
        description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
      }).exactOptional(),
      service_provider_config_cache_timeout: z
        .string()
        .min(1)
        .meta({
          description:
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
        })
        .exactOptional(),
      exclude_users_service_account: z.boolean().exactOptional(),
      sync_page_size: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: 'Controls the number of objects synced in a single task' })
        .exactOptional(),
      sync_page_timeout: z
        .string()
        .min(1)
        .meta({ description: 'Timeout for synchronization of a single page' })
        .exactOptional(),
      discovery_enabled: z
        .boolean()
        .meta({
          description:
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
        })
        .exactOptional(),
      group_filters: z
        .array(z.uuid())
        .meta({ description: 'Group filters used to define sync-scope for groups.' })
        .exactOptional(),
      dry_run: z
        .boolean()
        .meta({
          description:
            'When enabled, provider will not modify or create objects in the remote system.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      property_mappings_group: z
        .array(z.uuid())
        .meta({ description: 'Property mappings used for group creation/updating.' })
        .exactOptional(),
      url: z
        .string()
        .min(1)
        .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' })
        .exactOptional(),
      verify_certificates: z.boolean().exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token', writeOnly: true })
        .exactOptional(),
      auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
      auth_basic_user: z
        .string()
        .meta({ description: 'Username used for Basic authentication' })
        .exactOptional(),
      auth_basic_password: z
        .string()
        .meta({ description: 'Password used for Basic authentication', writeOnly: true })
        .exactOptional(),
      auth_oauth: z
        .uuid()
        .nullable()
        .meta({ description: 'OAuth Source used for authentication' })
        .exactOptional(),
      auth_oauth_params: z
        .record(z.string(), z.any())
        .meta({ description: 'Additional OAuth parameters, such as grant_type' })
        .exactOptional(),
      compatibility_mode: CompatibilityModeEnumSchema.meta({
        description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
      }).exactOptional(),
      service_provider_config_cache_timeout: z
        .string()
        .min(1)
        .meta({
          description:
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
        })
        .exactOptional(),
      exclude_users_service_account: z.boolean().exactOptional(),
      sync_page_size: z
        .int()
        .min(1)
        .max(2147483647)
        .meta({ description: 'Controls the number of objects synced in a single task' })
        .exactOptional(),
      sync_page_timeout: z
        .string()
        .min(1)
        .meta({ description: 'Timeout for synchronization of a single page' })
        .exactOptional(),
      discovery_enabled: z
        .boolean()
        .meta({
          description:
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
        })
        .exactOptional(),
      group_filters: z
        .array(z.uuid())
        .meta({ description: 'Group filters used to define sync-scope for groups.' })
        .exactOptional(),
      dry_run: z
        .boolean()
        .meta({
          description:
            'When enabled, provider will not modify or create objects in the remote system.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: z.string().min(1),
      override_dry_run: z.boolean().default(false).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroups = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/',
    tags: ['providers'],
    description: 'SCIMProviderGroup Viewset',
  })
  .input(
    z.object({
      group__group_uuid: z.uuid().exactOptional(),
      group__name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsers = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/',
    tags: ['providers'],
    description: 'SCIMProviderUser Viewset',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      user__username: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSsf = os
  .route({
    method: 'GET',
    path: '/providers/ssf/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
  })
  .input(
    z.object({
      application__isnull: z.stringbool().exactOptional(),
      name__iexact: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      signing_key: z.uuid().meta({ description: 'Key used to sign the SSF Events.' }),
      oidc_auth_providers: z.array(z.int()).exactOptional(),
      event_retention: z.string().min(1).exactOptional(),
      push_verify_certificates: z.boolean().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      signing_key: z
        .uuid()
        .meta({ description: 'Key used to sign the SSF Events.' })
        .exactOptional(),
      oidc_auth_providers: z.array(z.int()).exactOptional(),
      event_retention: z.string().min(1).exactOptional(),
      push_verify_certificates: z.boolean().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfed = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
  })
  .input(
    z.object({
      acs_url: z.string().exactOptional(),
      assertion_valid_not_before: z.string().exactOptional(),
      assertion_valid_not_on_or_after: z.string().exactOptional(),
      audience: z.string().exactOptional(),
      authentication_flow: z.uuid().exactOptional(),
      authn_context_class_ref_mapping: z.uuid().exactOptional(),
      authorization_flow: z.uuid().exactOptional(),
      backchannel_application: z.uuid().exactOptional(),
      default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
      default_relay_state: z.string().exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
        description: 'Block cipher used to encrypt the assertion.\n\n',
      }).exactOptional(),
      encryption_kp: z.uuid().exactOptional(),
      ignore_force_authn: z.stringbool().exactOptional(),
      invalidation_flow: z.uuid().exactOptional(),
      is_backchannel: z.stringbool().exactOptional(),
      issuer_override: z.string().exactOptional(),
      jwt_federation_providers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      logout_method: SAMLLogoutMethodsSchema.meta({
        description:
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
      }).exactOptional(),
      name: z.string().exactOptional(),
      name_id_mapping: z.uuid().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      property_mappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      saml_version: WSFedSAMLVersionEnumSchema.meta({
        description:
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
      }).exactOptional(),
      search: z.string().exactOptional(),
      session_valid_not_on_or_after: z.string().exactOptional(),
      sign_assertion: z.stringbool().exactOptional(),
      sign_logout_request: z.stringbool().exactOptional(),
      sign_logout_response: z.stringbool().exactOptional(),
      sign_response: z.stringbool().exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signing_kp: z.uuid().exactOptional(),
      sls_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the logout response back to the Service Provider.\n\n',
      }).exactOptional(),
      sls_url: z.string().exactOptional(),
      sp_binding: SAMLBindingsEnumSchema.meta({
        description:
          'This determines how authentik sends the response back to the Service Provider.\n\n',
      }).exactOptional(),
      verification_kp: z.uuid().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' }),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' }),
      property_mappings: z.array(z.uuid()).exactOptional(),
      reply_url: z.url().min(1),
      wtrealm: z.string().min(1),
      assertion_valid_not_before: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        })
        .exactOptional(),
      assertion_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      session_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      name_id_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        })
        .exactOptional(),
      authn_context_class_ref_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        })
        .exactOptional(),
      saml_version: WSFedSAMLVersionEnumSchema.meta({
        description:
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
      }).exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signing_kp: z
        .uuid()
        .nullable()
        .meta({
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        })
        .exactOptional(),
      encryption_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        })
        .exactOptional(),
      encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
        description: 'Block cipher used to encrypt the assertion.',
      }).exactOptional(),
      sign_assertion: z.boolean().exactOptional(),
      sign_logout_request: z.boolean().exactOptional(),
      default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        })
        .exactOptional(),
      authorization_flow: z
        .uuid()
        .meta({ description: 'Flow used when authorizing this provider.' })
        .exactOptional(),
      invalidation_flow: z
        .uuid()
        .meta({ description: 'Flow used ending the session from a provider.' })
        .exactOptional(),
      property_mappings: z.array(z.uuid()).exactOptional(),
      reply_url: z.url().min(1).exactOptional(),
      wtrealm: z.string().min(1).exactOptional(),
      assertion_valid_not_before: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
        })
        .exactOptional(),
      assertion_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      session_valid_not_on_or_after: z
        .string()
        .min(1)
        .meta({
          description:
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
      name_id_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        })
        .exactOptional(),
      authn_context_class_ref_mapping: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        })
        .exactOptional(),
      saml_version: WSFedSAMLVersionEnumSchema.meta({
        description:
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
      }).exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signing_kp: z
        .uuid()
        .nullable()
        .meta({
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        })
        .exactOptional(),
      encryption_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        })
        .exactOptional(),
      encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
        description: 'Block cipher used to encrypt the assertion.',
      }).exactOptional(),
      sign_assertion: z.boolean().exactOptional(),
      sign_logout_request: z.boolean().exactOptional(),
      default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      download: z.stringbool().exactOptional(),
      force_binding: ForceBindingEnumSchema.meta({
        description: 'Optionally force the metadata to only include one binding.',
      }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
