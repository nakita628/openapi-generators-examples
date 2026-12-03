import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const coreRouter = t.router({
  getCoreApplicationEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedApplicationEntitlementListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreApplicationEntitlements: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationEntitlementRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplicationEntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ApplicationEntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          app: Schema.String.check(Schema.isUUID()),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationEntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          app: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationEntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsPbmUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsRequestable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRequestableTargetListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_launch_url: Schema.optionalKey(Schema.String),
          meta_publisher: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedApplicationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreApplications: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreApplicationsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal application name, used in URLs.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: "Application's display Name." }),
          provider: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          backchannel_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          open_in_new_tab: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Open launch URL in a new browser tab or window.',
            }),
          ),
          meta_launch_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          meta_icon: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_publisher: Schema.optionalKey(Schema.String),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          group: Schema.optionalKey(Schema.String),
          meta_hide: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Hide this application from the user's My applications page.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreApplicationsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreApplicationsSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal application name, used in URLs.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "Application's display Name." }),
          ),
          provider: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          backchannel_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          open_in_new_tab: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Open launch URL in a new browser tab or window.',
            }),
          ),
          meta_launch_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          meta_icon: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_publisher: Schema.optionalKey(Schema.String),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          group: Schema.optionalKey(Schema.String),
          meta_hide: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Hide this application from the user's My applications page.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlugCheckAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          slug: Schema.String.annotate({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyTestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsAccessible: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          group: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_launch_url: Schema.optionalKey(Schema.String),
          meta_publisher: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          only_with_launch_url: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedApplicationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsRequestable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_launch_url: Schema.optionalKey(Schema.String),
          meta_publisher: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedApplicationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          session__last_ip: Schema.optionalKey(Schema.String),
          session__last_user_agent: Schema.optionalKey(Schema.String),
          user__username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatedSessionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessionsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(AuthenticatedSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreAuthenticatedSessionsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessionsUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreAuthenticatedSessionsBulkDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_pks: Schema.Array(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkDeleteSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          branding_default_flow_background: Schema.optionalKey(Schema.String),
          branding_favicon: Schema.optionalKey(Schema.String),
          branding_logo: Schema.optionalKey(Schema.String),
          branding_title: Schema.optionalKey(Schema.String),
          client_certificates: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          default: Schema.optionalKey(Schema.Boolean),
          domain: Schema.optionalKey(Schema.String),
          flow_authentication: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_device_code: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_invalidation: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_lockdown: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_recovery: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_request: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_unenrollment: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_user_settings: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          flow_user_switch: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          web_certificate: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedBrandListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreBrands: t.procedure
    .input(Schema.toStandardSchemaV1(BrandRequestSchema))
    .output(Schema.toStandardSchemaV1(BrandSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsBrandUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ brand_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreBrandsBrandUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_uuid: Schema.String.check(Schema.isUUID()),
          domain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          }),
          default: Schema.optionalKey(Schema.Boolean),
          branding_title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_logo: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_favicon: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_custom_css: Schema.optionalKey(Schema.String),
          branding_default_flow_background: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_map_tiles: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
            }),
          ),
          flow_authentication: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_user_switch: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_invalidation: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_recovery: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_unenrollment: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_user_settings: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_device_code: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_lockdown: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_request: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          default_application: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, external users will be redirected to this application after authenticating.',
            }),
          ),
          web_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Web Certificate used by the authentik Core webserver.',
            }),
          ),
          client_certificates: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Certificates used for client authentication.',
            }),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreBrandsBrandUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ brand_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreBrandsBrandUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_uuid: Schema.String.check(Schema.isUUID()),
          domain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
            }),
          ),
          default: Schema.optionalKey(Schema.Boolean),
          branding_title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_logo: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_favicon: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_custom_css: Schema.optionalKey(Schema.String),
          branding_default_flow_background: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          branding_map_tiles: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
            }),
          ),
          flow_authentication: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_user_switch: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_invalidation: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_recovery: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_unenrollment: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_user_settings: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          flow_device_code: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_lockdown: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          flow_request: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          default_application: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, external users will be redirected to this application after authenticating.',
            }),
          ),
          web_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Web Certificate used by the authentik Core webserver.',
            }),
          ),
          client_certificates: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Certificates used for client authentication.',
            }),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsBrandUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ brand_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(CurrentBrandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_children: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_inherited_roles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_parents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_users: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          is_superuser: Schema.optionalKey(Schema.Boolean),
          members_by_pk: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          members_by_username: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          include_children: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_inherited_roles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_parents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_users: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          is_superuser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Users added to this group will be superusers.',
            }),
          ),
          parents: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          users: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          roles: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          is_superuser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Users added to this group will be superusers.',
            }),
          ),
          parents: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          users: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          roles: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroupsGroupUuidAddUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          pk: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroupsGroupUuidRemoveUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          pk: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroupsGroupUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreObjectAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          object_type__app_label: Schema.optionalKey(Schema.String),
          object_type__model: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedObjectAttributeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreObjectAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectAttributeRequestSchema))
    .output(Schema.toStandardSchemaV1(ObjectAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreObjectAttributesAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreObjectAttributesAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attribute_id: Schema.String.check(Schema.isUUID()),
          object_type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          regex: Schema.optionalKey(Schema.String),
          type: ObjectAttributeTypeEnumSchema,
          group: Schema.optionalKey(Schema.String),
          managed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
            }),
          ),
          is_unique: Schema.optionalKey(Schema.Boolean),
          is_required: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreObjectAttributesAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreObjectAttributesAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attribute_id: Schema.String.check(Schema.isUUID()),
          object_type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          regex: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(ObjectAttributeTypeEnumSchema),
          group: Schema.optionalKey(Schema.String),
          managed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
            }),
          ),
          is_unique: Schema.optionalKey(Schema.Boolean),
          is_required: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          expiring: Schema.optionalKey(Schema.Boolean),
          identifier: Schema.optionalKey(Schema.String),
          intent: Schema.optionalKey(IntentEnumSchema),
          managed: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user__username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTokenListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreTokens: t.procedure
    .input(Schema.toStandardSchemaV1(TokenRequestSchema))
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreTokensIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          managed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
            }),
          ),
          intent: Schema.optionalKey(IntentEnumSchema),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          description: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          expiring: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreTokensIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreTokensIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          managed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
            }),
          ),
          intent: Schema.optionalKey(IntentEnumSchema),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          description: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          expiring: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreTokensIdentifierSetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifierUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifierViewKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(TokenViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreTransactionalApplications: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserConsentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserConsentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreUserConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsentIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_joined: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_joined__gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_joined__lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          email: Schema.optionalKey(Schema.String),
          groups_by_name: Schema.optionalKey(Schema.Array(Schema.String)),
          groups_by_pk: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          include_groups: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_roles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          is_active: Schema.optionalKey(Schema.Boolean),
          is_superuser: Schema.optionalKey(Schema.Boolean),
          last_login: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_login__gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_login__isnull: Schema.optionalKey(Schema.Boolean),
          last_login__lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated__gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated__lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          path_startswith: Schema.optionalKey(Schema.String),
          roles_by_name: Schema.optionalKey(Schema.Array(Schema.String)),
          roles_by_pk: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Array(UserTypeEnumSchema)),
          username: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 150, {
              expected: 'a string of at most 150 characters',
            }),
          ),
          name: Schema.String.annotate({ description: "User's display name." }),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
            }),
          ),
          last_login: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          groups: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          roles: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          path: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          type: Schema.optionalKey(UserTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: "User's display name." })),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
            }),
          ),
          last_login: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          groups: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          roles: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          path: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          type: Schema.optionalKey(UserTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdImpersonate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          reason: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          token_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdRecoveryEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          token_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          email_stage: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdSetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdSetPasswordHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          override: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
            },
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersAccountLockdown: t.procedure
    .input(Schema.toStandardSchemaV1(UserAccountLockdownRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_joined: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_joined__gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_joined__lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          email: Schema.optionalKey(Schema.String),
          groups_by_name: Schema.optionalKey(Schema.Array(Schema.String)),
          groups_by_pk: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          is_active: Schema.optionalKey(Schema.Boolean),
          is_superuser: Schema.optionalKey(Schema.Boolean),
          last_login: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_login__gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_login__isnull: Schema.optionalKey(Schema.Boolean),
          last_login__lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated__gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated__lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          path_startswith: Schema.optionalKey(Schema.String),
          roles_by_name: Schema.optionalKey(Schema.Array(Schema.String)),
          roles_by_pk: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Array(UserTypeEnumSchema)),
          username: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersImpersonateEnd: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUsersMe: t.procedure.output(Schema.toStandardSchemaV1(SessionUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUsersPaths: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(UserPathSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersServiceAccount: t.procedure
    .input(Schema.toStandardSchemaV1(UserServiceAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(UserServiceAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersSwitch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next: Schema.optionalKey(Schema.String),
          action: UserSwitchActionEnumSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('switch')),
          ),
          user_pk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSwitchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
