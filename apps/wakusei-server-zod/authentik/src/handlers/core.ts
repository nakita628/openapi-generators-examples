import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      app: z.uuid().exactOptional(),
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      pbm_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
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
    z.object({
      pbm_uuid: z.uuid(),
      name: z.string().min(1),
      app: z.uuid(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreApplicationEntitlementsPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/core/application_entitlements/{pbm_uuid}/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
  })
  .input(
    z.object({
      pbm_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      app: z.uuid().exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationEntitlementsRequestable = os
  .route({
    method: 'GET',
    path: '/core/application_entitlements/requestable/',
    tags: ['core'],
    description: 'List application entitlements which the current user can request access to',
  })
  .input(
    z.object({
      app: z.uuid().exactOptional(),
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      pbm_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      group: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_launch_url: z.string().exactOptional(),
      meta_publisher: z.string().exactOptional(),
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
      slug: z.string().exactOptional(),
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
    z.object({
      slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Application's display Name." }),
      provider: z.int().nullable().exactOptional(),
      backchannel_providers: z.array(z.int()).exactOptional(),
      open_in_new_tab: z
        .boolean()
        .meta({ description: 'Open launch URL in a new browser tab or window.' })
        .exactOptional(),
      meta_launch_url: z.url().exactOptional(),
      meta_icon: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_publisher: z.string().exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      group: z.string().exactOptional(),
      meta_hide: z
        .boolean()
        .meta({ description: "Hide this application from the user's My applications page." })
        .exactOptional(),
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
    z.object({
      slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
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
    z.object({
      slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      name: z.string().min(1).meta({ description: "Application's display Name." }).exactOptional(),
      provider: z.int().nullable().exactOptional(),
      backchannel_providers: z.array(z.int()).exactOptional(),
      open_in_new_tab: z
        .boolean()
        .meta({ description: 'Open launch URL in a new browser tab or window.' })
        .exactOptional(),
      meta_launch_url: z.url().exactOptional(),
      meta_icon: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_publisher: z.string().exactOptional(),
      policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
      group: z.string().exactOptional(),
      meta_hide: z
        .boolean()
        .meta({ description: "Hide this application from the user's My applications page." })
        .exactOptional(),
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
    z.object({
      slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsAccessible = os
  .route({
    method: 'GET',
    path: '/core/applications/@accessible/',
    tags: ['core'],
    description: 'List applications the user passes policies for, regardless of RBAC permissions',
  })
  .input(
    z.object({
      for_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      group: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_launch_url: z.string().exactOptional(),
      meta_publisher: z.string().exactOptional(),
      name: z.string().exactOptional(),
      only_with_launch_url: z.stringbool().exactOptional(),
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
      slug: z.string().exactOptional(),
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
    z.object({
      group: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_launch_url: z.string().exactOptional(),
      meta_publisher: z.string().exactOptional(),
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
      slug: z.string().exactOptional(),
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
      session__last_ip: z.string().exactOptional(),
      session__last_user_agent: z.string().exactOptional(),
      user__username: z.string().exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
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
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreAuthenticatedSessionsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/authenticated_sessions/{uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreAuthenticatedSessionsBulkDelete = os
  .route({
    method: 'DELETE',
    path: '/core/authenticated_sessions/bulk_delete/',
    tags: ['core'],
    description: 'Bulk revoke all sessions for multiple users',
  })
  .input(
    z.object({
      user_pks: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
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
    z.object({
      brand_uuid: z.uuid().exactOptional(),
      branding_default_flow_background: z.string().exactOptional(),
      branding_favicon: z.string().exactOptional(),
      branding_logo: z.string().exactOptional(),
      branding_title: z.string().exactOptional(),
      client_certificates: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      default: z.stringbool().exactOptional(),
      domain: z.string().exactOptional(),
      flow_authentication: z.uuid().exactOptional(),
      flow_device_code: z.uuid().exactOptional(),
      flow_invalidation: z.uuid().exactOptional(),
      flow_lockdown: z.uuid().exactOptional(),
      flow_recovery: z.uuid().exactOptional(),
      flow_request: z.uuid().exactOptional(),
      flow_unenrollment: z.uuid().exactOptional(),
      flow_user_settings: z.uuid().exactOptional(),
      flow_user_switch: z.uuid().exactOptional(),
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
      web_certificate: z.uuid().exactOptional(),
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
  .input(z.object({ brand_uuid: z.uuid() }))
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
    z.object({
      brand_uuid: z.uuid(),
      domain: z
        .string()
        .min(1)
        .meta({
          description:
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
        }),
      default: z.boolean().exactOptional(),
      branding_title: z.string().min(1).exactOptional(),
      branding_logo: z.string().min(1).exactOptional(),
      branding_favicon: z.string().min(1).exactOptional(),
      branding_custom_css: z.string().exactOptional(),
      branding_default_flow_background: z.string().min(1).exactOptional(),
      branding_map_tiles: z
        .string()
        .meta({
          description:
            'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
        })
        .exactOptional(),
      flow_authentication: z.uuid().nullable().exactOptional(),
      flow_user_switch: z.uuid().nullable().exactOptional(),
      flow_invalidation: z.uuid().nullable().exactOptional(),
      flow_recovery: z.uuid().nullable().exactOptional(),
      flow_unenrollment: z.uuid().nullable().exactOptional(),
      flow_user_settings: z.uuid().nullable().exactOptional(),
      flow_device_code: z.uuid().nullable().exactOptional(),
      flow_lockdown: z.uuid().nullable().exactOptional(),
      flow_request: z.uuid().nullable().exactOptional(),
      default_application: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, external users will be redirected to this application after authenticating.',
        })
        .exactOptional(),
      web_certificate: z
        .uuid()
        .nullable()
        .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
        .exactOptional(),
      client_certificates: z
        .array(z.uuid())
        .meta({ description: 'Certificates used for client authentication.' })
        .exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ brand_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreBrandsBrandUuid = os
  .route({
    method: 'PATCH',
    path: '/core/brands/{brand_uuid}/',
    tags: ['core'],
    description: 'Brand Viewset',
  })
  .input(
    z.object({
      brand_uuid: z.uuid(),
      domain: z
        .string()
        .min(1)
        .meta({
          description:
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
        })
        .exactOptional(),
      default: z.boolean().exactOptional(),
      branding_title: z.string().min(1).exactOptional(),
      branding_logo: z.string().min(1).exactOptional(),
      branding_favicon: z.string().min(1).exactOptional(),
      branding_custom_css: z.string().exactOptional(),
      branding_default_flow_background: z.string().min(1).exactOptional(),
      branding_map_tiles: z
        .string()
        .meta({
          description:
            'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
        })
        .exactOptional(),
      flow_authentication: z.uuid().nullable().exactOptional(),
      flow_user_switch: z.uuid().nullable().exactOptional(),
      flow_invalidation: z.uuid().nullable().exactOptional(),
      flow_recovery: z.uuid().nullable().exactOptional(),
      flow_unenrollment: z.uuid().nullable().exactOptional(),
      flow_user_settings: z.uuid().nullable().exactOptional(),
      flow_device_code: z.uuid().nullable().exactOptional(),
      flow_lockdown: z.uuid().nullable().exactOptional(),
      flow_request: z.uuid().nullable().exactOptional(),
      default_application: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, external users will be redirected to this application after authenticating.',
        })
        .exactOptional(),
      web_certificate: z
        .uuid()
        .nullable()
        .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
        .exactOptional(),
      client_certificates: z
        .array(z.uuid())
        .meta({ description: 'Certificates used for client authentication.' })
        .exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ brand_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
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
    z.object({
      include_children: z.stringbool().default(false).exactOptional(),
      include_inherited_roles: z.stringbool().default(false).exactOptional(),
      include_parents: z.stringbool().default(false).exactOptional(),
      include_users: z.stringbool().default(true).exactOptional(),
      is_superuser: z.stringbool().exactOptional(),
      members_by_pk: z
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
      members_by_username: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
    z.object({
      group_uuid: z.uuid(),
      include_children: z.stringbool().default(false).exactOptional(),
      include_inherited_roles: z.stringbool().default(false).exactOptional(),
      include_parents: z.stringbool().default(false).exactOptional(),
      include_users: z.stringbool().default(true).exactOptional(),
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
    z.object({
      group_uuid: z.uuid(),
      name: z.string().min(1),
      is_superuser: z
        .boolean()
        .meta({ description: 'Users added to this group will be superusers.' })
        .exactOptional(),
      parents: z.array(z.uuid()).exactOptional(),
      users: z.array(z.int()).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
      roles: z.array(z.uuid()).exactOptional(),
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
  .input(z.object({ group_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreGroupsGroupUuid = os
  .route({
    method: 'PATCH',
    path: '/core/groups/{group_uuid}/',
    tags: ['core'],
    description: 'Group Viewset',
  })
  .input(
    z.object({
      group_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      is_superuser: z
        .boolean()
        .meta({ description: 'Users added to this group will be superusers.' })
        .exactOptional(),
      parents: z.array(z.uuid()).exactOptional(),
      users: z.array(z.int()).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
      roles: z.array(z.uuid()).exactOptional(),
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
  .input(z.object({ group_uuid: z.uuid(), pk: z.int() }))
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
  .input(z.object({ group_uuid: z.uuid(), pk: z.int() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreGroupsGroupUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/groups/{group_uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ group_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreObjectAttributes = os
  .route({ method: 'GET', path: '/core/object_attributes/', tags: ['core'] })
  .input(
    z.object({
      enabled: z.stringbool().exactOptional(),
      object_type__app_label: z.string().exactOptional(),
      object_type__model: z.string().exactOptional(),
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
  .output(PaginatedObjectAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreObjectAttributes = os
  .route({ method: 'POST', path: '/core/object_attributes/', tags: ['core'], successStatus: 201 })
  .input(ObjectAttributeRequestSchema)
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreObjectAttributesAttributeId = os
  .route({ method: 'GET', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(z.object({ attribute_id: z.uuid() }))
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreObjectAttributesAttributeId = os
  .route({ method: 'PUT', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    z.object({
      attribute_id: z.uuid(),
      object_type: z.string().min(1),
      enabled: z.boolean().default(true).exactOptional(),
      key: z.string().min(1),
      label: z.string().min(1),
      regex: z.string().exactOptional(),
      type: ObjectAttributeTypeEnumSchema,
      group: z.string().exactOptional(),
      managed: z
        .string()
        .min(1)
        .nullable()
        .meta({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        })
        .exactOptional(),
      is_unique: z.boolean().exactOptional(),
      is_required: z.boolean().exactOptional(),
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
  .input(z.object({ attribute_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreObjectAttributesAttributeId = os
  .route({ method: 'PATCH', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    z.object({
      attribute_id: z.uuid(),
      object_type: z.string().min(1).exactOptional(),
      enabled: z.boolean().default(true).exactOptional(),
      key: z.string().min(1).exactOptional(),
      label: z.string().min(1).exactOptional(),
      regex: z.string().exactOptional(),
      type: ObjectAttributeTypeEnumSchema.exactOptional(),
      group: z.string().exactOptional(),
      managed: z
        .string()
        .min(1)
        .nullable()
        .meta({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        })
        .exactOptional(),
      is_unique: z.boolean().exactOptional(),
      is_required: z.boolean().exactOptional(),
    }),
  )
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokens = os
  .route({ method: 'GET', path: '/core/tokens/', tags: ['core'], description: 'Token Viewset' })
  .input(
    z.object({
      description: z.string().exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
      expiring: z.stringbool().exactOptional(),
      identifier: z.string().exactOptional(),
      intent: IntentEnumSchema.exactOptional(),
      managed: z.string().exactOptional(),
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
      user__username: z.string().exactOptional(),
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
  .input(z.object({ identifier: z.string() }))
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
    z.object({
      identifier: z.string(),
      managed: z
        .string()
        .min(1)
        .nullable()
        .meta({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        })
        .exactOptional(),
      intent: IntentEnumSchema.exactOptional(),
      user: z.int().exactOptional(),
      description: z.string().exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      expiring: z.boolean().exactOptional(),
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
  .input(z.object({ identifier: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreTokensIdentifier = os
  .route({
    method: 'PATCH',
    path: '/core/tokens/{identifier}/',
    tags: ['core'],
    description: 'Token Viewset',
  })
  .input(
    z.object({
      identifier: z.string(),
      managed: z
        .string()
        .min(1)
        .nullable()
        .meta({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        })
        .exactOptional(),
      intent: IntentEnumSchema.exactOptional(),
      user: z.int().exactOptional(),
      description: z.string().exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      expiring: z.boolean().exactOptional(),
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
  .input(z.object({ identifier: z.string(), key: z.string().min(1) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifierUsedBy = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ identifier: z.string() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifierViewKey = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/view_key/',
    tags: ['core'],
    description: 'Return token key and log access',
  })
  .input(z.object({ identifier: z.string() }))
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
    z.object({
      application: z.uuid().exactOptional(),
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
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsers = os
  .route({ method: 'GET', path: '/core/users/', tags: ['core'], description: 'User Viewset' })
  .input(
    z.object({
      date_joined: z.iso.datetime({ offset: true }).exactOptional(),
      date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
      date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
      email: z.string().exactOptional(),
      groups_by_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      groups_by_pk: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      include_groups: z.stringbool().default(true).exactOptional(),
      include_roles: z.stringbool().default(true).exactOptional(),
      is_active: z.stringbool().exactOptional(),
      is_superuser: z.stringbool().exactOptional(),
      last_login: z.iso.datetime({ offset: true }).exactOptional(),
      last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
      last_login__isnull: z.stringbool().exactOptional(),
      last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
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
      path: z.string().exactOptional(),
      path_startswith: z.string().exactOptional(),
      roles_by_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      roles_by_pk: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserTypeEnumSchema),
        )
        .exactOptional(),
      username: z.string().exactOptional(),
      uuid: z.uuid().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreUsersId = os
  .route({ method: 'PUT', path: '/core/users/{id}/', tags: ['core'], description: 'User Viewset' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z.string().min(1).max(150),
      name: z.string().meta({ description: "User's display name." }),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      groups: z.array(z.uuid()).exactOptional(),
      roles: z.array(z.uuid()).exactOptional(),
      email: z.email().max(254).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
      path: z.string().min(1).exactOptional(),
      type: UserTypeEnumSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z.string().min(1).max(150).exactOptional(),
      name: z.string().meta({ description: "User's display name." }).exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      groups: z.array(z.uuid()).exactOptional(),
      roles: z.array(z.uuid()).exactOptional(),
      email: z.email().max(254).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
      path: z.string().min(1).exactOptional(),
      type: UserTypeEnumSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      reason: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      token_duration: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      token_duration: z.string().min(1).exactOptional(),
      email_stage: z.uuid(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      password: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      password: z.string().min(1),
      override: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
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
    z.object({
      date_joined: z.iso.datetime({ offset: true }).exactOptional(),
      date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
      date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
      email: z.string().exactOptional(),
      groups_by_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      groups_by_pk: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      is_active: z.stringbool().exactOptional(),
      is_superuser: z.stringbool().exactOptional(),
      last_login: z.iso.datetime({ offset: true }).exactOptional(),
      last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
      last_login__isnull: z.stringbool().exactOptional(),
      last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      path: z.string().exactOptional(),
      path_startswith: z.string().exactOptional(),
      roles_by_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      roles_by_pk: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserTypeEnumSchema),
        )
        .exactOptional(),
      username: z.string().exactOptional(),
      uuid: z.uuid().exactOptional(),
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
  .input(z.object({ search: z.string().exactOptional() }))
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
    z.object({
      next: z.string().exactOptional(),
      action: UserSwitchActionEnumSchema.default('switch').exactOptional(),
      user_pk: z.int().exactOptional(),
    }),
  )
  .output(UserSwitchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
