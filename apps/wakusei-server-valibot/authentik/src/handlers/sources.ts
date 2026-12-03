import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthorizationCodeAuthMethodEnumSchema,
  BindingTypeEnumSchema,
  DigestAlgorithmEnumSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupKerberosSourceConnectionSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupOAuthSourceConnectionSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupPlexSourceConnectionSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionSchema,
  GroupSourceConnectionSchema,
  GroupTelegramSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionSchema,
  KadminTypeEnumSchema,
  KerberosSourceRequestSchema,
  KerberosSourceSchema,
  LDAPDebugSchema,
  LDAPSourceRequestSchema,
  LDAPSourceSchema,
  OAuthSourceRequestSchema,
  OAuthSourceSchema,
  PKCEMethodEnumSchema,
  PaginatedGroupKerberosSourceConnectionListSchema,
  PaginatedGroupLDAPSourceConnectionListSchema,
  PaginatedGroupOAuthSourceConnectionListSchema,
  PaginatedGroupPlexSourceConnectionListSchema,
  PaginatedGroupSAMLSourceConnectionListSchema,
  PaginatedGroupSourceConnectionListSchema,
  PaginatedGroupTelegramSourceConnectionListSchema,
  PaginatedKerberosSourceListSchema,
  PaginatedLDAPSourceListSchema,
  PaginatedOAuthSourceListSchema,
  PaginatedPlexSourceListSchema,
  PaginatedSAMLSourceListSchema,
  PaginatedSCIMSourceGroupListSchema,
  PaginatedSCIMSourceListSchema,
  PaginatedSCIMSourceUserListSchema,
  PaginatedSourceListSchema,
  PaginatedTelegramSourceListSchema,
  PaginatedUserKerberosSourceConnectionListSchema,
  PaginatedUserLDAPSourceConnectionListSchema,
  PaginatedUserOAuthSourceConnectionListSchema,
  PaginatedUserPlexSourceConnectionListSchema,
  PaginatedUserSAMLSourceConnectionListSchema,
  PaginatedUserSourceConnectionListSchema,
  PaginatedUserTelegramSourceConnectionListSchema,
  PlexSourceRequestSchema,
  PlexSourceSchema,
  PolicyEngineModeSchema,
  ProviderTypeEnumSchema,
  RedirectChallengeSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLSourceRequestSchema,
  SAMLSourceSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceGroupSchema,
  SCIMSourceRequestSchema,
  SCIMSourceSchema,
  SCIMSourceUserRequestSchema,
  SCIMSourceUserSchema,
  ServiceBindMethodEnumSchema,
  SignatureAlgorithmEnumSchema,
  SourceSchema,
  SourceTypeSchema,
  SyncOutgoingTriggerModeEnumSchema,
  SyncStatusSchema,
  TelegramSourceRequestSchema,
  TelegramSourceSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserKerberosSourceConnectionRequestSchema,
  UserKerberosSourceConnectionSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserLDAPSourceConnectionSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserOAuthSourceConnectionSchema,
  UserPlexSourceConnectionRequestSchema,
  UserPlexSourceConnectionSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSAMLSourceConnectionSchema,
  UserSettingSchema,
  UserSourceConnectionSchema,
  UserTelegramSourceConnectionRequestSchema,
  UserTelegramSourceConnectionSchema,
} from '../components'

