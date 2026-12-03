import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SecurityAuthenticateAuthenticateApiKeySchema,
  SecurityAuthenticateTokenSchema,
  SecurityCreateServiceTokenTokenSchema,
  SecurityDelegatePkiAuthenticationSchema,
  SecurityDeletePrivilegesFoundStatusSchema,
  SecurityEnrollKibanaTokenSchema,
  SecurityGetRoleRoleSchema,
  SecurityGetServiceAccountsServiceAccountInfoSchema,
  SecurityGetServiceAccountsServiceAccountTypeSchema,
  SecurityGetServiceCredentialsNodesCredentialsSchema,
  SecurityGetTokenAccessTokenGrantTypeSchema,
  SecurityGetTokenAuthenticatedUserSchema,
  SecurityGetUserProfileGetUserProfileErrorsSchema,
  SecurityGrantApiKeyApiKeyGrantTypeSchema,
  SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema,
  SecurityGrantApiKeyGrantApiKeySchema,
  SecurityHasPrivilegesApplicationPrivilegesCheckSchema,
  SecurityHasPrivilegesApplicationsPrivilegesSchema,
  SecurityHasPrivilegesIndexPrivilegesCheckSchema,
  SecurityHasPrivilegesPrivilegesSchema,
  SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema,
  SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
  SecurityPutPrivilegesActionsSchema,
  SecurityQueryApiKeysApiKeyAggregateSchema,
  SecurityQueryApiKeysApiKeyAggregationContainerSchema,
  SecurityQueryApiKeysApiKeyQueryContainerSchema,
  SecurityQueryRoleQueryRoleSchema,
  SecurityQueryRoleRoleQueryContainerSchema,
  SecurityQueryUserQueryUserSchema,
  SecurityQueryUserUserQueryContainerSchema,
  SecuritySuggestUserProfilesHintSchema,
  SecuritySuggestUserProfilesTotalUserProfilesSchema,
  SecurityTypesAccessSchema,
  SecurityTypesApiKeySchema,
  SecurityTypesApplicationPrivilegesSchema,
  SecurityTypesBulkErrorSchema,
  SecurityTypesClusterNodeSchema,
  SecurityTypesClusterPrivilegeSchema,
  SecurityTypesCreatedStatusSchema,
  SecurityTypesGlobalPrivilegeSchema,
  SecurityTypesGrantTypeSchema,
  SecurityTypesIndicesPrivilegesSchema,
  SecurityTypesNodeSecurityStatsSchema,
  SecurityTypesRealmInfoSchema,
  SecurityTypesRemoteClusterPrivilegeSchema,
  SecurityTypesRemoteClusterPrivilegesSchema,
  SecurityTypesRemoteIndicesPrivilegesSchema,
  SecurityTypesRemoteUserIndicesPrivilegesSchema,
  SecurityTypesRoleDescriptorSchema,
  SecurityTypesRoleMappingRuleSchema,
  SecurityTypesRoleMappingSchema,
  SecurityTypesRoleTemplateSchema,
  SecurityTypesSecuritySettingsSchema,
  SecurityTypesUserIndicesPrivilegesSchema,
  SecurityTypesUserProfileIdSchema,
  SecurityTypesUserProfileSchema,
  SecurityTypesUserProfileWithMetadataSchema,
  SecurityTypesUserSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNamespaceSchema,
  TypesNodeStatisticsSchema,
  TypesPasswordSchema,
  TypesRefreshSchema,
  TypesSequenceNumberSchema,
  TypesServiceSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesUsernameSchema,
} from '../components'

