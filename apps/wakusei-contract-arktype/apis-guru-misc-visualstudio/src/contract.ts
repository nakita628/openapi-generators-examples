import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type(TelemetryDataSchema).array()),
  postApiV1AgentTelemetryStandalone: oc
    .route({
      method: 'POST',
      path: '/api/v1/AgentTelemetry/standalone',
      tags: ['AgentTelemetry'],
      successStatus: 204,
    })
    .input(type(TelemetryDataSchema).array()),
  getApiV1AgentsFamily: oc
    .route({
      method: 'GET',
      path: '/api/v1/Agents/{family}',
      tags: ['Agents'],
      successDescription: 'Success',
    })
    .input(type({ family: type('string') }))
    .output(AgentResponseSchema),
  getApiV1Environments: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      type({
        'name?': type('string'),
        'planId?': type('string'),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(CloudEnvironmentResultSchema).array()),
  postApiV1Environments: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments',
      tags: ['Environments'],
      successStatus: 201,
    })
    .input(
      type({
        'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'analyticsTrackingId?': type('string | null'),
        'autoShutdownDelayMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'billableOwner?': BillableOwnerBodySchema,
        'connection?': ConnectionInfoBodySchema,
        'containerImage?': type('string | null'),
        'createAsPrebuild?': type('boolean'),
        'devContainerJson?': type('string | null'),
        'devContainerPath?': type('string | null'),
        'experimentalFeatures?': ExperimentalFeaturesBodySchema,
        'features?': type(type({ '[string]': 'string | null' })).or('null'),
        friendlyName: type('string'),
        'gitHubApiUrl?': type('string | null'),
        'gitHubAppUrl?': type('string | null'),
        'gitHubPfsAuthEndpoint?': type('string | null'),
        'githubEnvironmentEndpoint?': type('string | null'),
        'hasDevcontainerJson?': type('boolean'),
        'identity?': IdentityBodySchema,
        'label?': type('string | null'),
        'location?': type('string | null'),
        'netmonCorrelationData?': NetmonCorrelationDataBodySchema,
        'personalization?': PersonalizationInfoBodySchema,
        'planId?': type('string | null'),
        'platform?': type('string | null'),
        'runtimeConstraints?': RuntimeConstraintsBodySchema,
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
        'seed?': SeedInfoBodySchema,
        'skuName?': type('string | null'),
        'testAccount?': type('boolean'),
        type: type('string'),
        'userTier?': type('string | null'),
        'workingDirectory?': type('string | null'),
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
      type({
        environmentId: type('string.uuid'),
        'connect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pfConnect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ environmentId: type('string.uuid') })),
  patchApiV1EnvironmentsEnvironmentId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/Environments/{environmentId}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string'),
        'autoShutdownDelayMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'failoverDetails?': FailoverDetailsSchema,
        'friendlyName?': type('string | null'),
        'planAccessToken?': type('string | null'),
        'planId?': type('string | null'),
        'skuName?': type('string | null'),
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
      type({
        environmentId: type('string'),
        'payload?': EnvironmentRegistrationCallbackPayloadBodySchema,
        type: type('string'),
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
    .input(type({ environmentId: type('string.uuid') }))
    .output(UnfilteredCloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string.uuid') }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdExport: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/export',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string.uuid') }))
    .output(CloudEnvironmentResultSchema),
  patchApiV1EnvironmentsEnvironmentIdFolder: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/Environments/{environmentId}/folder',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string'), 'recentFolderPaths?': type('string[] | null') }))
    .output(CloudEnvironmentResultSchema),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/heartbeattoken',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string') }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdNotify: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/notify',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string.uuid'),
        'details?': type('string | null'),
        'displayMode?': type('string | null'),
        'message?': type('string | null'),
        'modal?': type('boolean'),
      }),
    )
    .output(type('string')),
  putApiV1EnvironmentsEnvironmentIdPortsPort: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Environments/{environmentId}/ports/{port}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string'),
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
          ),
        'privacy?': PrivacyEnumSchema,
        'tunnelType?': TunnelTypeSchema,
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
      type({
        environmentId: type('string'),
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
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
    .input(type({ environmentId: type('string.uuid') })),
  putApiV1EnvironmentsEnvironmentIdSecrets: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Environments/{environmentId}/secrets',
      tags: ['Environments'],
      successStatus: 204,
    })
    .input(
      type({
        environmentId: type('string.uuid'),
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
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
    .input(type({ environmentId: type('string.uuid') }))
    .output(CloudEnvironmentResultSchema),
  postApiV1EnvironmentsEnvironmentIdStart: oc
    .route({
      method: 'POST',
      path: '/api/v1/Environments/{environmentId}/start',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string.uuid'),
        'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ environmentId: type('string.uuid') })),
  getApiV1EnvironmentsEnvironmentIdUpdates: oc
    .route({
      method: 'GET',
      path: '/api/v1/Environments/{environmentId}/updates',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string') }))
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
      type({
        environmentId: type('string.uuid'),
        'startTime?': type('string'),
        'endTime?': type('string'),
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
    .input(type({ environmentId: type('string.uuid') }))
    .output(EnvironmentStateChangeSchema),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Billing/{environmentId}/state-changes',
      tags: ['Billing'],
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string.uuid'),
        'newValue?': CloudEnvironmentStateSchema,
        'oldValue?': CloudEnvironmentStateSchema,
        'time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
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
      type({
        target: type('string'),
        'comment?': type('string | null'),
        'key?': type('string | null'),
        'value?': type('string | null'),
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
    .input(type({ target: type('string'), key: type('string') }))
    .output(SystemConfigurationResponseSchema),
  deleteApiV1GenevaActionsConfigurationTargetKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
      tags: ['Configuration'],
      successDescription: 'Success',
    })
    .input(type({ target: type('string'), key: type('string') })),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Environments/{environmentId}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string') }))
    .output(CloudEnvironmentResultSchema),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/GenevaActions/Environments/{environmentId}',
      tags: ['Environments'],
      successStatus: 204,
    })
    .input(type({ environmentId: type('string.uuid'), 'deletionType?': type('string') })),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: oc
    .route({
      method: 'PUT',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/archive',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string.uuid') }))
    .output(CloudEnvironmentResultSchema),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: oc
    .route({
      method: 'GET',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string'), targetBlob: type('string') }))
    .output(type('string')),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: oc
    .route({
      method: 'PUT',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/shutdown',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string.uuid') }))
    .output(CloudEnvironmentResultSchema),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
      tags: ['Environments'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string') }))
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
    .input(type({ poolCode: type('string') })),
  postApiV1GenevaActionsPoolsTarget: oc
    .route({
      method: 'POST',
      path: '/api/v1/GenevaActions/Pools/{target}',
      tags: ['Pools'],
      successDescription: 'Success',
    })
    .input(
      type({
        target: type('string'),
        'comment?': type('string | null'),
        'maxTargetCount?': type('string | null'),
        'minTargetCount?': type('string | null'),
        'poolCode?': type('string | null'),
        'poolType?': type('string | null'),
        'region?': type('string | null'),
        'targetCount?': type('string | null'),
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
    .input(type({ resourceId: type('string') }))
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
    .input(type({ location: type('string'), 'planId?': type('string') }))
    .output(LocationInfoResultSchema),
  postApiV1PrebuildsPoolsPoolIdInstances: oc
    .route({
      method: 'POST',
      path: '/api/v1/Prebuilds/pools/{poolId}/instances',
      tags: ['Prebuilds'],
      successStatus: 201,
    })
    .input(
      type({
        poolId: type('string'),
        'environmentOptions?': PrebuildEnvironmentOptionsSchema,
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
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
      type({
        poolId: type('string'),
        'environmentOptions?': PrebuildEnvironmentOptionsSchema,
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
      }),
    ),
  getApiV1PrebuildsTemplateEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Prebuilds/template/{environmentId}',
      tags: ['Prebuilds'],
      successDescription: 'Success',
    })
    .input(type({ environmentId: type('string.uuid') }))
    .output(PrebuildTemplateInfoResultSchema),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus: oc
    .route({
      method: 'GET',
      path: '/api/v1/Prebuilds/templates/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/skus',
      tags: ['Prebuilds'],
      successDescription: 'Success',
    })
    .input(
      type({
        repoId: type('string'),
        branchName: type('string'),
        prebuildHash: type('string'),
        location: type('string'),
        'storageType?': StorageTypeSchema,
      }),
    )
    .output(PrebuildReadinessResultSchema),
  getApiV1Sas: oc
    .route({ method: 'GET', path: '/api/v1/Sas', tags: ['Sas'], successDescription: 'Success' })
    .output(type(ScopedSecretResultBodySchema).array()),
  getApiV1Secrets: oc
    .route({
      method: 'GET',
      path: '/api/v1/Secrets',
      tags: ['Secrets'],
      successDescription: 'Success',
    })
    .input(type({ 'planId?': type('string') }))
    .output(type(ScopedSecretResultBodySchema).array()),
  postApiV1Secrets: oc
    .route({
      method: 'POST',
      path: '/api/v1/Secrets',
      tags: ['Secrets'],
      successDescription: 'Success',
    })
    .input(
      type({
        'planId?': type('string'),
        'filters?': type(type(SecretFilterBodySchema).array()).or('null'),
        'notes?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        ).or('null'),
        'scope?': SecretScopeSchema,
        'secretName?': type(type('string').and(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)).or(
          'null',
        ),
        'type?': SecretTypeSchema,
        'value?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
        ).or('null'),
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
      type({
        secretId: type('string.uuid'),
        'planId?': type('string'),
        'filters?': type(type(SecretFilterBodySchema).array()).or('null'),
        'notes?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        ).or('null'),
        'scope?': SecretScopeSchema,
        'secretName?': type(type('string').and(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)).or(
          'null',
        ),
        'value?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
        ).or('null'),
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
      type({
        secretId: type('string.uuid'),
        'planId?': type('string'),
        'scope?': SecretScopeSchema,
      }),
    ),
  getApiV1TenantTenantId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(type({ tenantId: type('string.uuid') }))
    .output(TenantInfoResultSchema),
  putApiV1TenantTenantId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(type({ tenantId: type('string.uuid') })),
  deleteApiV1TenantTenantId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/Tenant/{tenantId}',
      tags: ['Tenant'],
      successDescription: 'Success',
    })
    .input(type({ tenantId: type('string.uuid') })),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: oc
    .route({
      method: 'POST',
      path: '/api/v1/Tokens/plans/{planName}/deleteAllCodespaces',
      tags: ['Tokens'],
      successDescription: 'Success',
    })
    .input(
      type({
        planName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        planName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        planName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        planName: type('string'),
        'environmentIds?': type('string[] | null'),
        'expiration?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'identity?': DelegateIdentitySchema,
        'portNumbers?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'scope?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'environmentIds?': type('string[] | null'),
          'expiration?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'identity?': DelegateIdentitySchema,
          'portNumbers?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
          ).or('null'),
          'scope?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          providerNamespace: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        environmentId: type('string.uuid'),
        'portNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ 'email?': type('string') })),
  deleteApiV1UserSubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/UserSubscriptions',
      tags: ['UserSubscriptions'],
      successDescription: 'Success',
    })
    .input(type({ 'email?': type('string') })),
  getApiV1PoolsDefault: oc
    .route({
      method: 'GET',
      path: '/api/v1/pools/default',
      tags: ['Pools'],
      successDescription: 'Success',
    })
    .input(
      type({
        'skuName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type(PoolStatusResponseBodySchema).array()),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    oc
      .route({
        method: 'PUT',
        path: '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/SubscriptionLifeCycleNotification',
        tags: ['NetworkSettings'],
        successDescription: 'Success',
      })
      .input(
        type({
          subscriptionId: type('string'),
          resourceType: type('string'),
          'properties?': RPSubscriptionPropertiesSchema,
          'registrationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': type('string | null'),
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
      type({
        subscriptionId: type('string'),
        resourceType: type('string'),
        'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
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
        type({
          subscriptionId: type('string'),
          'properties?': RPSubscriptionPropertiesSchema,
          'registrationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': type('string | null'),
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
      type({
        subscriptionId: type('string'),
        'value?': type(type(PlanResourceSchema).array()).or('null'),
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
        type({
          subscriptionId: type('string'),
          'properties?': RPSubscriptionPropertiesSchema,
          'registrationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': type('string | null'),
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
      type({
        subscriptionId: type('string'),
        'value?': type(type(PlanResourceSchema).array()).or('null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceType: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          'value?': type(type(PlanResourceSchema).array()).or('null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'environmentIds?': type('string[] | null'),
          'expiration?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'identity?': DelegateIdentitySchema,
          'portNumbers?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
          ).or('null'),
          'scope?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          'value?': type(type(PlanResourceSchema).array()).or('null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'id?': type('string | null'),
          'identity?': PlanResourceIdentitySchema,
          'location?': type('string | null'),
          'name?': type('string | null'),
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': type('string | null'),
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'environmentIds?': type('string[] | null'),
          'expiration?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'identity?': DelegateIdentitySchema,
          'portNumbers?': type(
            type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
          ).or('null'),
          'scope?': type('string | null'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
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
        type({
          subscriptionId: type('string'),
          resourceGroup: type('string'),
          resourceName: type('string'),
        }),
      ),
  getApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(type({ tenantId: type('string.uuid'), poolName: type('string') }))
    .output(PoolResultSchema),
  putApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(
      type({
        tenantId: type('string.uuid'),
        poolName: type('string'),
        'domainUserCredentials?': DomainUserCredentialsSchema,
        'hotPoolSettings?': HotPoolSettingsSchema,
        poolGroupName: type('string'),
        'tags?': type(type({ '[string]': 'string' })).or('null'),
        'userGroupName?': type('string | null'),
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
    .input(type({ tenantId: type('string.uuid'), poolName: type('string') })),
  patchApiV1TenantTenantIdPoolPoolName: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
      tags: ['Pool'],
      successDescription: 'Success',
    })
    .input(
      type({
        tenantId: type('string.uuid'),
        poolName: type('string'),
        'domainUserCredentials?': DomainUserCredentialsSchema,
        'hotPoolSettings?': HotPoolSettingsSchema,
        poolGroupName: type('string'),
        'tags?': type(type({ '[string]': 'string' })).or('null'),
        'userGroupName?': type('string | null'),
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
    .input(type({ tenantId: type('string.uuid'), poolGroupName: type('string') }))
    .output(PoolGroupResultSchema),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(
      type({
        tenantId: type('string.uuid'),
        poolGroupName: type('string'),
        displayName: type('string'),
        region: AzureLocationSchema,
        'tags?': type(type({ '[string]': 'string' })).or('null'),
      }),
    ),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(type({ tenantId: type('string.uuid'), poolGroupName: type('string') })),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
      tags: ['PoolGroup'],
      successDescription: 'Success',
    })
    .input(
      type({
        tenantId: type('string.uuid'),
        poolGroupName: type('string'),
        displayName: type('string'),
        'tags?': type(type({ '[string]': 'string' })).or('null'),
      }),
    ),
  getApiV1TenantTenantIdPoolPoolNameVm: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(type({ tenantId: type('string.uuid'), poolName: type('string') }))
    .output(type(VMResultSchema).array()),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: oc
    .route({
      method: 'GET',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }),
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
      type({
        tenantId: type('string.uuid'),
        poolName: type('string'),
        vmName: type('string'),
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
      type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }),
    ),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: oc
    .route({
      method: 'POST',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }),
    ),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: oc
    .route({
      method: 'POST',
      path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop',
      tags: ['Vm'],
      successDescription: 'Success',
    })
    .input(
      type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }),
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
      type({
        repoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        branchName: type('string'),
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
        type({
          repoId: type('string'),
          branchName: type('string'),
          prebuildHash: type('string'),
          location: type('string'),
          devContainerPath: type('string'),
          'storageType?': StorageTypeSchema,
          'fastPathEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ templateId: type('string.uuid'), isSuccess: type('boolean') })),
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
    .input(type({ 'macAddress?': type('string') }))
    .output(type('string')),
  getTunnelauth: oc
    .route({
      method: 'GET',
      path: '/tunnelauth',
      tags: ['Authentication'],
      successDescription: 'Success',
    })
    .input(
      type({
        'id?': type('string'),
        'cluster?': type('string'),
        'name?': type('string'),
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pb?': type('string'),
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
      type({
        'op?': type('string'),
        'id?': type('string'),
        'cluster?': type('string'),
        'name?': type('string'),
        'port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getWarmup: oc.route({
    method: 'GET',
    path: '/warmup',
    tags: ['Warmup'],
    successDescription: 'Success',
  }),
}
