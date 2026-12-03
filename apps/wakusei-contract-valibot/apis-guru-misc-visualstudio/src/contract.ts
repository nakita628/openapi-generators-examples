import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AgentResponseSchema,
  AzureLocationSchema,
  BillSummarySchema,
  BillableOwnerBodySchema,
  ChangeResourceDeletionRequestBodySchema,
  CloudEnvironmentResultSchema,
  CloudEnvironmentStateSchema,
  ConnectionInfoBodySchema,
  CreatePrebuildTemplateBodySchema,
  CreateTemplateResultSchema,
  DelegateIdentitySchema,
  DeletePrebuildTemplatesBodySchema,
  DomainUserCredentialsSchema,
  EnvironmentRegistrationCallbackPayloadBodySchema,
  EnvironmentStateChangeSchema,
  ExperimentalFeaturesBodySchema,
  FailoverDetailsSchema,
  HeartBeatBodySchema,
  HotPoolSettingsSchema,
  IdentityBodySchema,
  LocationInfoResultSchema,
  LocationsResultSchema,
  NetmonCorrelationDataBodySchema,
  NetworkSettingsResourcePropertiesSchema,
  NetworkSettingsResourceSchema,
  PersonalizationInfoBodySchema,
  PlanResourceIdentitySchema,
  PlanResourcePropertiesSchema,
  PlanResourceSchema,
  PoolDefinitionInputSchema,
  PoolGroupResultSchema,
  PoolResultSchema,
  PoolSettingsBodySchema,
  PoolStatusResponseBodySchema,
  PrebuildEnvironmentOptionsSchema,
  PrebuildReadinessResultSchema,
  PrebuildTemplateInfoResultSchema,
  PrivacyEnumSchema,
  RPSubscriptionPropertiesSchema,
  RefreshProfileTelemetryPropertiesRequestSchema,
  RefreshProfileTelemetryPropertiesResponseSchema,
  ReplayBillRequestBodySchema,
  RuntimeConstraintsBodySchema,
  ScopedSecretResultBodySchema,
  SecretDataBodySchema,
  SecretFilterBodySchema,
  SecretScopeSchema,
  SecretTypeSchema,
  SeedInfoBodySchema,
  StorageTypeSchema,
  SystemConfigurationResponseSchema,
  TelemetryDataSchema,
  TenantInfoResultSchema,
  TunnelPortInfoResultSchema,
  TunnelTypeSchema,
  UnderInvestigationResponseBodySchema,
  UnfilteredCloudEnvironmentResultSchema,
  UpdatePrebuildTemplateVersionsBodySchema,
  UserIdentitySchema,
  VMResultSchema,
  VMSpecsSchema,
  VmLogsUploadInfoSchema,
} from './components'