export const postSecurityProfileActivate = os
  .route({
    method: 'POST',
    path: '/_security/profile/_activate',
    tags: ['security'],
    summary: 'Activate a user profile',
    description:
      "Create or update a user profile on behalf of another user.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nThe calling application must have either an `access_token` or a combination of `username` and `password` for the user that the profile document is intended for.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nThis API creates or updates a profile document for end users with information that is extracted from the user's authentication object including `username`, `full_name,` `roles`, and the authentication realm.\nFor example, in the JWT `access_token` case, the profile user's `username` is extracted from the JWT token claim pointed to by the `claims.principal` setting of the JWT realm that authenticated the token.\n\nWhen updating a profile document, the API enables the document if it was disabled.\nAny updates do not change existing content for either the `labels` or `data` fields.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      access_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's Elasticsearch access token or JWT.\nBoth `access` and `id` JWT token types are supported and they depend on the underlying JWT realm configuration.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
          ),
        ),
      ),
      grant_type: v.pipe(SecurityTypesGrantTypeSchema, v.description('The type of grant.')),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
          ),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
          ),
        ),
      ),
    }),
  )
  .output(SecurityTypesUserProfileWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAuthenticate = os
  .route({
    method: 'GET',
    path: '/_security/_authenticate',
    tags: ['security'],
    summary: 'Authenticate a user',
    description:
      'Authenticates a user and returns information about the authenticated user.\nInclude the user information in a [basic auth header](https://en.wikipedia.org/wiki/Basic_access_authentication).\nA successful call returns a JSON structure that shows user information such as their username, the roles that are assigned to the user, any assigned metadata, and information about the realms that authenticated and authorized the user.\nIf the user cannot be authenticated, this API returns a 401 status code.',
  })
  .output(
    v.object({
      api_key: v.optional(SecurityAuthenticateAuthenticateApiKeySchema),
      authentication_realm: SecurityTypesRealmInfoSchema,
      email: v.optional(v.union([v.string(), v.nullable(v.string())])),
      full_name: v.optional(v.union([TypesNameSchema, v.nullable(v.string())])),
      lookup_realm: SecurityTypesRealmInfoSchema,
      metadata: TypesMetadataSchema,
      roles: v.array(v.string()),
      username: TypesUsernameSchema,
      enabled: v.boolean(),
      authentication_type: v.string(),
      token: v.optional(SecurityAuthenticateTokenSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityRole = os
  .route({
    method: 'GET',
    path: '/_security/role',
    tags: ['security'],
    summary: 'Get roles',
    description:
      'Get roles in the native realm.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe get roles API cannot retrieve roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      include_implicit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityGetRoleRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRole = os
  .route({
    method: 'POST',
    path: '/_security/role',
    tags: ['security'],
    summary: 'Bulk create or update roles',
    description:
      'The role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe bulk create or update roles API cannot update roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      roles: v.pipe(
        v.record(v.string(), SecurityTypesRoleDescriptorSchema),
        v.description('A dictionary of role name to RoleDescriptor objects to add or update'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        created: v.pipe(v.array(v.string()), v.description('Array of created roles')),
        updated: v.pipe(v.array(v.string()), v.description('Array of updated roles')),
        noop: v.pipe(v.array(v.string()), v.description('Array of role names without any changes')),
        errors: v.pipe(
          SecurityTypesBulkErrorSchema,
          v.description('Present if any updates resulted in errors'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityRole = os
  .route({
    method: 'DELETE',
    path: '/_security/role',
    tags: ['security'],
    summary: 'Bulk delete roles',
    description:
      'The role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe bulk delete roles API cannot delete roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      names: v.pipe(v.array(v.string()), v.description('An array of role names to delete')),
    }),
  )
  .output(
    v.partial(
      v.object({
        deleted: v.pipe(v.array(v.string()), v.description('Array of deleted roles')),
        not_found: v.pipe(
          v.array(v.string()),
          v.description('Array of roles that could not be found'),
        ),
        errors: v.pipe(
          SecurityTypesBulkErrorSchema,
          v.description('Present if any deletes resulted in errors'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityApiKeyBulkUpdate = os
  .route({
    method: 'POST',
    path: '/_security/api_key/_bulk_update',
    tags: ['security'],
    summary: 'Bulk update API keys',
    description:
      "Update the attributes for multiple API keys.\n\nIMPORTANT: It is not possible to use an API key as the authentication credential for this API. To update API keys, the owner user's credentials are required.\n\nThis API is similar to the update API key API but enables you to apply the same update to multiple API keys in one API call. This operation can greatly improve performance over making individual updates.\n\nIt is not possible to update expired or invalidated API keys.\n\nThis API supports updates to API key access scope, metadata and expiration.\nThe access scope of each API key is derived from the `role_descriptors` you specify in the request and a snapshot of the owner user's permissions at the time of the request.\nThe snapshot of the owner's permissions is updated automatically on every call.\n\nIMPORTANT: If you don't specify `role_descriptors` in the request, a call to this API might still change an API key's access scope. This change can occur if the owner user's permissions have changed since the API key was created or last modified.\n\nA successful request returns a JSON structure that contains the IDs of all updated API keys, the IDs of API keys that already had the requested changes and did not require an update, and error details for any failed update.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n",
  })
  .input(
    v.object({
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'Expiration time for the API keys.\nBy default, API keys never expire.\nThis property can be omitted to leave the value unchanged.',
          ),
        ),
      ),
      ids: v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description('The API key identifiers.'),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary nested metadata to associate with the API keys.\nWithin the `metadata` object, top-level keys beginning with an underscore (`_`) are reserved for system usage.\nAny information specified with this parameter fully replaces metadata previously associated with the API key.',
          ),
        ),
      ),
      role_descriptors: v.optional(
        v.pipe(
          v.record(v.string(), SecurityTypesRoleDescriptorSchema),
          v.description(
            "The role descriptors to assign to the API keys.\nAn API key's effective permissions are an intersection of its assigned privileges and the point-in-time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, supply the `role_descriptors` parameter as an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      errors: v.optional(SecurityTypesBulkErrorSchema),
      noops: v.array(v.string()),
      updated: v.array(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserUsernamePassword = os
  .route({
    method: 'POST',
    path: '/_security/user/{username}/_password',
    tags: ['security'],
    summary: 'Change passwords',
    description: 'Change the passwords of users in the native realm and built-in users.',
  })
  .input(
    v.object({
      username: TypesUsernameSchema,
      refresh: v.optional(TypesRefreshSchema),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description('The new password value. Passwords must be at least 6 characters long.'),
        ),
      ),
      password_hash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityUserUsernamePassword = os
  .route({
    method: 'PUT',
    path: '/_security/user/{username}/_password',
    tags: ['security'],
    summary: 'Change passwords',
    description: 'Change the passwords of users in the native realm and built-in users.',
  })
  .input(
    v.object({
      username: TypesUsernameSchema,
      refresh: v.optional(TypesRefreshSchema),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description('The new password value. Passwords must be at least 6 characters long.'),
        ),
      ),
      password_hash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserPassword = os
  .route({
    method: 'POST',
    path: '/_security/user/_password',
    tags: ['security'],
    summary: 'Change passwords',
    description: 'Change the passwords of users in the native realm and built-in users.',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description('The new password value. Passwords must be at least 6 characters long.'),
        ),
      ),
      password_hash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityUserPassword = os
  .route({
    method: 'PUT',
    path: '/_security/user/_password',
    tags: ['security'],
    summary: 'Change passwords',
    description: 'Change the passwords of users in the native realm and built-in users.',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description('The new password value. Passwords must be at least 6 characters long.'),
        ),
      ),
      password_hash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityApiKeyIdsClearCache = os
  .route({
    method: 'POST',
    path: '/_security/api_key/{ids}/_clear_cache',
    tags: ['security'],
    summary: 'Clear the API key cache',
    description:
      'Evict a subset of all entries from the API key cache.\nThe cache is also automatically cleared on state changes of the security index.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ ids: TypesIdsSchema }))
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), SecurityTypesClusterNodeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityPrivilegeApplicationClearCache = os
  .route({
    method: 'POST',
    path: '/_security/privilege/{application}/_clear_cache',
    tags: ['security'],
    summary: 'Clear the privileges cache',
    description:
      'Evict privileges from the native application privilege cache.\nThe cache is also automatically cleared for applications that have their privileges updated.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ application: TypesNamesSchema }))
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), SecurityTypesClusterNodeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRealmRealmsClearCache = os
  .route({
    method: 'POST',
    path: '/_security/realm/{realms}/_clear_cache',
    tags: ['security'],
    summary: 'Clear the user cache',
    description:
      'Evict users from the user cache.\nYou can completely clear the cache or evict specific users.\n\nUser credentials are cached in memory on each node to avoid connecting to a remote authentication service or hitting the disk for every incoming request.\nThere are realm settings that you can use to configure the user cache.\nFor more information, refer to the documentation about controlling the user cache.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      realms: TypesNamesSchema,
      usernames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), SecurityTypesClusterNodeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRoleNameClearCache = os
  .route({
    method: 'POST',
    path: '/_security/role/{name}/_clear_cache',
    tags: ['security'],
    summary: 'Clear the roles cache',
    description:
      'Evict roles from the native role cache.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ name: TypesNamesSchema }))
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), SecurityTypesClusterNodeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityServiceNamespaceServiceCredentialTokenNameClearCache = os
  .route({
    method: 'POST',
    path: '/_security/service/{namespace}/{service}/credential/token/{name}/_clear_cache',
    tags: ['security'],
    summary: 'Clear service account token caches',
    description:
      'Evict a subset of all entries from the service account token caches.\nTwo separate caches exist for service account tokens: one cache for tokens backed by the `service_tokens` file, and another for tokens backed by the `.security` index.\nThis API clears matching entries from both caches.\n\nThe cache for service account tokens backed by the `.security` index is cleared automatically on state changes of the security index.\nThe cache for tokens backed by the `service_tokens` file is cleared automatically on file changes.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      name: TypesNamesSchema,
    }),
  )
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), SecurityTypesClusterNodeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityApiKeyClone = os
  .route({
    method: 'POST',
    path: '/_security/api_key/clone',
    tags: ['security'],
    summary: 'Clone an API key',
    description:
      'Create a copy of an existing API key with a new ID.\nThe cloned key inherits the role descriptors of the source key.\nThis is intended for applications (such as Kibana) that need to\ncreate API keys on behalf of a user using an existing API key credential,\nsince derived API keys (API keys created by API keys) are not otherwise supported.\n\n## Required authorization\n\n* Cluster privileges: `clone_api_key`\n',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      api_key: v.pipe(
        v.string(),
        v.description(
          'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
        ),
      ),
      name: v.optional(
        v.pipe(
          TypesNameSchema,
          v.description(
            'A name for the cloned API key.\nIf not provided, the name of the source key is used.',
          ),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The expiration time for the cloned API key.\nBy default, API keys never expire.\nSet to `null` to explicitly create a key with no expiration.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata to associate with the cloned API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      api_key: v.pipe(v.string(), v.description('The generated API key value for the cloned key.')),
      expiration: v.optional(
        v.pipe(v.number(), v.description('Expiration in milliseconds for the API key.')),
      ),
      id: v.pipe(TypesIdSchema, v.description('The unique ID of the cloned API key.')),
      name: v.pipe(TypesNameSchema, v.description('The name of the cloned API key.')),
      encoded: v.pipe(
        v.string(),
        v.description(
          'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityApiKeyClone = os
  .route({
    method: 'PUT',
    path: '/_security/api_key/clone',
    tags: ['security'],
    summary: 'Clone an API key',
    description:
      'Create a copy of an existing API key with a new ID.\nThe cloned key inherits the role descriptors of the source key.\nThis is intended for applications (such as Kibana) that need to\ncreate API keys on behalf of a user using an existing API key credential,\nsince derived API keys (API keys created by API keys) are not otherwise supported.\n\n## Required authorization\n\n* Cluster privileges: `clone_api_key`\n',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      api_key: v.pipe(
        v.string(),
        v.description(
          'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
        ),
      ),
      name: v.optional(
        v.pipe(
          TypesNameSchema,
          v.description(
            'A name for the cloned API key.\nIf not provided, the name of the source key is used.',
          ),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The expiration time for the cloned API key.\nBy default, API keys never expire.\nSet to `null` to explicitly create a key with no expiration.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata to associate with the cloned API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      api_key: v.pipe(v.string(), v.description('The generated API key value for the cloned key.')),
      expiration: v.optional(
        v.pipe(v.number(), v.description('Expiration in milliseconds for the API key.')),
      ),
      id: v.pipe(TypesIdSchema, v.description('The unique ID of the cloned API key.')),
      name: v.pipe(TypesNameSchema, v.description('The name of the cloned API key.')),
      encoded: v.pipe(
        v.string(),
        v.description(
          'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityApiKey = os
  .route({
    method: 'GET',
    path: '/_security/api_key',
    tags: ['security'],
    summary: 'Get API key information',
    description:
      'Retrieves information for one or more API keys.\nNOTE: If you have only the `manage_own_api_key` privilege, this API returns only the API keys that you own.\nIf you have `read_security`, `manage_api_key` or greater privileges (including `manage_security`), this API returns all API keys regardless of ownership.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`,`read_security`\n',
  })
  .input(
    v.object({
      id: v.optional(TypesIdSchema),
      name: v.optional(TypesNameSchema),
      owner: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      realm_name: v.optional(TypesNameSchema),
      username: v.optional(TypesUsernameSchema),
      with_limited_by: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      active_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ api_keys: v.array(SecurityTypesApiKeySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityApiKey = os
  .route({
    method: 'POST',
    path: '/_security/api_key',
    tags: ['security'],
    summary: 'Create an API key',
    description:
      'Create an API key for access without requiring basic authentication.\n\nIMPORTANT: If the credential that is used to authenticate this request is an API key, the derived API key cannot have any privileges.\nIf you specify privileges, the API returns an error.\n\nA successful request returns a JSON structure that contains the API key, its unique id, and its name.\nIf applicable, it also returns expiration information for the API key in milliseconds.\n\nNOTE: By default, API keys never expire. You can specify expiration information when you create the API keys.\n\nThe API keys are created by the Elasticsearch API key service, which is automatically enabled.\nTo configure or turn off the API key service, refer to API key service setting documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description('The expiration time for the API key.\nBy default, API keys never expire.'),
        ),
      ),
      name: v.pipe(
        TypesNameSchema,
        v.description(
          'A name for the API key.\nIt is required, and it cannot be longer than 256 characters, begin or end with whitespace, or begin with an underscore.',
        ),
      ),
      role_descriptors: v.optional(
        v.pipe(
          v.record(v.string(), SecurityTypesRoleDescriptorSchema),
          v.description(
            "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
            },
          }),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata that you want to associate with the API key. It supports nested data structure. Within the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      api_key: v.pipe(v.string(), v.description('Generated API key.')),
      expiration: v.optional(
        v.pipe(v.number(), v.description('Expiration in milliseconds for the API key.')),
      ),
      id: v.pipe(TypesIdSchema, v.description('Unique ID for this API key.')),
      name: v.pipe(TypesNameSchema, v.description('Specifies the name for this API key.')),
      encoded: v.pipe(
        v.string(),
        v.description(
          'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityApiKey = os
  .route({
    method: 'PUT',
    path: '/_security/api_key',
    tags: ['security'],
    summary: 'Create an API key',
    description:
      'Create an API key for access without requiring basic authentication.\n\nIMPORTANT: If the credential that is used to authenticate this request is an API key, the derived API key cannot have any privileges.\nIf you specify privileges, the API returns an error.\n\nA successful request returns a JSON structure that contains the API key, its unique id, and its name.\nIf applicable, it also returns expiration information for the API key in milliseconds.\n\nNOTE: By default, API keys never expire. You can specify expiration information when you create the API keys.\n\nThe API keys are created by the Elasticsearch API key service, which is automatically enabled.\nTo configure or turn off the API key service, refer to API key service setting documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n',
  })
  .input(
    v.object({
      refresh: v.optional(TypesRefreshSchema),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description('The expiration time for the API key.\nBy default, API keys never expire.'),
        ),
      ),
      name: v.pipe(
        TypesNameSchema,
        v.description(
          'A name for the API key.\nIt is required, and it cannot be longer than 256 characters, begin or end with whitespace, or begin with an underscore.',
        ),
      ),
      role_descriptors: v.optional(
        v.pipe(
          v.record(v.string(), SecurityTypesRoleDescriptorSchema),
          v.description(
            "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
            },
          }),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata that you want to associate with the API key. It supports nested data structure. Within the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      api_key: v.pipe(v.string(), v.description('Generated API key.')),
      expiration: v.optional(
        v.pipe(v.number(), v.description('Expiration in milliseconds for the API key.')),
      ),
      id: v.pipe(TypesIdSchema, v.description('Unique ID for this API key.')),
      name: v.pipe(TypesNameSchema, v.description('Specifies the name for this API key.')),
      encoded: v.pipe(
        v.string(),
        v.description(
          'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityApiKey = os
  .route({
    method: 'DELETE',
    path: '/_security/api_key',
    tags: ['security'],
    summary: 'Invalidate API keys',
    description:
      "This API invalidates API keys created by the create API key or grant API key APIs.\nInvalidated API keys fail authentication, but they can still be viewed using the get API key information and query API key information APIs, for at least the configured retention period, until they are automatically deleted.\n\nTo use this API, you must have at least the `manage_security`, `manage_api_key`, or `manage_own_api_key` cluster privileges.\nThe `manage_security` privilege allows deleting any API key, including both REST and cross cluster API keys.\nThe `manage_api_key` privilege allows deleting any REST API key, but not cross cluster API keys.\nThe `manage_own_api_key` only allows deleting REST API keys that are owned by the user.\nIn addition, with the `manage_own_api_key` privilege, an invalidation request must be issued in one of the three formats:\n\n- Set the parameter `owner=true`.\n- Or, set both `username` and `realm_name` to match the user's identity.\n- Or, if the request is issued by an API key, that is to say an API key invalidates itself, specify its ID in the `ids` field.\n\n## Required authorization\n\n* Cluster privileges: `manage_api_key`,`manage_own_api_key`\n",
  })
  .input(
    v.object({
      id: v.optional(TypesIdSchema),
      ids: v.optional(
        v.pipe(
          v.array(TypesIdSchema),
          v.description(
            'A list of API key ids.\nThis parameter cannot be used with any of `name`, `realm_name`, or `username`.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          TypesNameSchema,
          v.description(
            'An API key name.\nThis parameter cannot be used with any of `ids`, `realm_name` or `username`.',
          ),
        ),
      ),
      owner: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Query API keys owned by the currently authenticated user.\nThe `realm_name` or `username` parameters cannot be specified when this parameter is set to `true` as they are assumed to be the currently authenticated ones.\n\nNOTE: At least one of `ids`, `name`, `username`, and `realm_name` must be specified if `owner` is `false`.',
        ),
      ),
      realm_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of an authentication realm.\nThis parameter cannot be used with either `ids` or `name`, or when `owner` flag is set to `true`.',
          ),
        ),
      ),
      username: v.optional(
        v.pipe(
          TypesUsernameSchema,
          v.description(
            'The username of a user.\nThis parameter cannot be used with either `ids` or `name` or when `owner` flag is set to `true`.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      error_count: v.pipe(
        v.number(),
        v.description('The number of errors that were encountered when invalidating the API keys.'),
      ),
      error_details: v.optional(
        v.pipe(
          v.array(TypesErrorCauseSchema),
          v.description(
            'Details about the errors.\nThis field is not present in the response when `error_count` is `0`.',
          ),
        ),
      ),
      invalidated_api_keys: v.pipe(
        v.array(v.string()),
        v.description('The IDs of the API keys that were invalidated as part of this request.'),
      ),
      previously_invalidated_api_keys: v.pipe(
        v.array(v.string()),
        v.description('The IDs of the API keys that were already invalidated.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCrossClusterApiKey = os
  .route({
    method: 'POST',
    path: '/_security/cross_cluster/api_key',
    tags: ['security'],
    summary: 'Create a cross-cluster API key',
    description:
      'Create an API key of the `cross_cluster` type for the API key based remote cluster access.\nA `cross_cluster` API key cannot be used to authenticate through the REST interface.\n\nIMPORTANT: To authenticate this request you must use a credential that is not an API key. Even if you use an API key that has the required privilege, the API returns an error.\n\nCross-cluster API keys are created by the Elasticsearch API key service, which is automatically enabled.\n\nNOTE: Unlike REST API keys, a cross-cluster API key does not capture permissions of the authenticated user. The API key’s effective permission is exactly as specified with the `access` property.\n\nA successful request returns a JSON structure that contains the API key, its unique ID, and its name. If applicable, it also returns expiration information for the API key in milliseconds.\n\nBy default, API keys never expire. You can specify expiration information when you create the API keys.\n\nCross-cluster API keys can only be updated with the update cross-cluster API key API.\nAttempting to update them with the update REST API key API or the bulk update REST API keys API will result in an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      access: v.pipe(
        SecurityTypesAccessSchema,
        v.description(
          'The access to be granted to this API key.\nThe access is composed of permissions for cross-cluster search and cross-cluster replication.\nAt least one of them must be specified.\n\nNOTE: No explicit privileges should be specified for either search or replication access.\nThe creation process automatically converts the access specification to a role descriptor which has relevant privileges assigned accordingly.',
        ),
      ),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description('Expiration time for the API key.\nBy default, API keys never expire.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata that you want to associate with the API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
      name: v.pipe(TypesNameSchema, v.description('Specifies the name for this API key.')),
      certificate_identity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      api_key: v.pipe(v.string(), v.description('Generated API key.')),
      expiration: v.optional(
        v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description('Expiration in milliseconds for the API key.'),
        ),
      ),
      id: v.pipe(TypesIdSchema, v.description('Unique ID for this API key.')),
      name: v.pipe(TypesNameSchema, v.description('Specifies the name for this API key.')),
      encoded: v.pipe(
        v.string(),
        v.description(
          'API key credentials which is the base64-encoding of\nthe UTF-8 representation of `id` and `api_key` joined\nby a colon (`:`).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityServiceNamespaceServiceCredentialTokenName = os
  .route({
    method: 'POST',
    path: '/_security/service/{namespace}/{service}/credential/token/{name}',
    tags: ['security'],
    summary: 'Create a service account token',
    description:
      'Create a service accounts token for access without requiring basic authentication.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nNOTE: Service account tokens never expire.\nYou must actively delete them if they are no longer needed.\n\nIMPORTANT: On Serverless, non-operator users can create tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nCreating tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
    }),
  )
  .output(v.object({ created: v.boolean(), token: SecurityCreateServiceTokenTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityServiceNamespaceServiceCredentialTokenName = os
  .route({
    method: 'PUT',
    path: '/_security/service/{namespace}/{service}/credential/token/{name}',
    tags: ['security'],
    summary: 'Create a service account token',
    description:
      'Create a service accounts token for access without requiring basic authentication.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nNOTE: Service account tokens never expire.\nYou must actively delete them if they are no longer needed.\n\nIMPORTANT: On Serverless, non-operator users can create tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nCreating tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
    }),
  )
  .output(v.object({ created: v.boolean(), token: SecurityCreateServiceTokenTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityServiceNamespaceServiceCredentialTokenName = os
  .route({
    method: 'DELETE',
    path: '/_security/service/{namespace}/{service}/credential/token/{name}',
    tags: ['security'],
    summary: 'Delete service account tokens',
    description:
      'Delete service account tokens for a service in a specified namespace.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nIMPORTANT: On Serverless, non-operator users can delete tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nDeleting tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
    }),
  )
  .output(
    v.object({
      found: v.pipe(
        v.boolean(),
        v.description(
          'If the service account token is successfully deleted, the request returns `{"found": true}`.\nOtherwise, the response will have status code 404 and `found` is set to `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityServiceNamespaceServiceCredentialToken = os
  .route({
    method: 'POST',
    path: '/_security/service/{namespace}/{service}/credential/token',
    tags: ['security'],
    summary: 'Create a service account token',
    description:
      'Create a service accounts token for access without requiring basic authentication.\nThis route serves both kinds of service account, but the privileges differ: `manage_service_account` authorizes tokens of built-in accounts in the `elastic` namespace only, and tokens of a user-managed account require `manage_security`.\n\nNOTE: Service account tokens never expire.\nYou must actively delete them if they are no longer needed.\n\nIMPORTANT: On Serverless, non-operator users can create tokens for only `elastic/fleet-server` and `elastic/fleet-server-remote`.\nCreating tokens for any other service account requires operator privileges.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      refresh: v.optional(TypesRefreshSchema),
    }),
  )
  .output(v.object({ created: v.boolean(), token: SecurityCreateServiceTokenTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityDelegatePki = os
  .route({
    method: 'POST',
    path: '/_security/delegate_pki',
    tags: ['security'],
    summary: 'Delegate PKI authentication',
    description:
      "This API implements the exchange of an X509Certificate chain for an Elasticsearch access token.\nThe certificate chain is validated, according to RFC 5280, by sequentially considering the trust configuration of every installed PKI realm that has `delegation.enabled` set to `true`.\nA successfully trusted client certificate is also subject to the validation of the subject distinguished name according to thw `username_pattern` of the respective realm.\n\nThis API is called by smart and trusted proxies, such as Kibana, which terminate the user's TLS session but still want to authenticate the user by using a PKI realm—-​as if the user connected directly to Elasticsearch.\n\nIMPORTANT: The association between the subject public key in the target certificate and the corresponding private key is not validated.\nThis is part of the TLS authentication process and it is delegated to the proxy that calls this API.\nThe proxy is trusted to have performed the TLS authentication and this API translates that authentication into an Elasticsearch access token.\n\n## Required authorization\n\n* Cluster privileges: `all`\n",
  })
  .input(
    v.object({
      x509_certificate_chain: v.pipe(
        v.array(v.string()),
        v.description(
          "The X509Certificate chain, which is represented as an ordered string array.\nEach string in the array is a base64-encoded (Section 4 of RFC4648 - not base64url-encoded) of the certificate's DER encoding.\n\nThe first element is the target certificate that contains the subject distinguished name that is requesting access.\nThis may be followed by additional certificates; each subsequent certificate is used to certify the previous one.",
        ),
      ),
    }),
  )
  .output(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description(
          "An access token associated with the subject distinguished name of the client's certificate.",
        ),
      ),
      expires_in: v.pipe(
        v.number(),
        v.description('The amount of time (in seconds) before the token expires.'),
      ),
      type: v.pipe(v.string(), v.description('The type of token.')),
      authentication: v.optional(SecurityDelegatePkiAuthenticationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityPrivilegeApplicationName = os
  .route({
    method: 'GET',
    path: '/_security/privilege/{application}/{name}',
    tags: ['security'],
    summary: 'Get application privileges',
    description:
      'To use this API, you must have one of the following privileges:\n\n* The `read_security` cluster privilege (or a greater privilege such as `manage_security` or `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(v.object({ application: TypesNameSchema, name: TypesNamesSchema }))
  .output(v.record(v.string(), v.record(v.string(), SecurityPutPrivilegesActionsSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityPrivilegeApplicationName = os
  .route({
    method: 'DELETE',
    path: '/_security/privilege/{application}/{name}',
    tags: ['security'],
    summary: 'Delete application privileges',
    description:
      'To use this API, you must have one of the following privileges:\n\n* The `manage_security` cluster privilege (or a greater privilege such as `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      application: TypesNameSchema,
      name: TypesNamesSchema,
      refresh: v.optional(TypesRefreshSchema),
    }),
  )
  .output(v.record(v.string(), v.record(v.string(), SecurityDeletePrivilegesFoundStatusSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityRoleName = os
  .route({
    method: 'GET',
    path: '/_security/role/{name}',
    tags: ['security'],
    summary: 'Get roles',
    description:
      'Get roles in the native realm.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe get roles API cannot retrieve roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      include_implicit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityGetRoleRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRoleName = os
  .route({
    method: 'POST',
    path: '/_security/role/{name}',
    tags: ['security'],
    summary: 'Create or update roles',
    description:
      'The role management APIs are generally the preferred way to manage roles in the native realm, rather than using file-based role management.\nThe create or update roles API cannot update roles that are defined in roles files.\nFile-based role management is not available in Elastic Serverless.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
      applications: v.optional(
        v.pipe(
          v.array(SecurityTypesApplicationPrivilegesSchema),
          v.description('A list of application privilege entries.'),
        ),
      ),
      cluster: v.optional(
        v.pipe(
          v.array(SecurityTypesClusterPrivilegeSchema),
          v.description(
            'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
          ),
        ),
      ),
      global: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
          ),
        ),
      ),
      indices: v.optional(
        v.pipe(
          v.array(SecurityTypesIndicesPrivilegesSchema),
          v.description('A list of indices permissions entries.'),
        ),
      ),
      remote_indices: v.optional(
        v.pipe(
          v.array(SecurityTypesRemoteIndicesPrivilegesSchema),
          v.description(
            'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
          ),
        ),
      ),
      remote_cluster: v.optional(
        v.pipe(
          v.array(SecurityTypesRemoteClusterPrivilegesSchema),
          v.description('A list of remote cluster permissions entries.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional metadata. Within the metadata object, keys that begin with an underscore (`_`) are reserved for system use.',
          ),
        ),
      ),
      run_as: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
            },
          }),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Optional description of the role descriptor')),
      ),
      transient_metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      role: v.pipe(
        SecurityTypesCreatedStatusSchema,
        v.description('When an existing role is updated, `created` is set to `false`.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityRoleName = os
  .route({
    method: 'PUT',
    path: '/_security/role/{name}',
    tags: ['security'],
    summary: 'Create or update roles',
    description:
      'The role management APIs are generally the preferred way to manage roles in the native realm, rather than using file-based role management.\nThe create or update roles API cannot update roles that are defined in roles files.\nFile-based role management is not available in Elastic Serverless.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
      applications: v.optional(
        v.pipe(
          v.array(SecurityTypesApplicationPrivilegesSchema),
          v.description('A list of application privilege entries.'),
        ),
      ),
      cluster: v.optional(
        v.pipe(
          v.array(SecurityTypesClusterPrivilegeSchema),
          v.description(
            'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
          ),
        ),
      ),
      global: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
          ),
        ),
      ),
      indices: v.optional(
        v.pipe(
          v.array(SecurityTypesIndicesPrivilegesSchema),
          v.description('A list of indices permissions entries.'),
        ),
      ),
      remote_indices: v.optional(
        v.pipe(
          v.array(SecurityTypesRemoteIndicesPrivilegesSchema),
          v.description(
            'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
          ),
        ),
      ),
      remote_cluster: v.optional(
        v.pipe(
          v.array(SecurityTypesRemoteClusterPrivilegesSchema),
          v.description('A list of remote cluster permissions entries.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional metadata. Within the metadata object, keys that begin with an underscore (`_`) are reserved for system use.',
          ),
        ),
      ),
      run_as: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
            },
          }),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Optional description of the role descriptor')),
      ),
      transient_metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      role: v.pipe(
        SecurityTypesCreatedStatusSchema,
        v.description('When an existing role is updated, `created` is set to `false`.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityRoleName = os
  .route({
    method: 'DELETE',
    path: '/_security/role/{name}',
    tags: ['security'],
    summary: 'Delete roles',
    description:
      'Delete roles in the native realm.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe delete roles API cannot remove roles that are defined in roles files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ name: TypesNameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(
    v.object({
      found: v.pipe(
        v.boolean(),
        v.description(
          'If the role is successfully deleted, `found` is `true`.\nOtherwise, `found` is `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityRoleMappingName = os
  .route({
    method: 'GET',
    path: '/_security/role_mapping/{name}',
    tags: ['security'],
    summary: 'Get role mappings',
    description:
      'Role mappings define which roles are assigned to each user.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files.\nThe get role mappings API cannot retrieve role mappings that are defined in role mapping files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ name: TypesNamesSchema }))
  .output(v.record(v.string(), SecurityTypesRoleMappingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRoleMappingName = os
  .route({
    method: 'POST',
    path: '/_security/role_mapping/{name}',
    tags: ['security'],
    summary: 'Create or update role mappings',
    description:
      'Role mappings define which roles are assigned to each user.\nEach mapping has rules that identify users and a list of roles that are granted to those users.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files. The create or update role mappings API cannot update role mappings that are defined in role mapping files.\n\nNOTE: This API does not create roles. Rather, it maps users to existing roles.\nRoles can be created by using the create or update roles API or roles files.\n\n**Role templates**\n\nThe most common use for role mappings is to create a mapping from a known value on the user to a fixed role name.\nFor example, all users in the `cn=admin,dc=example,dc=com` LDAP group should be given the superuser role in Elasticsearch.\nThe `roles` field is used for this purpose.\n\nFor more complex needs, it is possible to use Mustache templates to dynamically determine the names of the roles that should be granted to the user.\nThe `role_templates` field is used for this purpose.\n\nNOTE: To use role templates successfully, the relevant scripting feature must be enabled.\nOtherwise, all attempts to create a role mapping with role templates fail.\n\nAll of the user fields that are available in the role mapping rules are also available in the role templates.\nThus it is possible to assign a user to a role that reflects their username, their groups, or the name of the realm to which they authenticated.\n\nBy default a template is evaluated to produce a single string that is the name of the role which should be assigned to the user.\nIf the format of the template is set to "json" then the template is expected to produce a JSON string or an array of JSON strings for the role names.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Additional metadata that helps define which roles are assigned to each user.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          ),
        ),
      ),
      role_templates: v.optional(
        v.pipe(
          v.array(SecurityTypesRoleTemplateSchema),
          v.description(
            'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          ),
        ),
      ),
      rules: v.optional(
        v.pipe(
          SecurityTypesRoleMappingRuleSchema,
          v.description(
            'The rules that determine which users should be matched by the mapping.\nA rule is a logical condition that is expressed by using a JSON DSL.',
          ),
        ),
      ),
      run_as: v.optional(v.array(v.string())),
    }),
  )
  .output(
    v.object({ created: v.optional(v.boolean()), role_mapping: SecurityTypesCreatedStatusSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityRoleMappingName = os
  .route({
    method: 'PUT',
    path: '/_security/role_mapping/{name}',
    tags: ['security'],
    summary: 'Create or update role mappings',
    description:
      'Role mappings define which roles are assigned to each user.\nEach mapping has rules that identify users and a list of roles that are granted to those users.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files. The create or update role mappings API cannot update role mappings that are defined in role mapping files.\n\nNOTE: This API does not create roles. Rather, it maps users to existing roles.\nRoles can be created by using the create or update roles API or roles files.\n\n**Role templates**\n\nThe most common use for role mappings is to create a mapping from a known value on the user to a fixed role name.\nFor example, all users in the `cn=admin,dc=example,dc=com` LDAP group should be given the superuser role in Elasticsearch.\nThe `roles` field is used for this purpose.\n\nFor more complex needs, it is possible to use Mustache templates to dynamically determine the names of the roles that should be granted to the user.\nThe `role_templates` field is used for this purpose.\n\nNOTE: To use role templates successfully, the relevant scripting feature must be enabled.\nOtherwise, all attempts to create a role mapping with role templates fail.\n\nAll of the user fields that are available in the role mapping rules are also available in the role templates.\nThus it is possible to assign a user to a role that reflects their username, their groups, or the name of the realm to which they authenticated.\n\nBy default a template is evaluated to produce a single string that is the name of the role which should be assigned to the user.\nIf the format of the template is set to "json" then the template is expected to produce a JSON string or an array of JSON strings for the role names.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      refresh: v.optional(TypesRefreshSchema),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Additional metadata that helps define which roles are assigned to each user.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.',
          ),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          ),
        ),
      ),
      role_templates: v.optional(
        v.pipe(
          v.array(SecurityTypesRoleTemplateSchema),
          v.description(
            'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
          ),
        ),
      ),
      rules: v.optional(
        v.pipe(
          SecurityTypesRoleMappingRuleSchema,
          v.description(
            'The rules that determine which users should be matched by the mapping.\nA rule is a logical condition that is expressed by using a JSON DSL.',
          ),
        ),
      ),
      run_as: v.optional(v.array(v.string())),
    }),
  )
  .output(
    v.object({ created: v.optional(v.boolean()), role_mapping: SecurityTypesCreatedStatusSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityRoleMappingName = os
  .route({
    method: 'DELETE',
    path: '/_security/role_mapping/{name}',
    tags: ['security'],
    summary: 'Delete role mappings',
    description:
      'Role mappings define which roles are assigned to each user.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files.\nThe delete role mappings API cannot remove role mappings that are defined in role mapping files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ name: TypesNameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(
    v.object({
      found: v.pipe(
        v.boolean(),
        v.description(
          'If the mapping is successfully deleted, `found` is `true`.\nOtherwise, `found` is `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityUserUsername = os
  .route({
    method: 'GET',
    path: '/_security/user/{username}',
    tags: ['security'],
    summary: 'Get users',
    description:
      'Get information about users in the native realm and built-in users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      username: v.union([
        TypesUsernameSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesUsernameSchema),
        ),
      ]),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityTypesUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserUsername = os
  .route({
    method: 'POST',
    path: '/_security/user/{username}',
    tags: ['security'],
    summary: 'Create or update users',
    description:
      "Add and update users in the native realm.\nA password is required for adding a new user but is optional when updating an existing user.\nTo change a user's password without updating any other fields, use the change password API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
  })
  .input(
    v.object({
      username: TypesUsernameSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'true')),
      email: v.optional(
        v.pipe(
          v.union([v.string(), v.nullable(v.string())]),
          v.description('The email of the user.'),
        ),
      ),
      full_name: v.optional(
        v.pipe(
          v.union([v.string(), v.nullable(v.string())]),
          v.description('The full name of the user.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description('Arbitrary metadata that you want to associate with the user.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description(
            "The user's password.\nPasswords must be at least 6 characters long.\nWhen adding a user, one of `password` or `password_hash` is required.\nWhen updating an existing user, the password is optional, so that other fields on the user (such as their roles) may be updated without modifying the user's password",
          ),
        ),
      ),
      password_hash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
            },
          }),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
          ),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Specifies whether the user is enabled.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      created: v.pipe(
        v.boolean(),
        v.description(
          'A successful call returns a JSON structure that shows whether the user has been created or updated.\nWhen an existing user is updated, `created` is set to `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityUserUsername = os
  .route({
    method: 'PUT',
    path: '/_security/user/{username}',
    tags: ['security'],
    summary: 'Create or update users',
    description:
      "Add and update users in the native realm.\nA password is required for adding a new user but is optional when updating an existing user.\nTo change a user's password without updating any other fields, use the change password API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
  })
  .input(
    v.object({
      username: TypesUsernameSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'true')),
      email: v.optional(
        v.pipe(
          v.union([v.string(), v.nullable(v.string())]),
          v.description('The email of the user.'),
        ),
      ),
      full_name: v.optional(
        v.pipe(
          v.union([v.string(), v.nullable(v.string())]),
          v.description('The full name of the user.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description('Arbitrary metadata that you want to associate with the user.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description(
            "The user's password.\nPasswords must be at least 6 characters long.\nWhen adding a user, one of `password` or `password_hash` is required.\nWhen updating an existing user, the password is optional, so that other fields on the user (such as their roles) may be updated without modifying the user's password",
          ),
        ),
      ),
      password_hash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
            },
          }),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
          ),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Specifies whether the user is enabled.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      created: v.pipe(
        v.boolean(),
        v.description(
          'A successful call returns a JSON structure that shows whether the user has been created or updated.\nWhen an existing user is updated, `created` is set to `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityUserUsername = os
  .route({
    method: 'DELETE',
    path: '/_security/user/{username}',
    tags: ['security'],
    summary: 'Delete users',
    description:
      'Delete users from the native realm.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ username: TypesUsernameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(
    v.object({
      found: v.pipe(
        v.boolean(),
        v.description(
          'If the user is successfully deleted, the request returns `{"found": true}`.\nOtherwise, `found` is set to `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityServiceNamespaceService = os
  .route({
    method: 'GET',
    path: '/_security/service/{namespace}/{service}',
    tags: ['security'],
    summary: 'Get service accounts',
    description:
      'Get a list of service accounts that match the provided path parameters.\nBuilt-in service accounts ship with Elasticsearch in the `elastic` namespace; user-managed service accounts are created with the put user-managed service account API.\n\nNOTE: When `type` is omitted, a request without a namespace reports built-in accounts only, which preserves the response of a whole-cluster listing.\nA request scoped to a namespace reports both kinds, so an account you created is found without naming its kind.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      type: v.optional(
        v.union([
          SecurityGetServiceAccountsServiceAccountTypeSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGetServiceAccountsServiceAccountTypeSchema),
          ),
        ]),
      ),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityGetServiceAccountsServiceAccountInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityServiceNamespaceService = os
  .route({
    method: 'PUT',
    path: '/_security/service/{namespace}/{service}',
    tags: ['security'],
    summary: 'Create user-managed service accounts',
    description:
      'Create a service account in a namespace of your own, or replace one that already exists.\nA replacement is not a partial update: every write applies the defaults, so an account that was disabled and is then written again without `enabled` comes back enabled.\n\nCreating an account whose name still has leftover service tokens is rejected.\nDelete those tokens first.\n\nNOTE: The `elastic` namespace is reserved for the built-in service accounts that ship with Elasticsearch.\nThe `manage_service_account` privilege does not authorize this API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'wait_for')),
      roles: v.pipe(
        v.array(v.string()),
        v.description(
          'The names of the roles to grant to the service account, up to a maximum of 1000.\nThe roles are resolved when the account authenticates, so they do not have to exist yet.',
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the account can authenticate.\nTokens can still be created for a disabled account; they just cannot be used until the account is enabled.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A free-text description of the account, as sent on the last PUT of the account.\nIt has no meaning to Elasticsearch. Absent when the account has no description.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      created: v.pipe(
        v.boolean(),
        v.description(
          'A successful call returns a JSON structure that shows whether the service account has been created or updated.\nWhen an existing service account is replaced, `created` is set to `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityServiceNamespaceService = os
  .route({
    method: 'DELETE',
    path: '/_security/service/{namespace}/{service}',
    tags: ['security'],
    summary: 'Delete user-managed service accounts',
    description:
      'Delete a service account from a namespace of your own.\n\nDeleting an account that still has service tokens is rejected unless `force` is `true`.\nA forced delete leaves the tokens behind: they cannot authenticate while no account of that name exists, and recreating the account is rejected until they are deleted.\n\nNOTE: The `elastic` namespace is reserved for the built-in service accounts that ship with Elasticsearch.\nA name that no user-managed service account could have is rejected rather than reported as not found.\nThe `manage_service_account` privilege does not authorize this API.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      service: TypesServiceSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'wait_for')),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({
      found: v.pipe(
        v.boolean(),
        v.description(
          'If the service account is successfully deleted, the request returns `{"found": true}`.\nOtherwise, the response will have status code 404 and `found` is set to `false`.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserUsernameDisable = os
  .route({
    method: 'POST',
    path: '/_security/user/{username}/_disable',
    tags: ['security'],
    summary: 'Disable users',
    description:
      "Disable users in the native realm.\nBy default, when you create users, they are enabled.\nYou can use this API to revoke a user's access to Elasticsearch.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
  })
  .input(v.object({ username: TypesUsernameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityUserUsernameDisable = os
  .route({
    method: 'PUT',
    path: '/_security/user/{username}/_disable',
    tags: ['security'],
    summary: 'Disable users',
    description:
      "Disable users in the native realm.\nBy default, when you create users, they are enabled.\nYou can use this API to revoke a user's access to Elasticsearch.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
  })
  .input(v.object({ username: TypesUsernameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfileUidDisable = os
  .route({
    method: 'POST',
    path: '/_security/profile/{uid}/_disable',
    tags: ['security'],
    summary: 'Disable a user profile',
    description:
      "Disable user profiles so that they are not visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, its automatically enabled and visible in user profile searches. You can use the disable user profile API to disable a user profile so it’s not visible in these searches.\nTo re-enable a disabled user profile, use the enable user profile API .\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      uid: SecurityTypesUserProfileIdSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityProfileUidDisable = os
  .route({
    method: 'PUT',
    path: '/_security/profile/{uid}/_disable',
    tags: ['security'],
    summary: 'Disable a user profile',
    description:
      "Disable user profiles so that they are not visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, its automatically enabled and visible in user profile searches. You can use the disable user profile API to disable a user profile so it’s not visible in these searches.\nTo re-enable a disabled user profile, use the enable user profile API .\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      uid: SecurityTypesUserProfileIdSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserUsernameEnable = os
  .route({
    method: 'POST',
    path: '/_security/user/{username}/_enable',
    tags: ['security'],
    summary: 'Enable users',
    description:
      'Enable users in the native realm.\nBy default, when you create users, they are enabled.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ username: TypesUsernameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityUserUsernameEnable = os
  .route({
    method: 'PUT',
    path: '/_security/user/{username}/_enable',
    tags: ['security'],
    summary: 'Enable users',
    description:
      'Enable users in the native realm.\nBy default, when you create users, they are enabled.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ username: TypesUsernameSchema, refresh: v.optional(TypesRefreshSchema) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfileUidEnable = os
  .route({
    method: 'POST',
    path: '/_security/profile/{uid}/_enable',
    tags: ['security'],
    summary: 'Enable a user profile',
    description:
      "Enable user profiles to make them visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, it's automatically enabled and visible in user profile searches.\nIf you later disable the user profile, you can use the enable user profile API to make the profile visible in these searches again.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      uid: SecurityTypesUserProfileIdSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityProfileUidEnable = os
  .route({
    method: 'PUT',
    path: '/_security/profile/{uid}/_enable',
    tags: ['security'],
    summary: 'Enable a user profile',
    description:
      "Enable user profiles to make them visible in user profile searches.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nWhen you activate a user profile, it's automatically enabled and visible in user profile searches.\nIf you later disable the user profile, you can use the enable user profile API to make the profile visible in these searches again.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      uid: SecurityTypesUserProfileIdSchema,
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityEnrollKibana = os
  .route({
    method: 'GET',
    path: '/_security/enroll/kibana',
    tags: ['security'],
    summary: 'Enroll Kibana',
    description:
      'Enable a Kibana instance to configure itself for communication with a secured Elasticsearch cluster.\n\nNOTE: This API is currently intended for internal use only by Kibana.\nKibana uses this API internally to configure itself for communications with an Elasticsearch cluster that already has security features enabled.',
  })
  .output(
    v.object({
      token: SecurityEnrollKibanaTokenSchema,
      http_ca: v.pipe(
        v.string(),
        v.description(
          'The CA certificate used to sign the node certificates that Elasticsearch uses for TLS on the HTTP layer.\nThe certificate is returned as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityEnrollNode = os
  .route({
    method: 'GET',
    path: '/_security/enroll/node',
    tags: ['security'],
    summary: 'Enroll a node',
    description:
      'Enroll a new node to allow it to join an existing cluster with security features enabled.\n\nThe response contains all the necessary information for the joining node to bootstrap discovery and security related settings so that it can successfully join the cluster.\nThe response contains key and certificate material that allows the caller to generate valid signed certificates for the HTTP layer of all nodes in the cluster.',
  })
  .output(
    v.object({
      http_ca_key: v.pipe(
        v.string(),
        v.description(
          'The CA private key that can be used by the new node in order to sign its certificate for the HTTP layer, as a Base64 encoded string of the ASN.1 DER encoding of the key.',
        ),
      ),
      http_ca_cert: v.pipe(
        v.string(),
        v.description(
          'The CA certificate that can be used by the new node in order to sign its certificate for the HTTP layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
        ),
      ),
      transport_ca_cert: v.pipe(
        v.string(),
        v.description(
          'The CA certificate that is used to sign the TLS certificate for the transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
        ),
      ),
      transport_key: v.pipe(
        v.string(),
        v.description(
          'The private key that the node can use for TLS for its transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the key.',
        ),
      ),
      transport_cert: v.pipe(
        v.string(),
        v.description(
          'The certificate that the node can use for TLS for its transport layer, as a Base64 encoded string of the ASN.1 DER encoding of the certificate.',
        ),
      ),
      nodes_addresses: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of transport addresses in the form of `host:port` for the nodes that are already members of the cluster.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityPrivilegeBuiltin = os
  .route({
    method: 'GET',
    path: '/_security/privilege/_builtin',
    tags: ['security'],
    summary: 'Get builtin privileges',
    description:
      'Get the list of cluster privileges and index privileges that are available in this version of Elasticsearch.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .output(
    v.object({
      cluster: v.pipe(
        v.array(SecurityTypesClusterPrivilegeSchema),
        v.description(
          'The list of cluster privileges that are understood by this version of Elasticsearch.',
        ),
      ),
      index: v.pipe(
        v.array(TypesIndexNameSchema),
        v.description(
          'The list of index privileges that are understood by this version of Elasticsearch.',
        ),
      ),
      remote_cluster: v.pipe(
        v.array(SecurityTypesRemoteClusterPrivilegeSchema),
        v.description(
          'The list of remote_cluster privileges that are understood by this version of Elasticsearch.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityPrivilege = os
  .route({
    method: 'GET',
    path: '/_security/privilege',
    tags: ['security'],
    summary: 'Get application privileges',
    description:
      'To use this API, you must have one of the following privileges:\n\n* The `read_security` cluster privilege (or a greater privilege such as `manage_security` or `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .output(v.record(v.string(), v.record(v.string(), SecurityPutPrivilegesActionsSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityPrivilege = os
  .route({
    method: 'POST',
    path: '/_security/privilege',
    tags: ['security'],
    summary: 'Create or update application privileges',
    description:
      'To use this API, you must have one of the following privileges:\n\n* The `manage_security` cluster privilege (or a greater privilege such as `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\nApplication names are formed from a prefix, with an optional suffix that conform to the following rules:\n\n* The prefix must begin with a lowercase ASCII letter.\n* The prefix must contain only ASCII letters or digits.\n* The prefix must be at least 3 characters long.\n* If the suffix exists, it must begin with either a dash `-` or `_`.\n* The suffix cannot contain any of the following characters: `\\`, `/`, `*`, `?`, `"`, `<`, `>`, `|`, `,`, `*`.\n* No part of the name can contain whitespace.\n\nPrivilege names must begin with a lowercase ASCII letter and must contain only ASCII letters and digits along with the characters `_`, `-`, and `.`.\n\nAction names can contain any number of printable ASCII characters and must contain at least one of the following characters: `/`, `*`, `:`.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ refresh: v.optional(TypesRefreshSchema) }))
  .output(v.record(v.string(), v.record(v.string(), SecurityTypesCreatedStatusSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityPrivilege = os
  .route({
    method: 'PUT',
    path: '/_security/privilege',
    tags: ['security'],
    summary: 'Create or update application privileges',
    description:
      'To use this API, you must have one of the following privileges:\n\n* The `manage_security` cluster privilege (or a greater privilege such as `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\nApplication names are formed from a prefix, with an optional suffix that conform to the following rules:\n\n* The prefix must begin with a lowercase ASCII letter.\n* The prefix must contain only ASCII letters or digits.\n* The prefix must be at least 3 characters long.\n* If the suffix exists, it must begin with either a dash `-` or `_`.\n* The suffix cannot contain any of the following characters: `\\`, `/`, `*`, `?`, `"`, `<`, `>`, `|`, `,`, `*`.\n* No part of the name can contain whitespace.\n\nPrivilege names must begin with a lowercase ASCII letter and must contain only ASCII letters and digits along with the characters `_`, `-`, and `.`.\n\nAction names can contain any number of printable ASCII characters and must contain at least one of the following characters: `/`, `*`, `:`.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(v.object({ refresh: v.optional(TypesRefreshSchema) }))
  .output(v.record(v.string(), v.record(v.string(), SecurityTypesCreatedStatusSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityPrivilegeApplication = os
  .route({
    method: 'GET',
    path: '/_security/privilege/{application}',
    tags: ['security'],
    summary: 'Get application privileges',
    description:
      'To use this API, you must have one of the following privileges:\n\n* The `read_security` cluster privilege (or a greater privilege such as `manage_security` or `all`).\n* The "Manage Application Privileges" global privilege for the application being referenced in the request.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(v.object({ application: TypesNameSchema }))
  .output(v.record(v.string(), v.record(v.string(), SecurityPutPrivilegesActionsSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityRoleMapping = os
  .route({
    method: 'GET',
    path: '/_security/role_mapping',
    tags: ['security'],
    summary: 'Get role mappings',
    description:
      'Role mappings define which roles are assigned to each user.\nThe role mapping APIs are generally the preferred way to manage role mappings rather than using role mapping files.\nThe get role mappings API cannot retrieve role mappings that are defined in role mapping files.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .output(v.record(v.string(), SecurityTypesRoleMappingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityServiceNamespace = os
  .route({
    method: 'GET',
    path: '/_security/service/{namespace}',
    tags: ['security'],
    summary: 'Get service accounts',
    description:
      'Get a list of service accounts that match the provided path parameters.\nBuilt-in service accounts ship with Elasticsearch in the `elastic` namespace; user-managed service accounts are created with the put user-managed service account API.\n\nNOTE: When `type` is omitted, a request without a namespace reports built-in accounts only, which preserves the response of a whole-cluster listing.\nA request scoped to a namespace reports both kinds, so an account you created is found without naming its kind.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      namespace: TypesNamespaceSchema,
      type: v.optional(
        v.union([
          SecurityGetServiceAccountsServiceAccountTypeSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGetServiceAccountsServiceAccountTypeSchema),
          ),
        ]),
      ),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityGetServiceAccountsServiceAccountInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityService = os
  .route({
    method: 'GET',
    path: '/_security/service',
    tags: ['security'],
    summary: 'Get service accounts',
    description:
      'Get a list of service accounts that match the provided path parameters.\nBuilt-in service accounts ship with Elasticsearch in the `elastic` namespace; user-managed service accounts are created with the put user-managed service account API.\n\nNOTE: When `type` is omitted, a request without a namespace reports built-in accounts only, which preserves the response of a whole-cluster listing.\nA request scoped to a namespace reports both kinds, so an account you created is found without naming its kind.\n\n## Required authorization\n\n* Cluster privileges: `manage_service_account`\n',
  })
  .input(
    v.object({
      type: v.optional(
        v.union([
          SecurityGetServiceAccountsServiceAccountTypeSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGetServiceAccountsServiceAccountTypeSchema),
          ),
        ]),
      ),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityGetServiceAccountsServiceAccountInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityServiceNamespaceServiceCredential = os
  .route({
    method: 'GET',
    path: '/_security/service/{namespace}/{service}/credential',
    tags: ['security'],
    summary: 'Get service account credentials',
    description:
      'To use this API, you must have at least the `read_security` cluster privilege (or a greater privilege such as `manage_service_account` or `manage_security`).\n\nThe response includes service account tokens that were created with the create service account tokens API as well as file-backed tokens from all nodes of the cluster.\n\nNOTE: For tokens backed by the `service_tokens` file, the API collects them from all nodes of the cluster.\nTokens with the same name from different nodes are assumed to be the same token and are only counted once towards the total number of service tokens.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(v.object({ namespace: TypesNamespaceSchema, service: TypesNameSchema }))
  .output(
    v.object({
      service_account: v.string(),
      count: v.number(),
      tokens: v.record(v.string(), TypesMetadataSchema),
      nodes_credentials: v.pipe(
        SecurityGetServiceCredentialsNodesCredentialsSchema,
        v.description('Service account credentials collected from all nodes of the cluster.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySettings = os
  .route({
    method: 'GET',
    path: '/_security/settings',
    tags: ['security'],
    summary: 'Get security index settings',
    description:
      'Get the user-configurable settings for the security internal index (`.security` and associated indices).\nOnly a subset of the index settings — those that are user-configurable—will be shown.\nThis includes:\n\n* `index.auto_expand_replicas`\n* `index.number_of_replicas`\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(v.object({ master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
  .output(
    v.object({
      security: v.pipe(
        SecurityTypesSecuritySettingsSchema,
        v.description(
          'Settings for the index used for most security configuration, including native realm users and roles configured with the API.',
        ),
      ),
      'security-profile': v.pipe(
        SecurityTypesSecuritySettingsSchema,
        v.description('Settings for the index used to store profile information.'),
      ),
      'security-tokens': v.pipe(
        SecurityTypesSecuritySettingsSchema,
        v.description('Settings for the index used to store tokens.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecuritySettings = os
  .route({
    method: 'PUT',
    path: '/_security/settings',
    tags: ['security'],
    summary: 'Update security index settings',
    description:
      'Update the user-configurable settings for the security internal index (`.security` and associated indices). Only a subset of settings are allowed to be modified. This includes `index.auto_expand_replicas` and `index.number_of_replicas`.\n\nNOTE: If `index.auto_expand_replicas` is set, `index.number_of_replicas` will be ignored during updates.\n\nIf a specific index is not in use on the system and settings are provided for it, the request will be rejected.\nThis API does not yet support configuring the settings for indices before they are in use.\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(TypesDurationSchema),
      security: v.optional(
        v.pipe(
          SecurityTypesSecuritySettingsSchema,
          v.description(
            'Settings for the index used for most security configuration, including native realm users and roles configured with the API.',
          ),
        ),
      ),
      'security-profile': v.optional(
        v.pipe(
          SecurityTypesSecuritySettingsSchema,
          v.description('Settings for the index used to store profile information.'),
        ),
      ),
      'security-tokens': v.optional(
        v.pipe(
          SecurityTypesSecuritySettingsSchema,
          v.description('Settings for the index used to store tokens.'),
        ),
      ),
    }),
  )
  .output(v.object({ acknowledged: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityStats = os
  .route({
    method: 'GET',
    path: '/_security/stats',
    tags: ['security'],
    summary: 'Get security stats',
    description:
      'Gather security usage statistics from all node(s) within the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(
    v.object({
      nodes: v.pipe(
        v.record(v.string(), SecurityTypesNodeSecurityStatsSchema),
        v.description('A map of node IDs to security statistics for that node.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityOauth2Token = os
  .route({
    method: 'POST',
    path: '/_security/oauth2/token',
    tags: ['security'],
    summary: 'Get a token',
    description:
      'Create a bearer token for access without requiring basic authentication.\nThe tokens are created by the Elasticsearch Token Service, which is automatically enabled when you configure TLS on the HTTP interface.\nAlternatively, you can explicitly enable the `xpack.security.authc.token.enabled` setting.\nWhen you are running in production mode, a bootstrap check prevents you from enabling the token service unless you also enable TLS on the HTTP interface.\n\nThe get token API takes the same parameters as a typical OAuth 2.0 token API except for the use of a JSON request body.\n\nA successful get token API call returns a JSON structure that contains the access token, the amount of time (seconds) that the token expires in, the type, and the scope if available.\n\nThe tokens returned by the get token API have a finite period of time for which they are valid and after that time period, they can no longer be used.\nThat time period is defined by the `xpack.security.authc.token.timeout` setting.\nIf you want to invalidate a token immediately, you can do so by using the invalidate token API.\n\n## Required authorization\n\n* Cluster privileges: `manage_token`\n',
  })
  .input(
    v.partial(
      v.object({
        grant_type: v.pipe(
          SecurityGetTokenAccessTokenGrantTypeSchema,
          v.description(
            'The type of grant.\nSupported grant types are: `password`, `_kerberos`, `client_credentials`, `refresh_token`, and `_user_managed_service_account`.',
          ),
        ),
        scope: v.pipe(
          v.string(),
          v.description(
            'The scope of the token.\nCurrently tokens are only issued for a scope of FULL regardless of the value sent with the request.',
          ),
        ),
        password: v.pipe(
          TypesPasswordSchema,
          v.description(
            "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.",
          ),
        ),
        kerberos_ticket: v.pipe(
          v.string(),
          v.description(
            'The base64 encoded kerberos ticket.\nIf you specify the `_kerberos` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            'The string that was returned when you created the token, which enables you to extend its life.\nIf you specify the `refresh_token` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          ),
        ),
        service_account_token: v.pipe(
          v.string(),
          v.description(
            'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          ),
        ),
        username: v.pipe(
          TypesUsernameSchema,
          v.description(
            'The username that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nThis parameter is not valid with any other supported grant type.',
          ),
        ),
      }),
    ),
  )
  .output(
    v.object({
      access_token: v.string(),
      expires_in: v.number(),
      scope: v.optional(v.string()),
      type: v.string(),
      refresh_token: v.optional(v.string()),
      kerberos_authentication_response_token: v.optional(v.string()),
      authentication: SecurityGetTokenAuthenticatedUserSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityOauth2Token = os
  .route({
    method: 'DELETE',
    path: '/_security/oauth2/token',
    tags: ['security'],
    summary: 'Invalidate a token',
    description:
      'The access tokens returned by the get token API have a finite period of time for which they are valid.\nAfter that time period, they can no longer be used.\nThe time period is defined by the `xpack.security.authc.token.timeout` setting.\n\nThe refresh tokens returned by the get token API are only valid for 24 hours.\nThey can also be used exactly once.\nIf you want to invalidate one or more access or refresh tokens immediately, use this invalidate token API.\n\nNOTE: While all parameters are optional, at least one of them is required.\nMore specifically, either one of `token` or `refresh_token` parameters is required.\nIf none of these two are specified, then `realm_name` and/or `username` need to be specified.',
  })
  .input(
    v.partial(
      v.object({
        token: v.pipe(
          v.string(),
          v.description(
            'An access token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            'A refresh token.\nThis parameter cannot be used if any of `refresh_token`, `realm_name`, or `username` are used.',
          ),
        ),
        realm_name: v.pipe(
          TypesNameSchema,
          v.description(
            'The name of an authentication realm.\nThis parameter cannot be used with either `refresh_token` or `token`.',
          ),
        ),
        username: v.pipe(
          TypesUsernameSchema,
          v.description(
            'The username of a user.\nThis parameter cannot be used with either `refresh_token` or `token`.',
          ),
        ),
      }),
    ),
  )
  .output(
    v.object({
      error_count: v.pipe(
        v.number(),
        v.description('The number of errors that were encountered when invalidating the tokens.'),
      ),
      error_details: v.optional(
        v.pipe(
          v.array(TypesErrorCauseSchema),
          v.description(
            'Details about the errors.\nThis field is not present in the response when `error_count` is `0`.',
          ),
        ),
      ),
      invalidated_tokens: v.pipe(
        v.number(),
        v.description('The number of the tokens that were invalidated as part of this request.'),
      ),
      previously_invalidated_tokens: v.pipe(
        v.number(),
        v.description('The number of tokens that were already invalidated.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityUser = os
  .route({
    method: 'GET',
    path: '/_security/user',
    tags: ['security'],
    summary: 'Get users',
    description:
      'Get information about users in the native realm and built-in users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.record(v.string(), SecurityTypesUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityUserPrivileges = os
  .route({
    method: 'GET',
    path: '/_security/user/_privileges',
    tags: ['security'],
    summary: 'Get user privileges',
    description:
      'Get the security privileges for the logged in user.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.\nTo check whether a user has a specific list of privileges, use the has privileges API.',
  })
  .output(
    v.object({
      applications: v.array(SecurityTypesApplicationPrivilegesSchema),
      cluster: v.array(v.string()),
      remote_cluster: v.optional(v.array(SecurityTypesRemoteClusterPrivilegesSchema)),
      global: v.array(SecurityTypesGlobalPrivilegeSchema),
      indices: v.array(SecurityTypesUserIndicesPrivilegesSchema),
      remote_indices: v.optional(v.array(SecurityTypesRemoteUserIndicesPrivilegesSchema)),
      run_as: v.array(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfileUid = os
  .route({
    method: 'GET',
    path: '/_security/profile/{uid}',
    tags: ['security'],
    summary: 'Get a user profile',
    description:
      "Get a user's profile using the unique profile ID.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
  })
  .input(
    v.object({
      uid: v.union([
        SecurityTypesUserProfileIdSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SecurityTypesUserProfileIdSchema),
        ),
      ]),
      data: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
    }),
  )
  .output(
    v.object({
      profiles: v.pipe(
        v.array(SecurityTypesUserProfileWithMetadataSchema),
        v.description(
          'A successful call returns the JSON representation of the user profile and its internal versioning numbers.\nThe API returns an empty object if no profile document is found for the provided `uid`.\nThe content of the data field is not returned by default to avoid deserializing a potential large payload.',
        ),
      ),
      errors: v.optional(SecurityGetUserProfileGetUserProfileErrorsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityApiKeyGrant = os
  .route({
    method: 'POST',
    path: '/_security/api_key/grant',
    tags: ['security'],
    summary: 'Grant an API key',
    description:
      'Create an API key on behalf of another user.\nThis API is similar to the create API keys API, however it creates the API key for a user that is different than the user that runs the API.\nThe caller must have authentication credentials for the user on whose behalf the API key will be created.\nIt is not possible to use this API to create an API key without that user\'s credentials.\nThe supported user authentication credential types are:\n\n* username and password\n* Elasticsearch access tokens\n* JWTs\n* service account tokens of user-managed service accounts\n\nThe user, for whom the authentication credentials is provided, can optionally "run as" (impersonate) another user.\nIn this case, the API key will be created on behalf of the impersonated user.\nRun as is not supported with the `_user_managed_service_account` grant type.\n\nThis API is intended be used by applications that need to create and manage API keys for end users, but cannot guarantee that those users have permission to create API keys on their own behalf.\nThe API keys are created by the Elasticsearch API key service, which is automatically enabled.\n\nA successful grant API key API call returns a JSON structure that contains the API key, its unique id, and its name.\nIf applicable, it also returns expiration information for the API key in milliseconds.\n\nBy default, API keys never expire. You can specify expiration information when you create the API keys.\n\n## Required authorization\n\n* Cluster privileges: `grant_api_key`\n',
  })
  .input(
    v.object({
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      api_key: v.pipe(SecurityGrantApiKeyGrantApiKeySchema, v.description('The API key.')),
      grant_type: v.pipe(
        SecurityGrantApiKeyApiKeyGrantTypeSchema,
        v.description(
          'The type of grant. Supported grant types are: `access_token`, `password`, and `_user_managed_service_account`.',
        ),
      ),
      access_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's access token.\nIf you specify the `access_token` grant type, this parameter is required.\nIt is not valid with other grant types.",
          ),
        ),
      ),
      client_authentication: v.optional(
        v.pipe(
          SecurityGrantApiKeyGrantApiKeyClientAuthenticationSchema,
          v.description(
            'The client authentication for a JWT that requires it, which is what is normally sent in the `ES-Client-Authentication` request header.\nIt is valid only with the `access_token` grant type, when the access token is a JWT.',
          ),
        ),
      ),
      service_account_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The service account token of a user-managed service account, as returned by the create service account token API.\nIf you specify the `_user_managed_service_account` grant type, this parameter is required.\nIt is not valid with other grant types.',
          ),
        ),
      ),
      username: v.optional(
        v.pipe(
          TypesUsernameSchema,
          v.description(
            'The user name that identifies the user.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(
          TypesPasswordSchema,
          v.description(
            "The user's password.\nIf you specify the `password` grant type, this parameter is required.\nIt is not valid with other grant types.",
          ),
        ),
      ),
      run_as: v.optional(
        v.pipe(
          TypesUsernameSchema,
          v.description(
            'The name of the user to be impersonated.\nIt is not valid with the `_user_managed_service_account` grant type.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      api_key: v.string(),
      id: TypesIdSchema,
      name: TypesNameSchema,
      expiration: v.optional(TypesEpochTimeUnitMillisSchema),
      encoded: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityUserHasPrivileges = os
  .route({
    method: 'GET',
    path: '/_security/user/_has_privileges',
    tags: ['security'],
    summary: 'Check user privileges',
    description:
      'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
  })
  .input(
    v.partial(
      v.object({
        application: v.array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
        cluster: v.pipe(
          v.array(SecurityTypesClusterPrivilegeSchema),
          v.description('A list of the cluster privileges that you want to check.'),
        ),
        index: v.array(SecurityHasPrivilegesIndexPrivilegesCheckSchema),
      }),
    ),
  )
  .output(
    v.object({
      application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
      cluster: v.record(v.string(), v.boolean()),
      has_all_requested: v.boolean(),
      index: v.record(v.string(), SecurityHasPrivilegesPrivilegesSchema),
      username: TypesUsernameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserHasPrivileges = os
  .route({
    method: 'POST',
    path: '/_security/user/_has_privileges',
    tags: ['security'],
    summary: 'Check user privileges',
    description:
      'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
  })
  .input(
    v.partial(
      v.object({
        application: v.array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema),
        cluster: v.pipe(
          v.array(SecurityTypesClusterPrivilegeSchema),
          v.description('A list of the cluster privileges that you want to check.'),
        ),
        index: v.array(SecurityHasPrivilegesIndexPrivilegesCheckSchema),
      }),
    ),
  )
  .output(
    v.object({
      application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
      cluster: v.record(v.string(), v.boolean()),
      has_all_requested: v.boolean(),
      index: v.record(v.string(), SecurityHasPrivilegesPrivilegesSchema),
      username: TypesUsernameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityUserUserHasPrivileges = os
  .route({
    method: 'GET',
    path: '/_security/user/{user}/_has_privileges',
    tags: ['security'],
    summary: 'Check user privileges',
    description:
      'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
  })
  .input(
    v.object({
      user: TypesNameSchema,
      application: v.optional(v.array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
      cluster: v.optional(
        v.pipe(
          v.array(SecurityTypesClusterPrivilegeSchema),
          v.description('A list of the cluster privileges that you want to check.'),
        ),
      ),
      index: v.optional(v.array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
    }),
  )
  .output(
    v.object({
      application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
      cluster: v.record(v.string(), v.boolean()),
      has_all_requested: v.boolean(),
      index: v.record(v.string(), SecurityHasPrivilegesPrivilegesSchema),
      username: TypesUsernameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityUserUserHasPrivileges = os
  .route({
    method: 'POST',
    path: '/_security/user/{user}/_has_privileges',
    tags: ['security'],
    summary: 'Check user privileges',
    description:
      'Determine whether the specified user has a specified list of privileges.\nAll users can use this API, but only to determine their own privileges.\nTo check the privileges of other users, you must use the run as feature.',
  })
  .input(
    v.object({
      user: TypesNameSchema,
      application: v.optional(v.array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
      cluster: v.optional(
        v.pipe(
          v.array(SecurityTypesClusterPrivilegeSchema),
          v.description('A list of the cluster privileges that you want to check.'),
        ),
      ),
      index: v.optional(v.array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
    }),
  )
  .output(
    v.object({
      application: SecurityHasPrivilegesApplicationsPrivilegesSchema,
      cluster: v.record(v.string(), v.boolean()),
      has_all_requested: v.boolean(),
      index: v.record(v.string(), SecurityHasPrivilegesPrivilegesSchema),
      username: TypesUsernameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfileHasPrivileges = os
  .route({
    method: 'GET',
    path: '/_security/profile/_has_privileges',
    tags: ['security'],
    summary: 'Check user profile privileges',
    description:
      "Determine whether the users associated with the specified user profile IDs have all the requested privileges.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions. Individual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
  })
  .input(
    v.object({
      uids: v.pipe(
        v.array(SecurityTypesUserProfileIdSchema),
        v.description(
          'A list of profile IDs. The privileges are checked for associated users of the profiles.',
        ),
      ),
      privileges: v.pipe(
        SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
        v.description('An object containing all the privileges to be checked.'),
      ),
    }),
  )
  .output(
    v.object({
      has_privilege_uids: v.pipe(
        v.array(SecurityTypesUserProfileIdSchema),
        v.description(
          'The subset of the requested profile IDs of the users that\nhave all the requested privileges.',
        ),
      ),
      errors: v.optional(
        v.pipe(
          SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema,
          v.description(
            'The subset of the requested profile IDs for which an error\nwas encountered. It does not include the missing profile IDs\nor the profile IDs of the users that do not have all the\nrequested privileges. This field is absent if empty.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfileHasPrivileges = os
  .route({
    method: 'POST',
    path: '/_security/profile/_has_privileges',
    tags: ['security'],
    summary: 'Check user profile privileges',
    description:
      "Determine whether the users associated with the specified user profile IDs have all the requested privileges.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions. Individual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
  })
  .input(
    v.object({
      uids: v.pipe(
        v.array(SecurityTypesUserProfileIdSchema),
        v.description(
          'A list of profile IDs. The privileges are checked for associated users of the profiles.',
        ),
      ),
      privileges: v.pipe(
        SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
        v.description('An object containing all the privileges to be checked.'),
      ),
    }),
  )
  .output(
    v.object({
      has_privilege_uids: v.pipe(
        v.array(SecurityTypesUserProfileIdSchema),
        v.description(
          'The subset of the requested profile IDs of the users that\nhave all the requested privileges.',
        ),
      ),
      errors: v.optional(
        v.pipe(
          SecurityHasPrivilegesUserProfileHasPrivilegesUserProfileErrorsSchema,
          v.description(
            'The subset of the requested profile IDs for which an error\nwas encountered. It does not include the missing profile IDs\nor the profile IDs of the users that do not have all the\nrequested privileges. This field is absent if empty.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityOidcAuthenticate = os
  .route({
    method: 'POST',
    path: '/_security/oidc/authenticate',
    tags: ['security'],
    summary: 'Authenticate OpenID Connect',
    description:
      'Exchange an OpenID Connect authentication response message for an Elasticsearch internal access token and refresh token that can be subsequently used for authentication.\n\nElasticsearch exposes all the necessary OpenID Connect related functionality with the OpenID Connect APIs.\nThese APIs are used internally by Kibana in order to provide OpenID Connect based authentication, but can also be used by other, custom web applications or other clients.',
  })
  .input(
    v.object({
      nonce: v.pipe(
        v.string(),
        v.description(
          'Associate a client session with an ID token and mitigate replay attacks.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
        ),
      ),
      realm: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the OpenID Connect realm.\nThis property is useful in cases where multiple realms are defined.',
          ),
        ),
      ),
      redirect_uri: v.pipe(
        v.string(),
        v.description(
          'The URL to which the OpenID Connect Provider redirected the User Agent in response to an authentication request after a successful authentication.\nThis URL must be provided as-is (URL encoded), taken from the body of the response or as the value of a location header in the response from the OpenID Connect Provider.',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Maintain state between the authentication request and the response.\nThis value needs to be the same as the one that was provided to the `/_security/oidc/prepare` API or the one that was generated by Elasticsearch and included in the response to that call.',
        ),
      ),
    }),
  )
  .output(
    v.object({
      access_token: v.pipe(v.string(), v.description('The Elasticsearch access token.')),
      expires_in: v.pipe(v.number(), v.description('The duration (in seconds) of the tokens.')),
      refresh_token: v.pipe(v.string(), v.description('The Elasticsearch refresh token.')),
      type: v.pipe(v.string(), v.description('The type of token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityOidcLogout = os
  .route({
    method: 'POST',
    path: '/_security/oidc/logout',
    tags: ['security'],
    summary: 'Logout of OpenID Connect',
    description:
      'Invalidate an access token and a refresh token that were generated as a response to the `/_security/oidc/authenticate` API.\n\nIf the OpenID Connect authentication realm in Elasticsearch is accordingly configured, the response to this call will contain a URI pointing to the end session endpoint of the OpenID Connect Provider in order to perform single logout.\n\nElasticsearch exposes all the necessary OpenID Connect related functionality with the OpenID Connect APIs.\nThese APIs are used internally by Kibana in order to provide OpenID Connect based authentication, but can also be used by other, custom web applications or other clients.',
  })
  .input(
    v.object({
      token: v.pipe(v.string(), v.description('The access token to be invalidated.')),
      refresh_token: v.optional(
        v.pipe(v.string(), v.description('The refresh token to be invalidated.')),
      ),
    }),
  )
  .output(
    v.object({
      redirect: v.pipe(
        v.string(),
        v.description(
          'A URI that points to the end session endpoint of the OpenID Connect Provider with all the parameters of the logout request as HTTP GET parameters.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityOidcPrepare = os
  .route({
    method: 'POST',
    path: '/_security/oidc/prepare',
    tags: ['security'],
    summary: 'Prepare OpenID connect authentication',
    description:
      'Create an oAuth 2.0 authentication request as a URL string based on the configuration of the OpenID Connect authentication realm in Elasticsearch.\n\nThe response of this API is a URL pointing to the Authorization Endpoint of the configured OpenID Connect Provider, which can be used to redirect the browser of the user in order to continue the authentication process.\n\nElasticsearch exposes all the necessary OpenID Connect related functionality with the OpenID Connect APIs.\nThese APIs are used internally by Kibana in order to provide OpenID Connect based authentication, but can also be used by other, custom web applications or other clients.',
  })
  .input(
    v.partial(
      v.object({
        iss: v.pipe(
          v.string(),
          v.description(
            'In the case of a third party initiated single sign on, this is the issuer identifier for the OP that the RP is to send the authentication request to.\nIt cannot be specified when *realm* is specified.\nOne of *realm* or *iss* is required.',
          ),
        ),
        login_hint: v.pipe(
          v.string(),
          v.description(
            'In the case of a third party initiated single sign on, it is a string value that is included in the authentication request as the *login_hint* parameter.\nThis parameter is not valid when *realm* is specified.',
          ),
        ),
        nonce: v.pipe(
          v.string(),
          v.description(
            'The value used to associate a client session with an ID token and to mitigate replay attacks.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
          ),
        ),
        realm: v.pipe(
          v.string(),
          v.description(
            'The name of the OpenID Connect realm in Elasticsearch the configuration of which should be used in order to generate the authentication request.\nIt cannot be specified when *iss* is specified.\nOne of *realm* or *iss* is required.',
          ),
        ),
        state: v.pipe(
          v.string(),
          v.description(
            'The value used to maintain state between the authentication request and the response, typically used as a Cross-Site Request Forgery mitigation.\nIf the caller of the API does not provide a value, Elasticsearch will generate one with sufficient entropy and return it in the response.',
          ),
        ),
      }),
    ),
  )
  .output(
    v.object({
      nonce: v.string(),
      realm: v.string(),
      redirect: v.pipe(
        v.string(),
        v.description(
          'A URI that points to the authorization endpoint of the OpenID Connect Provider with all the parameters of the authentication request as HTTP GET parameters.',
        ),
      ),
      state: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityQueryApiKey = os
  .route({
    method: 'GET',
    path: '/_security/_query/api_key',
    tags: ['security'],
    summary: 'Find API keys with a query',
    description:
      'Get a paginated list of API keys and their information.\nYou can optionally filter the results with a query.\n\nTo use this API, you must have at least the `manage_own_api_key` or the `read_security` cluster privileges.\nIf you have only the `manage_own_api_key` privilege, this API returns only the API keys that you own.\nIf you have the `read_security`, `manage_api_key`, or greater privileges (including `manage_security`), this API returns all API keys regardless of ownership.\nRefer to the linked documentation for examples of how to find API keys:\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`,`read_security`\n',
  })
  .input(
    v.object({
      with_limited_by: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      aggregations: v.optional(
        v.pipe(
          v.record(v.string(), SecurityQueryApiKeysApiKeyAggregationContainerSchema),
          v.description(
            'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          SecurityQueryApiKeysApiKeyQueryContainerSchema,
          v.description(
            'A query to filter which API keys to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following public information associated with an API key: `id`, `type`, `name`,\n`creation`, `expiration`, `invalidated`, `invalidation`, `username`, `realm`, and `metadata`.\n\nNOTE: The queryable string values associated with API keys are internally mapped as keywords.\nConsequently, if no `analyzer` parameter is specified for a `match` query, then the provided match query string is interpreted as a single keyword value.\nSuch a match query is hence equivalent to a `term` query.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            'The sort definition.\nOther than `id`, all public fields of an API key are eligible for sorting.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
            },
          }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description('The search after definition.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.number(), v.description('The total number of API keys found.')),
      count: v.pipe(v.number(), v.description('The number of API keys returned in the response.')),
      api_keys: v.pipe(
        v.array(SecurityTypesApiKeySchema),
        v.description('A list of API key information.'),
      ),
      aggregations: v.optional(
        v.pipe(
          v.record(v.string(), SecurityQueryApiKeysApiKeyAggregateSchema),
          v.description('The aggregations result, if requested.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityQueryApiKey = os
  .route({
    method: 'POST',
    path: '/_security/_query/api_key',
    tags: ['security'],
    summary: 'Find API keys with a query',
    description:
      'Get a paginated list of API keys and their information.\nYou can optionally filter the results with a query.\n\nTo use this API, you must have at least the `manage_own_api_key` or the `read_security` cluster privileges.\nIf you have only the `manage_own_api_key` privilege, this API returns only the API keys that you own.\nIf you have the `read_security`, `manage_api_key`, or greater privileges (including `manage_security`), this API returns all API keys regardless of ownership.\nRefer to the linked documentation for examples of how to find API keys:\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`,`read_security`\n',
  })
  .input(
    v.object({
      with_limited_by: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      aggregations: v.optional(
        v.pipe(
          v.record(v.string(), SecurityQueryApiKeysApiKeyAggregationContainerSchema),
          v.description(
            'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          SecurityQueryApiKeysApiKeyQueryContainerSchema,
          v.description(
            'A query to filter which API keys to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following public information associated with an API key: `id`, `type`, `name`,\n`creation`, `expiration`, `invalidated`, `invalidation`, `username`, `realm`, and `metadata`.\n\nNOTE: The queryable string values associated with API keys are internally mapped as keywords.\nConsequently, if no `analyzer` parameter is specified for a `match` query, then the provided match query string is interpreted as a single keyword value.\nSuch a match query is hence equivalent to a `term` query.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            'The sort definition.\nOther than `id`, all public fields of an API key are eligible for sorting.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
            },
          }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description('The search after definition.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.number(), v.description('The total number of API keys found.')),
      count: v.pipe(v.number(), v.description('The number of API keys returned in the response.')),
      api_keys: v.pipe(
        v.array(SecurityTypesApiKeySchema),
        v.description('A list of API key information.'),
      ),
      aggregations: v.optional(
        v.pipe(
          v.record(v.string(), SecurityQueryApiKeysApiKeyAggregateSchema),
          v.description('The aggregations result, if requested.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityQueryRole = os
  .route({
    method: 'GET',
    path: '/_security/_query/role',
    tags: ['security'],
    summary: 'Find roles with a query',
    description:
      'Get roles in a paginated manner.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe query roles API does not retrieve roles that are defined in roles files, nor built-in ones.\nYou can optionally filter the results with a query.\nAlso, the results can be paginated and sorted.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          SecurityQueryRoleRoleQueryContainerSchema,
          v.description(
            'A query to filter which roles to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with roles: `name`, `description`, `metadata`,\n`applications.application`, `applications.privileges`, and `applications.resources`.',
          ),
        ),
      ),
      from: v.pipe(
        v.optional(v.number(), 0),
        v.description(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            'The sort definition.\nYou can sort on `name`, `description`, `metadata`, `applications.application`, `applications.privileges`,\nand `applications.resources`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
          ),
        ),
      ),
      size: v.pipe(
        v.optional(v.number(), 10),
        v.description(
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description('The search after definition.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.number(), v.description('The total number of roles found.')),
      count: v.pipe(v.number(), v.description('The number of roles returned in the response.')),
      roles: v.pipe(
        v.array(SecurityQueryRoleQueryRoleSchema),
        v.description(
          'A list of roles that match the query.\nThe returned role format is an extension of the role definition format.\nIt adds the `transient_metadata.enabled` and the `_sort` fields.\n`transient_metadata.enabled` is set to `false` in case the role is automatically disabled, for example when the role grants privileges that are not allowed by the installed license.\n`_sort` is present when the search query sorts on some field.\nIt contains the array of values that have been used for sorting.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityQueryRole = os
  .route({
    method: 'POST',
    path: '/_security/_query/role',
    tags: ['security'],
    summary: 'Find roles with a query',
    description:
      'Get roles in a paginated manner.\nThe role management APIs are generally the preferred way to manage roles, rather than using file-based role management.\nThe query roles API does not retrieve roles that are defined in roles files, nor built-in ones.\nYou can optionally filter the results with a query.\nAlso, the results can be paginated and sorted.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          SecurityQueryRoleRoleQueryContainerSchema,
          v.description(
            'A query to filter which roles to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with roles: `name`, `description`, `metadata`,\n`applications.application`, `applications.privileges`, and `applications.resources`.',
          ),
        ),
      ),
      from: v.pipe(
        v.optional(v.number(), 0),
        v.description(
          'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            'The sort definition.\nYou can sort on `name`, `description`, `metadata`, `applications.application`, `applications.privileges`,\nand `applications.resources`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
          ),
        ),
      ),
      size: v.pipe(
        v.optional(v.number(), 10),
        v.description(
          'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description('The search after definition.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.number(), v.description('The total number of roles found.')),
      count: v.pipe(v.number(), v.description('The number of roles returned in the response.')),
      roles: v.pipe(
        v.array(SecurityQueryRoleQueryRoleSchema),
        v.description(
          'A list of roles that match the query.\nThe returned role format is an extension of the role definition format.\nIt adds the `transient_metadata.enabled` and the `_sort` fields.\n`transient_metadata.enabled` is set to `false` in case the role is automatically disabled, for example when the role grants privileges that are not allowed by the installed license.\n`_sort` is present when the search query sorts on some field.\nIt contains the array of values that have been used for sorting.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityQueryUser = os
  .route({
    method: 'GET',
    path: '/_security/_query/user',
    tags: ['security'],
    summary: 'Find users with a query',
    description:
      'Get information for users in a paginated manner.\nYou can optionally filter the results with a query.\n\nNOTE: As opposed to the get user API, built-in users are excluded from the result.\nThis API is only for native users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(
        v.pipe(
          SecurityQueryUserUserQueryContainerSchema,
          v.description(
            'A query to filter which users to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with user: `username`, `roles`, `enabled`, `full_name`, and `email`.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            'The sort definition.\nFields eligible for sorting are: `username`, `roles`, `enabled`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
            },
          }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description('The search after definition'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.number(), v.description('The total number of users found.')),
      count: v.pipe(v.number(), v.description('The number of users returned in the response.')),
      users: v.pipe(
        v.array(SecurityQueryUserQueryUserSchema),
        v.description('A list of users that match the query.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityQueryUser = os
  .route({
    method: 'POST',
    path: '/_security/_query/user',
    tags: ['security'],
    summary: 'Find users with a query',
    description:
      'Get information for users in a paginated manner.\nYou can optionally filter the results with a query.\n\nNOTE: As opposed to the get user API, built-in users are excluded from the result.\nThis API is only for native users.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n',
  })
  .input(
    v.object({
      with_profile_uid: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(
        v.pipe(
          SecurityQueryUserUserQueryContainerSchema,
          v.description(
            'A query to filter which users to return.\nIf the query parameter is missing, it is equivalent to a `match_all` query.\nThe query supports a subset of query types, including `match_all`, `bool`, `term`, `terms`, `match`,\n`ids`, `prefix`, `wildcard`, `exists`, `range`, and `simple_query_string`.\nYou can query the following information associated with user: `username`, `roles`, `enabled`, `full_name`, and `email`.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            'The sort definition.\nFields eligible for sorting are: `username`, `roles`, `enabled`.\nIn addition, sort can also be applied to the `_doc` field to sort by index order.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
            },
          }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          ),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description('The search after definition'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(v.number(), v.description('The total number of users found.')),
      count: v.pipe(v.number(), v.description('The number of users returned in the response.')),
      users: v.pipe(
        v.array(SecurityQueryUserQueryUserSchema),
        v.description('A list of users that match the query.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecuritySamlAuthenticate = os
  .route({
    method: 'POST',
    path: '/_security/saml/authenticate',
    tags: ['security'],
    summary: 'Authenticate SAML',
    description:
      'Submit a SAML response message to Elasticsearch for consumption.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThe SAML message that is submitted can be:\n\n* A response to a SAML authentication request that was previously created using the SAML prepare authentication API.\n* An unsolicited SAML message in the case of an IdP-initiated single sign-on (SSO) flow.\n\nIn either case, the SAML message needs to be a base64 encoded XML document with a root element of `<Response>`.\n\nAfter successful validation, Elasticsearch responds with an Elasticsearch internal access token and refresh token that can be subsequently used for authentication.\nThis API endpoint essentially exchanges SAML responses that indicate successful authentication in the IdP for Elasticsearch access and refresh tokens, which can be used for authentication against Elasticsearch.',
  })
  .input(
    v.object({
      content: v.pipe(
        v.string(),
        v.description(
          "The SAML response as it was sent by the user's browser, usually a Base64 encoded XML document.",
        ),
      ),
      ids: v.pipe(
        TypesIdsSchema,
        v.description(
          'A JSON array with all the valid SAML Request Ids that the caller of the API has for the current user.',
        ),
      ),
      realm: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the realm that should authenticate the SAML response. Useful in cases where many SAML realms are defined.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('The access token that was generated by Elasticsearch.'),
      ),
      username: v.pipe(v.string(), v.description("The authenticated user's name.")),
      expires_in: v.pipe(
        v.number(),
        v.description('The amount of time (in seconds) left until the token expires.'),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description('The refresh token that was generated by Elasticsearch.'),
      ),
      realm: v.pipe(
        v.string(),
        v.description('The name of the realm where the user was authenticated.'),
      ),
      in_response_to: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the request that initiated the authentication process.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecuritySamlCompleteLogout = os
  .route({
    method: 'POST',
    path: '/_security/saml/complete_logout',
    tags: ['security'],
    summary: 'Logout of SAML completely',
    description:
      'Verifies the logout response sent from the SAML IdP.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThe SAML IdP may send a logout response back to the SP after handling the SP-initiated SAML Single Logout.\nThis API verifies the response by ensuring the content is relevant and validating its signature.\nAn empty response is returned if the verification process is successful.\nThe response can be sent by the IdP with either the HTTP-Redirect or the HTTP-Post binding.\nThe caller of this API must prepare the request accordingly so that this API can handle either of them.',
  })
  .input(
    v.object({
      realm: v.pipe(
        v.string(),
        v.description(
          'The name of the SAML realm in Elasticsearch for which the configuration is used to verify the logout response.',
        ),
      ),
      ids: v.pipe(
        TypesIdsSchema,
        v.description(
          'A JSON array with all the valid SAML Request Ids that the caller of the API has for the current user.',
        ),
      ),
      query_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the SAML IdP sends the logout response with the HTTP-Redirect binding, this field must be set to the query string of the redirect URI.',
          ),
        ),
      ),
      content: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the SAML IdP sends the logout response with the HTTP-Post binding, this field must be set to the value of the SAMLResponse form parameter from the logout response.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecuritySamlInvalidate = os
  .route({
    method: 'POST',
    path: '/_security/saml/invalidate',
    tags: ['security'],
    summary: 'Invalidate SAML',
    description:
      'Submit a SAML LogoutRequest message to Elasticsearch for consumption.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThe logout request comes from the SAML IdP during an IdP initiated Single Logout.\nThe custom web application can use this API to have Elasticsearch process the `LogoutRequest`.\nAfter successful validation of the request, Elasticsearch invalidates the access token and refresh token that corresponds to that specific SAML principal and provides a URL that contains a SAML LogoutResponse message.\nThus the user can be redirected back to their IdP.',
  })
  .input(
    v.object({
      acs: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Assertion Consumer Service URL that matches the one of the SAML realm in Elasticsearch that should be used. You must specify either this parameter or the `realm` parameter.',
          ),
        ),
      ),
      query_string: v.pipe(
        v.string(),
        v.description(
          "The query part of the URL that the user was redirected to by the SAML IdP to initiate the Single Logout.\nThis query should include a single parameter named `SAMLRequest` that contains a SAML logout request that is deflated and Base64 encoded.\nIf the SAML IdP has signed the logout request, the URL should include two extra parameters named `SigAlg` and `Signature` that contain the algorithm used for the signature and the signature value itself.\nIn order for Elasticsearch to be able to verify the IdP's signature, the value of the `query_string` field must be an exact match to the string provided by the browser.\nThe client application must not attempt to parse or process the string in any way.",
        ),
      ),
      realm: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the SAML realm in Elasticsearch the configuration. You must specify either this parameter or the `acs` parameter.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      invalidated: v.pipe(
        v.number(),
        v.description('The number of tokens that were invalidated as part of this logout.'),
      ),
      realm: v.pipe(
        v.string(),
        v.description(
          'The realm name of the SAML realm in Elasticsearch that authenticated the user.',
        ),
      ),
      redirect: v.pipe(
        v.string(),
        v.description(
          'A SAML logout response as a parameter so that the user can be redirected back to the SAML IdP.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecuritySamlLogout = os
  .route({
    method: 'POST',
    path: '/_security/saml/logout',
    tags: ['security'],
    summary: 'Logout of SAML',
    description:
      'Submits a request to invalidate an access token and refresh token.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThis API invalidates the tokens that were generated for a user by the SAML authenticate API.\nIf the SAML realm in Elasticsearch is configured accordingly and the SAML IdP supports this, the Elasticsearch response contains a URL to redirect the user to the IdP that contains a SAML logout request (starting an SP-initiated SAML Single Logout).',
  })
  .input(
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'The access token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent token that was received after refreshing the original one by using a `refresh_token`.',
        ),
      ),
      refresh_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The refresh token that was returned as a response to calling the SAML authenticate API.\nAlternatively, the most recent refresh token that was received after refreshing the original access token.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      redirect: v.pipe(
        v.string(),
        v.description(
          'A URL that contains a SAML logout request as a parameter.\nYou can use this URL to be redirected back to the SAML IdP and to initiate Single Logout.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecuritySamlPrepare = os
  .route({
    method: 'POST',
    path: '/_security/saml/prepare',
    tags: ['security'],
    summary: 'Prepare SAML authentication',
    description:
      'Create a SAML authentication request (`<AuthnRequest>`) as a URL string based on the configuration of the respective SAML realm in Elasticsearch.\n\nNOTE: This API is intended for use by custom web applications other than Kibana.\nIf you are using Kibana, refer to the documentation for configuring SAML single-sign-on on the Elastic Stack.\n\nThis API returns a URL pointing to the SAML Identity Provider.\nYou can use the URL to redirect the browser of the user in order to continue the authentication process.\nThe URL includes a single parameter named `SAMLRequest`, which contains a SAML Authentication request that is deflated and Base64 encoded.\nIf the configuration dictates that SAML authentication requests should be signed, the URL has two extra parameters named `SigAlg` and `Signature`.\nThese parameters contain the algorithm used for the signature and the signature value itself.\nIt also returns a random string that uniquely identifies this SAML Authentication request.\nThe caller of this API needs to store this identifier as it needs to be used in a following step of the authentication process.',
  })
  .input(
    v.partial(
      v.object({
        acs: v.pipe(
          v.string(),
          v.description(
            'The Assertion Consumer Service URL that matches the one of the SAML realms in Elasticsearch.\nThe realm is used to generate the authentication request. You must specify either this parameter or the `realm` parameter.',
          ),
        ),
        realm: v.pipe(
          v.string(),
          v.description(
            'The name of the SAML realm in Elasticsearch for which the configuration is used to generate the authentication request.\nYou must specify either this parameter or the `acs` parameter.',
          ),
        ),
        relay_state: v.pipe(
          v.string(),
          v.description(
            'A string that will be included in the redirect URL that this API returns as the `RelayState` query parameter.\nIf the Authentication Request is signed, this value is used as part of the signature computation.',
          ),
        ),
      }),
    ),
  )
  .output(
    v.object({
      id: v.pipe(
        TypesIdSchema,
        v.description(
          'A unique identifier for the SAML Request to be stored by the caller of the API.',
        ),
      ),
      realm: v.pipe(
        v.string(),
        v.description(
          'The name of the Elasticsearch realm that was used to construct the authentication request.',
        ),
      ),
      redirect: v.pipe(v.string(), v.description('The URL to redirect the user to.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySamlMetadataRealmName = os
  .route({
    method: 'GET',
    path: '/_security/saml/metadata/{realm_name}',
    tags: ['security'],
    summary: 'Create SAML service provider metadata',
    description:
      'Generate SAML metadata for a SAML 2.0 Service Provider.\n\nThe SAML 2.0 specification provides a mechanism for Service Providers to describe their capabilities and configuration using a metadata file.\nThis API generates Service Provider metadata based on the configuration of a SAML realm in Elasticsearch.',
  })
  .input(v.object({ realm_name: TypesNameSchema }))
  .output(
    v.object({
      metadata: v.pipe(
        v.string(),
        v.description(
          "An XML string that contains a SAML Service Provider's metadata for the realm.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityProfileSuggest = os
  .route({
    method: 'GET',
    path: '/_security/profile/_suggest',
    tags: ['security'],
    summary: 'Suggest a user profile',
    description:
      "Get suggestions for user profiles that match specified search criteria.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
  })
  .input(
    v.object({
      data: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
          ),
        ),
      ),
      size: v.optional(
        v.pipe(v.optional(v.number(), 10), v.description('The number of profiles to return.')),
      ),
      hint: v.optional(
        v.pipe(
          SecuritySuggestUserProfilesHintSchema,
          v.description(
            "Extra search criteria to improve relevance of the suggestion result.\nProfiles matching the spcified hint are ranked higher in the response.\nProfiles not matching the hint aren't excluded from the response as long as the profile matches the `name` field query.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        SecuritySuggestUserProfilesTotalUserProfilesSchema,
        v.description('Metadata about the number of matching profiles.'),
      ),
      took: v.pipe(
        v.number(),
        v.description('The number of milliseconds it took Elasticsearch to run the request.'),
      ),
      profiles: v.pipe(
        v.array(SecurityTypesUserProfileSchema),
        v.description(
          'A list of profile documents, ordered by relevance, that match the search criteria.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfileSuggest = os
  .route({
    method: 'POST',
    path: '/_security/profile/_suggest',
    tags: ['security'],
    summary: 'Suggest a user profile',
    description:
      "Get suggestions for user profiles that match specified search criteria.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\n## Required authorization\n\n* Cluster privileges: `read_security`\n",
  })
  .input(
    v.object({
      data: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
          ),
        ),
      ),
      size: v.optional(
        v.pipe(v.optional(v.number(), 10), v.description('The number of profiles to return.')),
      ),
      hint: v.optional(
        v.pipe(
          SecuritySuggestUserProfilesHintSchema,
          v.description(
            "Extra search criteria to improve relevance of the suggestion result.\nProfiles matching the spcified hint are ranked higher in the response.\nProfiles not matching the hint aren't excluded from the response as long as the profile matches the `name` field query.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      total: v.pipe(
        SecuritySuggestUserProfilesTotalUserProfilesSchema,
        v.description('Metadata about the number of matching profiles.'),
      ),
      took: v.pipe(
        v.number(),
        v.description('The number of milliseconds it took Elasticsearch to run the request.'),
      ),
      profiles: v.pipe(
        v.array(SecurityTypesUserProfileSchema),
        v.description(
          'A list of profile documents, ordered by relevance, that match the search criteria.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityApiKeyId = os
  .route({
    method: 'PUT',
    path: '/_security/api_key/{id}',
    tags: ['security'],
    summary: 'Update an API key',
    description:
      "Update attributes of an existing API key.\nThis API supports updates to an API key's access scope, expiration, and metadata.\n\nTo use this API, you must have at least the `manage_own_api_key` cluster privilege.\nUsers can only update API keys that they created or that were granted to them.\nTo update another user’s API key, use the `run_as` feature to submit a request on behalf of another user.\n\nIMPORTANT: It's not possible to use an API key as the authentication credential for this API. The owner user’s credentials are required.\n\nUse this API to update API keys created by the create API key or grant API Key APIs.\nIf you need to apply the same update to many API keys, you can use the bulk update API keys API to reduce overhead.\nIt's not possible to update expired API keys or API keys that have been invalidated by the invalidate API key API.\n\nThe access scope of an API key is derived from the `role_descriptors` you specify in the request and a snapshot of the owner user's permissions at the time of the request.\nThe snapshot of the owner's permissions is updated automatically on every call.\n\nIMPORTANT: If you don't specify `role_descriptors` in the request, a call to this API might still change the API key's access scope.\nThis change can occur if the owner user's permissions have changed since the API key was created or last modified.\n\n## Required authorization\n\n* Cluster privileges: `manage_own_api_key`\n",
  })
  .input(
    v.object({
      id: TypesIdSchema,
      role_descriptors: v.optional(
        v.pipe(
          v.record(v.string(), SecurityTypesRoleDescriptorSchema),
          v.description(
            "The role descriptors to assign to this API key.\nThe API key's effective permissions are an intersection of its assigned privileges and the point in time snapshot of permissions of the owner user.\nYou can assign new privileges by specifying them in this parameter.\nTo remove assigned privileges, you can supply an empty `role_descriptors` parameter, that is to say, an empty object `{}`.\nIf an API key has no assigned privileges, it inherits the owner user's full permissions.\nThe snapshot of the owner's permissions is always updated, whether you supply the `role_descriptors` parameter or not.\nThe structure of a role descriptor is the same as the request for the create API keys API.",
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata that you want to associate with the API key.\nIt supports a nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.\nWhen specified, this value fully replaces the metadata previously associated with the API key.',
          ),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The expiration time for the API key.\nBy default, API keys never expire.\nThis property can be omitted to leave the expiration unchanged.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      updated: v.pipe(
        v.boolean(),
        v.description(
          "If `true`, the API key was updated.\nIf `false`, the API key didn't change because no change was detected.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityCrossClusterApiKeyId = os
  .route({
    method: 'PUT',
    path: '/_security/cross_cluster/api_key/{id}',
    tags: ['security'],
    summary: 'Update a cross-cluster API key',
    description:
      "Update the attributes of an existing cross-cluster API key, which is used for API key based remote cluster access.\n\nTo use this API, you must have at least the `manage_security` cluster privilege.\nUsers can only update API keys that they created.\nTo update another user's API key, use the `run_as` feature to submit a request on behalf of another user.\n\nIMPORTANT: It's not possible to use an API key as the authentication credential for this API.\nTo update an API key, the owner user's credentials are required.\n\nIt's not possible to update expired API keys, or API keys that have been invalidated by the invalidate API key API.\n\nThis API supports updates to an API key's access scope, metadata, and expiration.\nThe owner user's information, such as the `username` and `realm`, is also updated automatically on every call.\n\nNOTE: This API cannot update REST API keys, which should be updated by either the update API key or bulk update API keys API.\n\nTo learn more about how to use this API, refer to the [Update cross cluter API key API examples page](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/update-cc-api-key-examples).\n\n## Required authorization\n\n* Cluster privileges: `manage_security`\n",
  })
  .input(
    v.object({
      id: TypesIdSchema,
      access: v.pipe(
        SecurityTypesAccessSchema,
        v.description(
          'The access to be granted to this API key.\nThe access is composed of permissions for cross cluster search and cross cluster replication.\nAt least one of them must be specified.\nWhen specified, the new access assignment fully replaces the previously assigned access.',
        ),
      ),
      expiration: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The expiration time for the API key.\nBy default, API keys never expire. This property can be omitted to leave the value unchanged.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Arbitrary metadata that you want to associate with the API key.\nIt supports nested data structure.\nWithin the metadata object, keys beginning with `_` are reserved for system usage.\nWhen specified, this information fully replaces metadata previously associated with the API key.',
          ),
        ),
      ),
      certificate_identity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The certificate identity to associate with this API key.\nThis field is used to restrict the API key to connections authenticated by a specific TLS certificate.\nThe value should match the certificate's distinguished name (DN) pattern.\nWhen specified, this fully replaces any previously assigned certificate identity.\nTo clear an existing certificate identity, explicitly set this field to `null`.\nWhen omitted, the existing certificate identity remains unchanged.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      updated: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the API key was updated.\nIf `false`, the API key didn’t change because no change was detected.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityProfileUidData = os
  .route({
    method: 'POST',
    path: '/_security/profile/{uid}/_data',
    tags: ['security'],
    summary: 'Update user profile data',
    description:
      "Update specific data for the user profile that is associated with a unique ID.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nTo use this API, you must have one of the following privileges:\n\n* The `manage_user_profile` cluster privilege.\n* The `update_profile_data` global privilege for the namespaces that are referenced in the request.\n\nThis API updates the `labels` and `data` fields of an existing user profile document with JSON objects.\nNew keys and their values are added to the profile document and conflicting keys are replaced by data that's included in the request.\n\nFor both labels and data, content is namespaced by the top-level fields.\nThe `update_profile_data` global privilege grants privileges for updating only the allowed namespaces.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      uid: SecurityTypesUserProfileIdSchema,
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      labels: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
          ),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityProfileUidData = os
  .route({
    method: 'PUT',
    path: '/_security/profile/{uid}/_data',
    tags: ['security'],
    summary: 'Update user profile data',
    description:
      "Update specific data for the user profile that is associated with a unique ID.\n\nNOTE: The user profile feature is designed only for use by Kibana and Elastic's Observability, Enterprise Search, and Elastic Security solutions.\nIndividual users and external applications should not call this API directly.\nElastic reserves the right to change or remove this feature in future releases without prior notice.\n\nTo use this API, you must have one of the following privileges:\n\n* The `manage_user_profile` cluster privilege.\n* The `update_profile_data` global privilege for the namespaces that are referenced in the request.\n\nThis API updates the `labels` and `data` fields of an existing user profile document with JSON objects.\nNew keys and their values are added to the profile document and conflicting keys are replaced by data that's included in the request.\n\nFor both labels and data, content is namespaced by the top-level fields.\nThe `update_profile_data` global privilege grants privileges for updating only the allowed namespaces.\n\n## Required authorization\n\n* Cluster privileges: `manage_user_profile`\n",
  })
  .input(
    v.object({
      uid: SecurityTypesUserProfileIdSchema,
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      labels: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
          ),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
