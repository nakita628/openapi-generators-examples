import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTypeSchema,
  AuditLogItemModelSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConfigModelHaljsonSchema,
  ConfigSettingValuesModelSchema,
  ConnectRequestSchema,
  CreateOrUpdateEnvironmentAccessModelSchema,
  DeleteIntegrationLinkModelSchema,
  DeleteRepositoryReportsRequestSchema,
  EnvironmentAccessTypeSchema,
  EnvironmentModelHaljsonSchema,
  InitialValueSchema,
  IntegrationLinkDetailsModelSchema,
  IntegrationLinkModelSchema,
  IntegrationLinkTypeSchema,
  MeModelSchema,
  MemberModelSchema,
  OrganizationModelHaljsonSchema,
  PatchOperationSchema,
  PermissionGroupModelHaljsonSchema,
  ProductModelHaljsonSchema,
  RolloutPercentageItemModelSchema,
  RolloutRuleComparatorSchema,
  RolloutRuleModelSchema,
  SdkKeysModelSchema,
  SegmentListModelHaljsonSchema,
  SegmentModelHaljsonSchema,
  SettingModelHaljsonSchema,
  SettingTypeSchema,
  SettingValueModelHaljsonSchema,
  TagModelHaljsonSchema,
  UserModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CodeReferences: t.procedure.input(CodeReferenceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CodeReferencesDeleteReports: t.procedure
    .input(DeleteRepositoryReportsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigId: t.procedure
    .input(z.object({ configId: z.uuid() }))
    .output(ConfigModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigsConfigId: t.procedure
    .input(
      z.object({
        configId: z.uuid(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(255).nullable().exactOptional(),
      }),
    )
    .output(ConfigModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigsConfigId: t.procedure.input(z.object({ configId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ConfigsConfigIdDeletedSettings: t.procedure
    .input(z.object({ configId: z.uuid() }))
    .output(z.array(SettingModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdEnvironmentsEnvironmentId: t.procedure
    .input(z.object({ configId: z.uuid(), environmentId: z.uuid() }))
    .output(SdkKeysModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdEnvironmentsEnvironmentIdValues: t.procedure
    .input(z.object({ configId: z.uuid(), environmentId: z.uuid() }))
    .output(ConfigSettingValuesModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdSettings: t.procedure
    .input(z.object({ configId: z.uuid() }))
    .output(z.array(SettingModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigsConfigIdSettings: t.procedure
    .input(
      z.object({
        configId: z.uuid(),
        hint: z
          .string()
          .min(0)
          .max(1000)
          .nullable()
          .meta({ description: 'A short description for the setting, shown on the Dashboard UI.' })
          .exactOptional(),
        initialValues: z
          .array(InitialValueSchema)
          .nullable()
          .meta({
            description:
              'Optional, initial values of the feature flag or setting in the given Environments.',
          })
          .exactOptional(),
        key: z
          .string()
          .regex(/^[a-zA-Z]+[a-zA-Z0-9_]*/)
          .min(0)
          .max(255)
          .meta({ description: 'The key of the setting.' }),
        name: z
          .string()
          .min(0)
          .max(255)
          .meta({ description: 'The name of the setting, shown on the Dashboard UI.' }),
        settingType: SettingTypeSchema,
        tags: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .nullable()
          .meta({ description: 'The IDs of the tags which are attached to the setting.' })
          .exactOptional(),
      }),
    )
    .output(SettingModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(EnvironmentModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        color: z.string().min(0).max(255).nullable().exactOptional(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(255).nullable().exactOptional(),
      }),
    )
    .output(EnvironmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey:
    t.procedure
      .input(
        z.object({
          environmentId: z.uuid(),
          settingId: z.int32(),
          integrationLinkType: IntegrationLinkTypeSchema,
          key: z.string(),
          description: z.string().max(1000).nullable().exactOptional(),
          url: z.string().max(1000).nullable().exactOptional(),
        }),
      )
      .output(IntegrationLinkModelSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey:
    t.procedure
      .input(
        z.object({
          environmentId: z.uuid(),
          settingId: z.int32(),
          integrationLinkType: IntegrationLinkTypeSchema,
          key: z.string(),
        }),
      )
      .output(DeleteIntegrationLinkModelSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(z.object({ environmentId: z.uuid(), settingId: z.int32() }))
    .output(SettingValueModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        settingId: z.int32(),
        reason: z.string().exactOptional(),
        rolloutPercentageItems: z
          .array(RolloutPercentageItemModelSchema)
          .nullable()
          .meta({ description: 'The percentage rule collection.' })
          .exactOptional(),
        rolloutRules: z
          .array(RolloutRuleModelSchema)
          .nullable()
          .meta({ description: 'The targeting rule collection.' })
          .exactOptional(),
        value: z
          .any()
          .nullable()
          .meta({ description: 'The value to serve. It must respect the setting type.' })
          .exactOptional(),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        settingId: z.int32(),
        reason: z.string().exactOptional(),
        operations: z.array(PatchOperationSchema).nullable().exactOptional(),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IntegrationLinkIntegrationLinkTypeKeyDetails: t.procedure
    .input(z.object({ integrationLinkType: IntegrationLinkTypeSchema, key: z.string() }))
    .output(IntegrationLinkDetailsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JiraConnect: t.procedure.input(ConnectRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        settingId: z.int32(),
        key: z.string(),
        clientKey: z.string().min(0).max(255),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        jiraJwtToken: z.string().min(0).max(15000),
        url: z.string().min(0).max(1000).nullable().exactOptional(),
      }),
    )
    .output(IntegrationLinkModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure.output(MeModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Organizations: t.procedure.output(z.array(OrganizationModelHaljsonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OrganizationsOrganizationIdAuditlogs: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        productId: z.uuid().exactOptional(),
        configId: z.uuid().exactOptional(),
        environmentId: z.uuid().exactOptional(),
        auditLogType: AuditLogTypeSchema.nullable().exactOptional(),
        fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(AuditLogItemModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(z.array(UserModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        userId: z.string(),
        permissionGroupIds: z.array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(z.object({ organizationId: z.uuid(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdProducts: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(1000),
      }),
    )
    .output(ProductModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PermissionsPermissionGroupId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PermissionGroupModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PermissionsPermissionGroupId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        accessType: AccessTypeSchema.exactOptional(),
        canCreateOrUpdateConfig: z.boolean().nullable().exactOptional(),
        canCreateOrUpdateEnvironment: z.boolean().nullable().exactOptional(),
        canCreateOrUpdateSegments: z.boolean().nullable().exactOptional(),
        canCreateOrUpdateSetting: z.boolean().nullable().exactOptional(),
        canCreateOrUpdateTag: z.boolean().nullable().exactOptional(),
        canDeleteConfig: z.boolean().nullable().exactOptional(),
        canDeleteEnvironment: z.boolean().nullable().exactOptional(),
        canDeleteSegments: z.boolean().nullable().exactOptional(),
        canDeleteSetting: z.boolean().nullable().exactOptional(),
        canDeleteTag: z.boolean().nullable().exactOptional(),
        canManageIntegrations: z.boolean().nullable().exactOptional(),
        canManageMembers: z.boolean().nullable().exactOptional(),
        canManageProductPreferences: z.boolean().nullable().exactOptional(),
        canManageWebhook: z.boolean().nullable().exactOptional(),
        canRotateSdkKey: z.boolean().nullable().exactOptional(),
        canTagSetting: z.boolean().nullable().exactOptional(),
        canUseExportImport: z.boolean().nullable().exactOptional(),
        canViewProductAuditLog: z.boolean().nullable().exactOptional(),
        canViewProductStatistics: z.boolean().nullable().exactOptional(),
        canViewSdkKey: z.boolean().nullable().exactOptional(),
        environmentAccesses: z
          .array(CreateOrUpdateEnvironmentAccessModelSchema)
          .nullable()
          .exactOptional(),
        name: z.string().min(0).max(255).nullable().exactOptional(),
        newEnvironmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
      }),
    )
    .output(PermissionGroupModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PermissionsPermissionGroupId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure.output(z.array(ProductModelHaljsonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProductsProductId: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(ProductModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductId: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(1000).nullable().exactOptional(),
      }),
    )
    .output(ProductModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsProductId: t.procedure.input(z.object({ productId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProductsProductIdAuditlogs: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        configId: z.uuid().exactOptional(),
        environmentId: z.uuid().exactOptional(),
        auditLogType: AuditLogTypeSchema.nullable().exactOptional(),
        fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(AuditLogItemModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdConfigs: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(z.array(ConfigModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdConfigs: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(255),
      }),
    )
    .output(ConfigModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdEnvironments: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(z.array(EnvironmentModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdEnvironments: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        color: z.string().min(0).max(255).nullable().exactOptional(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(255),
      }),
    )
    .output(EnvironmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdMembers: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(z.array(MemberModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdMembersInvite: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        emails: z.array(z.string()),
        permissionGroupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsProductIdMembersUserId: t.procedure
    .input(z.object({ productId: z.uuid(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdPermissions: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(z.array(PermissionGroupModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdPermissions: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        accessType: AccessTypeSchema.exactOptional(),
        canCreateOrUpdateConfig: z.boolean().exactOptional(),
        canCreateOrUpdateEnvironment: z.boolean().exactOptional(),
        canCreateOrUpdateSegments: z.boolean().exactOptional(),
        canCreateOrUpdateSetting: z.boolean().exactOptional(),
        canCreateOrUpdateTag: z.boolean().exactOptional(),
        canDeleteConfig: z.boolean().exactOptional(),
        canDeleteEnvironment: z.boolean().exactOptional(),
        canDeleteSegments: z.boolean().exactOptional(),
        canDeleteSetting: z.boolean().exactOptional(),
        canDeleteTag: z.boolean().exactOptional(),
        canManageIntegrations: z.boolean().exactOptional(),
        canManageMembers: z.boolean().exactOptional(),
        canManageProductPreferences: z.boolean().exactOptional(),
        canManageWebhook: z.boolean().exactOptional(),
        canRotateSdkKey: z.boolean().exactOptional(),
        canTagSetting: z.boolean().exactOptional(),
        canUseExportImport: z.boolean().exactOptional(),
        canViewProductAuditLog: z.boolean().exactOptional(),
        canViewProductStatistics: z.boolean().exactOptional(),
        canViewSdkKey: z.boolean().exactOptional(),
        environmentAccesses: z
          .array(CreateOrUpdateEnvironmentAccessModelSchema)
          .nullable()
          .exactOptional(),
        name: z.string().min(0).max(255),
        newEnvironmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
      }),
    )
    .output(PermissionGroupModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdSegments: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(z.array(SegmentListModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdSegments: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        comparator: RolloutRuleComparatorSchema,
        comparisonAttribute: z.string().min(0).max(1000),
        comparisonValue: z.string().min(0).max(65535),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(255),
      }),
    )
    .output(SegmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdTags: t.procedure
    .input(z.object({ productId: z.uuid() }))
    .output(z.array(TagModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdTags: t.procedure
    .input(
      z.object({
        productId: z.uuid(),
        color: z.string().min(0).max(255).nullable().exactOptional(),
        name: z.string().min(0).max(255),
      }),
    )
    .output(TagModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SegmentsSegmentId: t.procedure
    .input(z.object({ segmentId: z.uuid() }))
    .output(SegmentModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SegmentsSegmentId: t.procedure
    .input(
      z.object({
        segmentId: z.uuid(),
        comparator: RolloutRuleComparatorSchema.exactOptional(),
        comparisonAttribute: z.string().min(0).max(1000).nullable().exactOptional(),
        comparisonValue: z.string().min(0).max(65535).nullable().exactOptional(),
        description: z.string().min(0).max(1000).nullable().exactOptional(),
        name: z.string().min(0).max(255).nullable().exactOptional(),
      }),
    )
    .output(SegmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SegmentsSegmentId: t.procedure.input(z.object({ segmentId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SettingsSettingId: t.procedure
    .input(z.object({ settingId: z.int32() }))
    .output(SettingModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsSettingId: t.procedure.input(z.object({ settingId: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1SettingsSettingId: t.procedure
    .input(
      z.object({
        settingId: z.int32(),
        operations: z.array(PatchOperationSchema).nullable().exactOptional(),
      }),
    )
    .output(SettingModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSettingKeyOrIdValue: t.procedure
    .input(z.object({ settingKeyOrId: z.string() }))
    .output(SettingValueModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsSettingKeyOrIdValue: t.procedure
    .input(
      z.object({
        settingKeyOrId: z.string(),
        reason: z.string().exactOptional(),
        rolloutPercentageItems: z
          .array(RolloutPercentageItemModelSchema)
          .nullable()
          .meta({ description: 'The percentage rule collection.' })
          .exactOptional(),
        rolloutRules: z
          .array(RolloutRuleModelSchema)
          .nullable()
          .meta({ description: 'The targeting rule collection.' })
          .exactOptional(),
        value: z
          .any()
          .nullable()
          .meta({ description: 'The value to serve. It must respect the setting type.' })
          .exactOptional(),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsSettingKeyOrIdValue: t.procedure
    .input(
      z.object({
        settingKeyOrId: z.string(),
        reason: z.string().exactOptional(),
        operations: z.array(PatchOperationSchema).nullable().exactOptional(),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsTagId: t.procedure
    .input(
      z.object({
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TagModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsTagId: t.procedure
    .input(
      z.object({
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z.string().min(0).max(255).nullable().exactOptional(),
        name: z.string().min(0).max(255).nullable().exactOptional(),
      }),
    )
    .output(TagModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsTagId: t.procedure
    .input(
      z.object({
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsTagIdSettings: t.procedure
    .input(
      z.object({
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(SettingModelHaljsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
