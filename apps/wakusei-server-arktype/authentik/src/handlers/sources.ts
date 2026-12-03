import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'managed?': type('string'),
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
      'pbm_uuid?': type('string.uuid'),
      'search?': type('string'),
      'slug?': type('string'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/all/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllTypes = os
  .route({
    method: 'GET',
    path: '/sources/all/types/',
    tags: ['sources'],
    description: 'Get all creatable types',
  })
  .output(type(TypeCreateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesAllUserSettings = os
  .route({
    method: 'GET',
    path: '/sources/all/user_settings/',
    tags: ['sources'],
    description: 'Get all sources the user can configure',
  })
  .output(type(UserSettingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsAll = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/all/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsKerberos = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/kerberos/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsLdap = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/ldap/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsOauth = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/oauth/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsPlex = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/plex/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsSaml = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/saml/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesGroupConnectionsTelegram = os
  .route({
    method: 'GET',
    path: '/sources/group_connections/telegram/',
    tags: ['sources'],
    description: 'Group-source connection Viewset',
  })
  .input(
    type({
      'group?': type('string.uuid'),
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
      'source__slug?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesKerberos = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type\n\n'),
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
      'password_login_update_internal_password?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pbm_uuid?': type('string.uuid'),
      'realm?': type('string'),
      'search?': type('string'),
      'slug?': type('string'),
      'spnego_server_name?': type('string'),
      'sync_principal?': type('string'),
      'sync_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sync_users_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      realm: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Kerberos realm'),
      'krb5_conf?': type('string').describe(
        'Custom krb5.conf to use. Uses the system one by default',
      ),
      'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
      'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
      'sync_users_password?': type('boolean').describe(
        'When a user changes their password, sync it back to Kerberos',
      ),
      'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
      'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
      'sync_keytab?': type('string').describe(
        'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
      ),
      'sync_ccache?': type('string').describe(
        'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
      ),
      'spnego_server_name?': type('string').describe(
        'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      ),
      'spnego_keytab?': type('string').describe(
        'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
      ),
      'spnego_ccache?': type('string').describe(
        'Credential cache to use for SPNEGO in form type:residual',
      ),
      'password_login_update_internal_password?': type('boolean').describe(
        'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      ),
      'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
        'When to trigger sync for outgoing providers',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesKerberosSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/kerberos/{slug}/',
    tags: ['sources'],
    description: 'Kerberos Source Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      'realm?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Kerberos realm'),
      'krb5_conf?': type('string').describe(
        'Custom krb5.conf to use. Uses the system one by default',
      ),
      'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
      'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
      'sync_users_password?': type('boolean').describe(
        'When a user changes their password, sync it back to Kerberos',
      ),
      'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
      'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
      'sync_keytab?': type('string').describe(
        'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
      ),
      'sync_ccache?': type('string').describe(
        'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
      ),
      'spnego_server_name?': type('string').describe(
        'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      ),
      'spnego_keytab?': type('string').describe(
        'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
      ),
      'spnego_ccache?': type('string').describe(
        'Credential cache to use for SPNEGO in form type:residual',
      ),
      'password_login_update_internal_password?': type('boolean').describe(
        'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      ),
      'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
        'When to trigger sync for outgoing providers',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesKerberosSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/kerberos/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdap = os
  .route({
    method: 'GET',
    path: '/sources/ldap/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    type({
      'additional_group_dn?': type('string'),
      'additional_user_dn?': type('string'),
      'base_dn?': type('string'),
      'bind_cn?': type('string'),
      'client_certificate?': type('string.uuid'),
      'delete_not_found_objects?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'group_membership_field?': type('string'),
      'group_object_filter?': type('string'),
      'group_property_mappings?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'lookup_groups_from_user?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'name?': type('string'),
      'object_uniqueness_field?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'password_login_update_internal_password?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pbm_uuid?': type('string.uuid'),
      'peer_certificate?': type('string.uuid'),
      'search?': type('string'),
      'server_uri?': type('string'),
      'service_bind_method?': ServiceBindMethodEnumSchema.describe(
        'Authentication method used for LDAP synchronization and writeback.\n\n',
      ),
      'slug?': type('string'),
      'sni?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sync_group_hierarchy?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'sync_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sync_parent_group?': type('string.uuid'),
      'sync_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sync_users_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user_membership_attribute?': type('string'),
      'user_object_filter?': type('string'),
      'user_property_mappings?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      server_uri: type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'peer_certificate?': type('string.uuid | null').describe(
        "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
      ),
      'client_certificate?': type('string.uuid | null').describe(
        "Client certificate to authenticate against the LDAP Server's Certificate.",
      ),
      'bind_cn?': type('string'),
      'bind_password?': type('string'),
      'service_bind_method?': ServiceBindMethodEnumSchema.describe(
        'Authentication method used for LDAP synchronization and writeback.',
      ),
      'start_tls?': type('boolean'),
      'sni?': type('boolean'),
      base_dn: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
      'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
      'user_object_filter?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Consider Objects matching this filter to be Users.'),
      'group_object_filter?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Consider Objects matching this filter to be Groups.'),
      'group_membership_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field which contains members of a group.'),
      'user_membership_attribute?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Attribute which matches the value of `group_membership_field`.'),
      'object_uniqueness_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field which contains a unique Identifier.'),
      'password_login_update_internal_password?': type('boolean').describe(
        'Update internal authentik password when login succeeds with LDAP',
      ),
      'sync_users?': type('boolean'),
      'sync_users_password?': type('boolean').describe(
        'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      ),
      'sync_groups?': type('boolean'),
      'sync_parent_group?': type('string.uuid | null'),
      'lookup_groups_from_user?': type('boolean').describe(
        'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      ),
      'delete_not_found_objects?': type('boolean').describe(
        'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      ),
      'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
        'When to trigger sync for outgoing providers',
      ),
      'sync_group_hierarchy?': type('boolean').describe(
        'Sync group parentage/hierarchy from LDAP directories.',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesLdapSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/ldap/{slug}/',
    tags: ['sources'],
    description: 'LDAP Source Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'server_uri?': type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'peer_certificate?': type('string.uuid | null').describe(
        "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
      ),
      'client_certificate?': type('string.uuid | null').describe(
        "Client certificate to authenticate against the LDAP Server's Certificate.",
      ),
      'bind_cn?': type('string'),
      'bind_password?': type('string'),
      'service_bind_method?': ServiceBindMethodEnumSchema.describe(
        'Authentication method used for LDAP synchronization and writeback.',
      ),
      'start_tls?': type('boolean'),
      'sni?': type('boolean'),
      'base_dn?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
      'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
      'user_object_filter?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Consider Objects matching this filter to be Users.'),
      'group_object_filter?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Consider Objects matching this filter to be Groups.'),
      'group_membership_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field which contains members of a group.'),
      'user_membership_attribute?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Attribute which matches the value of `group_membership_field`.'),
      'object_uniqueness_field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Field which contains a unique Identifier.'),
      'password_login_update_internal_password?': type('boolean').describe(
        'Update internal authentik password when login succeeds with LDAP',
      ),
      'sync_users?': type('boolean'),
      'sync_users_password?': type('boolean').describe(
        'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      ),
      'sync_groups?': type('boolean'),
      'sync_parent_group?': type('string.uuid | null'),
      'lookup_groups_from_user?': type('boolean').describe(
        'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      ),
      'delete_not_found_objects?': type('boolean').describe(
        'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      ),
      'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
        'When to trigger sync for outgoing providers',
      ),
      'sync_group_hierarchy?': type('boolean').describe(
        'Sync group parentage/hierarchy from LDAP directories.',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(LDAPDebugSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdapSlugSyncStatus = os
  .route({
    method: 'GET',
    path: '/sources/ldap/{slug}/sync/status/',
    tags: ['sources'],
    description: "Get provider's sync status",
  })
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(SyncStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesLdapSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/ldap/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauth = os
  .route({
    method: 'GET',
    path: '/sources/oauth/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    type({
      'access_token_url?': type('string'),
      'additional_scopes?': type('string'),
      'authentication_flow?': type('string.uuid'),
      'authorization_url?': type('string'),
      'consumer_key?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enrollment_flow?': type('string.uuid'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.\n\n',
      ),
      'has_jwks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'pbm_uuid?': type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'profile_url?': type('string'),
      'provider_type?': type('string'),
      'request_token_url?': type('string'),
      'search?': type('string'),
      'slug?': type('string'),
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      provider_type: ProviderTypeEnumSchema,
      'request_token_url?': type('string | null').describe(
        'URL used to request the initial token. This URL is only required for OAuth 1.',
      ),
      'authorization_url?': type('string | null').describe(
        'URL the user is redirect to to conest the flow.',
      ),
      'access_token_url?': type('string | null').describe(
        'URL used by authentik to retrieve tokens.',
      ),
      'profile_url?': type('string | null').describe(
        'URL used by authentik to get user information.',
      ),
      'pkce?': PKCEMethodEnumSchema,
      consumer_key: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'consumer_secret?': type('string'),
      'additional_scopes?': type('string'),
      'oidc_well_known_url?': type('string'),
      'oidc_jwks_url?': type('string'),
      'oidc_jwks?': type({ '[string]': 'unknown' }),
      'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
        'How to perform authentication during an authorization_code token request flow',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesOauthSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/oauth/{slug}/',
    tags: ['sources'],
    description: 'Source Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      'provider_type?': ProviderTypeEnumSchema,
      'request_token_url?': type('string | null').describe(
        'URL used to request the initial token. This URL is only required for OAuth 1.',
      ),
      'authorization_url?': type('string | null').describe(
        'URL the user is redirect to to conest the flow.',
      ),
      'access_token_url?': type('string | null').describe(
        'URL used by authentik to retrieve tokens.',
      ),
      'profile_url?': type('string | null').describe(
        'URL used by authentik to get user information.',
      ),
      'pkce?': PKCEMethodEnumSchema,
      'consumer_key?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'consumer_secret?': type('string'),
      'additional_scopes?': type('string'),
      'oidc_well_known_url?': type('string'),
      'oidc_jwks_url?': type('string'),
      'oidc_jwks?': type({ '[string]': 'unknown' }),
      'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
        'How to perform authentication during an authorization_code token request flow',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesOauthSourceTypes = os
  .route({
    method: 'GET',
    path: '/sources/oauth/source_types/',
    tags: ['sources'],
    description:
      "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
  })
  .input(type({ 'name?': type('string') }))
  .output(type(SourceTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesPlex = os
  .route({
    method: 'GET',
    path: '/sources/plex/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    type({
      'allow_friends?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'authentication_flow?': type('string.uuid'),
      'client_id?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enrollment_flow?': type('string.uuid'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.\n\n',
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
      'pbm_uuid?': type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'search?': type('string'),
      'slug?': type('string'),
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      'client_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Client identifier used to talk to Plex.'),
      'allowed_servers?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe(
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
        ),
      'allow_friends?': type('boolean').describe(
        "Allow friends to authenticate, even if you don't share a server.",
      ),
      plex_token: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Plex token used to check friends'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesPlexSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/plex/{slug}/',
    tags: ['sources'],
    description: 'Plex source Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      'client_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Client identifier used to talk to Plex.'),
      'allowed_servers?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe(
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
        ),
      'allow_friends?': type('boolean').describe(
        "Allow friends to authenticate, even if you don't share a server.",
      ),
      'plex_token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Plex token used to check friends'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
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
    type({
      'slug?': type('string'),
      plex_token: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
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
    type({
      'slug?': type('string'),
      plex_token: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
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
    type({
      'allow_idp_initiated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'authentication_flow?': type('string.uuid'),
      'binding_type?': BindingTypeEnumSchema,
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enrollment_flow?': type('string.uuid'),
      'force_authn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'issuer_override?': type('string'),
      'managed?': type('string'),
      'name?': type('string'),
      'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
        'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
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
      'pbm_uuid?': type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'pre_authentication_flow?': type('string.uuid'),
      'search?': type('string'),
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'signed_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'signed_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'signing_kp?': type('string.uuid'),
      'slo_url?': type('string'),
      'slug?': type('string'),
      'sso_url?': type('string'),
      'temporary_user_delete_after?': type('string'),
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
      ),
      'verification_kp?': type('string.uuid'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
      'issuer_override?': type('string').describe(
        'Also known as Entity ID. Defaults to the Metadata URL.',
      ),
      sso_url: type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('URL that the initial Login request is sent to.'),
      'slo_url?': type('string.url | null').describe(
        'Optional URL if your IDP supports Single-Logout.',
      ),
      'allow_idp_initiated?': type('boolean').describe(
        'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      ),
      'force_authn?': type('boolean').describe(
        'When enabled, the IdP will re-authenticate the user even if a session exists.',
      ),
      'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
        'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
      ),
      'binding_type?': BindingTypeEnumSchema,
      'verification_kp?': type('string.uuid | null').describe(
        "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      ),
      'signing_kp?': type('string.uuid | null').describe(
        'Keypair used to sign outgoing Responses going to the Identity Provider.',
      ),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'temporary_user_delete_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
        ),
      'encryption_kp?': type('string.uuid | null').describe(
        'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      ),
      'signed_assertion?': type('boolean'),
      'signed_response?': type('boolean'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesSamlSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/saml/{slug}/',
    tags: ['sources'],
    description: 'SAMLSource Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.',
      ),
      'pre_authentication_flow?': type('string.uuid').describe('Flow used before authentication.'),
      'issuer_override?': type('string').describe(
        'Also known as Entity ID. Defaults to the Metadata URL.',
      ),
      'sso_url?': type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('URL that the initial Login request is sent to.'),
      'slo_url?': type('string.url | null').describe(
        'Optional URL if your IDP supports Single-Logout.',
      ),
      'allow_idp_initiated?': type('boolean').describe(
        'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      ),
      'force_authn?': type('boolean').describe(
        'When enabled, the IdP will re-authenticate the user even if a session exists.',
      ),
      'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
        'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
      ),
      'binding_type?': BindingTypeEnumSchema,
      'verification_kp?': type('string.uuid | null').describe(
        "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      ),
      'signing_kp?': type('string.uuid | null').describe(
        'Keypair used to sign outgoing Responses going to the Identity Provider.',
      ),
      'digest_algorithm?': DigestAlgorithmEnumSchema,
      'signature_algorithm?': SignatureAlgorithmEnumSchema,
      'temporary_user_delete_after?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
        ),
      'encryption_kp?': type('string.uuid | null').describe(
        'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      ),
      'signed_assertion?': type('boolean'),
      'signed_response?': type('boolean'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(SAMLMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSamlSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/sources/saml/{slug}/used_by/',
    tags: ['sources'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScim = os
  .route({
    method: 'GET',
    path: '/sources/scim/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    type({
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
      'pbm_uuid?': type('string.uuid'),
      'search?': type('string'),
      'slug?': type('string'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimSlug = os
  .route({
    method: 'PATCH',
    path: '/sources/scim/{slug}/',
    tags: ['sources'],
    description: 'SCIMSource Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimGroups = os
  .route({
    method: 'GET',
    path: '/sources/scim_groups/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      external_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      group: type('string.uuid'),
      source: type('string.uuid'),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimGroupsId = os
  .route({
    method: 'PATCH',
    path: '/sources/scim_groups/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceGroup Viewset',
  })
  .input(
    type({
      id: type('string'),
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'group?': type('string.uuid'),
      'source?': type('string.uuid'),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ id: type('string') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesScimUsers = os
  .route({
    method: 'GET',
    path: '/sources/scim_users/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user__id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'user__username?': type('string'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      external_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      user: type('number.integer'),
      source: type('string.uuid'),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesScimUsersId = os
  .route({
    method: 'PATCH',
    path: '/sources/scim_users/{id}/',
    tags: ['sources'],
    description: 'SCIMSourceUser Viewset',
  })
  .input(
    type({
      id: type('string'),
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'user?': type('number.integer'),
      'source?': type('string.uuid'),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ id: type('string') }))
  .output(type(UsedBySchema).array())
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
    type({
      'authentication_flow?': type('string.uuid'),
      'bot_username?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enrollment_flow?': type('string.uuid'),
      'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
        'How the source determines if an existing group should be used or a new group created.\n\n',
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
      'pbm_uuid?': type('string.uuid'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'request_message_access?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
      'slug?': type('string'),
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      bot_username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Telegram bot username'),
      bot_token: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Telegram bot token'),
      'request_message_access?': type('boolean').describe(
        'Request access to send messages from your bot.',
      ),
      pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Source's display Name."),
      'enabled?': type('boolean'),
      'promoted?': type('boolean').describe(
        'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      ),
      'authentication_flow?': type('string.uuid | null').describe(
        'Flow to use when authenticating existing users.',
      ),
      'enrollment_flow?': type('string.uuid | null').describe(
        'Flow to use when enrolling new users.',
      ),
      'user_property_mappings?': type('string.uuid[]'),
      'group_property_mappings?': type('string.uuid[]'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'user_matching_mode?': UserMatchingModeEnumSchema.describe(
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
      ),
      'user_path_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'icon?': type('string'),
      'bot_username?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Telegram bot username'),
      'bot_token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Telegram bot token'),
      'request_message_access?': type('boolean').describe(
        'Request access to send messages from your bot.',
      ),
      'pre_authentication_flow?': type('string.uuid').describe('Flow used before authentication.'),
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
    type({
      slug: type('string').describe('Internal source name, used in URLs.'),
      id: type('number.integer'),
      'first_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'last_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'username?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'photo_url?': type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      auth_date: type('number.integer'),
      hash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsAll = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/all/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsKerberos = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/kerberos/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsLdap = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/ldap/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsOauth = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/oauth/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'access_token?': type('string | null'),
      'expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'access_token?': type('string | null'),
      'expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsPlex = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/plex/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      plex_token: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'plex_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsSaml = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/saml/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesUserConnectionsTelegram = os
  .route({
    method: 'GET',
    path: '/sources/user_connections/telegram/',
    tags: ['sources'],
    description: 'User-source connection Viewset',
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
      'search?': type('string'),
      'source__slug?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      source: type('string.uuid'),
      identifier: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string.uuid'),
      'identifier?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