export const getSourcesAll = os
  .route({ method: 'GET', path: '/sources/all/', tags: ['sources'], description: 'Source Viewset' })
  .input(
    v.object({
      managed: v.optional(v.string()),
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllSlug = os
  .route({
    method: 'GET',
    path: '/sources/all/{slug}/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesAllSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/all/{slug}/',
    tags: ['sources'],
    description: 'Prevent deletion of built-in sources',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/all/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllTypes = os
  .route({
    method: 'GET',
    path: '/sources/all/types/',
    tags: ['sources'],
    description: 'Get all creatable types',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllUserSettings = os
  .route({
    method: 'GET',
    path: '/sources/all/user_settings/',
    tags: ['sources'],
    description: 'Get all sources the user can configure',
  })
  .output(v.array(UserSettingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsAll = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/all/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsAllId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/all/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsAllId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/all/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsAllId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/all/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsAllId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/all/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsAllIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/all/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesGroupConnectionsKerberos = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/kerberos/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupKerberosSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesGroupConnectionsKerberos = os
  .route({
    method: 'POST',
    path: '/sources/group_connections/kerberos/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
    successStatus: 201,
  })
  .input(GroupKerberosSourceConnectionRequestSchema)
  .output(GroupKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsKerberosId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsKerberosId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsKerberosId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsKerberosId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsKerberosIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/kerberos/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesGroupConnectionsLdap = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/ldap/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupLDAPSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesGroupConnectionsLdap = os
  .route({
    method: 'POST',
    path: '/sources/group_connections/ldap/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
    successStatus: 201,
  })
  .input(GroupLDAPSourceConnectionRequestSchema)
  .output(GroupLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsLdapId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsLdapId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsLdapId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsLdapId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsLdapIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/ldap/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesGroupConnectionsOauth = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/oauth/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupOAuthSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesGroupConnectionsOauth = os
  .route({
    method: 'POST',
    path: '/sources/group_connections/oauth/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
    successStatus: 201,
  })
  .input(GroupOAuthSourceConnectionRequestSchema)
  .output(GroupOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsOauthId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsOauthId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsOauthId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsOauthId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsOauthIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/oauth/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesGroupConnectionsPlex = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/plex/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupPlexSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesGroupConnectionsPlex = os
  .route({
    method: 'POST',
    path: '/sources/group_connections/plex/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
    successStatus: 201,
  })
  .input(GroupPlexSourceConnectionRequestSchema)
  .output(GroupPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsPlexId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/plex/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsPlexId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/plex/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsPlexId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/plex/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsPlexId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/plex/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsPlexIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/plex/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesGroupConnectionsSaml = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/saml/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupSAMLSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesGroupConnectionsSaml = os
  .route({
    method: 'POST',
    path: '/sources/group_connections/saml/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
    successStatus: 201,
  })
  .input(GroupSAMLSourceConnectionRequestSchema)
  .output(GroupSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsSamlId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/saml/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsSamlId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/saml/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsSamlId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/saml/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsSamlId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/saml/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsSamlIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/saml/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesGroupConnectionsTelegram = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/telegram/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    v.object({
      group: v.optional(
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedGroupTelegramSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesGroupConnectionsTelegram = os
  .route({
    method: 'POST',
    path: '/sources/group_connections/telegram/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
    successStatus: 201,
  })
  .input(GroupTelegramSourceConnectionRequestSchema)
  .output(GroupTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsTelegramId = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
  .output(GroupTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesGroupConnectionsTelegramId = os
  .route({
    method: 'PUT',
    path: '/sources/group_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GroupTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesGroupConnectionsTelegramId = os
  .route({
    method: 'DELETE',
    path: '/sources/group_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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

export const patchSourcesGroupConnectionsTelegramId = os
  .route({
    method: 'PATCH',
    path: '/sources/group_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GroupTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsTelegramIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/telegram/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesKerberos = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    v.object({
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      kadmin_type: v.optional(
        v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type\n\n')),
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
      password_login_update_internal_password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      realm: v.optional(v.string()),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
      spnego_server_name: v.optional(v.string()),
      sync_principal: v.optional(v.string()),
      sync_users: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sync_users_password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PaginatedKerberosSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesKerberos = os
  .route({
    method: 'POST',
    path: '/sources/kerberos/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
    successStatus: 201,
  })
  .input(KerberosSourceRequestSchema)
  .output(KerberosSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesKerberosSlug = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/{slug}/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(KerberosSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesKerberosSlug = os
  .route({
    method: 'PUT',
    path: '/sources/kerberos/{slug}/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      realm: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kerberos realm')),
      krb5_conf: v.optional(
        v.pipe(
          v.string(),
          v.description('Custom krb5.conf to use. Uses the system one by default'),
        ),
      ),
      kadmin_type: v.optional(v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type'))),
      sync_users: v.optional(
        v.pipe(v.boolean(), v.description('Sync users from Kerberos into authentik')),
      ),
      sync_users_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When a user changes their password, sync it back to Kerberos'),
        ),
      ),
      sync_principal: v.optional(
        v.pipe(v.string(), v.description('Principal to authenticate to kadmin for sync.')),
      ),
      sync_password: v.optional(
        v.pipe(
          v.string(),
          v.description('Password to authenticate to kadmin for sync'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      sync_keytab: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      sync_ccache: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      spnego_server_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
          ),
        ),
      ),
      spnego_keytab: v.optional(
        v.pipe(
          v.string(),
          v.description('SPNEGO keytab base64-encoded or path to keytab in the form FILE:path'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      spnego_ccache: v.optional(
        v.pipe(
          v.string(),
          v.description('Credential cache to use for SPNEGO in form type:residual'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      password_login_update_internal_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
          ),
        ),
      ),
      sync_outgoing_trigger_mode: v.optional(
        v.pipe(
          SyncOutgoingTriggerModeEnumSchema,
          v.description('When to trigger sync for outgoing providers'),
        ),
      ),
    }),
  )
  .output(KerberosSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesKerberosSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/kerberos/{slug}/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesKerberosSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/kerberos/{slug}/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      realm: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kerberos realm')),
      ),
      krb5_conf: v.optional(
        v.pipe(
          v.string(),
          v.description('Custom krb5.conf to use. Uses the system one by default'),
        ),
      ),
      kadmin_type: v.optional(v.pipe(KadminTypeEnumSchema, v.description('KAdmin server type'))),
      sync_users: v.optional(
        v.pipe(v.boolean(), v.description('Sync users from Kerberos into authentik')),
      ),
      sync_users_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When a user changes their password, sync it back to Kerberos'),
        ),
      ),
      sync_principal: v.optional(
        v.pipe(v.string(), v.description('Principal to authenticate to kadmin for sync.')),
      ),
      sync_password: v.optional(
        v.pipe(
          v.string(),
          v.description('Password to authenticate to kadmin for sync'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      sync_keytab: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      sync_ccache: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      spnego_server_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
          ),
        ),
      ),
      spnego_keytab: v.optional(
        v.pipe(
          v.string(),
          v.description('SPNEGO keytab base64-encoded or path to keytab in the form FILE:path'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      spnego_ccache: v.optional(
        v.pipe(
          v.string(),
          v.description('Credential cache to use for SPNEGO in form type:residual'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      password_login_update_internal_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
          ),
        ),
      ),
      sync_outgoing_trigger_mode: v.optional(
        v.pipe(
          SyncOutgoingTriggerModeEnumSchema,
          v.description('When to trigger sync for outgoing providers'),
        ),
      ),
    }),
  )
  .output(KerberosSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesKerberosSlugSyncStatus = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/{slug}/sync/status/',
    tags: ['sources'],
    description: "Get provider's sync status",
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesKerberosSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdap = os
  .route({
    method: 'GET',
    path: '/sources/ldap/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    v.object({
      additional_group_dn: v.optional(v.string()),
      additional_user_dn: v.optional(v.string()),
      base_dn: v.optional(v.string()),
      bind_cn: v.optional(v.string()),
      client_certificate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      delete_not_found_objects: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group_membership_field: v.optional(v.string()),
      group_object_filter: v.optional(v.string()),
      group_property_mappings: v.optional(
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
      lookup_groups_from_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      object_uniqueness_field: v.optional(v.string()),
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
      password_login_update_internal_password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      peer_certificate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      server_uri: v.optional(v.string()),
      service_bind_method: v.optional(
        v.pipe(
          ServiceBindMethodEnumSchema,
          v.description('Authentication method used for LDAP synchronization and writeback.\n\n'),
        ),
      ),
      slug: v.optional(v.string()),
      sni: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start_tls: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sync_group_hierarchy: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sync_groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sync_parent_group: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      sync_users: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sync_users_password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user_membership_attribute: v.optional(v.string()),
      user_object_filter: v.optional(v.string()),
      user_property_mappings: v.optional(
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
    }),
  )
  .output(PaginatedLDAPSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesLdap = os
  .route({
    method: 'POST',
    path: '/sources/ldap/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
    successStatus: 201,
  })
  .input(LDAPSourceRequestSchema)
  .output(LDAPSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdapSlug = os
  .route({
    method: 'GET',
    path: '/sources/ldap/{slug}/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(LDAPSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesLdapSlug = os
  .route({
    method: 'PUT',
    path: '/sources/ldap/{slug}/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      server_uri: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      peer_certificate: v.optional(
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
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
          ),
        ),
      ),
      client_certificate: v.optional(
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
            "Client certificate to authenticate against the LDAP Server's Certificate.",
          ),
        ),
      ),
      bind_cn: v.optional(v.string()),
      bind_password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      service_bind_method: v.optional(
        v.pipe(
          ServiceBindMethodEnumSchema,
          v.description('Authentication method used for LDAP synchronization and writeback.'),
        ),
      ),
      start_tls: v.optional(v.boolean()),
      sni: v.optional(v.boolean()),
      base_dn: v.pipe(v.string(), v.minCodePoints(1)),
      additional_user_dn: v.optional(
        v.pipe(v.string(), v.description('Prepended to Base DN for User-queries.')),
      ),
      additional_group_dn: v.optional(
        v.pipe(v.string(), v.description('Prepended to Base DN for Group-queries.')),
      ),
      user_object_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Consider Objects matching this filter to be Users.'),
        ),
      ),
      group_object_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Consider Objects matching this filter to be Groups.'),
        ),
      ),
      group_membership_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field which contains members of a group.'),
        ),
      ),
      user_membership_attribute: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Attribute which matches the value of `group_membership_field`.'),
        ),
      ),
      object_uniqueness_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field which contains a unique Identifier.'),
        ),
      ),
      password_login_update_internal_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Update internal authentik password when login succeeds with LDAP'),
        ),
      ),
      sync_users: v.optional(v.boolean()),
      sync_users_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
          ),
        ),
      ),
      sync_groups: v.optional(v.boolean()),
      sync_parent_group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      lookup_groups_from_user: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
          ),
        ),
      ),
      delete_not_found_objects: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
          ),
        ),
      ),
      sync_outgoing_trigger_mode: v.optional(
        v.pipe(
          SyncOutgoingTriggerModeEnumSchema,
          v.description('When to trigger sync for outgoing providers'),
        ),
      ),
      sync_group_hierarchy: v.optional(
        v.pipe(v.boolean(), v.description('Sync group parentage/hierarchy from LDAP directories.')),
      ),
    }),
  )
  .output(LDAPSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesLdapSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/ldap/{slug}/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesLdapSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/ldap/{slug}/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      server_uri: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
      peer_certificate: v.optional(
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
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
          ),
        ),
      ),
      client_certificate: v.optional(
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
            "Client certificate to authenticate against the LDAP Server's Certificate.",
          ),
        ),
      ),
      bind_cn: v.optional(v.string()),
      bind_password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      service_bind_method: v.optional(
        v.pipe(
          ServiceBindMethodEnumSchema,
          v.description('Authentication method used for LDAP synchronization and writeback.'),
        ),
      ),
      start_tls: v.optional(v.boolean()),
      sni: v.optional(v.boolean()),
      base_dn: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      additional_user_dn: v.optional(
        v.pipe(v.string(), v.description('Prepended to Base DN for User-queries.')),
      ),
      additional_group_dn: v.optional(
        v.pipe(v.string(), v.description('Prepended to Base DN for Group-queries.')),
      ),
      user_object_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Consider Objects matching this filter to be Users.'),
        ),
      ),
      group_object_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Consider Objects matching this filter to be Groups.'),
        ),
      ),
      group_membership_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field which contains members of a group.'),
        ),
      ),
      user_membership_attribute: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Attribute which matches the value of `group_membership_field`.'),
        ),
      ),
      object_uniqueness_field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Field which contains a unique Identifier.'),
        ),
      ),
      password_login_update_internal_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Update internal authentik password when login succeeds with LDAP'),
        ),
      ),
      sync_users: v.optional(v.boolean()),
      sync_users_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
          ),
        ),
      ),
      sync_groups: v.optional(v.boolean()),
      sync_parent_group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      lookup_groups_from_user: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
          ),
        ),
      ),
      delete_not_found_objects: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
          ),
        ),
      ),
      sync_outgoing_trigger_mode: v.optional(
        v.pipe(
          SyncOutgoingTriggerModeEnumSchema,
          v.description('When to trigger sync for outgoing providers'),
        ),
      ),
      sync_group_hierarchy: v.optional(
        v.pipe(v.boolean(), v.description('Sync group parentage/hierarchy from LDAP directories.')),
      ),
    }),
  )
  .output(LDAPSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdapSlugDebug = os
  .route({
    method: 'GET',
    path: '/sources/ldap/{slug}/debug/',
    tags: ['sources'],
    description: 'Get raw LDAP data to debug',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(LDAPDebugSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdapSlugSyncStatus = os
  .route({
    method: 'GET',
    path: '/sources/ldap/{slug}/sync/status/',
    tags: ['sources'],
    description: "Get provider's sync status",
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdapSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/ldap/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauth = os
  .route({
    method: 'GET',
    path: '/sources/oauth/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    v.object({
      access_token_url: v.optional(v.string()),
      additional_scopes: v.optional(v.string()),
      authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      authorization_url: v.optional(v.string()),
      consumer_key: v.optional(v.string()),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.\n\n',
          ),
        ),
      ),
      has_jwks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      profile_url: v.optional(v.string()),
      provider_type: v.optional(v.string()),
      request_token_url: v.optional(v.string()),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
          ),
        ),
      ),
    }),
  )
  .output(PaginatedOAuthSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesOauth = os
  .route({
    method: 'POST',
    path: '/sources/oauth/',
    tags: ['sources'],
    description: 'Source Viewset',
    successStatus: 201,
  })
  .input(OAuthSourceRequestSchema)
  .output(OAuthSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauthSlug = os
  .route({
    method: 'GET',
    path: '/sources/oauth/{slug}/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(OAuthSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesOauthSlug = os
  .route({
    method: 'PUT',
    path: '/sources/oauth/{slug}/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      provider_type: ProviderTypeEnumSchema,
      request_token_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'URL used to request the initial token. This URL is only required for OAuth 1.',
          ),
        ),
      ),
      authorization_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('URL the user is redirect to to conest the flow.'),
        ),
      ),
      access_token_url: v.optional(
        v.pipe(v.nullable(v.string()), v.description('URL used by authentik to retrieve tokens.')),
      ),
      profile_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('URL used by authentik to get user information.'),
        ),
      ),
      pkce: v.optional(PKCEMethodEnumSchema),
      consumer_key: v.pipe(v.string(), v.minCodePoints(1)),
      consumer_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      additional_scopes: v.optional(v.string()),
      oidc_well_known_url: v.optional(v.string()),
      oidc_jwks_url: v.optional(v.string()),
      oidc_jwks: v.optional(v.record(v.string(), v.any())),
      authorization_code_auth_method: v.optional(
        v.pipe(
          AuthorizationCodeAuthMethodEnumSchema,
          v.description(
            'How to perform authentication during an authorization_code token request flow',
          ),
        ),
      ),
    }),
  )
  .output(OAuthSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesOauthSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/oauth/{slug}/',
    tags: ['sources'],
    description: 'Source Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesOauthSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/oauth/{slug}/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      provider_type: v.optional(ProviderTypeEnumSchema),
      request_token_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'URL used to request the initial token. This URL is only required for OAuth 1.',
          ),
        ),
      ),
      authorization_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('URL the user is redirect to to conest the flow.'),
        ),
      ),
      access_token_url: v.optional(
        v.pipe(v.nullable(v.string()), v.description('URL used by authentik to retrieve tokens.')),
      ),
      profile_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('URL used by authentik to get user information.'),
        ),
      ),
      pkce: v.optional(PKCEMethodEnumSchema),
      consumer_key: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      consumer_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      additional_scopes: v.optional(v.string()),
      oidc_well_known_url: v.optional(v.string()),
      oidc_jwks_url: v.optional(v.string()),
      oidc_jwks: v.optional(v.record(v.string(), v.any())),
      authorization_code_auth_method: v.optional(
        v.pipe(
          AuthorizationCodeAuthMethodEnumSchema,
          v.description(
            'How to perform authentication during an authorization_code token request flow',
          ),
        ),
      ),
    }),
  )
  .output(OAuthSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauthSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/oauth/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauthSourceTypes = os
  .route({
    method: 'GET',
    path: '/sources/oauth/source_types/',
    tags: ['sources'],
    description:
      "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(v.array(SourceTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesPlex = os
  .route({
    method: 'GET',
    path: '/sources/plex/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    v.object({
      allow_friends: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      client_id: v.optional(v.string()),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.\n\n',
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
          ),
        ),
      ),
    }),
  )
  .output(PaginatedPlexSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesPlex = os
  .route({
    method: 'POST',
    path: '/sources/plex/',
    tags: ['sources'],
    description: 'Plex source Viewset',
    successStatus: 201,
  })
  .input(PlexSourceRequestSchema)
  .output(PlexSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesPlexSlug = os
  .route({
    method: 'GET',
    path: '/sources/plex/{slug}/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(PlexSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesPlexSlug = os
  .route({
    method: 'PUT',
    path: '/sources/plex/{slug}/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      client_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Client identifier used to talk to Plex.'),
        ),
      ),
      allowed_servers: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          ),
        ),
      ),
      allow_friends: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Allow friends to authenticate, even if you don't share a server."),
        ),
      ),
      plex_token: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Plex token used to check friends'),
      ),
    }),
  )
  .output(PlexSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesPlexSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/plex/{slug}/',
    tags: ['sources'],
    description: 'Plex source Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesPlexSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/plex/{slug}/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      client_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Client identifier used to talk to Plex.'),
        ),
      ),
      allowed_servers: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          ),
        ),
      ),
      allow_friends: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Allow friends to authenticate, even if you don't share a server."),
        ),
      ),
      plex_token: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Plex token used to check friends'),
        ),
      ),
    }),
  )
  .output(PlexSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesPlexSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/plex/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesPlexRedeemToken = os
  .route({
    method: 'POST',
    path: '/sources/plex/redeem_token/',
    tags: ['sources'],
    description:
      "Redeem a plex token, check it's access to resources against what's allowed\nfor the source, and redirect to an authentication/enrollment flow.",
  })
  .input(
    v.object({ slug: v.optional(v.string()), plex_token: v.pipe(v.string(), v.minCodePoints(1)) }),
  )
  .output(RedirectChallengeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesPlexRedeemTokenAuthenticated = os
  .route({
    method: 'POST',
    path: '/sources/plex/redeem_token_authenticated/',
    tags: ['sources'],
    description: 'Redeem a plex token for an authenticated user, creating a connection',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.optional(v.string()), plex_token: v.pipe(v.string(), v.minCodePoints(1)) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSaml = os
  .route({
    method: 'GET',
    path: '/sources/saml/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
  })
  .input(
    v.object({
      allow_idp_initiated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      binding_type: v.optional(BindingTypeEnumSchema),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      force_authn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      issuer_override: v.optional(v.string()),
      managed: v.optional(v.string()),
      name: v.optional(v.string()),
      name_id_policy: v.optional(
        v.pipe(
          SAMLNameIDPolicyEnumSchema,
          v.description(
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      pre_authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      signed_assertion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      signed_response: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      signing_kp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      slo_url: v.optional(v.string()),
      slug: v.optional(v.string()),
      sso_url: v.optional(v.string()),
      temporary_user_delete_after: v.optional(v.string()),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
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
  .output(PaginatedSAMLSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesSaml = os
  .route({
    method: 'POST',
    path: '/sources/saml/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
    successStatus: 201,
  })
  .input(SAMLSourceRequestSchema)
  .output(SAMLSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSamlSlug = os
  .route({
    method: 'GET',
    path: '/sources/saml/{slug}/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(SAMLSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesSamlSlug = os
  .route({
    method: 'PUT',
    path: '/sources/saml/{slug}/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      pre_authentication_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used before authentication.'),
      ),
      issuer_override: v.optional(
        v.pipe(v.string(), v.description('Also known as Entity ID. Defaults to the Metadata URL.')),
      ),
      sso_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1)),
        v.description('URL that the initial Login request is sent to.'),
      ),
      slo_url: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('Optional URL if your IDP supports Single-Logout.'),
        ),
      ),
      allow_idp_initiated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
          ),
        ),
      ),
      force_authn: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the IdP will re-authenticate the user even if a session exists.',
          ),
        ),
      ),
      name_id_policy: v.optional(
        v.pipe(
          SAMLNameIDPolicyEnumSchema,
          v.description(
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
          ),
        ),
      ),
      binding_type: v.optional(BindingTypeEnumSchema),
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
          v.description('Keypair used to sign outgoing Responses going to the Identity Provider.'),
        ),
      ),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      temporary_user_delete_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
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
      signed_assertion: v.optional(v.boolean()),
      signed_response: v.optional(v.boolean()),
    }),
  )
  .output(SAMLSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesSamlSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/saml/{slug}/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesSamlSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/saml/{slug}/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.',
          ),
        ),
      ),
      pre_authentication_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used before authentication.'),
        ),
      ),
      issuer_override: v.optional(
        v.pipe(v.string(), v.description('Also known as Entity ID. Defaults to the Metadata URL.')),
      ),
      sso_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1)),
          v.description('URL that the initial Login request is sent to.'),
        ),
      ),
      slo_url: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('Optional URL if your IDP supports Single-Logout.'),
        ),
      ),
      allow_idp_initiated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
          ),
        ),
      ),
      force_authn: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the IdP will re-authenticate the user even if a session exists.',
          ),
        ),
      ),
      name_id_policy: v.optional(
        v.pipe(
          SAMLNameIDPolicyEnumSchema,
          v.description(
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
          ),
        ),
      ),
      binding_type: v.optional(BindingTypeEnumSchema),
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
          v.description('Keypair used to sign outgoing Responses going to the Identity Provider.'),
        ),
      ),
      digest_algorithm: v.optional(DigestAlgorithmEnumSchema),
      signature_algorithm: v.optional(SignatureAlgorithmEnumSchema),
      temporary_user_delete_after: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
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
      signed_assertion: v.optional(v.boolean()),
      signed_response: v.optional(v.boolean()),
    }),
  )
  .output(SAMLSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSamlSlugMetadata = os
  .route({
    method: 'GET',
    path: '/sources/saml/{slug}/metadata/',
    tags: ['sources'],
    description: 'Return metadata as XML string',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(SAMLMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSamlSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/saml/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScim = os
  .route({
    method: 'GET',
    path: '/sources/scim/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    v.object({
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedSCIMSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesScim = os
  .route({
    method: 'POST',
    path: '/sources/scim/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
    successStatus: 201,
  })
  .input(SCIMSourceRequestSchema)
  .output(SCIMSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimSlug = os
  .route({
    method: 'GET',
    path: '/sources/scim/{slug}/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(SCIMSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesScimSlug = os
  .route({
    method: 'PUT',
    path: '/sources/scim/{slug}/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(SCIMSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesScimSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/scim/{slug}/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/scim/{slug}/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(SCIMSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/scim/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimGroups = os
  .route({
    method: 'GET',
    path: '/sources/scim_groups/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedSCIMSourceGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesScimGroups = os
  .route({
    method: 'POST',
    path: '/sources/scim_groups/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
    successStatus: 201,
  })
  .input(SCIMSourceGroupRequestSchema)
  .output(SCIMSourceGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimGroupsId = os
  .route({
    method: 'GET',
    path: '/sources/scim_groups/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
  })
  .input(v.object({ id: v.string() }))
  .output(SCIMSourceGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesScimGroupsId = os
  .route({
    method: 'PUT',
    path: '/sources/scim_groups/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
  })
  .input(
    v.object({
      id: v.string(),
      external_id: v.pipe(v.string(), v.minCodePoints(1)),
      group: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(SCIMSourceGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesScimGroupsId = os
  .route({
    method: 'DELETE',
    path: '/sources/scim_groups/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimGroupsId = os
  .route({
    method: 'PATCH',
    path: '/sources/scim_groups/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
  })
  .input(
    v.object({
      id: v.string(),
      external_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(SCIMSourceGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimGroupsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/scim_groups/{id}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimUsers = os
  .route({
    method: 'GET',
    path: '/sources/scim_users/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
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
  .output(PaginatedSCIMSourceUserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesScimUsers = os
  .route({
    method: 'POST',
    path: '/sources/scim_users/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
    successStatus: 201,
  })
  .input(SCIMSourceUserRequestSchema)
  .output(SCIMSourceUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimUsersId = os
  .route({
    method: 'GET',
    path: '/sources/scim_users/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
  })
  .input(v.object({ id: v.string() }))
  .output(SCIMSourceUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesScimUsersId = os
  .route({
    method: 'PUT',
    path: '/sources/scim_users/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
  })
  .input(
    v.object({
      id: v.string(),
      external_id: v.pipe(v.string(), v.minCodePoints(1)),
      user: v.pipe(v.number(), v.integer()),
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(SCIMSourceUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesScimUsersId = os
  .route({
    method: 'DELETE',
    path: '/sources/scim_users/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimUsersId = os
  .route({
    method: 'PATCH',
    path: '/sources/scim_users/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
  })
  .input(
    v.object({
      id: v.string(),
      external_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      user: v.optional(v.pipe(v.number(), v.integer())),
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(SCIMSourceUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/scim_users/{id}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesTelegram = os
  .route({
    method: 'GET',
    path: '/sources/telegram/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    v.object({
      authentication_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      bot_username: v.optional(v.string()),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      group_matching_mode: v.optional(
        v.pipe(
          GroupMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing group should be used or a new group created.\n\n',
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
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      request_message_access: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
          ),
        ),
      ),
    }),
  )
  .output(PaginatedTelegramSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesTelegram = os
  .route({
    method: 'POST',
    path: '/sources/telegram/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(TelegramSourceRequestSchema)
  .output(TelegramSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesTelegramSlug = os
  .route({
    method: 'GET',
    path: '/sources/telegram/{slug}/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(TelegramSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesTelegramSlug = os
  .route({
    method: 'PUT',
    path: '/sources/telegram/{slug}/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      bot_username: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Telegram bot username'),
      ),
      bot_token: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Telegram bot token'),
        v.metadata({ writeOnly: true }),
      ),
      request_message_access: v.optional(
        v.pipe(v.boolean(), v.description('Request access to send messages from your bot.')),
      ),
      pre_authentication_flow: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Flow used before authentication.'),
      ),
    }),
  )
  .output(TelegramSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesTelegramSlug = os
  .route({
    method: 'DELETE',
    path: '/sources/telegram/{slug}/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesTelegramSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/telegram/{slug}/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("Source's display Name.")),
      ),
      enabled: v.optional(v.boolean()),
      promoted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          ),
        ),
      ),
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
          v.description('Flow to use when authenticating existing users.'),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Flow to use when enrolling new users.'),
        ),
      ),
      user_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group_property_mappings: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      user_matching_mode: v.optional(
        v.pipe(
          UserMatchingModeEnumSchema,
          v.description(
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
          ),
        ),
      ),
      user_path_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      icon: v.optional(v.string()),
      bot_username: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Telegram bot username')),
      ),
      bot_token: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Telegram bot token'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      request_message_access: v.optional(
        v.pipe(v.boolean(), v.description('Request access to send messages from your bot.')),
      ),
      pre_authentication_flow: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Flow used before authentication.'),
        ),
      ),
    }),
  )
  .output(TelegramSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesTelegramSlugConnectUser = os
  .route({
    method: 'POST',
    path: '/sources/telegram/{slug}/connect_user/',
    tags: ['sources'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')),
      id: v.pipe(v.number(), v.integer()),
      first_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      last_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      username: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      photo_url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
      auth_date: v.pipe(v.number(), v.integer()),
      hash: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  )
  .output(UserTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesTelegramSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/telegram/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({ slug: v.pipe(v.string(), v.description('Internal source name, used in URLs.')) }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsAll = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/all/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsAllId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/all/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsAllId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/all/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsAllId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/all/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsAllId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/all/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsAllIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/all/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesUserConnectionsKerberos = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/kerberos/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserKerberosSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesUserConnectionsKerberos = os
  .route({
    method: 'POST',
    path: '/sources/user_connections/kerberos/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
    successStatus: 201,
  })
  .input(UserKerberosSourceConnectionRequestSchema)
  .output(UserKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsKerberosId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsKerberosId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsKerberosId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsKerberosId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/kerberos/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserKerberosSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsKerberosIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/kerberos/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesUserConnectionsLdap = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/ldap/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserLDAPSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesUserConnectionsLdap = os
  .route({
    method: 'POST',
    path: '/sources/user_connections/ldap/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
    successStatus: 201,
  })
  .input(UserLDAPSourceConnectionRequestSchema)
  .output(UserLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsLdapId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsLdapId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsLdapId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsLdapId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/ldap/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserLDAPSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsLdapIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/ldap/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesUserConnectionsOauth = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/oauth/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserOAuthSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesUserConnectionsOauth = os
  .route({
    method: 'POST',
    path: '/sources/user_connections/oauth/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
    successStatus: 201,
  })
  .input(UserOAuthSourceConnectionRequestSchema)
  .output(UserOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsOauthId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsOauthId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
      access_token: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true }))),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(UserOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsOauthId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsOauthId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/oauth/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      access_token: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true }))),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(UserOAuthSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsOauthIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/oauth/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesUserConnectionsPlex = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/plex/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserPlexSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesUserConnectionsPlex = os
  .route({
    method: 'POST',
    path: '/sources/user_connections/plex/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
    successStatus: 201,
  })
  .input(UserPlexSourceConnectionRequestSchema)
  .output(UserPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsPlexId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/plex/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsPlexId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/plex/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
      plex_token: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
    }),
  )
  .output(UserPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsPlexId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/plex/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsPlexId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/plex/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      plex_token: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
    }),
  )
  .output(UserPlexSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsPlexIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/plex/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesUserConnectionsSaml = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/saml/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserSAMLSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesUserConnectionsSaml = os
  .route({
    method: 'POST',
    path: '/sources/user_connections/saml/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
    successStatus: 201,
  })
  .input(UserSAMLSourceConnectionRequestSchema)
  .output(UserSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsSamlId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/saml/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsSamlId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/saml/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsSamlId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/saml/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsSamlId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/saml/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserSAMLSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsSamlIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/saml/{id}/used_by/',
    tags: ['sources'],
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

export const getSourcesUserConnectionsTelegram = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/telegram/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: v.optional(v.string()),
      source__slug: v.optional(v.string()),
      user: v.optional(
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
  .output(PaginatedUserTelegramSourceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesUserConnectionsTelegram = os
  .route({
    method: 'POST',
    path: '/sources/user_connections/telegram/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
    successStatus: 201,
  })
  .input(UserTelegramSourceConnectionRequestSchema)
  .output(UserTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsTelegramId = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
  .output(UserTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesUserConnectionsTelegramId = os
  .route({
    method: 'PUT',
    path: '/sources/user_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesUserConnectionsTelegramId = os
  .route({
    method: 'DELETE',
    path: '/sources/user_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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

export const patchSourcesUserConnectionsTelegramId = os
  .route({
    method: 'PATCH',
    path: '/sources/user_connections/telegram/{id}/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserTelegramSourceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsTelegramIdUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/telegram/{id}/used_by/',
    tags: ['sources'],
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
