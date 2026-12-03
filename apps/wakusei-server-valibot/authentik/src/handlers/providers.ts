import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      application__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      backchannel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersAllTypes = os
  .route({
    method: 'GET',
    path: '/providers/all/types/',
    tags: ['providers'],
    description: 'Get all creatable types',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspace = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProvider Viewset',
  })
  .input(
    v.object({
      delegated_subject: v.optional(v.string()),
      exclude_users_service_account: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group_filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      property_mappings_group: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Property mappings used for group creation/updating.'),
        ),
      ),
      delegated_subject: v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
      credentials: v.record(v.string(), v.any()),
      scopes: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      exclude_users_service_account: v.optional(v.boolean()),
      group_filters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Group filters used to define sync-scope for groups.'),
        ),
      ),
      user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      default_group_email_domain: v.pipe(v.string(), v.minCodePoints(1)),
      sync_page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('Controls the number of objects synced in a single task'),
        ),
      ),
      sync_page_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timeout for synchronization of a single page'),
        ),
      ),
      dry_run: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, provider will not modify or create objects in the remote system.',
          ),
        ),
      ),
      discovery_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      property_mappings_group: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Property mappings used for group creation/updating.'),
        ),
      ),
      delegated_subject: v.optional(
        v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
      ),
      credentials: v.optional(v.record(v.string(), v.any())),
      scopes: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      exclude_users_service_account: v.optional(v.boolean()),
      group_filters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Group filters used to define sync-scope for groups.'),
        ),
      ),
      user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      default_group_email_domain: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      sync_page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('Controls the number of objects synced in a single task'),
        ),
      ),
      sync_page_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timeout for synchronization of a single page'),
        ),
      ),
      dry_run: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, provider will not modify or create objects in the remote system.',
          ),
        ),
      ),
      discovery_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: v.pipe(v.string(), v.minCodePoints(1)),
      override_dry_run: v.optional(v.optional(v.boolean(), false)),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroups = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderGroup Viewset',
  })
  .input(
    v.object({
      group__group_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      group__name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsers = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/',
    tags: ['providers'],
    description: 'GoogleWorkspaceProviderUser Viewset',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      user__username: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersGoogleWorkspaceUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/google_workspace_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersLdap = os
  .route({
    method: 'GET',
    path: '/providers/ldap/',
    tags: ['providers'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    v.object({
      application__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      authorization_flow__slug__iexact: v.optional(v.string()),
      base_dn__iexact: v.optional(v.string()),
      certificate__kp_uuid__iexact: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      certificate__name__iexact: v.optional(v.string()),
      gid_start_number__iexact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      tls_server_name__iexact: v.optional(v.string()),
      uid_start_number__iexact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      invalidation_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used ending the session from a provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      base_dn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('DN under which objects are accessible.'),
        ),
      ),
      certificate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      tls_server_name: v.optional(v.string()),
      uid_start_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
          ),
        ),
      ),
      gid_start_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
          ),
        ),
      ),
      search_mode: v.optional(LDAPAPIAccessModeSchema),
      bind_mode: v.optional(LDAPAPIAccessModeSchema),
      mfa_support: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      base_dn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('DN under which objects are accessible.'),
        ),
      ),
      certificate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      tls_server_name: v.optional(v.string()),
      uid_start_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
          ),
        ),
      ),
      gid_start_number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
          ),
        ),
      ),
      search_mode: v.optional(LDAPAPIAccessModeSchema),
      bind_mode: v.optional(LDAPAPIAccessModeSchema),
      mfa_support: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntra = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra/',
    tags: ['providers'],
    description: 'MicrosoftEntraProvider Viewset',
  })
  .input(
    v.object({
      exclude_users_service_account: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group_filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      property_mappings_group: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Property mappings used for group creation/updating.'),
        ),
      ),
      client_id: v.pipe(v.string(), v.minCodePoints(1)),
      client_secret: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ writeOnly: true }),
      ),
      tenant_id: v.pipe(v.string(), v.minCodePoints(1)),
      exclude_users_service_account: v.optional(v.boolean()),
      group_filters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Group filters used to define sync-scope for groups.'),
        ),
      ),
      user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      sync_page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('Controls the number of objects synced in a single task'),
        ),
      ),
      discovery_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
          ),
        ),
      ),
      sync_page_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timeout for synchronization of a single page'),
        ),
      ),
      dry_run: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, provider will not modify or create objects in the remote system.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      property_mappings_group: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Property mappings used for group creation/updating.'),
        ),
      ),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      client_secret: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      tenant_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      exclude_users_service_account: v.optional(v.boolean()),
      group_filters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Group filters used to define sync-scope for groups.'),
        ),
      ),
      user_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      group_delete_action: v.optional(OutgoingSyncDeleteActionSchema),
      sync_page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('Controls the number of objects synced in a single task'),
        ),
      ),
      discovery_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
          ),
        ),
      ),
      sync_page_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timeout for synchronization of a single page'),
        ),
      ),
      dry_run: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, provider will not modify or create objects in the remote system.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: v.pipe(v.string(), v.minCodePoints(1)),
      override_dry_run: v.optional(v.optional(v.boolean(), false)),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroups = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderGroup Viewset',
  })
  .input(
    v.object({
      group__group_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      group__name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsers = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/',
    tags: ['providers'],
    description: 'MicrosoftEntraProviderUser Viewset',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      user__username: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersMicrosoftEntraUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/microsoft_entra_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersOauth2 = os
  .route({
    method: 'GET',
    path: '/providers/oauth2/',
    tags: ['providers'],
    description: 'OAuth2Provider Viewset',
  })
  .input(
    v.object({
      access_code_validity: v.optional(v.string()),
      access_token_validity: v.optional(v.string()),
      application: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      client_id: v.optional(v.string()),
      client_type: v.optional(
        v.pipe(
          ClientTypeEnumSchema,
          v.description(
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
          ),
        ),
      ),
      include_claims_in_id_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      issuer_mode: v.optional(
        v.pipe(
          IssuerModeEnumSchema,
          v.description('Configure how the issuer field of the ID Token should be filled.\n\n'),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      property_mappings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      refresh_token_validity: v.optional(v.string()),
      search: v.optional(v.string()),
      signing_key: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      sub_mode: v.optional(
        v.pipe(
          SubModeEnumSchema,
          v.description(
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
          ),
        ),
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
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      provider: v.pipe(v.number(), v.integer()),
      default_application_group: v.optional(
        v.pipe(v.string(), v.description('Group to assign to automatically created applications.')),
      ),
      override_authorization_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Authorization flow applied to dynamically registered clients.'),
        ),
      ),
      override_invalidation_flow: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      override_property_mappings: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Scope mappings applied to dynamically registered clients.'),
        ),
      ),
      access_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      allowed_grant_types: v.optional(
        v.pipe(
          v.array(GrantTypeEnumSchema),
          v.description('If empty, all grant types are allowed.'),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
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
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvidersOauth2DcrPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/providers/oauth2-dcr/{pbm_uuid}/',
    tags: ['providers'],
    description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      provider: v.optional(v.pipe(v.number(), v.integer())),
      default_application_group: v.optional(
        v.pipe(v.string(), v.description('Group to assign to automatically created applications.')),
      ),
      override_authorization_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Authorization flow applied to dynamically registered clients.'),
        ),
      ),
      override_invalidation_flow: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      override_property_mappings: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Scope mappings applied to dynamically registered clients.'),
        ),
      ),
      access_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      allowed_grant_types: v.optional(
        v.pipe(
          v.array(GrantTypeEnumSchema),
          v.description('If empty, all grant types are allowed.'),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      invalidation_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used ending the session from a provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      client_type: v.optional(
        v.pipe(
          ClientTypeEnumSchema,
          v.description(
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
          ),
        ),
      ),
      grant_types: v.optional(v.array(GrantTypeEnumSchema)),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      client_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      access_code_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      access_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_threshold: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      include_claims_in_id_token: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
          ),
        ),
      ),
      signing_key: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Key used to sign the tokens.'),
        ),
      ),
      encryption_key: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
          ),
        ),
      ),
      redirect_uris: v.array(RedirectURIRequestSchema),
      logout_uri: v.optional(v.pipe(v.string(), v.url())),
      logout_method: v.optional(
        v.pipe(
          OAuth2ProviderLogoutMethodEnumSchema,
          v.description(
            'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
          ),
        ),
      ),
      sub_mode: v.optional(
        v.pipe(
          SubModeEnumSchema,
          v.description(
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
          ),
        ),
      ),
      issuer_mode: v.optional(
        v.pipe(
          IssuerModeEnumSchema,
          v.description('Configure how the issuer field of the ID Token should be filled.'),
        ),
      ),
      jwt_federation_sources: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      client_type: v.optional(
        v.pipe(
          ClientTypeEnumSchema,
          v.description(
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
          ),
        ),
      ),
      grant_types: v.optional(v.array(GrantTypeEnumSchema)),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      client_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      access_code_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      access_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_threshold: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      include_claims_in_id_token: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
          ),
        ),
      ),
      signing_key: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Key used to sign the tokens.'),
        ),
      ),
      encryption_key: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
          ),
        ),
      ),
      redirect_uris: v.optional(v.array(RedirectURIRequestSchema)),
      logout_uri: v.optional(v.pipe(v.string(), v.url())),
      logout_method: v.optional(
        v.pipe(
          OAuth2ProviderLogoutMethodEnumSchema,
          v.description(
            'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
          ),
        ),
      ),
      sub_mode: v.optional(
        v.pipe(
          SubModeEnumSchema,
          v.description(
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
          ),
        ),
      ),
      issuer_mode: v.optional(
        v.pipe(
          IssuerModeEnumSchema,
          v.description('Configure how the issuer field of the ID Token should be filled.'),
        ),
      ),
      jwt_federation_sources: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      for_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProxy = os
  .route({
    method: 'GET',
    path: '/providers/proxy/',
    tags: ['providers'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    v.object({
      application__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      authorization_flow__slug__iexact: v.optional(v.string()),
      basic_auth_enabled__iexact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      basic_auth_password_attribute__iexact: v.optional(v.string()),
      basic_auth_user_attribute__iexact: v.optional(v.string()),
      certificate__kp_uuid__iexact: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      certificate__name__iexact: v.optional(v.string()),
      cookie_domain__iexact: v.optional(v.string()),
      external_host__iexact: v.optional(v.string()),
      internal_host__iexact: v.optional(v.string()),
      internal_host_ssl_validation__iexact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      mode__iexact: v.optional(v.string()),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      property_mappings__iexact: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      search: v.optional(v.string()),
      skip_path_regex__iexact: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      invalidation_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used ending the session from a provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      internal_host: v.optional(v.pipe(v.string(), v.url())),
      external_host: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      internal_host_ssl_validation: v.optional(
        v.pipe(v.boolean(), v.description('Validate SSL Certificates of upstream servers')),
      ),
      certificate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      skip_path_regex: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
          ),
        ),
      ),
      basic_auth_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set a custom HTTP-Basic Authentication header based on values from authentik.',
          ),
        ),
      ),
      basic_auth_password_attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User/Group Attribute used for the password part of the HTTP-Basic Header.',
          ),
        ),
      ),
      basic_auth_user_attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
          ),
        ),
      ),
      mode: v.optional(
        v.pipe(
          ProxyModeSchema,
          v.description(
            'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
          ),
        ),
      ),
      intercept_header_auth: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
          ),
        ),
      ),
      cookie_domain: v.optional(v.string()),
      jwt_federation_sources: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      access_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      internal_host: v.optional(v.pipe(v.string(), v.url())),
      external_host: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
      internal_host_ssl_validation: v.optional(
        v.pipe(v.boolean(), v.description('Validate SSL Certificates of upstream servers')),
      ),
      certificate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      skip_path_regex: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
          ),
        ),
      ),
      basic_auth_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set a custom HTTP-Basic Authentication header based on values from authentik.',
          ),
        ),
      ),
      basic_auth_password_attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User/Group Attribute used for the password part of the HTTP-Basic Header.',
          ),
        ),
      ),
      basic_auth_user_attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
          ),
        ),
      ),
      mode: v.optional(
        v.pipe(
          ProxyModeSchema,
          v.description(
            'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
          ),
        ),
      ),
      intercept_header_auth: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
          ),
        ),
      ),
      cookie_domain: v.optional(v.string()),
      jwt_federation_sources: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      access_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      refresh_token_validity: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRac = os
  .route({
    method: 'GET',
    path: '/providers/rac/',
    tags: ['providers'],
    description: 'RACProvider Viewset',
  })
  .input(
    v.object({
      application__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      settings: v.optional(v.record(v.string(), v.any())),
      access_group: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
          ),
        ),
      ),
      maximum_connections: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
          ),
        ),
      ),
      auth_mode: v.optional(RACProviderAuthModeEnumSchema),
      connection_expiry: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      delete_token_on_disconnect: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When set to true, connection tokens will be deleted upon disconnect.'),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      settings: v.optional(v.record(v.string(), v.any())),
      access_group: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
          ),
        ),
      ),
      maximum_connections: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
          ),
        ),
      ),
      auth_mode: v.optional(RACProviderAuthModeEnumSchema),
      connection_expiry: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      delete_token_on_disconnect: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When set to true, connection tokens will be deleted upon disconnect.'),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersRadius = os
  .route({
    method: 'GET',
    path: '/providers/radius/',
    tags: ['providers'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    v.object({
      application__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      authorization_flow__slug__iexact: v.optional(v.string()),
      client_networks__iexact: v.optional(v.string()),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      invalidation_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used ending the session from a provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      client_networks: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          ),
        ),
      ),
      shared_secret: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Shared secret between clients and server to hash packets.'),
        ),
      ),
      mfa_support: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          ),
        ),
      ),
      certificate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      client_networks: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          ),
        ),
      ),
      shared_secret: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Shared secret between clients and server to hash packets.'),
        ),
      ),
      mfa_support: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          ),
        ),
      ),
      certificate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSaml = os
  .route({
    method: 'GET',
    path: '/providers/saml/',
    tags: ['providers'],
    description: 'SAMLProvider Viewset',
  })
  .input(
    v.object({
      acs_url: v.optional(v.string()),
      assertion_valid_not_before: v.optional(v.string()),
      assertion_valid_not_on_or_after: v.optional(v.string()),
      audience: v.optional(v.string()),
      authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      authn_context_class_ref_mapping: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      backchannel_application: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
      default_relay_state: v.optional(v.string()),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      encryption_algorithm: v.optional(
        v.pipe(
          EncryptionAlgorithmEnumSchema,
          v.description('Block cipher used to encrypt the assertion.\n\n'),
        ),
      ),
      encryption_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ignore_force_authn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      is_backchannel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      issuer_override: v.optional(v.string()),
      jwt_federation_providers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      logout_method: v.optional(
        v.pipe(
          SAMLLogoutMethodsSchema,
          v.description(
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
          ),
        ),
      ),
      name: v.optional(v.string()),
      name_id_mapping: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      property_mappings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      search: v.optional(v.string()),
      session_valid_not_on_or_after: v.optional(v.string()),
      sign_assertion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sign_logout_request: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sign_logout_response: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sign_response: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signing_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      sls_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
          ),
        ),
      ),
      sls_url: v.optional(v.string()),
      sp_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the response back to the Service Provider.\n\n',
          ),
        ),
      ),
      verification_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      invalidation_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used ending the session from a provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      acs_url: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      sls_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Single Logout Service URL where the logout response should be sent.'),
        ),
      ),
      audience: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
          ),
        ),
      ),
      issuer_override: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
          ),
        ),
      ),
      assertion_valid_not_before: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        ),
      ),
      assertion_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      session_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      name_id_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          ),
        ),
      ),
      authn_context_class_ref_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          ),
        ),
      ),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signing_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
        ),
      ),
      verification_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          ),
        ),
      ),
      encryption_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          ),
        ),
      ),
      encryption_algorithm: v.optional(
        v.pipe(
          EncryptionAlgorithmEnumSchema,
          v.description('Block cipher used to encrypt the assertion.'),
        ),
      ),
      sign_assertion: v.optional(v.boolean()),
      sign_response: v.optional(v.boolean()),
      sign_logout_request: v.optional(v.boolean()),
      sign_logout_response: v.optional(v.boolean()),
      ignore_force_authn: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
          ),
        ),
      ),
      sp_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the response back to the Service Provider.',
          ),
        ),
      ),
      sls_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the logout response back to the Service Provider.',
          ),
        ),
      ),
      logout_method: v.optional(
        v.pipe(
          SAMLLogoutMethodsSchema,
          v.description(
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
          ),
        ),
      ),
      default_relay_state: v.optional(
        v.pipe(v.string(), v.description('Default relay_state value for IDP-initiated logins')),
      ),
      default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
      jwt_federation_providers: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      acs_url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
      sls_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Single Logout Service URL where the logout response should be sent.'),
        ),
      ),
      audience: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
          ),
        ),
      ),
      issuer_override: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
          ),
        ),
      ),
      assertion_valid_not_before: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        ),
      ),
      assertion_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      session_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      name_id_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          ),
        ),
      ),
      authn_context_class_ref_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          ),
        ),
      ),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signing_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
        ),
      ),
      verification_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          ),
        ),
      ),
      encryption_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          ),
        ),
      ),
      encryption_algorithm: v.optional(
        v.pipe(
          EncryptionAlgorithmEnumSchema,
          v.description('Block cipher used to encrypt the assertion.'),
        ),
      ),
      sign_assertion: v.optional(v.boolean()),
      sign_response: v.optional(v.boolean()),
      sign_logout_request: v.optional(v.boolean()),
      sign_logout_response: v.optional(v.boolean()),
      ignore_force_authn: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
          ),
        ),
      ),
      sp_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the response back to the Service Provider.',
          ),
        ),
      ),
      sls_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the logout response back to the Service Provider.',
          ),
        ),
      ),
      logout_method: v.optional(
        v.pipe(
          SAMLLogoutMethodsSchema,
          v.description(
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
          ),
        ),
      ),
      default_relay_state: v.optional(
        v.pipe(v.string(), v.description('Default relay_state value for IDP-initiated logins')),
      ),
      default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
      jwt_federation_providers: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      force_binding: v.optional(
        v.pipe(
          ForceBindingEnumSchema,
          v.description('Optionally force the metadata to only include one binding.'),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      for_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      exclude_users_service_account: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group_filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      url: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      property_mappings_group: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Property mappings used for group creation/updating.'),
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Base URL to SCIM requests, usually ends in /v2'),
      ),
      verify_certificates: v.optional(v.boolean()),
      token: v.optional(
        v.pipe(v.string(), v.description('Authentication token'), v.metadata({ writeOnly: true })),
      ),
      auth_mode: v.optional(SCIMAuthenticationModeEnumSchema),
      auth_basic_user: v.optional(
        v.pipe(v.string(), v.description('Username used for Basic authentication')),
      ),
      auth_basic_password: v.optional(
        v.pipe(
          v.string(),
          v.description('Password used for Basic authentication'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      auth_oauth: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('OAuth Source used for authentication'),
        ),
      ),
      auth_oauth_params: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Additional OAuth parameters, such as grant_type'),
        ),
      ),
      compatibility_mode: v.optional(
        v.pipe(
          CompatibilityModeEnumSchema,
          v.description('Alter authentik behavior for vendor-specific SCIM implementations.'),
        ),
      ),
      service_provider_config_cache_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          ),
        ),
      ),
      exclude_users_service_account: v.optional(v.boolean()),
      sync_page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('Controls the number of objects synced in a single task'),
        ),
      ),
      sync_page_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timeout for synchronization of a single page'),
        ),
      ),
      discovery_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
          ),
        ),
      ),
      group_filters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Group filters used to define sync-scope for groups.'),
        ),
      ),
      dry_run: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, provider will not modify or create objects in the remote system.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      property_mappings_group: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Property mappings used for group creation/updating.'),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Base URL to SCIM requests, usually ends in /v2'),
        ),
      ),
      verify_certificates: v.optional(v.boolean()),
      token: v.optional(
        v.pipe(v.string(), v.description('Authentication token'), v.metadata({ writeOnly: true })),
      ),
      auth_mode: v.optional(SCIMAuthenticationModeEnumSchema),
      auth_basic_user: v.optional(
        v.pipe(v.string(), v.description('Username used for Basic authentication')),
      ),
      auth_basic_password: v.optional(
        v.pipe(
          v.string(),
          v.description('Password used for Basic authentication'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      auth_oauth: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('OAuth Source used for authentication'),
        ),
      ),
      auth_oauth_params: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Additional OAuth parameters, such as grant_type'),
        ),
      ),
      compatibility_mode: v.optional(
        v.pipe(
          CompatibilityModeEnumSchema,
          v.description('Alter authentik behavior for vendor-specific SCIM implementations.'),
        ),
      ),
      service_provider_config_cache_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          ),
        ),
      ),
      exclude_users_service_account: v.optional(v.boolean()),
      sync_page_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('Controls the number of objects synced in a single task'),
        ),
      ),
      sync_page_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timeout for synchronization of a single page'),
        ),
      ),
      discovery_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, authentik will attempt to discover existing resources in the remote system.',
          ),
        ),
      ),
      group_filters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Group filters used to define sync-scope for groups.'),
        ),
      ),
      dry_run: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, provider will not modify or create objects in the remote system.',
          ),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sync_object_model: SyncObjectModelEnumSchema,
      sync_object_id: v.pipe(v.string(), v.minCodePoints(1)),
      override_dry_run: v.optional(v.optional(v.boolean(), false)),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroups = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/',
    tags: ['providers'],
    description: 'SCIMProviderGroup Viewset',
  })
  .input(
    v.object({
      group__group_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      group__name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim_groups/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsers = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/',
    tags: ['providers'],
    description: 'SCIMProviderUser Viewset',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user__id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      user__username: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersScimUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/providers/scim_users/{id}/used_by/',
    tags: ['providers'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSsf = os
  .route({
    method: 'GET',
    path: '/providers/ssf/',
    tags: ['providers'],
    description: 'SSFProvider Viewset',
  })
  .input(
    v.object({
      application__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      signing_key: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Key used to sign the SSF Events.'),
      ),
      oidc_auth_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      event_retention: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      push_verify_certificates: v.optional(v.boolean()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      signing_key: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Key used to sign the SSF Events.'),
        ),
      ),
      oidc_auth_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      event_retention: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      push_verify_certificates: v.optional(v.boolean()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersWsfed = os
  .route({
    method: 'GET',
    path: '/providers/wsfed/',
    tags: ['providers'],
    description: 'WSFederationProvider Viewset',
  })
  .input(
    v.object({
      acs_url: v.optional(v.string()),
      assertion_valid_not_before: v.optional(v.string()),
      assertion_valid_not_on_or_after: v.optional(v.string()),
      audience: v.optional(v.string()),
      authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      authn_context_class_ref_mapping: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      backchannel_application: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
      default_relay_state: v.optional(v.string()),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      encryption_algorithm: v.optional(
        v.pipe(
          EncryptionAlgorithmEnumSchema,
          v.description('Block cipher used to encrypt the assertion.\n\n'),
        ),
      ),
      encryption_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ignore_force_authn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      is_backchannel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      issuer_override: v.optional(v.string()),
      jwt_federation_providers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      logout_method: v.optional(
        v.pipe(
          SAMLLogoutMethodsSchema,
          v.description(
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
          ),
        ),
      ),
      name: v.optional(v.string()),
      name_id_mapping: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      property_mappings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      saml_version: v.optional(
        v.pipe(
          WSFedSAMLVersionEnumSchema,
          v.description(
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
          ),
        ),
      ),
      search: v.optional(v.string()),
      session_valid_not_on_or_after: v.optional(v.string()),
      sign_assertion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sign_logout_request: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sign_logout_response: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sign_response: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signing_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      sls_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
          ),
        ),
      ),
      sls_url: v.optional(v.string()),
      sp_binding: v.optional(
        v.pipe(
          SAMLBindingsEnumSchema,
          v.description(
            'This determines how authentik sends the response back to the Service Provider.\n\n',
          ),
        ),
      ),
      verification_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used when authorizing this provider.'),
      ),
      invalidation_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used ending the session from a provider.'),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      reply_url: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      wtrealm: v.pipe(v.string(), v.minCodePoints(1)),
      assertion_valid_not_before: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        ),
      ),
      assertion_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      session_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      name_id_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          ),
        ),
      ),
      authn_context_class_ref_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          ),
        ),
      ),
      saml_version: v.optional(
        v.pipe(
          WSFedSAMLVersionEnumSchema,
          v.description(
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
          ),
        ),
      ),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signing_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
        ),
      ),
      encryption_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          ),
        ),
      ),
      encryption_algorithm: v.optional(
        v.pipe(
          EncryptionAlgorithmEnumSchema,
          v.description('Block cipher used to encrypt the assertion.'),
        ),
      ),
      sign_assertion: v.optional(v.boolean()),
      sign_logout_request: v.optional(v.boolean()),
      default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authentication_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          ),
        ),
      ),
      authorization_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used when authorizing this provider.'),
        ),
      ),
      invalidation_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used ending the session from a provider.'),
        ),
      ),
      property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      reply_url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
      wtrealm: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      assertion_valid_not_before: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        ),
      ),
      assertion_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      session_valid_not_on_or_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
      name_id_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          ),
        ),
      ),
      authn_context_class_ref_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          ),
        ),
      ),
      saml_version: v.optional(
        v.pipe(
          WSFedSAMLVersionEnumSchema,
          v.description(
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
          ),
        ),
      ),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signing_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Keypair used to sign outgoing Responses going to the Service Provider.'),
        ),
      ),
      encryption_kp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          ),
        ),
      ),
      encryption_algorithm: v.optional(
        v.pipe(
          EncryptionAlgorithmEnumSchema,
          v.description('Block cipher used to encrypt the assertion.'),
        ),
      ),
      sign_assertion: v.optional(v.boolean()),
      sign_logout_request: v.optional(v.boolean()),
      default_name_id_policy: v.optional(SAMLNameIDPolicyEnumSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      force_binding: v.optional(
        v.pipe(
          ForceBindingEnumSchema,
          v.description('Optionally force the metadata to only include one binding.'),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      for_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
