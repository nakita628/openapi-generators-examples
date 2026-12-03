import { os } from '@orpc/server'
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
} from '../components'

export const postApiV1AgentTelemetry = os
  .route({
    method: 'POST',
    path: '/api/v1/AgentTelemetry',
    tags: ['AgentTelemetry'],
    successStatus: 204,
  })
  .input(v.array(TelemetryDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AgentTelemetryStandalone = os
  .route({
    method: 'POST',
    path: '/api/v1/AgentTelemetry/standalone',
    tags: ['AgentTelemetry'],
    successStatus: 204,
  })
  .input(v.array(TelemetryDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AgentsFamily = os
  .route({
    method: 'GET',
    path: '/api/v1/Agents/{family}',
    tags: ['Agents'],
    successDescription: 'Success',
  })
  .input(v.object({ family: v.string() }))
  .output(AgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Environments = os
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
  .output(v.array(CloudEnvironmentResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Environments = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentId = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1EnvironmentsEnvironmentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentId = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdCallback = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdArchive = os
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
  .output(UnfilteredCloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdArchive = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdExport = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentIdFolder = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdHeartbeattoken = os
  .route({
    method: 'GET',
    path: '/api/v1/Environments/{environmentId}/heartbeattoken',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(v.object({ environmentId: v.string() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdNotify = os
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
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EnvironmentsEnvironmentIdPortsPort = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1EnvironmentsEnvironmentIdPortsPort = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentIdRestore = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EnvironmentsEnvironmentIdSecrets = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdShutdown = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdStart = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdState = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdUpdates = os
  .route({
    method: 'GET',
    path: '/api/v1/Environments/{environmentId}/updates',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(v.object({ environmentId: v.string() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsBillingResend = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Billing/resend',
    tags: ['Billing'],
    successDescription: 'Success',
  })
  .input(ReplayBillRequestBodySchema)
  .output(BillSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsBillingEnvironmentId = os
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
  .output(BillSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsBillingEnvironmentIdStateChanges = os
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
  .output(EnvironmentStateChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsBillingEnvironmentIdStateChanges = os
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
  .output(EnvironmentStateChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsConfigurationTarget = os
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
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsConfigurationTargetKey = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
    tags: ['Configuration'],
    successDescription: 'Success',
  })
  .input(v.object({ target: v.string(), key: v.string() }))
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsConfigurationTargetKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
    tags: ['Configuration'],
    successDescription: 'Success',
  })
  .input(v.object({ target: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Environments/{environmentId}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(v.object({ environmentId: v.string() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(v.object({ environmentId: v.string(), targetBlob: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(v.object({ environmentId: v.string() }))
  .output(VmLogsUploadInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPoolsChangeResourceDeletionSetting = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Pools/change-resource-deletion-setting',
    tags: ['Pools'],
    successDescription: 'Success',
  })
  .input(ChangeResourceDeletionRequestBodySchema)
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPoolsPoolCodeRotatePool = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Pools/{poolCode}/rotate-pool',
    tags: ['Pools'],
    successDescription: 'Success',
  })
  .input(v.object({ poolCode: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPoolsTarget = os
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
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings',
    tags: ['Prebuilds'],
    successStatus: 201,
  })
  .input(PoolSettingsBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPrebuildsPoolsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Prebuilds/pools/delete',
    tags: ['Prebuilds'],
    successStatus: 201,
  })
  .input(PoolSettingsBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    tags: ['Privacy'],
    successDescription: 'Success',
  })
  .input(RefreshProfileTelemetryPropertiesRequestSchema)
  .output(RefreshProfileTelemetryPropertiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsResourcesResourceIdUnderInvestigation = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Resources/{resourceId}/under-investigation',
    tags: ['Resources'],
    successDescription: 'Success',
  })
  .input(v.object({ resourceId: v.string() }))
  .output(UnderInvestigationResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsVnetPoolDefinitions = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/VnetPoolDefinitions',
    tags: ['VnetPoolDefinitions'],
    successDescription: 'Success',
  })
  .input(PoolDefinitionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsVnetPoolDefinitions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/GenevaActions/VnetPoolDefinitions',
    tags: ['VnetPoolDefinitions'],
    successDescription: 'Success',
  })
  .input(PoolDefinitionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1HeartBeat = os
  .route({ method: 'POST', path: '/api/v1/HeartBeat', tags: ['HeartBeat'], successStatus: 204 })
  .input(HeartBeatBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Locations = os
  .route({
    method: 'GET',
    path: '/api/v1/Locations',
    tags: ['Locations'],
    successDescription: 'Success',
  })
  .output(LocationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocationsLocation = os
  .route({
    method: 'GET',
    path: '/api/v1/Locations/{location}',
    tags: ['Locations'],
    successDescription: 'Success',
  })
  .input(v.object({ location: v.string(), planId: v.optional(v.string()) }))
  .output(LocationInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PrebuildsPoolsPoolIdInstances = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PrebuildsPoolsPoolIdInstances = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PrebuildsTemplateEnvironmentId = os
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
  .output(PrebuildTemplateInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus =
  os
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
    .output(PrebuildReadinessResultSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Sas = os
  .route({ method: 'GET', path: '/api/v1/Sas', tags: ['Sas'], successDescription: 'Success' })
  .output(v.array(ScopedSecretResultBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Secrets = os
  .route({
    method: 'GET',
    path: '/api/v1/Secrets',
    tags: ['Secrets'],
    successDescription: 'Success',
  })
  .input(v.object({ planId: v.optional(v.string()) }))
  .output(v.array(ScopedSecretResultBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Secrets = os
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
      value: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)))),
    }),
  )
  .output(ScopedSecretResultBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SecretsSecretId = os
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
      value: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)))),
    }),
  )
  .output(ScopedSecretResultBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SecretsSecretId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantId = os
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
  .output(TenantInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TenantTenantId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensPlansPlanNameDeleteAllCodespaces = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensPlansPlanNameReadAllCodespaces = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensPlansPlanNameWriteCodespaces = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensPlansPlanNameWriteDelegates = os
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
      ),
      scope: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TunnelEnvironmentIdPortInfo = os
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
  .output(TunnelPortInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UserSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/UserSubscriptions',
    tags: ['UserSubscriptions'],
    successDescription: 'Success',
  })
  .input(v.object({ email: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UserSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/UserSubscriptions',
    tags: ['UserSubscriptions'],
    successDescription: 'Success',
  })
  .input(v.object({ email: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PoolsDefault = os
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
  .output(v.array(PoolStatusResponseBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readDelegates',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationCompleted',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceDeletionValidate',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readDelegates',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationCompleted',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceDeletionValidate',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteDelegates',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates =
  os
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteDelegates',
      tags: ['Plans'],
      successDescription: 'Success',
    })
    .input(
      v.object({ subscriptionId: v.string(), resourceGroup: v.string(), resourceName: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolName = os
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
  .output(PoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TenantTenantIdPoolPoolName = os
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
  .output(PoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantIdPoolPoolName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1TenantTenantIdPoolPoolName = os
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
  .output(PoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolGroupPoolGroupName = os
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
  .output(PoolGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TenantTenantIdPoolGroupPoolGroupName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantIdPoolGroupPoolGroupName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1TenantTenantIdPoolGroupPoolGroupName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolNameVm = os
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
  .output(v.array(VMResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolNameVmVmName = os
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
  .output(VMResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TenantTenantIdPoolPoolNameVmVmName = os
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
  .output(VMResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantIdPoolPoolNameVmVmName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStart = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStop = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PrebuildsDelete = os
  .route({
    method: 'POST',
    path: '/api/v2/prebuilds/delete',
    tags: ['PrebuildsV'],
    successDescription: 'Success',
  })
  .input(DeletePrebuildTemplatesBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PrebuildsRepositoryRepoIdBranchBranchName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PrebuildsTemplates = os
  .route({
    method: 'POST',
    path: '/api/v2/prebuilds/templates',
    tags: ['PrebuildsV'],
    successStatus: 201,
  })
  .input(CreatePrebuildTemplateBodySchema)
  .output(CreateTemplateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath =
  os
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
    .output(PrebuildReadinessResultSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PrebuildsTemplatesUpdatemaxversions = os
  .route({
    method: 'POST',
    path: '/api/v2/prebuilds/templates/updatemaxversions',
    tags: ['PrebuildsV'],
    successDescription: 'Success',
  })
  .input(UpdatePrebuildTemplateVersionsBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PrebuildsTemplatesTemplateIdUpdatestatus = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
