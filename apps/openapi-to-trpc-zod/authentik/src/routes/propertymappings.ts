import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleWorkspaceProviderMappingRequestSchema,
  GoogleWorkspaceProviderMappingSchema,
  KerberosSourcePropertyMappingRequestSchema,
  KerberosSourcePropertyMappingSchema,
  LDAPSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  MicrosoftEntraProviderMappingSchema,
  NotificationWebhookMappingRequestSchema,
  NotificationWebhookMappingSchema,
  OAuthSourcePropertyMappingRequestSchema,
  OAuthSourcePropertyMappingSchema,
  PaginatedGoogleWorkspaceProviderMappingListSchema,
  PaginatedKerberosSourcePropertyMappingListSchema,
  PaginatedLDAPSourcePropertyMappingListSchema,
  PaginatedMicrosoftEntraProviderMappingListSchema,
  PaginatedNotificationWebhookMappingListSchema,
  PaginatedOAuthSourcePropertyMappingListSchema,
  PaginatedPlexSourcePropertyMappingListSchema,
  PaginatedPropertyMappingListSchema,
  PaginatedRACPropertyMappingListSchema,
  PaginatedRadiusProviderPropertyMappingListSchema,
  PaginatedSAMLPropertyMappingListSchema,
  PaginatedSAMLSourcePropertyMappingListSchema,
  PaginatedSCIMMappingListSchema,
  PaginatedSCIMSourcePropertyMappingListSchema,
  PaginatedScopeMappingListSchema,
  PaginatedTelegramSourcePropertyMappingListSchema,
  PlexSourcePropertyMappingRequestSchema,
  PlexSourcePropertyMappingSchema,
  PropertyMappingSchema,
  PropertyMappingTestResultSchema,
  RACPropertyMappingRequestSchema,
  RACPropertyMappingSchema,
  RadiusProviderPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLPropertyMappingSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SAMLSourcePropertyMappingSchema,
  SCIMMappingRequestSchema,
  SCIMMappingSchema,
  SCIMSourcePropertyMappingRequestSchema,
  SCIMSourcePropertyMappingSchema,
  ScopeMappingRequestSchema,
  ScopeMappingSchema,
  TelegramSourcePropertyMappingRequestSchema,
  TelegramSourcePropertyMappingSchema,
  TypeCreateSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const propertymappingsRouter = t.router({
  getPropertymappingsAll: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsAllPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(PropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsAllPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsAllPmUuidTest: t.procedure
    .input(
      z.object({
        format_result: z.boolean().exactOptional(),
        pm_uuid: z.uuid(),
        user: z.int().nullable().exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        group: z.uuid().nullable().exactOptional(),
      }),
    )
    .output(PropertyMappingTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsAllPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsAllTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPropertymappingsNotification: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedNotificationWebhookMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsNotification: t.procedure
    .input(NotificationWebhookMappingRequestSchema)
    .output(NotificationWebhookMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsNotificationPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(NotificationWebhookMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsNotificationPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid(), name: z.string().min(1), expression: z.string().min(1) }))
    .output(NotificationWebhookMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsNotificationPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsNotificationPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(NotificationWebhookMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsNotificationPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderGoogleWorkspace: t.procedure
    .input(
      z.object({
        expression: z.string().exactOptional(),
        managed: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderGoogleWorkspace: t.procedure
    .input(GoogleWorkspaceProviderMappingRequestSchema)
    .output(GoogleWorkspaceProviderMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderGoogleWorkspacePmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(GoogleWorkspaceProviderMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderGoogleWorkspacePmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(GoogleWorkspaceProviderMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderGoogleWorkspacePmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderGoogleWorkspacePmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(GoogleWorkspaceProviderMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderGoogleWorkspacePmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderMicrosoftEntra: t.procedure
    .input(
      z.object({
        expression: z.string().exactOptional(),
        managed: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderMicrosoftEntra: t.procedure
    .input(MicrosoftEntraProviderMappingRequestSchema)
    .output(MicrosoftEntraProviderMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderMicrosoftEntraPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(MicrosoftEntraProviderMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderMicrosoftEntraPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(MicrosoftEntraProviderMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderMicrosoftEntraPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderMicrosoftEntraPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(MicrosoftEntraProviderMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderMicrosoftEntraPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderRac: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRACPropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderRac: t.procedure
    .input(RACPropertyMappingRequestSchema)
    .output(RACPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderRacPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(RACPropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderRacPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().exactOptional(),
        static_settings: z.record(z.string(), z.any()),
      }),
    )
    .output(RACPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderRacPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderRacPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().exactOptional(),
        static_settings: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(RACPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderRacPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderRadius: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRadiusProviderPropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderRadius: t.procedure
    .input(RadiusProviderPropertyMappingRequestSchema)
    .output(RadiusProviderPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderRadiusPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(RadiusProviderPropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderRadiusPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(RadiusProviderPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderRadiusPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderRadiusPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(RadiusProviderPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderRadiusPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderSaml: t.procedure
    .input(
      z.object({
        friendly_name: z.string().exactOptional(),
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        saml_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSAMLPropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderSaml: t.procedure
    .input(SAMLPropertyMappingRequestSchema)
    .output(SAMLPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderSamlPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SAMLPropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderSamlPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
        saml_name: z.string().min(1),
        friendly_name: z.string().nullable().exactOptional(),
      }),
    )
    .output(SAMLPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderSamlPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderSamlPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
        saml_name: z.string().min(1).exactOptional(),
        friendly_name: z.string().nullable().exactOptional(),
      }),
    )
    .output(SAMLPropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderSamlPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderScim: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderScim: t.procedure
    .input(SCIMMappingRequestSchema)
    .output(SCIMMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderScimPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SCIMMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderScimPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(SCIMMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderScimPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderScimPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(SCIMMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderScimPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderScope: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        scope_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedScopeMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsProviderScope: t.procedure
    .input(ScopeMappingRequestSchema)
    .output(ScopeMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderScopePmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(ScopeMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsProviderScopePmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
        scope_name: z.string().min(1).meta({ description: 'Scope name requested by the client' }),
        description: z
          .string()
          .meta({
            description:
              "Description shown to the user when consenting. If left empty, the user won't be informed.",
          })
          .exactOptional(),
      }),
    )
    .output(ScopeMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsProviderScopePmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsProviderScopePmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
        scope_name: z
          .string()
          .min(1)
          .meta({ description: 'Scope name requested by the client' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "Description shown to the user when consenting. If left empty, the user won't be informed.",
          })
          .exactOptional(),
      }),
    )
    .output(ScopeMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsProviderScopePmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceKerberos: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedKerberosSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourceKerberos: t.procedure
    .input(KerberosSourcePropertyMappingRequestSchema)
    .output(KerberosSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceKerberosPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(KerberosSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourceKerberosPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(KerberosSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourceKerberosPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourceKerberosPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(KerberosSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceKerberosPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceLdap: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLDAPSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourceLdap: t.procedure
    .input(LDAPSourcePropertyMappingRequestSchema)
    .output(LDAPSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceLdapPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(LDAPSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourceLdapPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(LDAPSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourceLdapPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourceLdapPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(LDAPSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceLdapPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceOauth: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedOAuthSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourceOauth: t.procedure
    .input(OAuthSourcePropertyMappingRequestSchema)
    .output(OAuthSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceOauthPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(OAuthSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourceOauthPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(OAuthSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourceOauthPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourceOauthPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(OAuthSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceOauthPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourcePlex: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPlexSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourcePlex: t.procedure
    .input(PlexSourcePropertyMappingRequestSchema)
    .output(PlexSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourcePlexPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(PlexSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourcePlexPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(PlexSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourcePlexPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourcePlexPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(PlexSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourcePlexPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceSaml: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSAMLSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourceSaml: t.procedure
    .input(SAMLSourcePropertyMappingRequestSchema)
    .output(SAMLSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceSamlPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SAMLSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourceSamlPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(SAMLSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourceSamlPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourceSamlPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(SAMLSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceSamlPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceScim: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSCIMSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourceScim: t.procedure
    .input(SCIMSourcePropertyMappingRequestSchema)
    .output(SCIMSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceScimPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SCIMSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourceScimPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(SCIMSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourceScimPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourceScimPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(SCIMSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceScimPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceTelegram: t.procedure
    .input(
      z.object({
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTelegramSourcePropertyMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertymappingsSourceTelegram: t.procedure
    .input(TelegramSourcePropertyMappingRequestSchema)
    .output(TelegramSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceTelegramPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(TelegramSourcePropertyMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPropertymappingsSourceTelegramPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
      }),
    )
    .output(TelegramSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePropertymappingsSourceTelegramPmUuid: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPropertymappingsSourceTelegramPmUuid: t.procedure
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
      }),
    )
    .output(TelegramSourcePropertyMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertymappingsSourceTelegramPmUuidUsedBy: t.procedure
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
