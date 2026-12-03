import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.array(TelemetryDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AgentTelemetryStandalone = os
  .route({
    method: 'POST',
    path: '/api/v1/AgentTelemetry/standalone',
    tags: ['AgentTelemetry'],
    successStatus: 204,
  })
  .input(z.array(TelemetryDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AgentsFamily = os
  .route({
    method: 'GET',
    path: '/api/v1/Agents/{family}',
    tags: ['Agents'],
    successDescription: 'Success',
  })
  .input(z.object({ family: z.string() }))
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
    z.object({
      name: z.string().exactOptional(),
      planId: z.string().exactOptional(),
      deleted: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(CloudEnvironmentResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Environments = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments',
    tags: ['Environments'],
    successStatus: 201,
  })
  .input(
    z.object({
      access: z.stringbool().exactOptional(),
      analyticsTrackingId: z.string().nullable().exactOptional(),
      autoShutdownDelayMinutes: z.int32().exactOptional(),
      billableOwner: BillableOwnerBodySchema.exactOptional(),
      connection: ConnectionInfoBodySchema.exactOptional(),
      containerImage: z.string().nullable().exactOptional(),
      createAsPrebuild: z.boolean().exactOptional(),
      devContainerJson: z.string().nullable().exactOptional(),
      devContainerPath: z.string().nullable().exactOptional(),
      experimentalFeatures: ExperimentalFeaturesBodySchema.exactOptional(),
      features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
      friendlyName: z.string(),
      gitHubApiUrl: z.string().nullable().exactOptional(),
      gitHubAppUrl: z.string().nullable().exactOptional(),
      gitHubPfsAuthEndpoint: z.string().nullable().exactOptional(),
      githubEnvironmentEndpoint: z.string().nullable().exactOptional(),
      hasDevcontainerJson: z.boolean().exactOptional(),
      identity: IdentityBodySchema.exactOptional(),
      label: z.string().nullable().exactOptional(),
      location: z.string().nullable().meta({ deprecated: true }).exactOptional(),
      netmonCorrelationData: NetmonCorrelationDataBodySchema.exactOptional(),
      personalization: PersonalizationInfoBodySchema.exactOptional(),
      planId: z.string().nullable().exactOptional(),
      platform: z.string().nullable().meta({ deprecated: true }).exactOptional(),
      runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
      secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
      seed: SeedInfoBodySchema.exactOptional(),
      skuName: z.string().nullable().exactOptional(),
      testAccount: z.boolean().exactOptional(),
      type: z.string(),
      userTier: z.string().nullable().exactOptional(),
      workingDirectory: z.string().nullable().exactOptional(),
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
    z.object({
      environmentId: z.uuid(),
      connect: z.stringbool().exactOptional(),
      pfConnect: z.stringbool().exactOptional(),
      deleted: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ environmentId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/Environments/{environmentId}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      environmentId: z.string(),
      autoShutdownDelayMinutes: z.int32().nullable().exactOptional(),
      failoverDetails: FailoverDetailsSchema.exactOptional(),
      friendlyName: z.string().nullable().exactOptional(),
      planAccessToken: z.string().nullable().exactOptional(),
      planId: z.string().nullable().exactOptional(),
      skuName: z.string().nullable().exactOptional(),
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
    z.object({
      environmentId: z.string(),
      payload: EnvironmentRegistrationCallbackPayloadBodySchema.exactOptional(),
      type: z.string(),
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
  .input(z.object({ environmentId: z.uuid() }))
  .output(UnfilteredCloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments/{environmentId}/archive',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.uuid() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdExport = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments/{environmentId}/export',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.uuid() }))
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
    z.object({
      environmentId: z.string(),
      recentFolderPaths: z.array(z.string()).nullable().exactOptional(),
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
  .input(z.object({ environmentId: z.string() }))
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
    z.object({
      environmentId: z.uuid(),
      details: z.string().nullable().exactOptional(),
      displayMode: z.string().nullable().exactOptional(),
      message: z.string().nullable().exactOptional(),
      modal: z.boolean().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EnvironmentsEnvironmentIdPortsPort = os
  .route({
    method: 'PUT',
    path: '/api/v1/Environments/{environmentId}/ports/{port}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      environmentId: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(65535),
      ),
      privacy: PrivacyEnumSchema.exactOptional(),
      tunnelType: TunnelTypeSchema.exactOptional(),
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
    z.object({
      environmentId: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(65535),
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
  .input(z.object({ environmentId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EnvironmentsEnvironmentIdSecrets = os
  .route({
    method: 'PUT',
    path: '/api/v1/Environments/{environmentId}/secrets',
    tags: ['Environments'],
    successStatus: 204,
  })
  .input(
    z.object({
      environmentId: z.uuid(),
      secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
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
  .input(z.object({ environmentId: z.uuid() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdStart = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments/{environmentId}/start',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.uuid(), access: z.stringbool().exactOptional() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdState = os
  .route({
    method: 'GET',
    path: '/api/v1/Environments/{environmentId}/state',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdUpdates = os
  .route({
    method: 'GET',
    path: '/api/v1/Environments/{environmentId}/updates',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.string() }))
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
    z.object({
      environmentId: z.uuid(),
      startTime: z.string().exactOptional(),
      endTime: z.string().exactOptional(),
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
  .input(z.object({ environmentId: z.uuid() }))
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
    z.object({
      environmentId: z.uuid(),
      newValue: CloudEnvironmentStateSchema.exactOptional(),
      oldValue: CloudEnvironmentStateSchema.exactOptional(),
      time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      target: z.string(),
      comment: z.string().nullable().exactOptional(),
      key: z.string().nullable().exactOptional(),
      value: z.string().nullable().exactOptional(),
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
  .input(z.object({ target: z.string(), key: z.string() }))
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsConfigurationTargetKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
    tags: ['Configuration'],
    successDescription: 'Success',
  })
  .input(z.object({ target: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Environments/{environmentId}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.string() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/GenevaActions/Environments/{environmentId}',
    tags: ['Environments'],
    successStatus: 204,
  })
  .input(z.object({ environmentId: z.uuid(), deletionType: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive = os
  .route({
    method: 'PUT',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/archive',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.uuid() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.string(), targetBlob: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown = os
  .route({
    method: 'PUT',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/shutdown',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.uuid() }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(z.object({ environmentId: z.string() }))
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
  .input(z.object({ poolCode: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPoolsTarget = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Pools/{target}',
    tags: ['Pools'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: z.string(),
      comment: z.string().nullable().exactOptional(),
      maxTargetCount: z.string().nullable().exactOptional(),
      minTargetCount: z.string().nullable().exactOptional(),
      poolCode: z.string().nullable().exactOptional(),
      poolType: z.string().nullable().exactOptional(),
      region: z.string().nullable().exactOptional(),
      targetCount: z.string().nullable().exactOptional(),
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
  .input(z.object({ resourceId: z.string() }))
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
  .input(z.object({ location: z.string(), planId: z.string().exactOptional() }))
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
    z.object({
      poolId: z.string(),
      environmentOptions: PrebuildEnvironmentOptionsSchema.exactOptional(),
      secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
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
    z.object({
      poolId: z.string(),
      environmentOptions: PrebuildEnvironmentOptionsSchema.exactOptional(),
      secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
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
  .input(z.object({ environmentId: z.uuid() }))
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
      z.object({
        repoId: z.string(),
        branchName: z.string(),
        prebuildHash: z.string(),
        location: z.string(),
        storageType: StorageTypeSchema.exactOptional(),
      }),
    )
    .output(PrebuildReadinessResultSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Sas = os
  .route({ method: 'GET', path: '/api/v1/Sas', tags: ['Sas'], successDescription: 'Success' })
  .output(z.array(ScopedSecretResultBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Secrets = os
  .route({
    method: 'GET',
    path: '/api/v1/Secrets',
    tags: ['Secrets'],
    successDescription: 'Success',
  })
  .input(z.object({ planId: z.string().exactOptional() }))
  .output(z.array(ScopedSecretResultBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Secrets = os
  .route({
    method: 'POST',
    path: '/api/v1/Secrets',
    tags: ['Secrets'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      planId: z.string().exactOptional(),
      filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
      notes: z.string().min(0).max(200).nullable().exactOptional(),
      scope: SecretScopeSchema.exactOptional(),
      secretName: z
        .string()
        .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
        .nullable()
        .exactOptional(),
      type: SecretTypeSchema.exactOptional(),
      value: z.string().min(1).max(65536).nullable().exactOptional(),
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
    z.object({
      secretId: z.uuid(),
      planId: z.string().exactOptional(),
      filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
      notes: z.string().min(0).max(200).nullable().exactOptional(),
      scope: SecretScopeSchema.exactOptional(),
      secretName: z
        .string()
        .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
        .nullable()
        .exactOptional(),
      value: z.string().min(1).max(65536).nullable().exactOptional(),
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
    z.object({
      secretId: z.uuid(),
      planId: z.string().exactOptional(),
      scope: SecretScopeSchema.exactOptional(),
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
  .input(z.object({ tenantId: z.uuid() }))
  .output(TenantInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TenantTenantId = os
  .route({
    method: 'PUT',
    path: '/api/v1/Tenant/{tenantId}',
    tags: ['Tenant'],
    successDescription: 'Success',
  })
  .input(z.object({ tenantId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/Tenant/{tenantId}',
    tags: ['Tenant'],
    successDescription: 'Success',
  })
  .input(z.object({ tenantId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensPlansPlanNameDeleteAllCodespaces = os
  .route({
    method: 'POST',
    path: '/api/v1/Tokens/plans/{planName}/deleteAllCodespaces',
    tags: ['Tokens'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      planName: z.string(),
      expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      planName: z.string(),
      expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      planName: z.string(),
      expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      planName: z.string(),
      environmentIds: z.array(z.string()).nullable().exactOptional(),
      expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      identity: DelegateIdentitySchema.exactOptional(),
      portNumbers: z.array(z.int32()).nullable().exactOptional(),
      scope: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        environmentIds: z.array(z.string()).nullable().exactOptional(),
        expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        identity: DelegateIdentitySchema.exactOptional(),
        portNumbers: z.array(z.int32()).nullable().exactOptional(),
        scope: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        providerNamespace: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      environmentId: z.uuid(),
      portNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ email: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UserSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/UserSubscriptions',
    tags: ['UserSubscriptions'],
    successDescription: 'Success',
  })
  .input(z.object({ email: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PoolsDefault = os
  .route({
    method: 'GET',
    path: '/api/v1/pools/default',
    tags: ['Pools'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      skuName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PoolStatusResponseBodySchema))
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
      z.object({
        subscriptionId: z.string(),
        resourceType: z.string(),
        properties: RPSubscriptionPropertiesSchema.exactOptional(),
        registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
        state: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceType: z.string(),
        value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        properties: RPSubscriptionPropertiesSchema.exactOptional(),
        registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
        state: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        properties: RPSubscriptionPropertiesSchema.exactOptional(),
        registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
        state: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceType: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        environmentIds: z.array(z.string()).nullable().exactOptional(),
        expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        identity: DelegateIdentitySchema.exactOptional(),
        portNumbers: z.array(z.int32()).nullable().exactOptional(),
        scope: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        id: z.string().nullable().exactOptional(),
        identity: PlanResourceIdentitySchema.exactOptional(),
        location: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        properties: PlanResourcePropertiesSchema.exactOptional(),
        provisioningState: z.string().nullable().exactOptional(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        environmentIds: z.array(z.string()).nullable().exactOptional(),
        expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        identity: DelegateIdentitySchema.exactOptional(),
        portNumbers: z.array(z.int32()).nullable().exactOptional(),
        scope: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        resourceGroup: z.string(),
        resourceName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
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
      z.object({ subscriptionId: z.string(), resourceGroup: z.string(), resourceName: z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolName = os
  .route({
    method: 'GET',
    path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
    tags: ['Pool'],
    successDescription: 'Success',
  })
  .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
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
    z.object({
      tenantId: z.uuid(),
      poolName: z.string(),
      domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
      hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
      poolGroupName: z.string(),
      tags: z.record(z.string(), z.string()).nullable().exactOptional(),
      userGroupName: z.string().nullable().exactOptional(),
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
  .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1TenantTenantIdPoolPoolName = os
  .route({
    method: 'PATCH',
    path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
    tags: ['Pool'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tenantId: z.uuid(),
      poolName: z.string(),
      domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
      hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
      poolGroupName: z.string(),
      tags: z.record(z.string(), z.string()).nullable().exactOptional(),
      userGroupName: z.string().nullable().exactOptional(),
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
  .input(z.object({ tenantId: z.uuid(), poolGroupName: z.string() }))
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
    z.object({
      tenantId: z.uuid(),
      poolGroupName: z.string(),
      displayName: z.string(),
      region: AzureLocationSchema,
      tags: z.record(z.string(), z.string()).nullable().exactOptional(),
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
  .input(z.object({ tenantId: z.uuid(), poolGroupName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1TenantTenantIdPoolGroupPoolGroupName = os
  .route({
    method: 'PATCH',
    path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
    tags: ['PoolGroup'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tenantId: z.uuid(),
      poolGroupName: z.string(),
      displayName: z.string(),
      tags: z.record(z.string(), z.string()).nullable().exactOptional(),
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
  .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
  .output(z.array(VMResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolNameVmVmName = os
  .route({
    method: 'GET',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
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
    z.object({
      tenantId: z.uuid(),
      poolName: z.string(),
      vmName: z.string(),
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
  .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStart = os
  .route({
    method: 'POST',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStop = os
  .route({
    method: 'POST',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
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
  .input(z.object({ repoId: z.coerce.bigint().pipe(z.int64()), branchName: z.string() }))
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
      z.object({
        repoId: z.string(),
        branchName: z.string(),
        prebuildHash: z.string(),
        location: z.string(),
        devContainerPath: z.string(),
        storageType: StorageTypeSchema.exactOptional(),
        fastPathEnabled: z.stringbool().exactOptional(),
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
  .input(z.object({ templateId: z.uuid(), isSuccess: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
