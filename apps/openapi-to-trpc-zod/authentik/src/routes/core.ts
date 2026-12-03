import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const coreRouter = t.router({
  getCoreApplicationEntitlements: t.procedure
    .input(
      z.object({
        app: z.uuid().exactOptional(),
        for_user: z.int().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedApplicationEntitlementListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreApplicationEntitlements: t.procedure
    .input(ApplicationEntitlementRequestSchema)
    .output(ApplicationEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(ApplicationEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1),
        app: z.uuid(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(ApplicationEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreApplicationEntitlementsPbmUuid: t.procedure
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        app: z.uuid().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(ApplicationEntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsPbmUuidUsedBy: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationEntitlementsRequestable: t.procedure
    .input(
      z.object({
        app: z.uuid().exactOptional(),
        for_user: z.int().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRequestableTargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplications: t.procedure
    .input(
      z.object({
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedApplicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreApplications: t.procedure
    .input(ApplicationRequestSchema)
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    )
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreApplicationsSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreApplicationsSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreApplicationsSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
        name: z
          .string()
          .min(1)
          .meta({ description: "Application's display Name." })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlugCheckAccess: t.procedure
    .input(
      z.object({
        for_user: z.int().exactOptional(),
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    )
    .output(PolicyTestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsSlugUsedBy: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    )
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsAccessible: t.procedure
    .input(
      z.object({
        for_user: z.int().exactOptional(),
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        only_with_launch_url: z.boolean().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedApplicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreApplicationsRequestable: t.procedure
    .input(
      z.object({
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedApplicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessions: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        session__last_ip: z.string().exactOptional(),
        session__last_user_agent: z.string().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatedSessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessionsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(AuthenticatedSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreAuthenticatedSessionsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreAuthenticatedSessionsUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreAuthenticatedSessionsBulkDelete: t.procedure
    .input(z.object({ user_pks: z.array(z.int()) }))
    .output(BulkDeleteSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrands: t.procedure
    .input(
      z.object({
        brand_uuid: z.uuid().exactOptional(),
        branding_default_flow_background: z.string().exactOptional(),
        branding_favicon: z.string().exactOptional(),
        branding_logo: z.string().exactOptional(),
        branding_title: z.string().exactOptional(),
        client_certificates: z.array(z.uuid()).exactOptional(),
        default: z.boolean().exactOptional(),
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
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        web_certificate: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedBrandListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreBrands: t.procedure
    .input(BrandRequestSchema)
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsBrandUuid: t.procedure
    .input(z.object({ brand_uuid: z.uuid() }))
    .output(BrandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreBrandsBrandUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreBrandsBrandUuid: t.procedure.input(z.object({ brand_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreBrandsBrandUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsBrandUuidUsedBy: t.procedure
    .input(z.object({ brand_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreBrandsCurrent: t.procedure.output(CurrentBrandSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreGroups: t.procedure
    .input(
      z.object({
        include_children: z.boolean().default(false).exactOptional(),
        include_inherited_roles: z.boolean().default(false).exactOptional(),
        include_parents: z.boolean().default(false).exactOptional(),
        include_users: z.boolean().default(true).exactOptional(),
        is_superuser: z.boolean().exactOptional(),
        members_by_pk: z.array(z.int()).exactOptional(),
        members_by_username: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroups: t.procedure
    .input(GroupRequestSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroupsGroupUuid: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid(),
        include_children: z.boolean().default(false).exactOptional(),
        include_inherited_roles: z.boolean().default(false).exactOptional(),
        include_parents: z.boolean().default(false).exactOptional(),
        include_users: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreGroupsGroupUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreGroupsGroupUuid: t.procedure.input(z.object({ group_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreGroupsGroupUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroupsGroupUuidAddUser: t.procedure
    .input(z.object({ group_uuid: z.uuid(), pk: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreGroupsGroupUuidRemoveUser: t.procedure
    .input(z.object({ group_uuid: z.uuid(), pk: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreGroupsGroupUuidUsedBy: t.procedure
    .input(z.object({ group_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreObjectAttributes: t.procedure
    .input(
      z.object({
        enabled: z.boolean().exactOptional(),
        object_type__app_label: z.string().exactOptional(),
        object_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedObjectAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreObjectAttributes: t.procedure
    .input(ObjectAttributeRequestSchema)
    .output(ObjectAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreObjectAttributesAttributeId: t.procedure
    .input(z.object({ attribute_id: z.uuid() }))
    .output(ObjectAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreObjectAttributesAttributeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreObjectAttributesAttributeId: t.procedure
    .input(z.object({ attribute_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreObjectAttributesAttributeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokens: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        expiring: z.boolean().exactOptional(),
        identifier: z.string().exactOptional(),
        intent: IntentEnumSchema.exactOptional(),
        managed: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user__username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreTokens: t.procedure
    .input(TokenRequestSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifier: t.procedure
    .input(z.object({ identifier: z.string() }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreTokensIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreTokensIdentifier: t.procedure
    .input(z.object({ identifier: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreTokensIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreTokensIdentifierSetKey: t.procedure
    .input(z.object({ identifier: z.string(), key: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifierUsedBy: t.procedure
    .input(z.object({ identifier: z.string() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreTokensIdentifierViewKey: t.procedure
    .input(z.object({ identifier: z.string() }))
    .output(TokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreTransactionalApplications: t.procedure
    .input(TransactionApplicationRequestSchema)
    .output(TransactionApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsent: t.procedure
    .input(
      z.object({
        application: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedUserConsentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUserConsentId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserConsentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreUserConsentId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUserConsentIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsers: t.procedure
    .input(
      z.object({
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.string().exactOptional(),
        groups_by_name: z.array(z.string()).exactOptional(),
        groups_by_pk: z.array(z.uuid()).exactOptional(),
        include_groups: z.boolean().default(true).exactOptional(),
        include_roles: z.boolean().default(true).exactOptional(),
        is_active: z.boolean().exactOptional(),
        is_superuser: z.boolean().exactOptional(),
        last_login: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__isnull: z.boolean().exactOptional(),
        last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        path: z.string().exactOptional(),
        path_startswith: z.string().exactOptional(),
        roles_by_name: z.array(z.string()).exactOptional(),
        roles_by_pk: z.array(z.uuid()).exactOptional(),
        search: z.string().exactOptional(),
        type: z.array(UserTypeEnumSchema).exactOptional(),
        username: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsers: t.procedure
    .input(UserRequestSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoreUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreUsersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCoreUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdImpersonate: t.procedure
    .input(z.object({ id: z.int(), reason: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdRecovery: t.procedure
    .input(z.object({ id: z.int(), token_duration: z.string().min(1).exactOptional() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdRecoveryEmail: t.procedure
    .input(
      z.object({
        id: z.int(),
        token_duration: z.string().min(1).exactOptional(),
        email_stage: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdSetPassword: t.procedure
    .input(z.object({ id: z.int(), password: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersIdSetPasswordHash: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersAccountLockdown: t.procedure
    .input(UserAccountLockdownRequestSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersExport: t.procedure
    .input(
      z.object({
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.string().exactOptional(),
        groups_by_name: z.array(z.string()).exactOptional(),
        groups_by_pk: z.array(z.uuid()).exactOptional(),
        is_active: z.boolean().exactOptional(),
        is_superuser: z.boolean().exactOptional(),
        last_login: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__isnull: z.boolean().exactOptional(),
        last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        path: z.string().exactOptional(),
        path_startswith: z.string().exactOptional(),
        roles_by_name: z.array(z.string()).exactOptional(),
        roles_by_pk: z.array(z.uuid()).exactOptional(),
        search: z.string().exactOptional(),
        type: z.array(UserTypeEnumSchema).exactOptional(),
        username: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    )
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreUsersImpersonateEnd: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUsersMe: t.procedure.output(SessionUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoreUsersPaths: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(UserPathSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersServiceAccount: t.procedure
    .input(UserServiceAccountRequestSchema)
    .output(UserServiceAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreUsersSwitch: t.procedure
    .input(
      z.object({
        next: z.string().exactOptional(),
        action: UserSwitchActionEnumSchema.default('switch').exactOptional(),
        user_pk: z.int().exactOptional(),
      }),
    )
    .output(UserSwitchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
