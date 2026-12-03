import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccessTypeSchema,
  AuditLogItemModelSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConfigModelSchema,
  ConfigSettingValuesModelSchema,
  ConnectRequestSchema,
  CreateOrUpdateEnvironmentAccessModelSchema,
  DeleteIntegrationLinkModelSchema,
  DeleteRepositoryReportsRequestSchema,
  EnvironmentAccessTypeSchema,
  EnvironmentModelSchema,
  InitialValueSchema,
  IntegrationLinkDetailsModelSchema,
  IntegrationLinkModelSchema,
  IntegrationLinkTypeSchema,
  MeModelSchema,
  MemberModelSchema,
  OrganizationModelSchema,
  PatchOperationSchema,
  PermissionGroupModelSchema,
  ProductModelSchema,
  RolloutPercentageItemModelSchema,
  RolloutRuleComparatorSchema,
  RolloutRuleModelSchema,
  SdkKeysModelSchema,
  SegmentListModelSchema,
  SegmentModelSchema,
  SettingModelSchema,
  SettingTypeSchema,
  SettingValueModelSchema,
  TagModelSchema,
  UserModelSchema,
} from '../components'

export const postV1CodeReferences = os
  .route({
    method: 'POST',
    path: '/v1/code-references',
    tags: ['Code References'],
    successDescription: 'Success',
  })
  .input(CodeReferenceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CodeReferencesDeleteReports = os
  .route({
    method: 'POST',
    path: '/v1/code-references/delete-reports',
    tags: ['Code References'],
    successDescription: 'Success',
  })
  .input(DeleteRepositoryReportsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigsConfigId = os
  .route({
    method: 'GET',
    path: '/v1/configs/{configId}',
    tags: ['Configs'],
    summary: 'Get Config',
    description: 'This endpoint returns the metadata of a Config\nidentified by the `configId`.',
    successDescription: 'When everything is ok, the config data returned.',
  })
  .input(z.object({ configId: z.uuid() }))
  .output(ConfigModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConfigsConfigId = os
  .route({
    method: 'PUT',
    path: '/v1/configs/{configId}',
    tags: ['Configs'],
    summary: 'Update Config',
    description: 'This endpoint updates a Config identified by the `configId` parameter.',
  })
  .input(
    z.object({
      configId: z.uuid(),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      name: z.string().min(0).max(255).nullable().exactOptional(),
    }),
  )
  .output(ConfigModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConfigsConfigId = os
  .route({
    method: 'DELETE',
    path: '/v1/configs/{configId}',
    tags: ['Configs'],
    summary: 'Delete Config',
    description: 'This endpoint removes a Config identified by the `configId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ configId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigsConfigIdDeletedSettings = os
  .route({
    method: 'GET',
    path: '/v1/configs/{configId}/deleted-settings',
    tags: ['Audit logs'],
    summary: 'List Deleted Settings',
    description:
      'This endpoint returns the list of Feature Flags and Settings that were deleted from the given Config.',
  })
  .input(z.object({ configId: z.uuid() }))
  .output(z.array(SettingModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigsConfigIdEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/v1/configs/{configId}/environments/{environmentId}',
    tags: ['SDK Keys'],
    summary: 'Get SDK Key',
    description: 'This endpoint returns the SDK Key for your Config in a specified Environment.',
  })
  .input(z.object({ configId: z.uuid(), environmentId: z.uuid() }))
  .output(SdkKeysModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdValues = os
  .route({
    method: 'GET',
    path: '/v1/configs/{configId}/environments/{environmentId}/values',
    tags: ['Feature Flag & Setting values'],
    summary: 'Get values',
    description:
      "This endpoint returns the value of a specified Config's Feature Flags or Settings identified by the `configId` parameter\nin a specified Environment identified by the `environmentId` parameter.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).",
    successDescription: 'When everything is ok, the setting values returned.',
  })
  .input(z.object({ configId: z.uuid(), environmentId: z.uuid() }))
  .output(ConfigSettingValuesModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigsConfigIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/configs/{configId}/settings',
    tags: ['Feature Flags & Settings'],
    summary: 'List Flags',
    description:
      'This endpoint returns the list of the Feature Flags and Settings defined in a \nspecified Config, identified by the `configId` parameter.',
  })
  .input(z.object({ configId: z.uuid() }))
  .output(z.array(SettingModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConfigsConfigIdSettings = os
  .route({
    method: 'POST',
    path: '/v1/configs/{configId}/settings',
    tags: ['Feature Flags & Settings'],
    summary: 'Create Flag',
    description:
      'This endpoint creates a new Feature Flag or Setting in a specified Config\nidentified by the `configId` parameter.\n\n**Important:** The `key` attribute must be unique within the given Config.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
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
  .output(SettingModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/v1/environments/{environmentId}',
    tags: ['Environments'],
    summary: 'Get Environment',
    description:
      'This endpoint returns the metadata of an Environment \nidentified by the `environmentId`.',
    successDescription: 'When everything is ok, the environment data returned.',
  })
  .input(z.object({ environmentId: z.uuid() }))
  .output(EnvironmentModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EnvironmentsEnvironmentId = os
  .route({
    method: 'PUT',
    path: '/v1/environments/{environmentId}',
    tags: ['Environments'],
    summary: 'Update Environment',
    description:
      'This endpoint updates an Environment identified by the `environmentId` parameter.',
  })
  .input(
    z.object({
      environmentId: z.uuid(),
      color: z.string().min(0).max(255).nullable().exactOptional(),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      name: z.string().min(0).max(255).nullable().exactOptional(),
    }),
  )
  .output(EnvironmentModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EnvironmentsEnvironmentId = os
  .route({
    method: 'DELETE',
    path: '/v1/environments/{environmentId}',
    tags: ['Environments'],
    summary: 'Delete Environment',
    description:
      'This endpoint removes an Environment identified by the `environmentId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ environmentId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey =
  os
    .route({
      method: 'POST',
      path: '/v1/environments/{environmentId}/settings/{settingId}/integrationLinks/{integrationLinkType}/{key}',
      tags: ['Integration links'],
      summary: 'Add or update Integration link',
      successDescription: 'When everything is ok, the integration link data returned.',
    })
    .input(
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: z.string(),
        description: z.string().max(1000).nullable().exactOptional(),
        url: z.string().max(1000).nullable().exactOptional(),
      }),
    )
    .output(IntegrationLinkModelSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey =
  os
    .route({
      method: 'DELETE',
      path: '/v1/environments/{environmentId}/settings/{settingId}/integrationLinks/{integrationLinkType}/{key}',
      tags: ['Integration links'],
      summary: 'Delete Integration link',
      successDescription: 'When everything is ok.',
    })
    .input(
      z.object({
        environmentId: z.uuid(),
        settingId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: z.string(),
      }),
    )
    .output(DeleteIntegrationLinkModelSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnvironmentsEnvironmentIdSettingsSettingIdValue = os
  .route({
    method: 'GET',
    path: '/v1/environments/{environmentId}/settings/{settingId}/value',
    tags: ['Feature Flag & Setting values'],
    summary: 'Get value',
    description:
      'This endpoint returns the value of a Feature Flag or Setting \nin a specified Environment identified by the `environmentId` parameter.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).',
    successDescription: 'When everything is ok, the setting value data returned.',
  })
  .input(
    z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(SettingValueModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EnvironmentsEnvironmentIdSettingsSettingIdValue = os
  .route({
    method: 'PUT',
    path: '/v1/environments/{environmentId}/settings/{settingId}/value',
    tags: ['Feature Flag & Setting values'],
    summary: 'Replace value',
    description:
      'This endpoint replaces the whole value of a Feature Flag or Setting in a specified Environment.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\n**Important:** As this endpoint is doing a complete replace, it\'s important to set every other attribute that you don\'t \nwant to change in its original state. Not listing one means that it will reset.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send a replace request body as below:\n```\n{\n\t"value": true\n}\n```\nThen besides that the default value is set to `true`, all the Percentage Rules are deleted. \nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [],\n\t"rolloutRules": [],\n\t"value": true\n}\n```\n\nThe `rolloutRules` property describes two types of rules:\n\n- **Targeting rules**: When you want to add or update a targenting rule, the `comparator`, `comparisonAttribute`, and `comparisonValue` members are required.\n- **Segment rules**: When you want to add add or update a segment rule, the `segmentId` which identifies the desired segment and the `segmentComparator` members are required.',
  })
  .input(
    z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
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
  .output(SettingValueModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1EnvironmentsEnvironmentIdSettingsSettingIdValue = os
  .route({
    method: 'PATCH',
    path: '/v1/environments/{environmentId}/settings/{settingId}/value',
    tags: ['Feature Flag & Setting values'],
    summary: 'Update value',
    description:
      'This endpoint updates the value of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Environment.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change. It supports collection reordering, so it also \ncan be used for reordering the targeting rules of a Feature Flag or Setting.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send an update request body as below:\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/value",\n\t\t"value": true\n\t}\n]\n```\nOnly the default value is going to be set to `true` and all the Percentage Rules are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": true\n}\n```\n\nThe `rolloutRules` property describes two types of rules:\n\n- **Targeting rules**: When you want to add or update a targenting rule, the `comparator`, `comparisonAttribute`, and `comparisonValue` members are required.\n- **Segment rules**: When you want to add add or update a segment rule, the `segmentId` which identifies the desired segment and the `segmentComparator` members are required.',
    successDescription: 'When the patch was successful.',
  })
  .input(
    z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reason: z.string().exactOptional(),
      operations: z.array(PatchOperationSchema).nullable().exactOptional(),
    }),
  )
  .output(SettingValueModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IntegrationLinkIntegrationLinkTypeKeyDetails = os
  .route({
    method: 'GET',
    path: '/v1/integrationLink/{integrationLinkType}/{key}/details',
    tags: ['Integration links'],
    summary: 'Get Integration link',
    successDescription: 'When everything is ok, the details for the integration link returned.',
  })
  .input(z.object({ integrationLinkType: IntegrationLinkTypeSchema, key: z.string() }))
  .output(IntegrationLinkDetailsModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JiraConnect = os
  .route({
    method: 'POST',
    path: '/v1/jira/Connect',
    tags: ['Integration links'],
    successDescription: 'Success',
  })
  .input(ConnectRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey = os
  .route({
    method: 'POST',
    path: '/v1/jira/environments/{environmentId}/settings/{settingId}/integrationLinks/{key}',
    tags: ['Integration links'],
    successDescription: 'When everything is ok, the integration link data returned.',
  })
  .input(
    z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      key: z.string(),
      clientKey: z.string().min(0).max(255),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      jiraJwtToken: z.string().min(0).max(15000),
      url: z.string().min(0).max(1000).nullable().exactOptional(),
    }),
  )
  .output(IntegrationLinkModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Me = os
  .route({ method: 'GET', path: '/v1/me', tags: ['Me'], summary: 'Get authenticated user details' })
  .output(MeModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Organizations = os
  .route({
    method: 'GET',
    path: '/v1/organizations',
    tags: ['Organizations'],
    summary: 'List Organizations',
    description: 'This endpoint returns the list of the Organizations that belongs to the user.',
  })
  .output(z.array(OrganizationModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdAuditlogs = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/auditlogs',
    tags: ['Audit logs'],
    summary: 'List Audit log items for Organization',
    description:
      'This endpoint returns the list of Audit log items for a given Organization \nand the result can be optionally filtered by Product and/or Config and/or Environment.',
  })
  .input(
    z.object({
      organizationId: z.uuid(),
      productId: z.uuid().exactOptional(),
      configId: z.uuid().exactOptional(),
      environmentId: z.uuid().exactOptional(),
      auditLogType: z
        .preprocess((val) => (val === 'null' ? null : val), AuditLogTypeSchema.nullable())
        .exactOptional(),
      fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(AuditLogItemModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdMembers = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/members',
    tags: ['Members'],
    summary: 'List Organization Members',
    description:
      'This endpoint returns the list of Members that belongs \nto the given Organization, identified by the `organizationId` parameter.',
  })
  .input(z.object({ organizationId: z.uuid() }))
  .output(z.array(UserModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdMembersUserId = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/members/{userId}',
    tags: ['Members'],
    summary: 'Update Member Permissions',
    description:
      'This endpoint adds a Member identified by the `userId` to one or more Permission Groups. \nThis endpoint can also be used to move a Member between Permission Groups within a Product.\nOnly a single Permission Group can be set per Product.',
    successDescription: 'When the addition was successful.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/members/{userId}',
    tags: ['Members'],
    summary: 'Delete Member from Organization',
    description:
      'This endpoint removes a Member identified by the `userId` from the \ngiven Organization identified by the `organizationId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ organizationId: z.uuid(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdProducts = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/products',
    tags: ['Products'],
    summary: 'Create Product',
    description:
      'This endpoint creates a new Product in a specified Organization \nidentified by the `organizationId` parameter, which can be obtained from the [List Organizations](#operation/get-organizations) endpoint.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
  .input(
    z.object({
      organizationId: z.uuid(),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      name: z.string().min(0).max(1000),
    }),
  )
  .output(ProductModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PermissionsPermissionGroupId = os
  .route({
    method: 'GET',
    path: '/v1/permissions/{permissionGroupId}',
    tags: ['Permission Groups'],
    summary: 'Get Permission Group',
    description:
      'This endpoint returns the metadata of a Permission Group \nidentified by the `permissionGroupId`.',
    successDescription: 'When everything is ok, the permission group data returned.',
  })
  .input(z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) }))
  .output(PermissionGroupModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PermissionsPermissionGroupId = os
  .route({
    method: 'PUT',
    path: '/v1/permissions/{permissionGroupId}',
    tags: ['Permission Groups'],
    summary: 'Update Permission Group',
    description:
      'This endpoint updates a Permission Group identified by the `permissionGroupId` parameter.',
  })
  .input(
    z.object({
      permissionGroupId: z.coerce.bigint().pipe(z.int64()),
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
  .output(PermissionGroupModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PermissionsPermissionGroupId = os
  .route({
    method: 'DELETE',
    path: '/v1/permissions/{permissionGroupId}',
    tags: ['Permission Groups'],
    summary: 'Delete Permission Group',
    description:
      'This endpoint removes a Permission Group identified by the `permissionGroupId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Products = os
  .route({
    method: 'GET',
    path: '/v1/products',
    tags: ['Products'],
    summary: 'List Products',
    description: 'This endpoint returns the list of the Products that belongs to the user.',
  })
  .output(z.array(ProductModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductId = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}',
    tags: ['Products'],
    summary: 'Get Product',
    description: 'This endpoint returns the metadata of a Product \nidentified by the `productId`.',
    successDescription: 'When everything is ok, the product data returned.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(ProductModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsProductId = os
  .route({
    method: 'PUT',
    path: '/v1/products/{productId}',
    tags: ['Products'],
    summary: 'Update Product',
    description: 'This endpoint updates a Product identified by the `productId` parameter.',
  })
  .input(
    z.object({
      productId: z.uuid(),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      name: z.string().min(0).max(1000).nullable().exactOptional(),
    }),
  )
  .output(ProductModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsProductId = os
  .route({
    method: 'DELETE',
    path: '/v1/products/{productId}',
    tags: ['Products'],
    summary: 'Delete Product',
    description: 'This endpoint removes a Product identified by the `productId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ productId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdAuditlogs = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/auditlogs',
    tags: ['Audit logs'],
    summary: 'List Audit log items for Product',
    description:
      'This endpoint returns the list of Audit log items for a given Product \nand the result can be optionally filtered by Config and/or Environment.',
  })
  .input(
    z.object({
      productId: z.uuid(),
      configId: z.uuid().exactOptional(),
      environmentId: z.uuid().exactOptional(),
      auditLogType: z
        .preprocess((val) => (val === 'null' ? null : val), AuditLogTypeSchema.nullable())
        .exactOptional(),
      fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(AuditLogItemModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdConfigs = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/configs',
    tags: ['Configs'],
    summary: 'List Configs',
    description:
      'This endpoint returns the list of the Configs that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(z.array(ConfigModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsProductIdConfigs = os
  .route({
    method: 'POST',
    path: '/v1/products/{productId}/configs',
    tags: ['Configs'],
    summary: 'Create Config',
    description:
      'This endpoint creates a new Config in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
  .input(
    z.object({
      productId: z.uuid(),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      name: z.string().min(0).max(255),
    }),
  )
  .output(ConfigModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdEnvironments = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/environments',
    tags: ['Environments'],
    summary: 'List Environments',
    description:
      'This endpoint returns the list of the Environments that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(z.array(EnvironmentModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsProductIdEnvironments = os
  .route({
    method: 'POST',
    path: '/v1/products/{productId}/environments',
    tags: ['Environments'],
    summary: 'Create Environment',
    description:
      'This endpoint creates a new Environment in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
  .input(
    z.object({
      productId: z.uuid(),
      color: z.string().min(0).max(255).nullable().exactOptional(),
      description: z.string().min(0).max(1000).nullable().exactOptional(),
      name: z.string().min(0).max(255),
    }),
  )
  .output(EnvironmentModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdMembers = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/members',
    tags: ['Members'],
    summary: 'List Product Members',
    description:
      'This endpoint returns the list of Members that belongs \nto the given Product, identified by the `productId` parameter.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(z.array(MemberModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsProductIdMembersInvite = os
  .route({
    method: 'POST',
    path: '/v1/products/{productId}/members/invite',
    tags: ['Members'],
    summary: 'Invite Member',
    description:
      'This endpoint invites a Member into the given Product identified by the `productId` parameter.',
    successDescription: 'When the invite was successful.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsProductIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/products/{productId}/members/{userId}',
    tags: ['Members'],
    summary: 'Delete Member from Product',
    description:
      'This endpoint removes a Member identified by the `userId` from the \ngiven Product identified by the `productId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ productId: z.uuid(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdPermissions = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/permissions',
    tags: ['Permission Groups'],
    summary: 'List Permission Groups',
    description:
      'This endpoint returns the list of the Permission Groups that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(z.array(PermissionGroupModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsProductIdPermissions = os
  .route({
    method: 'POST',
    path: '/v1/products/{productId}/permissions',
    tags: ['Permission Groups'],
    summary: 'Create Permission Group',
    description:
      'This endpoint creates a new Permission Group in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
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
  .output(PermissionGroupModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdSegments = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/segments',
    tags: ['Segments'],
    summary: 'List Segments',
    description:
      'This endpoint returns the list of the Segments that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(z.array(SegmentListModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsProductIdSegments = os
  .route({
    method: 'POST',
    path: '/v1/products/{productId}/segments',
    tags: ['Segments'],
    summary: 'Create Segment',
    description:
      'This endpoint creates a new Segment in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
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
  .output(SegmentModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsProductIdTags = os
  .route({
    method: 'GET',
    path: '/v1/products/{productId}/tags',
    tags: ['Tags'],
    summary: 'List Tags',
    description:
      'This endpoint returns the list of the Tags in a \nspecified Product, identified by the `productId` parameter.',
  })
  .input(z.object({ productId: z.uuid() }))
  .output(z.array(TagModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsProductIdTags = os
  .route({
    method: 'POST',
    path: '/v1/products/{productId}/tags',
    tags: ['Tags'],
    summary: 'Create Tag',
    description:
      'This endpoint creates a new Tag in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
    successStatus: 201,
    successDescription: 'When the creation was successful.',
  })
  .input(
    z.object({
      productId: z.uuid(),
      color: z.string().min(0).max(255).nullable().exactOptional(),
      name: z.string().min(0).max(255),
    }),
  )
  .output(TagModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SegmentsSegmentId = os
  .route({
    method: 'GET',
    path: '/v1/segments/{segmentId}',
    tags: ['Segments'],
    summary: 'Get Segment',
    description: 'This endpoint returns the metadata of a Segment\nidentified by the `segmentId`.',
    successDescription: 'When everything is ok, the config data returned.',
  })
  .input(z.object({ segmentId: z.uuid() }))
  .output(SegmentModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SegmentsSegmentId = os
  .route({
    method: 'PUT',
    path: '/v1/segments/{segmentId}',
    tags: ['Segments'],
    summary: 'Update Segment',
    description: 'This endpoint updates a Segment identified by the `segmentId` parameter.',
  })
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
  .output(SegmentModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/v1/segments/{segmentId}',
    tags: ['Segments'],
    summary: 'Delete Segment',
    description: 'This endpoint removes a Segment identified by the `segmentId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ segmentId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SettingsSettingId = os
  .route({
    method: 'GET',
    path: '/v1/settings/{settingId}',
    tags: ['Feature Flags & Settings'],
    summary: 'Get Flag',
    description:
      'This endpoint returns the metadata attributes of a Feature Flag or Setting \nidentified by the `settingId` parameter.',
    successDescription: 'When everything is ok, the setting data returned.',
  })
  .input(
    z.object({
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(SettingModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SettingsSettingId = os
  .route({
    method: 'DELETE',
    path: '/v1/settings/{settingId}',
    tags: ['Feature Flags & Settings'],
    summary: 'Delete Flag',
    description:
      'This endpoint removes a Feature Flag or Setting from a specified Config, \nidentified by the `configId` parameter.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(
    z.object({
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SettingsSettingId = os
  .route({
    method: 'PATCH',
    path: '/v1/settings/{settingId}',
    tags: ['Feature Flags & Settings'],
    summary: 'Update Flag',
    description:
      'This endpoint updates the metadata of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Config.\n\nOnly the `name`, `hint` and `tags` attributes are modifiable by this endpoint.\nThe `tags` attribute is a simple collection of the [tag IDs](#operation/get-tags) attached to the given setting.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change.\n\nFor example: We have the following resource.\n```\n{\n\t"settingId": 5345,\n\t"key": "myGrandFeature",\n\t"name": "Tihs is a naem with soem typos.",\n\t"hint": "This flag controls my grandioso feature.",\n\t"settingType": "boolean",\n\t"tags": [\n\t\t{\n\t\t\t"tagId": 0,\n\t\t\t"name": "sample tag",\n\t\t\t"color": "whale"\n\t\t}\n\t]\n}\n```\nIf we send an update request body as below (it changes the name and adds the already existing tag with the id 2):\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/name",\n\t\t"value": "This is the name without typos."\n\t},\n\t{\n\t\t"op": "add",\n\t\t"path": "/tags/-",\n\t\t"value": 2\n\t}\n]\n```\nOnly the `name` and `tags` are going to be updated and all the other attributes are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"settingId": 5345,\n\t"key": "myGrandFeature",\n\t"name": "This is the name without typos.",\n\t"hint": "This flag controls my grandioso feature.",\n\t"settingType": "boolean",\n\t"tags": [\n\t\t{\n\t\t\t"tagId": 0,\n\t\t\t"name": "sample tag",\n\t\t\t"color": "whale"\n\t\t},\n\t\t{\n\t\t\t"tagId": 2,\n\t\t\t"name": "another tag",\n\t\t\t"color": "koala"\n\t\t}\n\t]\n}\n```',
    successDescription: 'When the update was successful.',
  })
  .input(
    z.object({
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      operations: z.array(PatchOperationSchema).nullable().exactOptional(),
    }),
  )
  .output(SettingModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SettingsSettingKeyOrIdValue = os
  .route({
    method: 'GET',
    path: '/v1/settings/{settingKeyOrId}/value',
    tags: ['Feature Flag & Setting values using SDK Key'],
    summary: 'Get value',
    description:
      'This endpoint returns the value of a Feature Flag or Setting \nin a specified Environment identified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).',
  })
  .input(z.object({ settingKeyOrId: z.string() }))
  .output(SettingValueModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SettingsSettingKeyOrIdValue = os
  .route({
    method: 'PUT',
    path: '/v1/settings/{settingKeyOrId}/value',
    tags: ['Feature Flag & Setting values using SDK Key'],
    summary: 'Replace value',
    description:
      'This endpoint replaces the value of a Feature Flag or Setting \nin a specified Environment identified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\n**Important:** As this endpoint is doing a complete replace, it\'s important to set every other attribute that you don\'t \nwant to change to its original state. Not listing one means that it will reset.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send a replace request body as below:\n```\n{\n\t"value": true\n}\n```\nThen besides that the default served value is set to `true`, all the Percentage Rules are deleted. \nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [],\n\t"rolloutRules": [],\n\t"value": true\n}\n```',
  })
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
  .output(SettingValueModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1SettingsSettingKeyOrIdValue = os
  .route({
    method: 'PATCH',
    path: '/v1/settings/{settingKeyOrId}/value',
    tags: ['Feature Flag & Setting values using SDK Key'],
    summary: 'Update value',
    description:
      'This endpoint updates the value of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Environment\nidentified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change. It supports collection reordering, so it also \ncan be used for reordering the targeting rules of a Feature Flag or Setting.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send an update request body as below:\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/value",\n\t\t"value": true\n\t}\n]\n```\nOnly the default served value is going to be set to `true` and all the Percentage Rules are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": true\n}\n```',
  })
  .input(
    z.object({
      settingKeyOrId: z.string(),
      reason: z.string().exactOptional(),
      operations: z.array(PatchOperationSchema).nullable().exactOptional(),
    }),
  )
  .output(SettingValueModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TagsTagId = os
  .route({
    method: 'GET',
    path: '/v1/tags/{tagId}',
    tags: ['Tags'],
    summary: 'Get Tag',
    description: 'This endpoint returns the metadata of a Tag \nidentified by the `tagId`.',
    successDescription: 'When everything is ok, the tag data returned.',
  })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .output(TagModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TagsTagId = os
  .route({
    method: 'PUT',
    path: '/v1/tags/{tagId}',
    tags: ['Tags'],
    summary: 'Update Tag',
    description: 'This endpoint updates a Tag identified by the `tagId` parameter.',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
      color: z.string().min(0).max(255).nullable().exactOptional(),
      name: z.string().min(0).max(255).nullable().exactOptional(),
    }),
  )
  .output(TagModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TagsTagId = os
  .route({
    method: 'DELETE',
    path: '/v1/tags/{tagId}',
    tags: ['Tags'],
    summary: 'Delete Tag',
    description:
      'This endpoint deletes a Tag identified by the `tagId` parameter. To remove a Tag from a Feature Flag or Setting use the [Update Flag](#operation/update-setting) endpoint.',
    successStatus: 204,
    successDescription: 'When the delete was successful.',
  })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TagsTagIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/tags/{tagId}/settings',
    tags: ['Tags'],
    summary: 'List Settings by Tag',
    description:
      'This endpoint returns the list of the Settings that \nhas the specified Tag, identified by the `tagId` parameter.',
    successDescription: 'When everything is ok, the settings data returned.',
  })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(SettingModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
