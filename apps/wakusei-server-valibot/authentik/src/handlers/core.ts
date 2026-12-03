import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApplicationEntitlementRequestSchema,
  ApplicationEntitlementSchema,
  ApplicationRequestSchema,
  ApplicationSchema,
  AuthenticatedSessionSchema,
  BrandRequestSchema,
  BrandSchema,
  BulkDeleteSessionResponseSchema,
  CurrentBrandSchema,
  DataExportSchema,
  GroupRequestSchema,
  GroupSchema,
  IntentEnumSchema,
  LinkSchema,
  ObjectAttributeRequestSchema,
  ObjectAttributeSchema,
  ObjectAttributeTypeEnumSchema,
  PaginatedApplicationEntitlementListSchema,
  PaginatedApplicationListSchema,
  PaginatedAuthenticatedSessionListSchema,
  PaginatedBrandListSchema,
  PaginatedGroupListSchema,
  PaginatedObjectAttributeListSchema,
  PaginatedRequestableTargetListSchema,
  PaginatedTokenListSchema,
  PaginatedUserConsentListSchema,
  PaginatedUserListSchema,
  PolicyEngineModeSchema,
  PolicyTestResultSchema,
  SessionUserSchema,
  TokenRequestSchema,
  TokenSchema,
  TokenViewSchema,
  TransactionApplicationRequestSchema,
  TransactionApplicationResponseSchema,
  UsedBySchema,
  UserAccountLockdownRequestSchema,
  UserConsentSchema,
  UserPathSchema,
  UserRequestSchema,
  UserSchema,
  UserServiceAccountRequestSchema,
  UserServiceAccountResponseSchema,
  UserSwitchActionEnumSchema,
  UserSwitchResponseSchema,
  UserTypeEnumSchema,
} from '../components'