export const contract = {
  postApiV1AgentTelemetry: oc
    .route({
      method: 'POST',
      path: '/api/v1/AgentTelemetry',
      tags: ['AgentTelemetry'],
      successStatus: 204,
    })
    .input(v.array(TelemetryDataSchema)),
  postApiV1AgentTelemetryStandalone: oc
    .route({
      method: 'POST',
      path: '/api/v1/AgentTelemetry/standalone',
      tags: ['AgentTelemetry'],
      successStatus: 204,
    })
    .input(v.array(TelemetryDataSchema)),
  getApiV1AgentsFamily: oc
    .route({
      method: 'GET',
      path: '/api/v1/Agents/{family}',
      tags: ['Agents'],
      successDescription: 'Success',
    })
    .input(v.object({ family: v.string() }))
    .output(AgentResponseSchema),
  getApiV1Environments: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        planId: v.optional(v.string()),
        deleted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(CloudEnvironmentResultSchema)),
  postApiV1Environments: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments',
      tags: ['Environments'],
      successStatus: 201,
    })
    .input(
      v.object({
        access: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyticsTrackingId: v.optional(v.nullable(v.string())),
        autoShutdownDelayMinutes: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        billableOwner: v.optional(BillableOwnerBodySchema),
        connection: v.optional(ConnectionInfoBodySchema),
        containerImage: v.optional(v.nullable(v.string())),
        createAsPrebuild: v.optional(v.boolean()),
        devContainerJson: v.optional(v.nullable(v.string())),
        devContainerPath: v.optional(v.nullable(v.string())),
        experimentalFeatures: v.optional(ExperimentalFeaturesBodySchema),
        features: v.optional(v.nullable(v.record(v.string(), v.nullable(v.string())))),
        friendlyName: v.string(),
        gitHubApiUrl: v.optional(v.nullable(v.string())),
        gitHubAppUrl: v.optional(v.nullable(v.string())),
        gitHubPfsAuthEndpoint: v.optional(v.nullable(v.string())),
        githubEnvironmentEndpoint: v.optional(v.nullable(v.string())),
        hasDevcontainerJson: v.optional(v.boolean()),
        identity: v.optional(IdentityBodySchema),
        label: v.optional(v.nullable(v.string())),
        location: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true }))),
        netmonCorrelationData: v.optional(NetmonCorrelationDataBodySchema),
        personalization: v.optional(PersonalizationInfoBodySchema),
        planId: v.optional(v.nullable(v.string())),
        platform: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true }))),
        runtimeConstraints: v.optional(RuntimeConstraintsBodySchema),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
        seed: v.optional(SeedInfoBodySchema),
        skuName: v.optional(v.nullable(v.string())),
        testAccount: v.optional(v.boolean()),
        type: v.string(),
        userTier: v.optional(v.nullable(v.string())),
        workingDirectory: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        connect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pfConnect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deleted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  deleteApiV1EnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Environments/{environmentId}',
      tags: ['Environments'],
      successStatus: 204,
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
    ),
  patchApiV1EnvironmentsEnvironmentId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/Environments/{environmentId}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.string(),
        autoShutdownDelayMinutes: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        failoverDetails: v.optional(FailoverDetailsSchema),
        friendlyName: v.optional(v.nullable(v.string())),
        planAccessToken: v.optional(v.nullable(v.string())),
        planId: v.optional(v.nullable(v.string())),
        skuName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdCallback: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/_callback',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.string(),
        payload: v.optional(EnvironmentRegistrationCallbackPayloadBodySchema),
        type: v.string(),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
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
    .output(UnfilteredCloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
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
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdExport: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/export',
      tags: ['Environments'],
      successDescription: 'Success',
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
    .output(CloudEnvironmentResultSchema),
  patchApiV1EnvironmentsEnvironmentIdFolder: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/Environments/{environmentId}/folder',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.string(),
        recentFolderPaths: v.optional(v.nullable(v.array(v.string()))),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/heartbeattoken',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(v.object({ environmentId: v.string() }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdNotify: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/notify',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        details: v.optional(v.nullable(v.string())),
        displayMode: v.optional(v.nullable(v.string())),
        message: v.optional(v.nullable(v.string())),
        modal: v.optional(v.boolean()),
      }),
    )
    .output(v.string()),
  putApiV1EnvironmentsEnvironmentIdPortsPort: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Environments/{environmentId}/ports/{port}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
        privacy: v.optional(PrivacyEnumSchema),
        tunnelType: v.optional(TunnelTypeSchema),
      }),
    ),
  deleteApiV1EnvironmentsEnvironmentIdPortsPort: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Environments/{environmentId}/ports/{port}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
      }),
    ),
  patchApiV1EnvironmentsEnvironmentIdRestore: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/Environments/{environmentId}/restore',
      tags: ['Environments'],
      successDescription: 'Success',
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
    ),
  putApiV1EnvironmentsEnvironmentIdSecrets: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Environments/{environmentId}/secrets',
      tags: ['Environments'],
      successStatus: 204,
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdShutdown: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/shutdown',
      tags: ['Environments'],
      successDescription: 'Success',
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
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdStart: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/start',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        access: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdState: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/state',
      tags: ['Environments'],
      successDescription: 'Success',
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
    ),
  getApiV1EnvironmentsEnvironmentIdUpdates: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/updates',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(v.object({ environmentId: v.string() }))
    .output(CloudEnvironmentResultSchema),
  postApiV1GenevaActionsBillingResend: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Billing/resend',
      tags: ['Billing'],
      successDescription: 'Success',
    })
    .input(ReplayBillRequestBodySchema)
    .output(BillSummarySchema),
  getApiV1GenevaActionsBillingEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Billing/{environmentId}',
      tags: ['Billing'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        startTime: v.optional(v.string()),
        endTime: v.optional(v.string()),
      }),
    )
    .output(BillSummarySchema),
  getApiV1GenevaActionsBillingEnvironmentIdStateChanges: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Billing/{environmentId}/state-changes',
      tags: ['Billing'],
      successDescription: 'Success',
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
    .output(EnvironmentStateChangeSchema),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Billing/{environmentId}/state-changes',
      tags: ['Billing'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        newValue: v.optional(CloudEnvironmentStateSchema),
        oldValue: v.optional(CloudEnvironmentStateSchema),
        time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(EnvironmentStateChangeSchema),
  postApiV1GenevaActionsConfigurationTarget: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Configuration/{target}',
      tags: ['Configuration'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        target: v.string(),
        comment: v.optional(v.nullable(v.string())),
        key: v.optional(v.nullable(v.string())),
        value: v.optional(v.nullable(v.string())),
      }),
    )
    .output(SystemConfigurationResponseSchema),
  getApiV1GenevaActionsConfigurationTargetKey: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
      tags: ['Configuration'],
      successDescription: 'Success',
    })
    .input(v.object({ target: v.string(), key: v.string() }))
    .output(SystemConfigurationResponseSchema),
  deleteApiV1GenevaActionsConfigurationTargetKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
      tags: ['Configuration'],
      successDescription: 'Success',
    })
    .input(v.object({ target: v.string(), key: v.string() })),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Environments/{environmentId}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(v.object({ environmentId: v.string() }))
    .output(CloudEnvironmentResultSchema),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/Environments/{environmentId}',
      tags: ['Environments'],
      successStatus: 204,
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        deletionType: v.optional(v.string()),
      }),
    ),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'PUT',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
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
    .output(CloudEnvironmentResultSchema),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(v.object({ environmentId: v.string(), targetBlob: v.string() }))
    .output(v.string()),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: oc
    .route({
      method: 'PUT',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/shutdown',
      tags: ['Environments'],
      successDescription: 'Success',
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
    .output(CloudEnvironmentResultSchema),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(v.object({ environmentId: v.string() }))
    .output(VmLogsUploadInfoSchema),
  postApiV1GenevaActionsPoolsChangeResourceDeletionSetting: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
      tags: ['Pools'],
      successDescription: 'Success',
    })
    .input(ChangeResourceDeletionRequestBodySchema)
    .output(SystemConfigurationResponseSchema),
  postApiV1GenevaActionsPoolsPoolCodeRotatePool: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Pools/{poolCode}/rotate-pool',
      tags: ['Pools'],
      successDescription: 'Success',
    })
    .input(v.object({ poolCode: v.string() })),
  postApiV1GenevaActionsPoolsTarget: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Pools/{target}',
      tags: ['Pools'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        target: v.string(),
        comment: v.optional(v.nullable(v.string())),
        maxTargetCount: v.optional(v.nullable(v.string())),
        minTargetCount: v.optional(v.nullable(v.string())),
        poolCode: v.optional(v.nullable(v.string())),
        poolType: v.optional(v.nullable(v.string())),
        region: v.optional(v.nullable(v.string())),
        targetCount: v.optional(v.nullable(v.string())),
      }),
    )
    .output(SystemConfigurationResponseSchema),
  postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
      tags: ['Prebuilds'],
      successStatus: 201,
    })
    .input(PoolSettingsBodySchema),
  postApiV1GenevaActionsPrebuildsPoolsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Prebuilds/pools/delete',
      tags: ['Prebuilds'],
      successStatus: 201,
    })
    .input(PoolSettingsBodySchema),
  postApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
      tags: ['Privacy'],
      successDescription: 'Success',
    })
    .input(RefreshProfileTelemetryPropertiesRequestSchema)
    .output(RefreshProfileTelemetryPropertiesResponseSchema),
  postApiV1GenevaActionsResourcesResourceIdUnderInvestigation: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Resources/{resourceId}/under-investigation',
      tags: ['Resources'],
      successDescription: 'Success',
    })
    .input(v.object({ resourceId: v.string() }))
    .output(UnderInvestigationResponseBodySchema),
  postApiV1GenevaActionsVnetPoolDefinitions: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/VnetPoolDefinitions',
      tags: ['VnetPoolDefinitions'],
      successDescription: 'Success',
    })
    .input(PoolDefinitionInputSchema),
  deleteApiV1GenevaActionsVnetPoolDefinitions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/VnetPoolDefinitions',
      tags: ['VnetPoolDefinitions'],
      successDescription: 'Success',
    })
    .input(PoolDefinitionInputSchema),
  postApiV1HeartBeat: oc
    .route({ method: 'POST', path: '/api/v1/HeartBeat', tags: ['HeartBeat'], successStatus: 204 })
    .input(HeartBeatBodySchema),
  getApiV1Locations: oc
    .route({
      method: 'GET',
      path: '/api/v1/Locations',
      tags: ['Locations'],
      successDescription: 'Success',
    })
    .output(LocationsResultSchema),
  getApiV1LocationsLocation: oc
    .route({
      method: 'GET',
      path: '/api/v1/Locations/{location}',
      tags: ['Locations'],
      successDescription: 'Success',
    })
    .input(v.object({ location: v.string(), planId: v.optional(v.string()) }))
    .output(LocationInfoResultSchema),
  postApiV1PrebuildsPoolsPoolIdInstances: oc
    .route({
      method: 'POST',
      path: '/api/v1/Prebuilds/pools/{poolId}/instances',
      tags: ['Prebuilds'],
      successStatus: 201,
    })
    .input(
      v.object({
        poolId: v.string(),
        environmentOptions: v.optional(PrebuildEnvironmentOptionsSchema),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
      }),
    ),
  putApiV1PrebuildsPoolsPoolIdInstances: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Prebuilds/pools/{poolId}/instances',
      tags: ['Prebuilds'],
      successStatus: 201,
    })
    .input(
      v.object({
        poolId: v.string(),
        environmentOptions: v.optional(PrebuildEnvironmentOptionsSchema),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
      }),
    ),
  getApiV1PrebuildsTemplateEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Prebuilds/template/{environmentId}',
      tags: ['Prebuilds'],
      successDescription: 'Success',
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
    .output(PrebuildTemplateInfoResultSchema),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus: oc
    .route({
      method: 'GET',
      path: '/api/v1/Prebuilds/templates/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/skus',
      tags: ['Prebuilds'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        repoId: v.string(),
        branchName: v.string(),
        prebuildHash: v.string(),
        location: v.string(),
        storageType: v.optional(StorageTypeSchema),
      }),
    )
    .output(PrebuildReadinessResultSchema),
  getApiV1Sas: oc
    .route({ method: 'GET', path: '/api/v1/Sas', tags: ['Sas'], successDescription: 'Success' })
    .output(v.array(ScopedSecretResultBodySchema)),
  getApiV1Secrets: oc
    .route({
      method: 'GET',
      path: '/api/v1/Secrets',
      tags: ['Secrets'],
      successDescription: 'Success',
    })
    .input(v.object({ planId: v.optional(v.string()) }))
    .output(v.array(ScopedSecretResultBodySchema)),
  postApiV1Secrets: oc
    .route({
      method: 'POST',
      path: '/api/v1/Secrets',
      tags: ['Secrets'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        planId: v.optional(v.string()),
        filters: v.optional(v.nullable(v.array(SecretFilterBodySchema))),
        notes: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)))),
        scope: v.optional(SecretScopeSchema),
        secretName: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/))),
        ),
        type: v.optional(SecretTypeSchema),
        value: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
        ),
      }),
    )
    .output(ScopedSecretResultBodySchema),
  putApiV1SecretsSecretId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Secrets/{secretId}',
      tags: ['Secrets'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        planId: v.optional(v.string()),
        filters: v.optional(v.nullable(v.array(SecretFilterBodySchema))),
        notes: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)))),
        scope: v.optional(SecretScopeSchema),
        secretName: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/))),
        ),
        value: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
        ),
      }),
    )
    .output(ScopedSecretResultBodySchema),
  deleteApiV1SecretsSecretId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Secrets/{secretId}',
      tags: ['Secrets'],
      successStatus: 204,
    })
    .input(
      v.object({
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        planId: v.optional(v.string()),
        scope: v.optional(SecretScopeSchema),
      }),
    ),
  getApiV1TenantTenantId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TenantInfoResultSchema),
  putApiV1TenantTenantId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteApiV1TenantTenantId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: oc
    .route({
      method: 'POST',
      path: '/api/v1/Tokens/plans/{planName}/deleteAllCodespaces',
      tags: ['Tokens'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        planName: v.string(),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  postApiV1TokensPlansPlanNameReadAllCodespaces: oc
    .route({
      method: 'POST',
      path: '/api/v1/Tokens/plans/{planName}/readAllCodespaces',
      tags: ['Tokens'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        planName: v.string(),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  postApiV1TokensPlansPlanNameWriteCodespaces: oc
    .route({
      method: 'POST',
      path: '/api/v1/Tokens/plans/{planName}/writeCodespaces',
      tags: ['Tokens'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        planName: v.string(),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  postApiV1TokensPlansPlanNameWriteDelegates: oc
    .route({
      method: 'POST',
      path: '/api/v1/Tokens/plans/{planName}/writeDelegates',
      tags: ['Tokens'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        planName: v.string(),
        environmentIds: v.optional(v.nullable(v.array(v.string()))),
        expiration: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        identity: v.optional(DelegateIdentitySchema),
        portNumbers: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        scope: v.optional(v.nullable(v.string())),
      }),
    ),
  putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/deleteAllCodespaces',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/deleteAllEnvironments',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/readAllCodespaces',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/readAllEnvironments',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeCodespaces',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeDelegates',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          environmentIds: v.optional(v.nullable(v.array(v.string()))),
          expiration: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: v.optional(DelegateIdentitySchema),
          portNumbers: v.optional(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
          ),
          scope: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeEnvironments',
        tags: ['Tokens'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  getApiV1TunnelEnvironmentIdPortInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/Tunnel/{environmentId}/portInfo',
      tags: ['Tunnel'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        portNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(TunnelPortInfoResultSchema),
  postApiV1UserSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/UserSubscriptions',
      tags: ['UserSubscriptions'],
      successDescription: 'Success',
    })
    .input(v.object({ email: v.optional(v.string()) })),
  deleteApiV1UserSubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/UserSubscriptions',
      tags: ['UserSubscriptions'],
      successDescription: 'Success',
    })
    .input(v.object({ email: v.optional(v.string()) })),
  getApiV1PoolsDefault: oc
    .route({
      method: 'GET',
      path: '/api/v1/pools/default',
      tags: ['Pools'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        skuName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(PoolStatusResponseBodySchema)),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/SubscriptionLifeCycleNotification',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceType: v.string(),
          properties: v.optional(RPSubscriptionPropertiesSchema),
          registrationDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/resourceReadBegin',
      tags: ['NetworkSettings'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        subscriptionId: v.string(),
        resourceType: v.string(),
        value: v.optional(v.nullable(v.array(NetworkSettingsResourceSchema))),
      }),
    ),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          properties: v.optional(RPSubscriptionPropertiesSchema),
          registrationDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.Codespaces/plans/resourceReadBegin',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        subscriptionId: v.string(),
        value: v.optional(v.nullable(v.array(PlanResourceSchema))),
      }),
    ),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          properties: v.optional(RPSubscriptionPropertiesSchema),
          registrationDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.VSOnline/plans/resourceReadBegin',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        subscriptionId: v.string(),
        value: v.optional(v.nullable(v.array(PlanResourceSchema))),
      }),
    ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/resourceReadBegin',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          value: v.optional(v.nullable(v.array(NetworkSettingsResourceSchema))),
        }),
      ),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    oc
      .route({
        method: 'DELETE',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    oc
      .route({
        method: 'PATCH',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceCreationCompleted',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceCreationValidate',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceDeletionCompleted',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceDeletionValidate',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourcePatchCompleted',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourcePatchValidate',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceReadBegin',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/resourceReadBegin',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          value: v.optional(v.nullable(v.array(PlanResourceSchema))),
        }),
      ),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteAllCodespaces',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteAllEnvironments',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readAllCodespaces',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readAllEnvironments',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readDelegates',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationCompleted',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationValidate',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceDeletionValidate',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourcePatchCompleted',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourcePatchValidate',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceReadBegin',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeCodespaces',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeDelegates',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          environmentIds: v.optional(v.nullable(v.array(v.string()))),
          expiration: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: v.optional(DelegateIdentitySchema),
          portNumbers: v.optional(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
          ),
          scope: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeEnvironments',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/resourceReadBegin',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          value: v.optional(v.nullable(v.array(PlanResourceSchema))),
        }),
      ),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteAllCodespaces',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteAllEnvironments',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readAllCodespaces',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readAllEnvironments',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readDelegates',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationCompleted',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationValidate',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceDeletionValidate',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourcePatchCompleted',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourcePatchValidate',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceReadBegin',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeCodespaces',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeDelegates',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          environmentIds: v.optional(v.nullable(v.array(v.string()))),
          expiration: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: v.optional(DelegateIdentitySchema),
          portNumbers: v.optional(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
          ),
          scope: v.optional(v.nullable(v.string())),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeEnvironments',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteDelegates',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates:
    oc
      .route({
        method: 'POST',
        path: '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteDelegates',
        tags: ['Plans'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      ),
  getApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    )
    .output(PoolResultSchema),
  putApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        domainUserCredentials: v.optional(DomainUserCredentialsSchema),
        hotPoolSettings: v.optional(HotPoolSettingsSchema),
        poolGroupName: v.string(),
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
        userGroupName: v.optional(v.nullable(v.string())),
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema),
  deleteApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    ),
  patchApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        domainUserCredentials: v.optional(DomainUserCredentialsSchema),
        hotPoolSettings: v.optional(HotPoolSettingsSchema),
        poolGroupName: v.string(),
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
        userGroupName: v.optional(v.nullable(v.string())),
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema),
  getApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    )
    .output(PoolGroupResultSchema),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
        displayName: v.string(),
        region: AzureLocationSchema,
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
      }),
    ),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    ),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
        displayName: v.string(),
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
      }),
    ),
  getApiV1TenantTenantIdPoolPoolNameVm: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    )
    .output(v.array(VMResultSchema)),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    )
    .output(VMResultSchema),
  putApiV1TenantTenantIdPoolPoolNameVmVmName: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
        user: UserIdentitySchema,
      }),
    )
    .output(VMResultSchema),
  deleteApiV1TenantTenantIdPoolPoolNameVmVmName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: oc
    .route({
      method: 'POST',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: oc
    .route({
      method: 'POST',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    ),
  postApiV2PrebuildsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v2/prebuilds/delete',
      tags: ['PrebuildsV'],
      successDescription: 'Success',
    })
    .input(DeletePrebuildTemplatesBodySchema),
  deleteApiV2PrebuildsRepositoryRepoIdBranchBranchName: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/prebuilds/repository/{repoId}/branch/{branchName}',
      tags: ['PrebuildsV'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        repoId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        branchName: v.string(),
      }),
    ),
  postApiV2PrebuildsTemplates: oc
    .route({
      method: 'POST',
      path: '/api/v2/prebuilds/templates',
      tags: ['PrebuildsV'],
      successStatus: 201,
    })
    .input(CreatePrebuildTemplateBodySchema)
    .output(CreateTemplateResultSchema),
  getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath:
    oc
      .route({
        method: 'GET',
        path: '/api/v2/prebuilds/templates/skus/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/devcontainerpath/{devContainerPath}',
        tags: ['PrebuildsV'],
        successDescription: 'Success',
      })
      .input(
        v.object({
          repoId: v.string(),
          branchName: v.string(),
          prebuildHash: v.string(),
          location: v.string(),
          devContainerPath: v.string(),
          storageType: v.optional(StorageTypeSchema),
          fastPathEnabled: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      )
      .output(PrebuildReadinessResultSchema),
  postApiV2PrebuildsTemplatesUpdatemaxversions: oc
    .route({
      method: 'POST',
      path: '/api/v2/prebuilds/templates/updatemaxversions',
      tags: ['PrebuildsV'],
      successDescription: 'Success',
    })
    .input(UpdatePrebuildTemplateVersionsBodySchema),
  postApiV2PrebuildsTemplatesTemplateIdUpdatestatus: oc
    .route({
      method: 'POST',
      path: '/api/v2/prebuilds/templates/{templateId}/updatestatus',
      tags: ['PrebuildsV'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        isSuccess: v.boolean(),
      }),
    ),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    successDescription: 'Success',
  }),
  getInternalNetmonCorrelation: oc
    .route({
      method: 'GET',
      path: '/internal/Netmon/correlation',
      tags: ['Netmon'],
      successDescription: 'Success',
    })
    .input(v.object({ macAddress: v.optional(v.string()) }))
    .output(v.string()),
  getTunnelauth: oc
    .route({
      method: 'GET',
      path: '/tunnelauth',
      tags: ['Authentication'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        cluster: v.optional(v.string()),
        name: v.optional(v.string()),
        port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pb: v.optional(v.string()),
      }),
    ),
  postTunnelauth: oc
    .route({
      method: 'POST',
      path: '/tunnelauth',
      tags: ['Authentication'],
      successDescription: 'Success',
    })
    .input(
      v.object({
        op: v.optional(v.string()),
        id: v.optional(v.string()),
        cluster: v.optional(v.string()),
        name: v.optional(v.string()),
        port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getWarmup: oc.route({
    method: 'GET',
    path: '/warmup',
    tags: ['Warmup'],
    successDescription: 'Success',
  }),
}
