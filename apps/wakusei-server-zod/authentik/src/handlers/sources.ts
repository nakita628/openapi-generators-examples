import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      managed: z.string().exactOptional(),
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
      pbm_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllTypes = os
  .route({
    method: 'GET',
    path: '/sources/all/types/',
    tags: ['sources'],
    description: 'Get all creatable types',
  })
  .output(z.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllUserSettings = os
  .route({
    method: 'GET',
    path: '/sources/all/user_settings/',
    tags: ['sources'],
    description: 'Get all sources the user can configure',
  })
  .output(z.array(UserSettingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsAll = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/all/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsKerberos = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/kerberos/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsLdap = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/ldap/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsOauth = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/oauth/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsPlex = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/plex/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsSaml = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/saml/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsTelegram = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/telegram/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    z.object({
      group: z.uuid().exactOptional(),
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
      source__slug: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesKerberos = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    z.object({
      enabled: z.stringbool().exactOptional(),
      kadmin_type: KadminTypeEnumSchema.meta({
        description: 'KAdmin server type\n\n',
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
      password_login_update_internal_password: z.stringbool().exactOptional(),
      pbm_uuid: z.uuid().exactOptional(),
      realm: z.string().exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      spnego_server_name: z.string().exactOptional(),
      sync_principal: z.string().exactOptional(),
      sync_users: z.stringbool().exactOptional(),
      sync_users_password: z.stringbool().exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      realm: z.string().min(1).meta({ description: 'Kerberos realm' }),
      krb5_conf: z
        .string()
        .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
        .exactOptional(),
      kadmin_type: KadminTypeEnumSchema.meta({ description: 'KAdmin server type' }).exactOptional(),
      sync_users: z
        .boolean()
        .meta({ description: 'Sync users from Kerberos into authentik' })
        .exactOptional(),
      sync_users_password: z
        .boolean()
        .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
        .exactOptional(),
      sync_principal: z
        .string()
        .meta({ description: 'Principal to authenticate to kadmin for sync.' })
        .exactOptional(),
      sync_password: z
        .string()
        .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
        .exactOptional(),
      sync_keytab: z
        .string()
        .meta({
          description:
            'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
          writeOnly: true,
        })
        .exactOptional(),
      sync_ccache: z
        .string()
        .meta({
          description:
            'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
          writeOnly: true,
        })
        .exactOptional(),
      spnego_server_name: z
        .string()
        .meta({
          description:
            'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
        })
        .exactOptional(),
      spnego_keytab: z
        .string()
        .meta({
          description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
          writeOnly: true,
        })
        .exactOptional(),
      spnego_ccache: z
        .string()
        .meta({
          description: 'Credential cache to use for SPNEGO in form type:residual',
          writeOnly: true,
        })
        .exactOptional(),
      password_login_update_internal_password: z
        .boolean()
        .meta({
          description:
            'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
        })
        .exactOptional(),
      sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
        description: 'When to trigger sync for outgoing providers',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      realm: z.string().min(1).meta({ description: 'Kerberos realm' }).exactOptional(),
      krb5_conf: z
        .string()
        .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
        .exactOptional(),
      kadmin_type: KadminTypeEnumSchema.meta({ description: 'KAdmin server type' }).exactOptional(),
      sync_users: z
        .boolean()
        .meta({ description: 'Sync users from Kerberos into authentik' })
        .exactOptional(),
      sync_users_password: z
        .boolean()
        .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
        .exactOptional(),
      sync_principal: z
        .string()
        .meta({ description: 'Principal to authenticate to kadmin for sync.' })
        .exactOptional(),
      sync_password: z
        .string()
        .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
        .exactOptional(),
      sync_keytab: z
        .string()
        .meta({
          description:
            'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
          writeOnly: true,
        })
        .exactOptional(),
      sync_ccache: z
        .string()
        .meta({
          description:
            'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
          writeOnly: true,
        })
        .exactOptional(),
      spnego_server_name: z
        .string()
        .meta({
          description:
            'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
        })
        .exactOptional(),
      spnego_keytab: z
        .string()
        .meta({
          description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
          writeOnly: true,
        })
        .exactOptional(),
      spnego_ccache: z
        .string()
        .meta({
          description: 'Credential cache to use for SPNEGO in form type:residual',
          writeOnly: true,
        })
        .exactOptional(),
      password_login_update_internal_password: z
        .boolean()
        .meta({
          description:
            'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
        })
        .exactOptional(),
      sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
        description: 'When to trigger sync for outgoing providers',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdap = os
  .route({
    method: 'GET',
    path: '/sources/ldap/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    z.object({
      additional_group_dn: z.string().exactOptional(),
      additional_user_dn: z.string().exactOptional(),
      base_dn: z.string().exactOptional(),
      bind_cn: z.string().exactOptional(),
      client_certificate: z.uuid().exactOptional(),
      delete_not_found_objects: z.stringbool().exactOptional(),
      enabled: z.stringbool().exactOptional(),
      group_membership_field: z.string().exactOptional(),
      group_object_filter: z.string().exactOptional(),
      group_property_mappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      lookup_groups_from_user: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      object_uniqueness_field: z.string().exactOptional(),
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
      password_login_update_internal_password: z.stringbool().exactOptional(),
      pbm_uuid: z.uuid().exactOptional(),
      peer_certificate: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      server_uri: z.string().exactOptional(),
      service_bind_method: ServiceBindMethodEnumSchema.meta({
        description: 'Authentication method used for LDAP synchronization and writeback.\n\n',
      }).exactOptional(),
      slug: z.string().exactOptional(),
      sni: z.stringbool().exactOptional(),
      start_tls: z.stringbool().exactOptional(),
      sync_group_hierarchy: z.stringbool().exactOptional(),
      sync_groups: z.stringbool().exactOptional(),
      sync_parent_group: z.uuid().exactOptional(),
      sync_users: z.stringbool().exactOptional(),
      sync_users_password: z.stringbool().exactOptional(),
      user_membership_attribute: z.string().exactOptional(),
      user_object_filter: z.string().exactOptional(),
      user_property_mappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      server_uri: z.url().min(1),
      peer_certificate: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        })
        .exactOptional(),
      client_certificate: z
        .uuid()
        .nullable()
        .meta({
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        })
        .exactOptional(),
      bind_cn: z.string().exactOptional(),
      bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
      service_bind_method: ServiceBindMethodEnumSchema.meta({
        description: 'Authentication method used for LDAP synchronization and writeback.',
      }).exactOptional(),
      start_tls: z.boolean().exactOptional(),
      sni: z.boolean().exactOptional(),
      base_dn: z.string().min(1),
      additional_user_dn: z
        .string()
        .meta({ description: 'Prepended to Base DN for User-queries.' })
        .exactOptional(),
      additional_group_dn: z
        .string()
        .meta({ description: 'Prepended to Base DN for Group-queries.' })
        .exactOptional(),
      user_object_filter: z
        .string()
        .min(1)
        .meta({ description: 'Consider Objects matching this filter to be Users.' })
        .exactOptional(),
      group_object_filter: z
        .string()
        .min(1)
        .meta({ description: 'Consider Objects matching this filter to be Groups.' })
        .exactOptional(),
      group_membership_field: z
        .string()
        .min(1)
        .meta({ description: 'Field which contains members of a group.' })
        .exactOptional(),
      user_membership_attribute: z
        .string()
        .min(1)
        .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
        .exactOptional(),
      object_uniqueness_field: z
        .string()
        .min(1)
        .meta({ description: 'Field which contains a unique Identifier.' })
        .exactOptional(),
      password_login_update_internal_password: z
        .boolean()
        .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
        .exactOptional(),
      sync_users: z.boolean().exactOptional(),
      sync_users_password: z
        .boolean()
        .meta({
          description:
            'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
        })
        .exactOptional(),
      sync_groups: z.boolean().exactOptional(),
      sync_parent_group: z.uuid().nullable().exactOptional(),
      lookup_groups_from_user: z
        .boolean()
        .meta({
          description:
            'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
        })
        .exactOptional(),
      delete_not_found_objects: z
        .boolean()
        .meta({
          description:
            'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
        })
        .exactOptional(),
      sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
        description: 'When to trigger sync for outgoing providers',
      }).exactOptional(),
      sync_group_hierarchy: z
        .boolean()
        .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
        .exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      server_uri: z.url().min(1).exactOptional(),
      peer_certificate: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        })
        .exactOptional(),
      client_certificate: z
        .uuid()
        .nullable()
        .meta({
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        })
        .exactOptional(),
      bind_cn: z.string().exactOptional(),
      bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
      service_bind_method: ServiceBindMethodEnumSchema.meta({
        description: 'Authentication method used for LDAP synchronization and writeback.',
      }).exactOptional(),
      start_tls: z.boolean().exactOptional(),
      sni: z.boolean().exactOptional(),
      base_dn: z.string().min(1).exactOptional(),
      additional_user_dn: z
        .string()
        .meta({ description: 'Prepended to Base DN for User-queries.' })
        .exactOptional(),
      additional_group_dn: z
        .string()
        .meta({ description: 'Prepended to Base DN for Group-queries.' })
        .exactOptional(),
      user_object_filter: z
        .string()
        .min(1)
        .meta({ description: 'Consider Objects matching this filter to be Users.' })
        .exactOptional(),
      group_object_filter: z
        .string()
        .min(1)
        .meta({ description: 'Consider Objects matching this filter to be Groups.' })
        .exactOptional(),
      group_membership_field: z
        .string()
        .min(1)
        .meta({ description: 'Field which contains members of a group.' })
        .exactOptional(),
      user_membership_attribute: z
        .string()
        .min(1)
        .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
        .exactOptional(),
      object_uniqueness_field: z
        .string()
        .min(1)
        .meta({ description: 'Field which contains a unique Identifier.' })
        .exactOptional(),
      password_login_update_internal_password: z
        .boolean()
        .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
        .exactOptional(),
      sync_users: z.boolean().exactOptional(),
      sync_users_password: z
        .boolean()
        .meta({
          description:
            'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
        })
        .exactOptional(),
      sync_groups: z.boolean().exactOptional(),
      sync_parent_group: z.uuid().nullable().exactOptional(),
      lookup_groups_from_user: z
        .boolean()
        .meta({
          description:
            'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
        })
        .exactOptional(),
      delete_not_found_objects: z
        .boolean()
        .meta({
          description:
            'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
        })
        .exactOptional(),
      sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
        description: 'When to trigger sync for outgoing providers',
      }).exactOptional(),
      sync_group_hierarchy: z
        .boolean()
        .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
        .exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauth = os
  .route({
    method: 'GET',
    path: '/sources/oauth/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    z.object({
      access_token_url: z.string().exactOptional(),
      additional_scopes: z.string().exactOptional(),
      authentication_flow: z.uuid().exactOptional(),
      authorization_url: z.string().exactOptional(),
      consumer_key: z.string().exactOptional(),
      enabled: z.stringbool().exactOptional(),
      enrollment_flow: z.uuid().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.\n\n',
      }).exactOptional(),
      has_jwks: z.stringbool().exactOptional(),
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
      pbm_uuid: z.uuid().exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      profile_url: z.string().exactOptional(),
      provider_type: z.string().exactOptional(),
      request_token_url: z.string().exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      provider_type: ProviderTypeEnumSchema,
      request_token_url: z
        .string()
        .nullable()
        .meta({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        })
        .exactOptional(),
      authorization_url: z
        .string()
        .nullable()
        .meta({ description: 'URL the user is redirect to to conest the flow.' })
        .exactOptional(),
      access_token_url: z
        .string()
        .nullable()
        .meta({ description: 'URL used by authentik to retrieve tokens.' })
        .exactOptional(),
      profile_url: z
        .string()
        .nullable()
        .meta({ description: 'URL used by authentik to get user information.' })
        .exactOptional(),
      pkce: PKCEMethodEnumSchema.exactOptional(),
      consumer_key: z.string().min(1),
      consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
      additional_scopes: z.string().exactOptional(),
      oidc_well_known_url: z.string().exactOptional(),
      oidc_jwks_url: z.string().exactOptional(),
      oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
      authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
        description:
          'How to perform authentication during an authorization_code token request flow',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      provider_type: ProviderTypeEnumSchema.exactOptional(),
      request_token_url: z
        .string()
        .nullable()
        .meta({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        })
        .exactOptional(),
      authorization_url: z
        .string()
        .nullable()
        .meta({ description: 'URL the user is redirect to to conest the flow.' })
        .exactOptional(),
      access_token_url: z
        .string()
        .nullable()
        .meta({ description: 'URL used by authentik to retrieve tokens.' })
        .exactOptional(),
      profile_url: z
        .string()
        .nullable()
        .meta({ description: 'URL used by authentik to get user information.' })
        .exactOptional(),
      pkce: PKCEMethodEnumSchema.exactOptional(),
      consumer_key: z.string().min(1).exactOptional(),
      consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
      additional_scopes: z.string().exactOptional(),
      oidc_well_known_url: z.string().exactOptional(),
      oidc_jwks_url: z.string().exactOptional(),
      oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
      authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
        description:
          'How to perform authentication during an authorization_code token request flow',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauthSourceTypes = os
  .route({
    method: 'GET',
    path: '/sources/oauth/source_types/',
    tags: ['sources'],
    description:
      "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
  })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(z.array(SourceTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesPlex = os
  .route({
    method: 'GET',
    path: '/sources/plex/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    z.object({
      allow_friends: z.stringbool().exactOptional(),
      authentication_flow: z.uuid().exactOptional(),
      client_id: z.string().exactOptional(),
      enabled: z.stringbool().exactOptional(),
      enrollment_flow: z.uuid().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.\n\n',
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
      pbm_uuid: z.uuid().exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      client_id: z
        .string()
        .min(1)
        .meta({ description: 'Client identifier used to talk to Plex.' })
        .exactOptional(),
      allowed_servers: z
        .array(z.string().min(1))
        .meta({
          description:
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
        })
        .exactOptional(),
      allow_friends: z
        .boolean()
        .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
        .exactOptional(),
      plex_token: z.string().min(1).meta({ description: 'Plex token used to check friends' }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      client_id: z
        .string()
        .min(1)
        .meta({ description: 'Client identifier used to talk to Plex.' })
        .exactOptional(),
      allowed_servers: z
        .array(z.string().min(1))
        .meta({
          description:
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
        })
        .exactOptional(),
      allow_friends: z
        .boolean()
        .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
        .exactOptional(),
      plex_token: z
        .string()
        .min(1)
        .meta({ description: 'Plex token used to check friends' })
        .exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourcesPlexRedeemToken = os
  .route({
    method: 'POST',
    path: '/sources/plex/redeem_token/',
    tags: ['sources'],
    description:
      "Redeem a plex token, check it's access to resources against what's allowed\nfor the source, and redirect to an authentication/enrollment flow.",
  })
  .input(z.object({ slug: z.string().exactOptional(), plex_token: z.string().min(1) }))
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
  .input(z.object({ slug: z.string().exactOptional(), plex_token: z.string().min(1) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSaml = os
  .route({
    method: 'GET',
    path: '/sources/saml/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
  })
  .input(
    z.object({
      allow_idp_initiated: z.stringbool().exactOptional(),
      authentication_flow: z.uuid().exactOptional(),
      binding_type: BindingTypeEnumSchema.exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      enabled: z.stringbool().exactOptional(),
      enrollment_flow: z.uuid().exactOptional(),
      force_authn: z.stringbool().exactOptional(),
      issuer_override: z.string().exactOptional(),
      managed: z.string().exactOptional(),
      name: z.string().exactOptional(),
      name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
        description:
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
      }).exactOptional(),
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
      pbm_uuid: z.uuid().exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      pre_authentication_flow: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      signed_assertion: z.stringbool().exactOptional(),
      signed_response: z.stringbool().exactOptional(),
      signing_kp: z.uuid().exactOptional(),
      slo_url: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      sso_url: z.string().exactOptional(),
      temporary_user_delete_after: z.string().exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
      }).exactOptional(),
      verification_kp: z.uuid().exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
      issuer_override: z
        .string()
        .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
        .exactOptional(),
      sso_url: z
        .url()
        .min(1)
        .meta({ description: 'URL that the initial Login request is sent to.' }),
      slo_url: z
        .url()
        .nullable()
        .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
        .exactOptional(),
      allow_idp_initiated: z
        .boolean()
        .meta({
          description:
            'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
        })
        .exactOptional(),
      force_authn: z
        .boolean()
        .meta({
          description:
            'When enabled, the IdP will re-authenticate the user even if a session exists.',
        })
        .exactOptional(),
      name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
        description:
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
      }).exactOptional(),
      binding_type: BindingTypeEnumSchema.exactOptional(),
      verification_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        })
        .exactOptional(),
      signing_kp: z
        .uuid()
        .nullable()
        .meta({
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        })
        .exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      temporary_user_delete_after: z
        .string()
        .min(1)
        .meta({
          description:
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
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
      signed_assertion: z.boolean().exactOptional(),
      signed_response: z.boolean().exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.',
      }).exactOptional(),
      pre_authentication_flow: z
        .uuid()
        .meta({ description: 'Flow used before authentication.' })
        .exactOptional(),
      issuer_override: z
        .string()
        .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
        .exactOptional(),
      sso_url: z
        .url()
        .min(1)
        .meta({ description: 'URL that the initial Login request is sent to.' })
        .exactOptional(),
      slo_url: z
        .url()
        .nullable()
        .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
        .exactOptional(),
      allow_idp_initiated: z
        .boolean()
        .meta({
          description:
            'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
        })
        .exactOptional(),
      force_authn: z
        .boolean()
        .meta({
          description:
            'When enabled, the IdP will re-authenticate the user even if a session exists.',
        })
        .exactOptional(),
      name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
        description:
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
      }).exactOptional(),
      binding_type: BindingTypeEnumSchema.exactOptional(),
      verification_kp: z
        .uuid()
        .nullable()
        .meta({
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        })
        .exactOptional(),
      signing_kp: z
        .uuid()
        .nullable()
        .meta({
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        })
        .exactOptional(),
      digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
      signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
      temporary_user_delete_after: z
        .string()
        .min(1)
        .meta({
          description:
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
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
      signed_assertion: z.boolean().exactOptional(),
      signed_response: z.boolean().exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScim = os
  .route({
    method: 'GET',
    path: '/sources/scim/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    z.object({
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
      pbm_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimGroups = os
  .route({
    method: 'GET',
    path: '/sources/scim_groups/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      external_id: z.string().min(1),
      group: z.uuid(),
      source: z.uuid(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimGroupsId = os
  .route({
    method: 'PATCH',
    path: '/sources/scim_groups/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
  })
  .input(
    z.object({
      id: z.string(),
      external_id: z.string().min(1).exactOptional(),
      group: z.uuid().exactOptional(),
      source: z.uuid().exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimUsers = os
  .route({
    method: 'GET',
    path: '/sources/scim_users/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user__id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      user__username: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      external_id: z.string().min(1),
      user: z.int(),
      source: z.uuid(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimUsersId = os
  .route({
    method: 'PATCH',
    path: '/sources/scim_users/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
  })
  .input(
    z.object({
      id: z.string(),
      external_id: z.string().min(1).exactOptional(),
      user: z.int().exactOptional(),
      source: z.uuid().exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.array(UsedBySchema))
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
    z.object({
      authentication_flow: z.uuid().exactOptional(),
      bot_username: z.string().exactOptional(),
      enabled: z.stringbool().exactOptional(),
      enrollment_flow: z.uuid().exactOptional(),
      group_matching_mode: GroupMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing group should be used or a new group created.\n\n',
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
      pbm_uuid: z.uuid().exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      request_message_access: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
      }).exactOptional(),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      bot_username: z.string().min(1).meta({ description: 'Telegram bot username' }),
      bot_token: z.string().min(1).meta({ description: 'Telegram bot token', writeOnly: true }),
      request_message_access: z
        .boolean()
        .meta({ description: 'Request access to send messages from your bot.' })
        .exactOptional(),
      pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      promoted: z
        .boolean()
        .meta({
          description:
            'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        })
        .exactOptional(),
      authentication_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when authenticating existing users.' })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Flow to use when enrolling new users.' })
        .exactOptional(),
      user_property_mappings: z.array(z.uuid()).exactOptional(),
      group_property_mappings: z.array(z.uuid()).exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      user_matching_mode: UserMatchingModeEnumSchema.meta({
        description:
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
      }).exactOptional(),
      user_path_template: z.string().min(1).exactOptional(),
      icon: z.string().exactOptional(),
      bot_username: z
        .string()
        .min(1)
        .meta({ description: 'Telegram bot username' })
        .exactOptional(),
      bot_token: z
        .string()
        .min(1)
        .meta({ description: 'Telegram bot token', writeOnly: true })
        .exactOptional(),
      request_message_access: z
        .boolean()
        .meta({ description: 'Request access to send messages from your bot.' })
        .exactOptional(),
      pre_authentication_flow: z
        .uuid()
        .meta({ description: 'Flow used before authentication.' })
        .exactOptional(),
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
    z.object({
      slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
      id: z.int(),
      first_name: z.string().min(1).max(255).exactOptional(),
      last_name: z.string().min(1).max(255).exactOptional(),
      username: z.string().min(1).max(255).exactOptional(),
      photo_url: z.url().min(1).exactOptional(),
      auth_date: z.int(),
      hash: z.string().min(1).max(64),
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
    z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsAll = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/all/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsKerberos = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/kerberos/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsLdap = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/ldap/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsOauth = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/oauth/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
      access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
      access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsPlex = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/plex/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
      plex_token: z.string().min(1).meta({ writeOnly: true }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
      plex_token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsSaml = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/saml/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsTelegram = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/telegram/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      search: z.string().exactOptional(),
      source__slug: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid(),
      identifier: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.uuid().exactOptional(),
      identifier: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
