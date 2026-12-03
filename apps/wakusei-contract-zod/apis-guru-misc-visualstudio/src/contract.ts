import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postApiV1AgentTelemetry: oc
    .route({
      method: 'POST',
      path: '/api/v1/AgentTelemetry',
      tags: ['AgentTelemetry'],
      successStatus: 204,
    })
    .input(z.array(TelemetryDataSchema)),
  postApiV1AgentTelemetryStandalone: oc
    .route({
      method: 'POST',
      path: '/api/v1/AgentTelemetry/standalone',
      tags: ['AgentTelemetry'],
      successStatus: 204,
    })
    .input(z.array(TelemetryDataSchema)),
  getApiV1AgentsFamily: oc
    .route({
      method: 'GET',
      path: '/api/v1/Agents/{family}',
      tags: ['Agents'],
      successDescription: 'Success',
    })
    .input(z.object({ family: z.string() }))
    .output(AgentResponseSchema),
  getApiV1Environments: oc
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
    .output(z.array(CloudEnvironmentResultSchema)),
  postApiV1Environments: oc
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
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentId: oc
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
    .output(CloudEnvironmentResultSchema),
  deleteApiV1EnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Environments/{environmentId}',
      tags: ['Environments'],
      successStatus: 204,
    })
    .input(z.object({ environmentId: z.uuid() })),
  patchApiV1EnvironmentsEnvironmentId: oc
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
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdCallback: oc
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
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(UnfilteredCloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdExport: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/export',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema),
  patchApiV1EnvironmentsEnvironmentIdFolder: oc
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
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/heartbeattoken',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.string() }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdNotify: oc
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
    .output(z.string()),
  putApiV1EnvironmentsEnvironmentIdPortsPort: oc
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
    ),
  deleteApiV1EnvironmentsEnvironmentIdPortsPort: oc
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
    ),
  patchApiV1EnvironmentsEnvironmentIdRestore: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/Environments/{environmentId}/restore',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() })),
  putApiV1EnvironmentsEnvironmentIdSecrets: oc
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
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdShutdown: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/shutdown',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdStart: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/start',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid(), access: z.stringbool().exactOptional() }))
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdState: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/state',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() })),
  getApiV1EnvironmentsEnvironmentIdUpdates: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/updates',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.string() }))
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
      z.object({
        environmentId: z.uuid(),
        startTime: z.string().exactOptional(),
        endTime: z.string().exactOptional(),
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
    .input(z.object({ environmentId: z.uuid() }))
    .output(EnvironmentStateChangeSchema),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: oc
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
    .output(EnvironmentStateChangeSchema),
  postApiV1GenevaActionsConfigurationTarget: oc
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
    .output(SystemConfigurationResponseSchema),
  getApiV1GenevaActionsConfigurationTargetKey: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
      tags: ['Configuration'],
      successDescription: 'Success',
    })
    .input(z.object({ target: z.string(), key: z.string() }))
    .output(SystemConfigurationResponseSchema),
  deleteApiV1GenevaActionsConfigurationTargetKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
      tags: ['Configuration'],
      successDescription: 'Success',
    })
    .input(z.object({ target: z.string(), key: z.string() })),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Environments/{environmentId}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.string() }))
    .output(CloudEnvironmentResultSchema),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/Environments/{environmentId}',
      tags: ['Environments'],
      successStatus: 204,
    })
    .input(z.object({ environmentId: z.uuid(), deletionType: z.string().exactOptional() })),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'PUT',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.string(), targetBlob: z.string() }))
    .output(z.string()),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: oc
    .route({
      method: 'PUT',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/shutdown',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.string() }))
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
    .input(z.object({ poolCode: z.string() })),
  postApiV1GenevaActionsPoolsTarget: oc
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
    .input(z.object({ resourceId: z.string() }))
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
    .input(z.object({ location: z.string(), planId: z.string().exactOptional() }))
    .output(LocationInfoResultSchema),
  postApiV1PrebuildsPoolsPoolIdInstances: oc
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
    ),
  putApiV1PrebuildsPoolsPoolIdInstances: oc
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
    ),
  getApiV1PrebuildsTemplateEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Prebuilds/template/{environmentId}',
      tags: ['Prebuilds'],
      successDescription: 'Success',
    })
    .input(z.object({ environmentId: z.uuid() }))
    .output(PrebuildTemplateInfoResultSchema),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus: oc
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
    .output(PrebuildReadinessResultSchema),
  getApiV1Sas: oc
    .route({ method: 'GET', path: '/api/v1/Sas', tags: ['Sas'], successDescription: 'Success' })
    .output(z.array(ScopedSecretResultBodySchema)),
  getApiV1Secrets: oc
    .route({
      method: 'GET',
      path: '/api/v1/Secrets',
      tags: ['Secrets'],
      successDescription: 'Success',
    })
    .input(z.object({ planId: z.string().exactOptional() }))
    .output(z.array(ScopedSecretResultBodySchema)),
  postApiV1Secrets: oc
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
    .output(ScopedSecretResultBodySchema),
  putApiV1SecretsSecretId: oc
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
    .output(ScopedSecretResultBodySchema),
  deleteApiV1SecretsSecretId: oc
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
    ),
  getApiV1TenantTenantId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid() }))
    .output(TenantInfoResultSchema),
  putApiV1TenantTenantId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid() })),
  deleteApiV1TenantTenantId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid() })),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: oc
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
    ),
  postApiV1TokensPlansPlanNameReadAllCodespaces: oc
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
    ),
  postApiV1TokensPlansPlanNameWriteCodespaces: oc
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
    ),
  postApiV1TokensPlansPlanNameWriteDelegates: oc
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        environmentId: z.uuid(),
        portNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    .input(z.object({ email: z.string().exactOptional() })),
  deleteApiV1UserSubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/UserSubscriptions',
      tags: ['UserSubscriptions'],
      successDescription: 'Success',
    })
    .input(z.object({ email: z.string().exactOptional() })),
  getApiV1PoolsDefault: oc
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
    .output(z.array(PoolStatusResponseBodySchema)),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    oc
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
      ),
  postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin: oc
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
        z.object({
          subscriptionId: z.string(),
          properties: RPSubscriptionPropertiesSchema.exactOptional(),
          registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
          state: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          properties: RPSubscriptionPropertiesSchema.exactOptional(),
          registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
          state: z.string().nullable().exactOptional(),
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
      z.object({
        subscriptionId: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          value: z.array(PlanResourceSchema).nullable().exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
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
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      ),
  getApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
    .output(PoolResultSchema),
  putApiV1TenantTenantIdPoolPoolName: oc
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
    .output(PoolResultSchema),
  deleteApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string() })),
  patchApiV1TenantTenantIdPoolPoolName: oc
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
    .output(PoolResultSchema),
  getApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolGroupName: z.string() }))
    .output(PoolGroupResultSchema),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: oc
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
    ),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolGroupName: z.string() })),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: oc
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
    ),
  getApiV1TenantTenantIdPoolPoolNameVm: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
    .output(z.array(VMResultSchema)),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
    .output(VMResultSchema),
  putApiV1TenantTenantIdPoolPoolNameVmVmName: oc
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
    .output(VMResultSchema),
  deleteApiV1TenantTenantIdPoolPoolNameVmVmName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: oc
    .route({
      method: 'POST',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: oc
    .route({
      method: 'POST',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() })),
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
    .input(z.object({ repoId: z.coerce.bigint().pipe(z.int64()), branchName: z.string() })),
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
    .input(z.object({ templateId: z.uuid(), isSuccess: z.boolean() })),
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
    .input(z.object({ macAddress: z.string().exactOptional() }))
    .output(z.string()),
  getTunnelauth: oc
    .route({
      method: 'GET',
      path: '/tunnelauth',
      tags: ['Authentication'],
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        name: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pb: z.string().exactOptional(),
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
      z.object({
        op: z.string().exactOptional(),
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        name: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getWarmup: oc.route({
    method: 'GET',
    path: '/warmup',
    tags: ['Warmup'],
    successDescription: 'Success',
  }),
}
