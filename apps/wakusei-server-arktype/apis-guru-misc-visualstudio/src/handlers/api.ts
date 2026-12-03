import { os } from '@orpc/server'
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
} from '../components'

export const postApiV1AgentTelemetry = os
  .route({
    method: 'POST',
    path: '/api/v1/AgentTelemetry',
    tags: ['AgentTelemetry'],
    successStatus: 204,
  })
  .input(type(TelemetryDataSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AgentTelemetryStandalone = os
  .route({
    method: 'POST',
    path: '/api/v1/AgentTelemetry/standalone',
    tags: ['AgentTelemetry'],
    successStatus: 204,
  })
  .input(type(TelemetryDataSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AgentsFamily = os
  .route({
    method: 'GET',
    path: '/api/v1/Agents/{family}',
    tags: ['Agents'],
    successDescription: 'Success',
  })
  .input(type({ family: type('string') }))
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
    type({
      'name?': type('string'),
      'planId?': type('string'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(CloudEnvironmentResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Environments = os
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
    type({
      environmentId: type('string.uuid'),
      'connect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pfConnect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ environmentId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentId = os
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
    type({
      environmentId: type('string'),
      'payload?': EnvironmentRegistrationCallbackPayloadBodySchema,
      type: type('string'),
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
  .input(type({ environmentId: type('string.uuid') }))
  .output(UnfilteredCloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments/{environmentId}/archive',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string.uuid') }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdExport = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments/{environmentId}/export',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string.uuid') }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentIdFolder = os
  .route({
    method: 'PATCH',
    path: '/api/v1/Environments/{environmentId}/folder',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string'), 'recentFolderPaths?': type('string[] | null') }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdHeartbeattoken = os
  .route({
    method: 'GET',
    path: '/api/v1/Environments/{environmentId}/heartbeattoken',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string') }))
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
    type({
      environmentId: type('string.uuid'),
      'details?': type('string | null'),
      'displayMode?': type('string | null'),
      'message?': type('string | null'),
      'modal?': type('boolean'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EnvironmentsEnvironmentIdPortsPort = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EnvironmentsEnvironmentIdRestore = os
  .route({
    method: 'PATCH',
    path: '/api/v1/Environments/{environmentId}/restore',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EnvironmentsEnvironmentIdSecrets = os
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
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EnvironmentsEnvironmentIdShutdown = os
  .route({
    method: 'POST',
    path: '/api/v1/Environments/{environmentId}/shutdown',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string.uuid') }))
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
    type({
      environmentId: type('string.uuid'),
      'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ environmentId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EnvironmentsEnvironmentIdUpdates = os
  .route({
    method: 'GET',
    path: '/api/v1/Environments/{environmentId}/updates',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string') }))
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
    type({
      environmentId: type('string.uuid'),
      'startTime?': type('string'),
      'endTime?': type('string'),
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
  .input(type({ environmentId: type('string.uuid') }))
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
    type({
      target: type('string'),
      'comment?': type('string | null'),
      'key?': type('string | null'),
      'value?': type('string | null'),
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
  .input(type({ target: type('string'), key: type('string') }))
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsConfigurationTargetKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/GenevaActions/Configuration/{target}/{key}',
    tags: ['Configuration'],
    successDescription: 'Success',
  })
  .input(type({ target: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Environments/{environmentId}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string') }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/GenevaActions/Environments/{environmentId}',
    tags: ['Environments'],
    successStatus: 204,
  })
  .input(type({ environmentId: type('string.uuid'), 'deletionType?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive = os
  .route({
    method: 'PUT',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/archive',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string.uuid') }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob = os
  .route({
    method: 'GET',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string'), targetBlob: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown = os
  .route({
    method: 'PUT',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/shutdown',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string.uuid') }))
  .output(CloudEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs = os
  .route({
    method: 'POST',
    path: '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
    tags: ['Environments'],
    successDescription: 'Success',
  })
  .input(type({ environmentId: type('string') }))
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
  .input(type({ poolCode: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GenevaActionsPoolsTarget = os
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
  .input(type({ resourceId: type('string') }))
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
  .input(type({ location: type('string'), 'planId?': type('string') }))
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
    type({
      poolId: type('string'),
      'environmentOptions?': PrebuildEnvironmentOptionsSchema,
      'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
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
    type({
      poolId: type('string'),
      'environmentOptions?': PrebuildEnvironmentOptionsSchema,
      'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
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
  .input(type({ environmentId: type('string.uuid') }))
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
      type({
        repoId: type('string'),
        branchName: type('string'),
        prebuildHash: type('string'),
        location: type('string'),
        'storageType?': StorageTypeSchema,
      }),
    )
    .output(PrebuildReadinessResultSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Sas = os
  .route({ method: 'GET', path: '/api/v1/Sas', tags: ['Sas'], successDescription: 'Success' })
  .output(type(ScopedSecretResultBodySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Secrets = os
  .route({
    method: 'GET',
    path: '/api/v1/Secrets',
    tags: ['Secrets'],
    successDescription: 'Success',
  })
  .input(type({ 'planId?': type('string') }))
  .output(type(ScopedSecretResultBodySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Secrets = os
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
    type({ secretId: type('string.uuid'), 'planId?': type('string'), 'scope?': SecretScopeSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantId = os
  .route({
    method: 'GET',
    path: '/api/v1/Tenant/{tenantId}',
    tags: ['Tenant'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid') }))
  .output(TenantInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TenantTenantId = os
  .route({
    method: 'PUT',
    path: '/api/v1/Tenant/{tenantId}',
    tags: ['Tenant'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/Tenant/{tenantId}',
    tags: ['Tenant'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensPlansPlanNameDeleteAllCodespaces = os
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
    type({
      planName: type('string'),
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      planName: type('string'),
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        providerNamespace: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        providerNamespace: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        providerNamespace: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        providerNamespace: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        providerNamespace: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        providerNamespace: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .output(TunnelPortInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UserSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/UserSubscriptions',
    tags: ['UserSubscriptions'],
    successDescription: 'Success',
  })
  .input(type({ 'email?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UserSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/UserSubscriptions',
    tags: ['UserSubscriptions'],
    successDescription: 'Success',
  })
  .input(type({ 'email?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PoolsDefault = os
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
  .output(type(PoolStatusResponseBodySchema).array())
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
      type({
        subscriptionId: type('string'),
        resourceType: type('string'),
        'properties?': RPSubscriptionPropertiesSchema,
        'registrationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type('string | null'),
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
      type({
        subscriptionId: type('string'),
        resourceType: type('string'),
        'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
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
      type({
        subscriptionId: type('string'),
        'properties?': RPSubscriptionPropertiesSchema,
        'registrationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type('string | null'),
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
      type({
        subscriptionId: type('string'),
        'value?': type(type(PlanResourceSchema).array()).or('null'),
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
      type({
        subscriptionId: type('string'),
        'properties?': RPSubscriptionPropertiesSchema,
        'registrationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type('string | null'),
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
      type({
        subscriptionId: type('string'),
        'value?': type(type(PlanResourceSchema).array()).or('null'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceType: type('string'),
        'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceType: type('string'),
        resourceName: type('string'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceType: type('string'),
        resourceName: type('string'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceType: type('string'),
        resourceName: type('string'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        'value?': type(type(PlanResourceSchema).array()).or('null'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'identity?': PlanResourceIdentitySchema,
        'properties?': PlanResourcePropertiesSchema,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'identity?': PlanResourceIdentitySchema,
        'properties?': PlanResourcePropertiesSchema,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        'value?': type(type(PlanResourceSchema).array()).or('null'),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'identity?': PlanResourceIdentitySchema,
        'properties?': PlanResourcePropertiesSchema,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'identity?': PlanResourceIdentitySchema,
        'properties?': PlanResourcePropertiesSchema,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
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
      type({
        subscriptionId: type('string'),
        resourceGroup: type('string'),
        resourceName: type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolName = os
  .route({
    method: 'GET',
    path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
    tags: ['Pool'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolName: type('string') }))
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
  .output(PoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TenantTenantIdPoolPoolName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tenant/{tenantId}/Pool/{poolName}',
    tags: ['Pool'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1TenantTenantIdPoolPoolName = os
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
  .output(PoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolGroupPoolGroupName = os
  .route({
    method: 'GET',
    path: '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
    tags: ['PoolGroup'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolGroupName: type('string') }))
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
    type({
      tenantId: type('string.uuid'),
      poolGroupName: type('string'),
      displayName: type('string'),
      region: AzureLocationSchema,
      'tags?': type(type({ '[string]': 'string' })).or('null'),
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
  .input(type({ tenantId: type('string.uuid'), poolGroupName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1TenantTenantIdPoolGroupPoolGroupName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolNameVm = os
  .route({
    method: 'GET',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolName: type('string') }))
  .output(type(VMResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TenantTenantIdPoolPoolNameVmVmName = os
  .route({
    method: 'GET',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }))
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
    type({
      tenantId: type('string.uuid'),
      poolName: type('string'),
      vmName: type('string'),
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
  .input(type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStart = os
  .route({
    method: 'POST',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStop = os
  .route({
    method: 'POST',
    path: '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop',
    tags: ['Vm'],
    successDescription: 'Success',
  })
  .input(type({ tenantId: type('string.uuid'), poolName: type('string'), vmName: type('string') }))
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
  .input(type({ templateId: type('string.uuid'), isSuccess: type('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