export const getCoreApplicationEntitlements = os
  .route({
    method: 'GET',
    path: '/core/application_entitlements/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
  })
  .input(
    v.object({
      app: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
    }),
  )
  .output(PaginatedApplicationEntitlementListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreApplicationEntitlements = os
  .route({
    method: 'POST',
    path: '/core/application_entitlements/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
    successStatus: 201,
  })
  .input(ApplicationEntitlementRequestSchema)
  .output(ApplicationEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationEntitlementsPbmUuid = os
  .route({
    method: 'GET',
    path: '/core/application_entitlements/{pbm_uuid}/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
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
  .output(ApplicationEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreApplicationEntitlementsPbmUuid = os
  .route({
    method: 'PUT',
    path: '/core/application_entitlements/{pbm_uuid}/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      app: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(ApplicationEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreApplicationEntitlementsPbmUuid = os
  .route({
    method: 'DELETE',
    path: '/core/application_entitlements/{pbm_uuid}/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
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

export const patchCoreApplicationEntitlementsPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/core/application_entitlements/{pbm_uuid}/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      app: v.optional(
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
  .output(ApplicationEntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationEntitlementsPbmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/application_entitlements/{pbm_uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationEntitlementsRequestable = os
  .route({
    method: 'GET',
    path: '/core/application_entitlements/requestable/',
    tags: ['core'],
    description: 'List application entitlements which the current user can request access to',
  })
  .input(
    v.object({
      app: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
    }),
  )
  .output(PaginatedRequestableTargetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplications = os
  .route({
    method: 'GET',
    path: '/core/applications/',
    tags: ['core'],
    description: 'Application Viewset',
  })
  .input(
    v.object({
      group: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_launch_url: v.optional(v.string()),
      meta_publisher: v.optional(v.string()),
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
      slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedApplicationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreApplications = os
  .route({
    method: 'POST',
    path: '/core/applications/',
    tags: ['core'],
    description: 'Application Viewset',
    successStatus: 201,
  })
  .input(ApplicationRequestSchema)
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsSlug = os
  .route({
    method: 'GET',
    path: '/core/applications/{slug}/',
    tags: ['core'],
    description: 'Application Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal application name, used in URLs.')),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreApplicationsSlug = os
  .route({
    method: 'PUT',
    path: '/core/applications/{slug}/',
    tags: ['core'],
    description: 'Application Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal application name, used in URLs.')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("Application's display Name."),
      ),
      provider: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      backchannel_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      open_in_new_tab: v.optional(
        v.pipe(v.boolean(), v.description('Open launch URL in a new browser tab or window.')),
      ),
      meta_launch_url: v.optional(v.pipe(v.string(), v.url())),
      meta_icon: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_publisher: v.optional(v.string()),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      group: v.optional(v.string()),
      meta_hide: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Hide this application from the user's My applications page."),
        ),
      ),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreApplicationsSlug = os
  .route({
    method: 'DELETE',
    path: '/core/applications/{slug}/',
    tags: ['core'],
    description: 'Application Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal application name, used in URLs.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreApplicationsSlug = os
  .route({
    method: 'PATCH',
    path: '/core/applications/{slug}/',
    tags: ['core'],
    description: 'Application Viewset',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal application name, used in URLs.')),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("Application's display Name."),
        ),
      ),
      provider: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      backchannel_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      open_in_new_tab: v.optional(
        v.pipe(v.boolean(), v.description('Open launch URL in a new browser tab or window.')),
      ),
      meta_launch_url: v.optional(v.pipe(v.string(), v.url())),
      meta_icon: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_publisher: v.optional(v.string()),
      policy_engine_mode: v.optional(PolicyEngineModeSchema),
      group: v.optional(v.string()),
      meta_hide: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Hide this application from the user's My applications page."),
        ),
      ),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsSlugCheckAccess = os
  .route({
    method: 'GET',
    path: '/core/applications/{slug}/check_access/',
    tags: ['core'],
    description: 'Check access to a single application by slug',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal application name, used in URLs.')),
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
  .output(PolicyTestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsSlugUsedBy = os
  .route({
    method: 'GET',
    path: '/core/applications/{slug}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.description('Internal application name, used in URLs.')),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsAccessible = os
  .route({
    method: 'GET',
    path: '/core/applications/@accessible/',
    tags: ['core'],
    description: 'List applications the user passes policies for, regardless of RBAC permissions',
  })
  .input(
    v.object({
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
      group: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_launch_url: v.optional(v.string()),
      meta_publisher: v.optional(v.string()),
      name: v.optional(v.string()),
      only_with_launch_url: v.optional(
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
      slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedApplicationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsRequestable = os
  .route({
    method: 'GET',
    path: '/core/applications/requestable/',
    tags: ['core'],
    description: 'List applications which the current user can request access to',
  })
  .input(
    v.object({
      group: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_launch_url: v.optional(v.string()),
      meta_publisher: v.optional(v.string()),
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
      slug: v.optional(v.string()),
    }),
  )
  .output(PaginatedApplicationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreAuthenticatedSessions = os
  .route({
    method: 'GET',
    path: '/core/authenticated_sessions/',
    tags: ['core'],
    description: 'AuthenticatedSession Viewset',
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
      session__last_ip: v.optional(v.string()),
      session__last_user_agent: v.optional(v.string()),
      user__username: v.optional(v.string()),
    }),
  )
  .output(PaginatedAuthenticatedSessionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreAuthenticatedSessionsUuid = os
  .route({
    method: 'GET',
    path: '/core/authenticated_sessions/{uuid}/',
    tags: ['core'],
    description: 'AuthenticatedSession Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatedSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreAuthenticatedSessionsUuid = os
  .route({
    method: 'DELETE',
    path: '/core/authenticated_sessions/{uuid}/',
    tags: ['core'],
    description: 'AuthenticatedSession Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreAuthenticatedSessionsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/authenticated_sessions/{uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreAuthenticatedSessionsBulkDelete = os
  .route({
    method: 'DELETE',
    path: '/core/authenticated_sessions/bulk_delete/',
    tags: ['core'],
    description: 'Bulk revoke all sessions for multiple users',
  })
  .input(
    v.object({
      user_pks: v.pipe(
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
    }),
  )
  .output(BulkDeleteSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreBrands = os
  .route({ method: 'GET', path: '/core/brands/', tags: ['core'], description: 'Brand Viewset' })
  .input(
    v.object({
      brand_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      branding_default_flow_background: v.optional(v.string()),
      branding_favicon: v.optional(v.string()),
      branding_logo: v.optional(v.string()),
      branding_title: v.optional(v.string()),
      client_certificates: v.optional(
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
      default: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      domain: v.optional(v.string()),
      flow_authentication: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_device_code: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_invalidation: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_lockdown: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_recovery: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_request: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_unenrollment: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_user_settings: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      flow_user_switch: v.optional(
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
      web_certificate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedBrandListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreBrands = os
  .route({
    method: 'POST',
    path: '/core/brands/',
    tags: ['core'],
    description: 'Brand Viewset',
    successStatus: 201,
  })
  .input(BrandRequestSchema)
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreBrandsBrandUuid = os
  .route({
    method: 'GET',
    path: '/core/brands/{brand_uuid}/',
    tags: ['core'],
    description: 'Brand Viewset',
  })
  .input(
    v.object({
      brand_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreBrandsBrandUuid = os
  .route({
    method: 'PUT',
    path: '/core/brands/{brand_uuid}/',
    tags: ['core'],
    description: 'Brand Viewset',
  })
  .input(
    v.object({
      brand_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      domain: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
        ),
      ),
      default: v.optional(v.boolean()),
      branding_title: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_logo: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_favicon: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_custom_css: v.optional(v.string()),
      branding_default_flow_background: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_map_tiles: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
          ),
        ),
      ),
      flow_authentication: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_user_switch: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_invalidation: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_recovery: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_unenrollment: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_user_settings: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_device_code: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_lockdown: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_request: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      default_application: v.optional(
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
            'When set, external users will be redirected to this application after authenticating.',
          ),
        ),
      ),
      web_certificate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Web Certificate used by the authentik Core webserver.'),
        ),
      ),
      client_certificates: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Certificates used for client authentication.'),
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreBrandsBrandUuid = os
  .route({
    method: 'DELETE',
    path: '/core/brands/{brand_uuid}/',
    tags: ['core'],
    description: 'Brand Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      brand_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreBrandsBrandUuid = os
  .route({
    method: 'PATCH',
    path: '/core/brands/{brand_uuid}/',
    tags: ['core'],
    description: 'Brand Viewset',
  })
  .input(
    v.object({
      brand_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      domain: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          ),
        ),
      ),
      default: v.optional(v.boolean()),
      branding_title: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_logo: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_favicon: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_custom_css: v.optional(v.string()),
      branding_default_flow_background: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      branding_map_tiles: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
          ),
        ),
      ),
      flow_authentication: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_user_switch: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_invalidation: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_recovery: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_unenrollment: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_user_settings: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_device_code: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_lockdown: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      flow_request: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      default_application: v.optional(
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
            'When set, external users will be redirected to this application after authenticating.',
          ),
        ),
      ),
      web_certificate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Web Certificate used by the authentik Core webserver.'),
        ),
      ),
      client_certificates: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Certificates used for client authentication.'),
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreBrandsBrandUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/brands/{brand_uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      brand_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreBrandsCurrent = os
  .route({
    method: 'GET',
    path: '/core/brands/current/',
    tags: ['core'],
    description: 'Get current brand',
  })
  .output(CurrentBrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreGroups = os
  .route({ method: 'GET', path: '/core/groups/', tags: ['core'], description: 'Group Viewset' })
  .input(
    v.object({
      include_children: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_inherited_roles: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_parents: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_users: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      is_superuser: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      members_by_pk: v.optional(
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
      members_by_username: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
  .output(PaginatedGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreGroups = os
  .route({
    method: 'POST',
    path: '/core/groups/',
    tags: ['core'],
    description: 'Group Viewset',
    successStatus: 201,
  })
  .input(GroupRequestSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreGroupsGroupUuid = os
  .route({
    method: 'GET',
    path: '/core/groups/{group_uuid}/',
    tags: ['core'],
    description: 'Group Viewset',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_children: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_inherited_roles: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_parents: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_users: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreGroupsGroupUuid = os
  .route({
    method: 'PUT',
    path: '/core/groups/{group_uuid}/',
    tags: ['core'],
    description: 'Group Viewset',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      is_superuser: v.optional(
        v.pipe(v.boolean(), v.description('Users added to this group will be superusers.')),
      ),
      parents: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      users: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      attributes: v.optional(v.record(v.string(), v.any())),
      roles: v.optional(
        v.array(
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
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreGroupsGroupUuid = os
  .route({
    method: 'DELETE',
    path: '/core/groups/{group_uuid}/',
    tags: ['core'],
    description: 'Group Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreGroupsGroupUuid = os
  .route({
    method: 'PATCH',
    path: '/core/groups/{group_uuid}/',
    tags: ['core'],
    description: 'Group Viewset',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      is_superuser: v.optional(
        v.pipe(v.boolean(), v.description('Users added to this group will be superusers.')),
      ),
      parents: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      users: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      attributes: v.optional(v.record(v.string(), v.any())),
      roles: v.optional(
        v.array(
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
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreGroupsGroupUuidAddUser = os
  .route({
    method: 'POST',
    path: '/core/groups/{group_uuid}/add_user/',
    tags: ['core'],
    description: 'Add user to group',
    successStatus: 204,
    successDescription: 'User added',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pk: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreGroupsGroupUuidRemoveUser = os
  .route({
    method: 'POST',
    path: '/core/groups/{group_uuid}/remove_user/',
    tags: ['core'],
    description: 'Remove user from group',
    successStatus: 204,
    successDescription: 'User removed',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pk: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreGroupsGroupUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/groups/{group_uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      group_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreObjectAttributes = os
  .route({ method: 'GET', path: '/core/object_attributes/', tags: ['core'] })
  .input(
    v.object({
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      object_type__app_label: v.optional(v.string()),
      object_type__model: v.optional(v.string()),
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
  .output(PaginatedObjectAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreObjectAttributes = os
  .route({ method: 'POST', path: '/core/object_attributes/', tags: ['core'], successStatus: 201 })
  .input(ObjectAttributeRequestSchema)
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreObjectAttributesAttributeId = os
  .route({ method: 'GET', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    v.object({
      attribute_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreObjectAttributesAttributeId = os
  .route({ method: 'PUT', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    v.object({
      attribute_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      object_type: v.pipe(v.string(), v.minCodePoints(1)),
      enabled: v.optional(v.optional(v.boolean(), true)),
      key: v.pipe(v.string(), v.minCodePoints(1)),
      label: v.pipe(v.string(), v.minCodePoints(1)),
      regex: v.optional(v.string()),
      type: ObjectAttributeTypeEnumSchema,
      group: v.optional(v.string()),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      is_unique: v.optional(v.boolean()),
      is_required: v.optional(v.boolean()),
    }),
  )
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreObjectAttributesAttributeId = os
  .route({
    method: 'DELETE',
    path: '/core/object_attributes/{attribute_id}/',
    tags: ['core'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      attribute_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreObjectAttributesAttributeId = os
  .route({ method: 'PATCH', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    v.object({
      attribute_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      object_type: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      enabled: v.optional(v.optional(v.boolean(), true)),
      key: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      label: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      regex: v.optional(v.string()),
      type: v.optional(ObjectAttributeTypeEnumSchema),
      group: v.optional(v.string()),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      is_unique: v.optional(v.boolean()),
      is_required: v.optional(v.boolean()),
    }),
  )
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokens = os
  .route({ method: 'GET', path: '/core/tokens/', tags: ['core'], description: 'Token Viewset' })
  .input(
    v.object({
      description: v.optional(v.string()),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      expiring: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      identifier: v.optional(v.string()),
      intent: v.optional(IntentEnumSchema),
      managed: v.optional(v.string()),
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
      user__username: v.optional(v.string()),
    }),
  )
  .output(PaginatedTokenListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreTokens = os
  .route({
    method: 'POST',
    path: '/core/tokens/',
    tags: ['core'],
    description: 'Token Viewset',
    successStatus: 201,
  })
  .input(TokenRequestSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifier = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/',
    tags: ['core'],
    description: 'Token Viewset',
  })
  .input(v.object({ identifier: v.string() }))
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreTokensIdentifier = os
  .route({
    method: 'PUT',
    path: '/core/tokens/{identifier}/',
    tags: ['core'],
    description: 'Token Viewset',
  })
  .input(
    v.object({
      identifier: v.string(),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      intent: v.optional(IntentEnumSchema),
      user: v.optional(v.pipe(v.number(), v.integer())),
      description: v.optional(v.string()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      expiring: v.optional(v.boolean()),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreTokensIdentifier = os
  .route({
    method: 'DELETE',
    path: '/core/tokens/{identifier}/',
    tags: ['core'],
    description: 'Token Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(v.object({ identifier: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreTokensIdentifier = os
  .route({
    method: 'PATCH',
    path: '/core/tokens/{identifier}/',
    tags: ['core'],
    description: 'Token Viewset',
  })
  .input(
    v.object({
      identifier: v.string(),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      intent: v.optional(IntentEnumSchema),
      user: v.optional(v.pipe(v.number(), v.integer())),
      description: v.optional(v.string()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      expiring: v.optional(v.boolean()),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreTokensIdentifierSetKey = os
  .route({
    method: 'POST',
    path: '/core/tokens/{identifier}/set_key/',
    tags: ['core'],
    description:
      'Set token key. Action is logged as event. `authentik_core.set_token_key` permission\nis required.',
    successStatus: 204,
    successDescription: 'Successfully changed key',
  })
  .input(v.object({ identifier: v.string(), key: v.pipe(v.string(), v.minCodePoints(1)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifierUsedBy = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(v.object({ identifier: v.string() }))
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifierViewKey = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/view_key/',
    tags: ['core'],
    description: 'Return token key and log access',
  })
  .input(v.object({ identifier: v.string() }))
  .output(TokenViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreTransactionalApplications = os
  .route({
    method: 'PUT',
    path: '/core/transactional/applications/',
    tags: ['core'],
    description: 'Convert data into a blueprint, validate it and apply it',
  })
  .input(TransactionApplicationRequestSchema)
  .output(TransactionApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUserConsent = os
  .route({
    method: 'GET',
    path: '/core/user_consent/',
    tags: ['core'],
    description: 'UserConsent Viewset',
  })
  .input(
    v.object({
      application: v.optional(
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
  .output(PaginatedUserConsentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUserConsentId = os
  .route({
    method: 'GET',
    path: '/core/user_consent/{id}/',
    tags: ['core'],
    description: 'UserConsent Viewset',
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
  .output(UserConsentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreUserConsentId = os
  .route({
    method: 'DELETE',
    path: '/core/user_consent/{id}/',
    tags: ['core'],
    description: 'UserConsent Viewset',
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

export const getCoreUserConsentIdUsedBy = os
  .route({
    method: 'GET',
    path: '/core/user_consent/{id}/used_by/',
    tags: ['core'],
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

export const getCoreUsers = os
  .route({ method: 'GET', path: '/core/users/', tags: ['core'], description: 'User Viewset' })
  .input(
    v.object({
      date_joined: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_joined__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_joined__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      email: v.optional(v.string()),
      groups_by_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      groups_by_pk: v.optional(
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
      include_groups: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_roles: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      is_active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_superuser: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_login: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_login__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_login__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_login__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      path: v.optional(v.string()),
      path_startswith: v.optional(v.string()),
      roles_by_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      roles_by_pk: v.optional(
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
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserTypeEnumSchema),
        ),
      ),
      username: v.optional(v.string()),
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedUserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsers = os
  .route({
    method: 'POST',
    path: '/core/users/',
    tags: ['core'],
    description: 'User Viewset',
    successStatus: 201,
  })
  .input(UserRequestSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsersId = os
  .route({ method: 'GET', path: '/core/users/{id}/', tags: ['core'], description: 'User Viewset' })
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreUsersId = os
  .route({ method: 'PUT', path: '/core/users/{id}/', tags: ['core'], description: 'User Viewset' })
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
      username: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      name: v.pipe(v.string(), v.description("User's display name.")),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      last_login: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      groups: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      roles: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      attributes: v.optional(v.record(v.string(), v.any())),
      path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      type: v.optional(UserTypeEnumSchema),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreUsersId = os
  .route({
    method: 'DELETE',
    path: '/core/users/{id}/',
    tags: ['core'],
    description: 'User Viewset',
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

export const patchCoreUsersId = os
  .route({
    method: 'PATCH',
    path: '/core/users/{id}/',
    tags: ['core'],
    description: 'User Viewset',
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
      username: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))),
      name: v.optional(v.pipe(v.string(), v.description("User's display name."))),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      last_login: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      groups: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      roles: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      attributes: v.optional(v.record(v.string(), v.any())),
      path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      type: v.optional(UserTypeEnumSchema),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersIdImpersonate = os
  .route({
    method: 'POST',
    path: '/core/users/{id}/impersonate/',
    tags: ['core'],
    description: 'Impersonate a user',
    successStatus: 204,
    successDescription: 'Successfully started impersonation',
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
      reason: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersIdRecovery = os
  .route({
    method: 'POST',
    path: '/core/users/{id}/recovery/',
    tags: ['core'],
    description: 'Create a temporary link that a user can use to recover their account',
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
      token_duration: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersIdRecoveryEmail = os
  .route({
    method: 'POST',
    path: '/core/users/{id}/recovery_email/',
    tags: ['core'],
    description: 'Send an email with a temporary link that a user can use to recover their account',
    successStatus: 204,
    successDescription: 'Successfully sent recover email',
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
      token_duration: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      email_stage: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersIdSetPassword = os
  .route({
    method: 'POST',
    path: '/core/users/{id}/set_password/',
    tags: ['core'],
    description: 'Set password for user',
    successStatus: 204,
    successDescription: 'Successfully changed password',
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
      password: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersIdSetPasswordHash = os
  .route({
    method: 'POST',
    path: '/core/users/{id}/set_password_hash/',
    tags: ['core'],
    description:
      "Set a user's password from a pre-hashed Django password value.\n\nSubmit the Django password hash in the shared ``password`` request field.\n\nThis updates authentik's local password verifier only. It does not attempt\nto propagate the password change to LDAP or Kerberos because no raw password\nis available from the request payload.",
    successStatus: 204,
    successDescription: 'Successfully changed password',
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
      password: v.pipe(v.string(), v.minCodePoints(1)),
      override: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsersIdUsedBy = os
  .route({
    method: 'GET',
    path: '/core/users/{id}/used_by/',
    tags: ['core'],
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

export const postCoreUsersAccountLockdown = os
  .route({
    method: 'POST',
    path: '/core/users/account_lockdown/',
    tags: ['core'],
    description: 'Choose the target account, then return a flow link.',
  })
  .input(UserAccountLockdownRequestSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersExport = os
  .route({
    method: 'POST',
    path: '/core/users/export/',
    tags: ['core'],
    description:
      'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
    successStatus: 201,
  })
  .input(
    v.object({
      date_joined: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_joined__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_joined__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      email: v.optional(v.string()),
      groups_by_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      groups_by_pk: v.optional(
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
      is_active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_superuser: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_login: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_login__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_login__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_login__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      path: v.optional(v.string()),
      path_startswith: v.optional(v.string()),
      roles_by_name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      roles_by_pk: v.optional(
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
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserTypeEnumSchema),
        ),
      ),
      username: v.optional(v.string()),
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsersImpersonateEnd = os
  .route({
    method: 'GET',
    path: '/core/users/impersonate_end/',
    tags: ['core'],
    description: 'End Impersonation a user',
    successStatus: 204,
    successDescription: 'Successfully ended impersonation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsersMe = os
  .route({
    method: 'GET',
    path: '/core/users/me/',
    tags: ['core'],
    description: 'Get information about current user',
  })
  .output(SessionUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsersPaths = os
  .route({
    method: 'GET',
    path: '/core/users/paths/',
    tags: ['core'],
    description: 'Get all user paths',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(UserPathSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersServiceAccount = os
  .route({
    method: 'POST',
    path: '/core/users/service_account/',
    tags: ['core'],
    description: 'Create a new user account that is marked as a service account',
  })
  .input(UserServiceAccountRequestSchema)
  .output(UserServiceAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreUsersSwitch = os
  .route({
    method: 'POST',
    path: '/core/users/switch/',
    tags: ['core'],
    description: 'Start browser user switching.',
  })
  .input(
    v.object({
      next: v.optional(v.string()),
      action: v.optional(v.optional(UserSwitchActionEnumSchema, 'switch')),
      user_pk: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(UserSwitchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
