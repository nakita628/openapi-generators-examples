import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'app?': type('string.uuid'),
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ pbm_uuid: type('string.uuid') }))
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
    type({
      pbm_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      app: type('string.uuid'),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ pbm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreApplicationEntitlementsPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/core/application_entitlements/{pbm_uuid}/',
    tags: ['core'],
    description: 'ApplicationEntitlement Viewset',
  })
  .input(
    type({
      pbm_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'app?': type('string.uuid'),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ pbm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationEntitlementsRequestable = os
  .route({
    method: 'GET',
    path: '/core/application_entitlements/requestable/',
    tags: ['core'],
    description: 'List application entitlements which the current user can request access to',
  })
  .input(
    type({
      'app?': type('string.uuid'),
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'group?': type('string'),
      'meta_description?': type('string'),
      'meta_launch_url?': type('string'),
      'meta_publisher?': type('string'),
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
      'slug?': type('string'),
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
  .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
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
    type({
      slug: type('string').describe('Internal application name, used in URLs.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Application's display Name."),
      'provider?': type('number.integer | null'),
      'backchannel_providers?': type('number.integer[]'),
      'open_in_new_tab?': type('boolean').describe(
        'Open launch URL in a new browser tab or window.',
      ),
      'meta_launch_url?': type('string.url'),
      'meta_icon?': type('string'),
      'meta_description?': type('string'),
      'meta_publisher?': type('string'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'group?': type('string'),
      'meta_hide?': type('boolean').describe(
        "Hide this application from the user's My applications page.",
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
  .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreApplicationsSlug = os
  .route({
    method: 'PATCH',
    path: '/core/applications/{slug}/',
    tags: ['core'],
    description: 'Application Viewset',
  })
  .input(
    type({
      slug: type('string').describe('Internal application name, used in URLs.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("Application's display Name."),
      'provider?': type('number.integer | null'),
      'backchannel_providers?': type('number.integer[]'),
      'open_in_new_tab?': type('boolean').describe(
        'Open launch URL in a new browser tab or window.',
      ),
      'meta_launch_url?': type('string.url'),
      'meta_icon?': type('string'),
      'meta_description?': type('string'),
      'meta_publisher?': type('string'),
      'policy_engine_mode?': PolicyEngineModeSchema,
      'group?': type('string'),
      'meta_hide?': type('boolean').describe(
        "Hide this application from the user's My applications page.",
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
    type({
      slug: type('string').describe('Internal application name, used in URLs.'),
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreApplicationsAccessible = os
  .route({
    method: 'GET',
    path: '/core/applications/@accessible/',
    tags: ['core'],
    description: 'List applications the user passes policies for, regardless of RBAC permissions',
  })
  .input(
    type({
      'for_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'group?': type('string'),
      'meta_description?': type('string'),
      'meta_launch_url?': type('string'),
      'meta_publisher?': type('string'),
      'name?': type('string'),
      'only_with_launch_url?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'slug?': type('string'),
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
    type({
      'group?': type('string'),
      'meta_description?': type('string'),
      'meta_launch_url?': type('string'),
      'meta_publisher?': type('string'),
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
      'slug?': type('string'),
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
      'session__last_ip?': type('string'),
      'session__last_user_agent?': type('string'),
      'user__username?': type('string'),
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
  .input(type({ uuid: type('string.uuid') }))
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
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreAuthenticatedSessionsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/authenticated_sessions/{uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreAuthenticatedSessionsBulkDelete = os
  .route({
    method: 'DELETE',
    path: '/core/authenticated_sessions/bulk_delete/',
    tags: ['core'],
    description: 'Bulk revoke all sessions for multiple users',
  })
  .input(
    type({
      user_pks: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    }),
  )
  .output(BulkDeleteSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreBrands = os
  .route({ method: 'GET', path: '/core/brands/', tags: ['core'], description: 'Brand Viewset' })
  .input(
    type({
      'brand_uuid?': type('string.uuid'),
      'branding_default_flow_background?': type('string'),
      'branding_favicon?': type('string'),
      'branding_logo?': type('string'),
      'branding_title?': type('string'),
      'client_certificates?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'domain?': type('string'),
      'flow_authentication?': type('string.uuid'),
      'flow_device_code?': type('string.uuid'),
      'flow_invalidation?': type('string.uuid'),
      'flow_lockdown?': type('string.uuid'),
      'flow_recovery?': type('string.uuid'),
      'flow_request?': type('string.uuid'),
      'flow_unenrollment?': type('string.uuid'),
      'flow_user_settings?': type('string.uuid'),
      'flow_user_switch?': type('string.uuid'),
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
      'web_certificate?': type('string.uuid'),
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
  .input(type({ brand_uuid: type('string.uuid') }))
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
    type({
      brand_uuid: type('string.uuid'),
      domain: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
        ),
      'default?': type('boolean'),
      'branding_title?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_logo?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_favicon?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_custom_css?': type('string'),
      'branding_default_flow_background?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_map_tiles?': type('string').describe(
        'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      ),
      'flow_authentication?': type('string.uuid | null'),
      'flow_user_switch?': type('string.uuid | null'),
      'flow_invalidation?': type('string.uuid | null'),
      'flow_recovery?': type('string.uuid | null'),
      'flow_unenrollment?': type('string.uuid | null'),
      'flow_user_settings?': type('string.uuid | null'),
      'flow_device_code?': type('string.uuid | null'),
      'flow_lockdown?': type('string.uuid | null'),
      'flow_request?': type('string.uuid | null'),
      'default_application?': type('string.uuid | null').describe(
        'When set, external users will be redirected to this application after authenticating.',
      ),
      'web_certificate?': type('string.uuid | null').describe(
        'Web Certificate used by the authentik Core webserver.',
      ),
      'client_certificates?': type('string.uuid[]').describe(
        'Certificates used for client authentication.',
      ),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ brand_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreBrandsBrandUuid = os
  .route({
    method: 'PATCH',
    path: '/core/brands/{brand_uuid}/',
    tags: ['core'],
    description: 'Brand Viewset',
  })
  .input(
    type({
      brand_uuid: type('string.uuid'),
      'domain?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
        ),
      'default?': type('boolean'),
      'branding_title?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_logo?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_favicon?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_custom_css?': type('string'),
      'branding_default_flow_background?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'branding_map_tiles?': type('string').describe(
        'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      ),
      'flow_authentication?': type('string.uuid | null'),
      'flow_user_switch?': type('string.uuid | null'),
      'flow_invalidation?': type('string.uuid | null'),
      'flow_recovery?': type('string.uuid | null'),
      'flow_unenrollment?': type('string.uuid | null'),
      'flow_user_settings?': type('string.uuid | null'),
      'flow_device_code?': type('string.uuid | null'),
      'flow_lockdown?': type('string.uuid | null'),
      'flow_request?': type('string.uuid | null'),
      'default_application?': type('string.uuid | null').describe(
        'When set, external users will be redirected to this application after authenticating.',
      ),
      'web_certificate?': type('string.uuid | null').describe(
        'Web Certificate used by the authentik Core webserver.',
      ),
      'client_certificates?': type('string.uuid[]').describe(
        'Certificates used for client authentication.',
      ),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ brand_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
    type({
      'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_inherited_roles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'members_by_pk?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'members_by_username?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      group_uuid: type('string.uuid'),
      'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_inherited_roles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      group_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
      'parents?': type('string.uuid[]'),
      'users?': type('number.integer[]'),
      'attributes?': type({ '[string]': 'unknown' }),
      'roles?': type('string.uuid[]'),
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
  .input(type({ group_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreGroupsGroupUuid = os
  .route({
    method: 'PATCH',
    path: '/core/groups/{group_uuid}/',
    tags: ['core'],
    description: 'Group Viewset',
  })
  .input(
    type({
      group_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
      'parents?': type('string.uuid[]'),
      'users?': type('number.integer[]'),
      'attributes?': type({ '[string]': 'unknown' }),
      'roles?': type('string.uuid[]'),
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
  .input(type({ group_uuid: type('string.uuid'), pk: type('number.integer') }))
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
  .input(type({ group_uuid: type('string.uuid'), pk: type('number.integer') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreGroupsGroupUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/core/groups/{group_uuid}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ group_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreObjectAttributes = os
  .route({ method: 'GET', path: '/core/object_attributes/', tags: ['core'] })
  .input(
    type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'object_type__app_label?': type('string'),
      'object_type__model?': type('string'),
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
  .output(PaginatedObjectAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreObjectAttributes = os
  .route({ method: 'POST', path: '/core/object_attributes/', tags: ['core'], successStatus: 201 })
  .input(ObjectAttributeRequestSchema)
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreObjectAttributesAttributeId = os
  .route({ method: 'GET', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(type({ attribute_id: type('string.uuid') }))
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreObjectAttributesAttributeId = os
  .route({ method: 'PUT', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    type({
      attribute_id: type('string.uuid'),
      object_type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      key: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      label: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'regex?': type('string'),
      type: ObjectAttributeTypeEnumSchema,
      'group?': type('string'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'is_unique?': type('boolean'),
      'is_required?': type('boolean'),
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
  .input(type({ attribute_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreObjectAttributesAttributeId = os
  .route({ method: 'PATCH', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
  .input(
    type({
      attribute_id: type('string.uuid'),
      'object_type?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'regex?': type('string'),
      'type?': ObjectAttributeTypeEnumSchema,
      'group?': type('string'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'is_unique?': type('boolean'),
      'is_required?': type('boolean'),
    }),
  )
  .output(ObjectAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokens = os
  .route({ method: 'GET', path: '/core/tokens/', tags: ['core'], description: 'Token Viewset' })
  .input(
    type({
      'description?': type('string'),
      'expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'expiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'identifier?': type('string'),
      'intent?': IntentEnumSchema,
      'managed?': type('string'),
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
      'user__username?': type('string'),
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
  .input(type({ identifier: type('string') }))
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
    type({
      identifier: type('string'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'intent?': IntentEnumSchema,
      'user?': type('number.integer'),
      'description?': type('string'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'expiring?': type('boolean'),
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
  .input(type({ identifier: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreTokensIdentifier = os
  .route({
    method: 'PATCH',
    path: '/core/tokens/{identifier}/',
    tags: ['core'],
    description: 'Token Viewset',
  })
  .input(
    type({
      identifier: type('string'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'intent?': IntentEnumSchema,
      'user?': type('number.integer'),
      'description?': type('string'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'expiring?': type('boolean'),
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
  .input(
    type({
      identifier: type('string'),
      key: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifierUsedBy = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/used_by/',
    tags: ['core'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ identifier: type('string') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreTokensIdentifierViewKey = os
  .route({
    method: 'GET',
    path: '/core/tokens/{identifier}/view_key/',
    tags: ['core'],
    description: 'Return token key and log access',
  })
  .input(type({ identifier: type('string') }))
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
    type({
      'application?': type('string.uuid'),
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
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreUsers = os
  .route({ method: 'GET', path: '/core/users/', tags: ['core'], description: 'User Viewset' })
  .input(
    type({
      'date_joined?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_joined__gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_joined__lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email?': type('string'),
      'groups_by_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'groups_by_pk?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_login?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_login__gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_login__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_login__lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_updated__gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_updated__lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      'path?': type('string'),
      'path_startswith?': type('string'),
      'roles_by_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'roles_by_pk?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'search?': type('string'),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserTypeEnumSchema).array(),
      ),
      'username?': type('string'),
      'uuid?': type('string.uuid'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoreUsersId = os
  .route({ method: 'PUT', path: '/core/users/{id}/', tags: ['core'], description: 'User Viewset' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      name: type('string').describe("User's display name."),
      'is_active?': type('boolean').describe(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
      'last_login?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'groups?': type('string.uuid[]'),
      'roles?': type('string.uuid[]'),
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'attributes?': type({ '[string]': 'unknown' }),
      'path?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'type?': UserTypeEnumSchema,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'username?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      'name?': type('string').describe("User's display name."),
      'is_active?': type('boolean').describe(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
      'last_login?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'groups?': type('string.uuid[]'),
      'roles?': type('string.uuid[]'),
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'attributes?': type({ '[string]': 'unknown' }),
      'path?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'type?': UserTypeEnumSchema,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      reason: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token_duration?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token_duration?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      email_stage: type('string.uuid'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      password: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      password: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'override?': type('boolean').describe(
        "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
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
    type({
      'date_joined?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_joined__gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_joined__lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email?': type('string'),
      'groups_by_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'groups_by_pk?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_login?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_login__gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_login__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_login__lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_updated__gt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_updated__lt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'path?': type('string'),
      'path_startswith?': type('string'),
      'roles_by_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'roles_by_pk?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'search?': type('string'),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserTypeEnumSchema).array(),
      ),
      'username?': type('string'),
      'uuid?': type('string.uuid'),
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
  .input(type({ 'search?': type('string') }))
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
    type({
      'next?': type('string'),
      'action?': UserSwitchActionEnumSchema,
      'user_pk?': type('number.integer'),
    }),
  )
  .output(UserSwitchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
