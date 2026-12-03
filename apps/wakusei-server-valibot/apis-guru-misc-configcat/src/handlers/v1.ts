import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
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
  .input(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(SettingModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigsConfigIdEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/v1/configs/{configId}/environments/{environmentId}',
    tags: ['SDK Keys'],
    summary: 'Get SDK Key',
    description: 'This endpoint returns the SDK Key for your Config in a specified Environment.',
  })
  .input(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(SettingModelSchema))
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
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      hint: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
          v.description('A short description for the setting, shown on the Dashboard UI.'),
        ),
      ),
      initialValues: v.optional(
        v.pipe(
          v.nullable(v.array(InitialValueSchema)),
          v.description(
            'Optional, initial values of the feature flag or setting in the given Environments.',
          ),
        ),
      ),
      key: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+[a-zA-Z0-9_]*/),
          v.minCodePoints(0),
          v.maxCodePoints(255),
        ),
        v.description('The key of the setting.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The name of the setting, shown on the Dashboard UI.'),
      ),
      settingType: SettingTypeSchema,
      tags: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          v.description('The IDs of the tags which are attached to the setting.'),
        ),
      ),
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
  .input(
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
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
  .input(
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settingId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1000)))),
        url: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1000)))),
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settingId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: v.string(),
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
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reason: v.optional(v.string()),
      rolloutPercentageItems: v.optional(
        v.pipe(
          v.nullable(v.array(RolloutPercentageItemModelSchema)),
          v.description('The percentage rule collection.'),
        ),
      ),
      rolloutRules: v.optional(
        v.pipe(
          v.nullable(v.array(RolloutRuleModelSchema)),
          v.description('The targeting rule collection.'),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description('The value to serve. It must respect the setting type.'),
        ),
      ),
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
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reason: v.optional(v.string()),
      operations: v.optional(v.nullable(v.array(PatchOperationSchema))),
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
  .input(v.object({ integrationLinkType: IntegrationLinkTypeSchema, key: v.string() }))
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
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      key: v.string(),
      clientKey: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      jiraJwtToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(15000)),
      url: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)))),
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
  .output(v.array(OrganizationModelSchema))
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
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      productId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      configId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      auditLogType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(AuditLogTypeSchema),
        ),
      ),
      fromUtcDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toUtcDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(AuditLogItemModelSchema))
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
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UserModelSchema))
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
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.string(),
      permissionGroupIds: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.string(),
    }),
  )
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
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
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
  .input(
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      accessType: v.optional(AccessTypeSchema),
      canCreateOrUpdateConfig: v.optional(v.nullable(v.boolean())),
      canCreateOrUpdateEnvironment: v.optional(v.nullable(v.boolean())),
      canCreateOrUpdateSegments: v.optional(v.nullable(v.boolean())),
      canCreateOrUpdateSetting: v.optional(v.nullable(v.boolean())),
      canCreateOrUpdateTag: v.optional(v.nullable(v.boolean())),
      canDeleteConfig: v.optional(v.nullable(v.boolean())),
      canDeleteEnvironment: v.optional(v.nullable(v.boolean())),
      canDeleteSegments: v.optional(v.nullable(v.boolean())),
      canDeleteSetting: v.optional(v.nullable(v.boolean())),
      canDeleteTag: v.optional(v.nullable(v.boolean())),
      canManageIntegrations: v.optional(v.nullable(v.boolean())),
      canManageMembers: v.optional(v.nullable(v.boolean())),
      canManageProductPreferences: v.optional(v.nullable(v.boolean())),
      canManageWebhook: v.optional(v.nullable(v.boolean())),
      canRotateSdkKey: v.optional(v.nullable(v.boolean())),
      canTagSetting: v.optional(v.nullable(v.boolean())),
      canUseExportImport: v.optional(v.nullable(v.boolean())),
      canViewProductAuditLog: v.optional(v.nullable(v.boolean())),
      canViewProductStatistics: v.optional(v.nullable(v.boolean())),
      canViewSdkKey: v.optional(v.nullable(v.boolean())),
      environmentAccesses: v.optional(
        v.nullable(v.array(CreateOrUpdateEnvironmentAccessModelSchema)),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
      newEnvironmentAccessType: v.optional(EnvironmentAccessTypeSchema),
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
  .input(
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Products = os
  .route({
    method: 'GET',
    path: '/v1/products',
    tags: ['Products'],
    summary: 'List Products',
    description: 'This endpoint returns the list of the Products that belongs to the user.',
  })
  .output(v.array(ProductModelSchema))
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)))),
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      configId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      auditLogType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(AuditLogTypeSchema),
        ),
      ),
      fromUtcDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toUtcDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(AuditLogItemModelSchema))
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(ConfigModelSchema))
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(EnvironmentModelSchema))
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(MemberModelSchema))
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      emails: v.array(v.string()),
      permissionGroupId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.string(),
    }),
  )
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(PermissionGroupModelSchema))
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      accessType: v.optional(AccessTypeSchema),
      canCreateOrUpdateConfig: v.optional(v.boolean()),
      canCreateOrUpdateEnvironment: v.optional(v.boolean()),
      canCreateOrUpdateSegments: v.optional(v.boolean()),
      canCreateOrUpdateSetting: v.optional(v.boolean()),
      canCreateOrUpdateTag: v.optional(v.boolean()),
      canDeleteConfig: v.optional(v.boolean()),
      canDeleteEnvironment: v.optional(v.boolean()),
      canDeleteSegments: v.optional(v.boolean()),
      canDeleteSetting: v.optional(v.boolean()),
      canDeleteTag: v.optional(v.boolean()),
      canManageIntegrations: v.optional(v.boolean()),
      canManageMembers: v.optional(v.boolean()),
      canManageProductPreferences: v.optional(v.boolean()),
      canManageWebhook: v.optional(v.boolean()),
      canRotateSdkKey: v.optional(v.boolean()),
      canTagSetting: v.optional(v.boolean()),
      canUseExportImport: v.optional(v.boolean()),
      canViewProductAuditLog: v.optional(v.boolean()),
      canViewProductStatistics: v.optional(v.boolean()),
      canViewSdkKey: v.optional(v.boolean()),
      environmentAccesses: v.optional(
        v.nullable(v.array(CreateOrUpdateEnvironmentAccessModelSchema)),
      ),
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      newEnvironmentAccessType: v.optional(EnvironmentAccessTypeSchema),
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(SegmentListModelSchema))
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      comparator: RolloutRuleComparatorSchema,
      comparisonAttribute: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      comparisonValue: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535)),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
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
  .input(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(TagModelSchema))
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
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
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
  .input(
    v.object({
      segmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      segmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      comparator: v.optional(RolloutRuleComparatorSchema),
      comparisonAttribute: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      comparisonValue: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535))),
      ),
      description: v.optional(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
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
  .input(
    v.object({
      segmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      operations: v.optional(v.nullable(v.array(PatchOperationSchema))),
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
  .input(v.object({ settingKeyOrId: v.string() }))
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
    v.object({
      settingKeyOrId: v.string(),
      reason: v.optional(v.string()),
      rolloutPercentageItems: v.optional(
        v.pipe(
          v.nullable(v.array(RolloutPercentageItemModelSchema)),
          v.description('The percentage rule collection.'),
        ),
      ),
      rolloutRules: v.optional(
        v.pipe(
          v.nullable(v.array(RolloutRuleModelSchema)),
          v.description('The targeting rule collection.'),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description('The value to serve. It must respect the setting type.'),
        ),
      ),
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
    v.object({
      settingKeyOrId: v.string(),
      reason: v.optional(v.string()),
      operations: v.optional(v.nullable(v.array(PatchOperationSchema))),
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
  .input(
    v.object({
      tagId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      tagId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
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
  .input(
    v.object({
      tagId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      tagId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(SettingModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
