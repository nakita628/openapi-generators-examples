import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AIGatewayKeyCreateResponseSchema,
  AIGatewayKeyGetResponseSchema,
  AIGatewayKeyListResponseSchema,
  AIGatewayKeyOwnerListResponseSchema,
  AIGatewayKeyUpdateResponseSchema,
  AIGatewayModelListResponseSchema,
  AIGatewayProjectBudgetGetResponseSchema,
  AIGatewayProjectBudgetSetResponseSchema,
  AIGatewayUsageGetResponseSchema,
  CMKAccessCheckTriggerResponseSchema,
  CMKAccessorsListResponseSchema,
  CMKCreateResponseSchema,
  CMKDeleteResponseSchema,
  CMKGetResponseSchema,
  CMKListResponseSchema,
  CMKServiceAssociationsListResponseSchema,
  CMKUpdateResponseSchema,
  ListProjectCloudsResponseSchema,
  ListProjectServiceTypesResponseSchema,
  ListProjectVpcPeeringConnectionTypesResponseSchema,
  MySQLServiceQueryStatisticsResponseSchema,
  PGServiceAvailableExtensionsResponseSchema,
  PGServiceQueryStatisticsDeprecatedResponseSchema,
  PGServiceQueryStatisticsResponseSchema,
  ProjectAlertsListResponseSchema,
  ProjectCreateRequestBodySchema,
  ProjectCreateResponseSchema,
  ProjectCreditsClaimResponseSchema,
  ProjectCreditsListResponseSchema,
  ProjectDeleteResponseSchema,
  ProjectGenerateSbomDownloadUrlResponseSchema,
  ProjectGetEventLogsResponseSchema,
  ProjectGetResponseSchema,
  ProjectGetServiceLogsResponseSchema,
  ProjectInviteAcceptResponseSchema,
  ProjectInviteDeleteResponseSchema,
  ProjectInviteResponseSchema,
  ProjectInvoiceListResponseSchema,
  ProjectKmsGetCAResponseSchema,
  ProjectListResponseSchema,
  ProjectPrivatelinkAvailabilityListResponseSchema,
  ProjectServicePlanListResponseSchema,
  ProjectServicePlanPriceGetResponseSchema,
  ProjectServicePlanSpecsGetResponseSchema,
  ProjectServiceTagsListResponseSchema,
  ProjectServiceTagsReplaceResponseSchema,
  ProjectServiceTagsUpdateResponseSchema,
  ProjectServiceTypesGetResponseSchema,
  ProjectServiceTypesListResponseSchema,
  ProjectStaticIPAssociateResponseSchema,
  ProjectStaticIPAvailabilityListResponseSchema,
  ProjectStaticIPDissociateResponseSchema,
  ProjectStaticIPPatchResponseSchema,
  ProjectTagsListResponseSchema,
  ProjectTagsReplaceResponseSchema,
  ProjectTagsUpdateResponseSchema,
  ProjectUpdateResponseSchema,
  ProjectUserListResponseSchema,
  ProjectUserRemoveResponseSchema,
  ProjectUserUpdateResponseSchema,
  ServiceAlertsListResponseSchema,
  ServiceBackupToAnotherRegionReportResponseSchema,
  ServiceBackupsGetResponseSchema,
  ServiceCancelQueryResponseSchema,
  ServiceClickHouseCurrentQueriesResponseSchema,
  ServiceClickHouseDatabaseCreateResponseSchema,
  ServiceClickHouseDatabaseDeleteResponseSchema,
  ServiceClickHouseDatabaseListResponseSchema,
  ServiceClickHousePasswordResetResponseSchema,
  ServiceClickHouseQueryResponseSchema,
  ServiceClickHouseQueryStatsResponseSchema,
  ServiceClickHouseRoleDeleteResponseSchema,
  ServiceClickHouseRoleListResponseSchema,
  ServiceClickHouseTieredStorageSummaryResponseSchema,
  ServiceClickHouseUserCreateResponseSchema,
  ServiceClickHouseUserDeleteResponseSchema,
  ServiceClickHouseUserListResponseSchema,
  ServiceCreateResponseSchema,
  ServiceDataHubRotateInternalSecretsResponseSchema,
  ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema,
  ServiceDataHubRotateTokenServiceSecretsResponseSchema,
  ServiceDatabaseCreateResponseSchema,
  ServiceDatabaseDeleteResponseSchema,
  ServiceDatabaseListResponseSchema,
  ServiceDeleteResponseSchema,
  ServiceEnableWritesResponseSchema,
  ServiceFlinkCancelApplicationDeploymentResponseSchema,
  ServiceFlinkCancelJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationResponseSchema,
  ServiceFlinkCreateApplicationVersionResponseSchema,
  ServiceFlinkCreateJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateJarApplicationResponseSchema,
  ServiceFlinkCreateJarApplicationVersionResponseSchema,
  ServiceFlinkDeleteApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteApplicationResponseSchema,
  ServiceFlinkDeleteApplicationVersionResponseSchema,
  ServiceFlinkDeleteJarApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteJarApplicationResponseSchema,
  ServiceFlinkDeleteJarApplicationVersionResponseSchema,
  ServiceFlinkGetApplicationDeploymentResponseSchema,
  ServiceFlinkGetApplicationResponseSchema,
  ServiceFlinkGetApplicationVersionResponseSchema,
  ServiceFlinkGetJarApplicationDeploymentResponseSchema,
  ServiceFlinkGetJarApplicationResponseSchema,
  ServiceFlinkGetJarApplicationVersionResponseSchema,
  ServiceFlinkJobDetailsResponseSchema,
  ServiceFlinkJobsListResponseSchema,
  ServiceFlinkListApplicationDeploymentsResponseSchema,
  ServiceFlinkListApplicationsResponseSchema,
  ServiceFlinkListJarApplicationDeploymentsResponseSchema,
  ServiceFlinkListJarApplicationsResponseSchema,
  ServiceFlinkOverviewResponseSchema,
  ServiceFlinkStopApplicationDeploymentResponseSchema,
  ServiceFlinkStopJarApplicationDeploymentResponseSchema,
  ServiceFlinkUpdateApplicationResponseSchema,
  ServiceFlinkUpdateJarApplicationResponseSchema,
  ServiceFlinkValidateApplicationVersionResponseSchema,
  ServiceGetMigrationStatusResponseSchema,
  ServiceGetResponseSchema,
  ServiceIntegrationCreateResponseSchema,
  ServiceIntegrationDeleteResponseSchema,
  ServiceIntegrationEndpointCreateResponseSchema,
  ServiceIntegrationEndpointDeleteResponseSchema,
  ServiceIntegrationEndpointGetResponseSchema,
  ServiceIntegrationEndpointListResponseSchema,
  ServiceIntegrationEndpointTypesResponseSchema,
  ServiceIntegrationEndpointUpdateResponseSchema,
  ServiceIntegrationGetResponseSchema,
  ServiceIntegrationListResponseSchema,
  ServiceIntegrationTypesResponseSchema,
  ServiceIntegrationUpdateResponseSchema,
  ServiceKafkaAclAddResponseSchema,
  ServiceKafkaAclDeleteResponseSchema,
  ServiceKafkaAclListResponseSchema,
  ServiceKafkaConnectCreateConnectorResponseSchema,
  ServiceKafkaConnectDeleteConnectorResponseSchema,
  ServiceKafkaConnectEditConnectorResponseSchema,
  ServiceKafkaConnectGetAvailableConnectorsResponseSchema,
  ServiceKafkaConnectGetConnectorConfigurationResponseSchema,
  ServiceKafkaConnectGetConnectorStatusResponseSchema,
  ServiceKafkaConnectListResponseSchema,
  ServiceKafkaConnectPauseConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorTaskResponseSchema,
  ServiceKafkaConnectResumeConnectorResponseSchema,
  ServiceKafkaConnectStopConnectorResponseSchema,
  ServiceKafkaConnectValidateCustomPluginClassesResponseSchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema,
  ServiceKafkaNativeAclAddResponseSchema,
  ServiceKafkaNativeAclDeleteResponseSchema,
  ServiceKafkaNativeAclGetResponseSchema,
  ServiceKafkaNativeAclListResponseSchema,
  ServiceKafkaQuotaCreateResponseSchema,
  ServiceKafkaQuotaDeleteResponseSchema,
  ServiceKafkaQuotaDescribeResponseSchema,
  ServiceKafkaQuotaListResponseSchema,
  ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema,
  ServiceKafkaTieredStorageStorageUsageTotalResponseSchema,
  ServiceKafkaTieredStorageSummaryResponseSchema,
  ServiceKafkaTopicCreateResponseSchema,
  ServiceKafkaTopicDeleteResponseSchema,
  ServiceKafkaTopicGetResponseSchema,
  ServiceKafkaTopicListResponseSchema,
  ServiceKafkaTopicMessageListResponseSchema,
  ServiceKafkaTopicMessageProduceResponseSchema,
  ServiceKafkaTopicUpdateResponseSchema,
  ServiceListResponseSchema,
  ServiceMaintenanceStartResponseSchema,
  ServiceMetricsFetchResponseSchema,
  ServiceOpenSearchAclGetResponseSchema,
  ServiceOpenSearchAclSetResponseSchema,
  ServiceOpenSearchAclUpdateResponseSchema,
  ServiceOpenSearchIndexCloseMultipleResponseSchema,
  ServiceOpenSearchIndexCloseResponseSchema,
  ServiceOpenSearchIndexDeleteResponseSchema,
  ServiceOpenSearchIndexListResponseSchema,
  ServiceOpenSearchIndexOpenMultipleResponseSchema,
  ServiceOpenSearchIndexOpenResponseSchema,
  ServiceOpenSearchSecurityGetResponseSchema,
  ServiceOpenSearchSecurityResetResponseSchema,
  ServiceOpenSearchSecuritySetResponseSchema,
  ServiceOpensearchCustomRepoCreateSnapshotResponseSchema,
  ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema,
  ServiceOpensearchCustomRepoListSnapshotsResponseSchema,
  ServiceOpensearchCustomRepoNameVerifyResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema,
  ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema,
  ServiceOpensearchListCustomReposResponseSchema,
  ServiceOpensearchListRestorationsInProgressResponseSchema,
  ServiceOpensearchTieredStorageSummaryResponseSchema,
  ServicePGBouncerCreateResponseSchema,
  ServicePGBouncerDeleteResponseSchema,
  ServicePGBouncerUpdateResponseSchema,
  ServicePrivatelinkAWSConnectionListResponseSchema,
  ServicePrivatelinkAWSCreateResponseSchema,
  ServicePrivatelinkAWSDeleteResponseSchema,
  ServicePrivatelinkAWSGetResponseSchema,
  ServicePrivatelinkAWSUpdateResponseSchema,
  ServicePrivatelinkAzureConnectionApprovalResponseSchema,
  ServicePrivatelinkAzureConnectionListResponseSchema,
  ServicePrivatelinkAzureConnectionUpdateResponseSchema,
  ServicePrivatelinkAzureCreateResponseSchema,
  ServicePrivatelinkAzureDeleteResponseSchema,
  ServicePrivatelinkAzureGetResponseSchema,
  ServicePrivatelinkAzureRefreshResponseSchema,
  ServicePrivatelinkAzureUpdateResponseSchema,
  ServicePrivatelinkGoogleConnectionCreateResponseSchema,
  ServicePrivatelinkGoogleConnectionListResponseSchema,
  ServicePrivatelinkGoogleCreateResponseSchema,
  ServicePrivatelinkGoogleDeleteResponseSchema,
  ServicePrivatelinkGoogleGetResponseSchema,
  ServicePrivatelinkGoogleRefreshResponseSchema,
  ServiceQueryActivityResponseSchema,
  ServiceQueryStatisticsResetResponseSchema,
  ServiceSchemaRegistryAclAddResponseSchema,
  ServiceSchemaRegistryAclDeleteResponseSchema,
  ServiceSchemaRegistryAclListResponseSchema,
  ServiceSchemaRegistryCompatibilityResponseSchema,
  ServiceSchemaRegistryGlobalConfigGetResponseSchema,
  ServiceSchemaRegistryGlobalConfigPutResponseSchema,
  ServiceSchemaRegistrySchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigPutResponseSchema,
  ServiceSchemaRegistrySubjectDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionPostResponseSchema,
  ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionsGetResponseSchema,
  ServiceSchemaRegistrySubjectsResponseSchema,
  ServiceServiceTypeUpdateResponseSchema,
  ServiceTaskCreateResponseSchema,
  ServiceTaskGetResponseSchema,
  ServiceThanosStorageSummaryResponseSchema,
  ServiceUpdateResponseSchema,
  ServiceUserCreateResponseSchema,
  ServiceUserCredentialsModifyResponseSchema,
  ServiceUserCredentialsResetResponseSchema,
  ServiceUserDeleteResponseSchema,
  ServiceUserGetResponseSchema,
  StaticIPCreateResponseSchema,
  StaticIPDeleteResponseSchema,
  StaticIPListResponseSchema,
  VpcCreateResponseSchema,
  VpcDeleteResponseSchema,
  VpcGetResponseSchema,
  VpcListResponseSchema,
  VpcPeeringConnectionCreateResponseSchema,
  VpcPeeringConnectionDeleteResponseSchema,
  VpcPeeringConnectionUpdateResponseSchema,
  VpcPeeringConnectionWithRegionDeleteResponseSchema,
  VpcPeeringConnectionWithResourceGroupDeleteResponseSchema,
  VpcPeeringConnectionsRefreshResponseSchema,
} from '../components'

export const getProjectProjectAiGatewayKeys = os
  .route({
    method: 'GET',
    path: '/project/{project}/ai-gateway/keys',
    tags: ['AIGateway'],
    summary: 'List the AI Gateway keys of a project',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Expired keys are not listed, unless <code>include_expired</code> is set. Revoked keys are not listed, unless <code>include_revoked</code> is set. Keys are listed newest first and one page at a time; follow <code>next</code> until it comes back null to read the whole list. With an owner-type filter, a page may be empty while <code>next</code> is set; keep following that cursor.</p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'include_revoked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 30 & number.integer <= 999'),
      'order_by?': type("'asc' | 'desc'"),
      'owner_user_id?': type('string'),
      'owner_type?': type("'human' | 'application_user'"),
    }),
  )
  .output(AIGatewayKeyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectAiGatewayKeys = os
  .route({
    method: 'POST',
    path: '/project/{project}/ai-gateway/keys',
    tags: ['AIGateway'],
    summary: 'Create an AI Gateway key',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The key value is returned only by this call and cannot be read back later.</p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'budget?': type({}).describe("Caps on the key's spend, unless left as they are"),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Longer description on how the key is used'),
      'expiry_time?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Time the key expires, or null for a key that never expires'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Short human readable identifier for the key'),
      'owner_user_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('User ID of the key owner; defaults to the calling user'),
    }),
  )
  .output(AIGatewayKeyCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectAiGatewayKeysKeyId = os
  .route({
    method: 'GET',
    path: '/project/{project}/ai-gateway/keys/{key_id}',
    tags: ['AIGateway'],
    summary: 'Get the AI Gateway key of a project',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Get key by id.</p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), key_id: type('string') }))
  .output(AIGatewayKeyGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectAiGatewayKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/ai-gateway/keys/{key_id}',
    tags: ['AIGateway'],
    summary: 'Revoke an AI Gateway key',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The key stops working immediately, but its ID stays resolvable so that recorded AI Gateway usage can still be attributed.</p>",
    successStatus: 204,
    successDescription: 'Revoke an AI Gateway key',
  })
  .input(type({ project: type('string'), key_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectProjectAiGatewayKeysKeyId = os
  .route({
    method: 'PATCH',
    path: '/project/{project}/ai-gateway/keys/{key_id}',
    tags: ['AIGateway'],
    summary: 'Update an AI Gateway key',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only the name, description, owner and budget can be changed, and only while the key is usable. A key's expiry time cannot be extended; mint a new key instead. Only project or organization administrators may supply an owner field. Owners require an active account, active organization membership and effective access to this project. Usage attribution can retain the former owner until a cached key verdict expires; the delay depends on the frontend cache configuration. A successful assignment confirms eligibility, while refusals hide its reason.</p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      key_id: type('string'),
      'budget?': type({}).describe("Caps on the key's spend, unless left as they are"),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Longer description on how the key is used'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Short human readable identifier for the key'),
      'owner_user_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('User ID of the new key owner'),
    }),
  )
  .output(AIGatewayKeyUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectAiGatewayKeyOwners = os
  .route({
    method: 'GET',
    path: '/project/{project}/ai-gateway/key-owners',
    tags: ['AIGateway'],
    summary: 'List eligible AI Gateway key owners',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Active organization members with effective project access. Only project and organization administrators may select an owner other than themselves.</p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 30 & number.integer <= 999'),
      'order_by?': type("'asc' | 'desc'"),
    }),
  )
  .output(AIGatewayKeyOwnerListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectAiGatewayModels = os
  .route({
    method: 'GET',
    path: '/project/{project}/ai-gateway/models',
    tags: ['AIGateway'],
    summary: 'List the models the AI Gateway serves',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The catalogue of the AI Gateway management API, relayed as it lists it. Prices are in US dollars per million tokens. A featured model is meant to be shown ahead of the rest.</p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(AIGatewayModelListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectAiGatewayBudget = os
  .route({
    method: 'GET',
    path: '/project/{project}/ai-gateway/budget',
    tags: ['AIGateway'],
    summary: 'Get the AI Gateway budget of a project',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The project's daily and monthly caps, and what it has spent in the current UTC day and month.</p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(AIGatewayProjectBudgetGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectAiGatewayBudget = os
  .route({
    method: 'PUT',
    path: '/project/{project}/ai-gateway/budget',
    tags: ['AIGateway'],
    summary: 'Set the AI Gateway budget of a project',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only an organization admin sets a project's caps, and only once the organization's budgets are set up. A period left out stays as it is. Each period is <code>inherit</code> (uses the default project budget), <code>unlimited</code> (exempts the project from the default), or <code>limit</code> (an exception that a lower default does not reduce, where 0 refuses every request). Both periods inheriting drop the project's own budget.</p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(AIGatewayProjectBudgetSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectAiGatewayUsage = os
  .route({
    method: 'GET',
    path: '/project/{project}/ai-gateway/usage',
    tags: ['AIGateway'],
    summary:
      'Get how many tokens a project has spent on the AI Gateway, per key, minute, hour or day, and model',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>A row with no <code>key_id</code> is the whole project's usage for that time bucket and model, and is reported only when no <code>key_id</code> is asked for. A bucket nothing was spent on is left out rather than reported as zeroes. Both ends of the range must fall on a UTC minute. A bucket that the range cuts holds only the usage inside the range. A range on whole UTC hours at hour or day granularity is read from the hourly totals, which keep the whole history but take up to about 15 minutes to show recent usage. Any other range is read from the requests themselves, which are up to date but kept for 3 months only. The cost is an estimate at the rates the catalogue lists now, not what was charged at the time: the input outside the prompt cache, the tokens read from and written to it, and the output, each at a rate of its own. A model the catalogue no longer lists keeps its usage and is reported with no cost at all. Token totals keep the counts the provider reported. <code>usage_unknown_request_count</code> counts requests missing provider counts, and <code>usage_unknown</code> lists the affected fields with their request counts. Their estimated cost can be incomplete. <code>usage_unchecked_request_count</code> counts records stored before completeness tracking or with unreadable completeness data. Older history is not checked retrospectively.</p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'key_id?': type('string'),
      'starting_time?': type('string'),
      'ending_time?': type('string'),
      'granularity?': type("'minute' | 'hour' | 'day'"),
    }),
  )
  .output(AIGatewayUsageGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectClouds = os
  .route({
    method: 'GET',
    path: '/project/{project}/clouds',
    tags: ['Cloud_platforms'],
    summary: 'List cloud platforms for a project',
    description: '<p>Returns a list of cloud platforms available for a project.</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'sort_by_proximity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListProjectCloudsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectVpcPeeringConnectionTypes = os
  .route({
    method: 'GET',
    path: '/project/{project}/vpc-peering-connection-types',
    tags: ['Project'],
    summary: 'List VPC peering connection types for a project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ListProjectVpcPeeringConnectionTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectAlerts = os
  .route({
    method: 'GET',
    path: '/project/{project}/alerts',
    tags: ['Project'],
    summary: 'List active alerts for a project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectAlertsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProject = os
  .route({
    method: 'GET',
    path: '/project',
    tags: ['Project'],
    summary: 'List projects',
    description:
      '<p>The API endpoint /v1/project is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(ProjectListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProject = os
  .route({
    method: 'POST',
    path: '/project',
    tags: ['Project'],
    summary: 'Create a project',
    description:
      '<p>Setting billing details (billing emails, address, company, VAT ID, currency, extra text, payment card) requires the organization billing permission (organization:billing:write or role:organization:admin). The response omits billing data for callers without it.</p><p>The API endpoint /v1/project is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(ProjectCreateRequestBodySchema)
  .output(ProjectCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProject = os
  .route({
    method: 'GET',
    path: '/project/{project}',
    tags: ['Project'],
    summary: 'Get project details',
    description:
      '<p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProject = os
  .route({
    method: 'PUT',
    path: '/project/{project}',
    tags: ['Project'],
    summary: 'Update project',
    description:
      '<p>Changing billing details (billing emails, address, company, VAT ID, currency, extra text, payment card) requires the organization billing permission (organization:billing:write or role:organization:admin). The response omits billing data for callers without it.</p><p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'account_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Account ID'),
      'add_account_owners_admin_access?': type('boolean').describe(
        '[DEPRECATED] If account_id is set, grant account owner team admin access to this project. This flag is ignored and assumed true.',
      ),
      'address_lines?': type('string[]')
        .and(type('unknown[] <= 3'))
        .describe('[DEPRECATED] Address lines'),
      'billing_address?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'DEPRECATED: use split address fields like company, address_lines, zip_code, city and state instead',
        ),
      'billing_currency?': type(
        "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'NOK' | 'NZD' | 'SEK' | 'SGD' | 'USD'",
      ).describe('[DEPRECATED] Billing currency'),
      'billing_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('[DEPRECATED] List of project billing email addresses'),
      'billing_extra_text?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          '[DEPRECATED] Extra text to be included in all project invoices, e.g. purchase order or cost center number',
        ),
      'billing_group_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('Billing group ID'),
      'card_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('[DEPRECATED] Credit card ID'),
      'city?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('[DEPRECATED] Address city'),
      'cloud?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Target cloud'),
      'company?': type('string')
        .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
        .describe('[DEPRECATED] Name of company'),
      'country_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('[DEPRECATED] Two letter country code for billing country'),
      'project_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Project name'),
      'state?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('[DEPRECATED] Address state'),
      'tags?': type({}).describe('Set of resource tags'),
      'tech_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('List of project tech email addresses'),
      'vat_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('[DEPRECATED] EU VAT Identification Number'),
      'zip_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('[DEPRECATED] Address zip code'),
    }),
  )
  .output(ProjectUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProject = os
  .route({
    method: 'DELETE',
    path: '/project/{project}',
    tags: ['Project'],
    summary: 'Delete project',
    description:
      '<p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectDownloadSbomFileFormatDownloadCookie = os
  .route({
    method: 'GET',
    path: '/project/{project}/download-sbom/{file_format}/{download_cookie}',
    tags: ['Project'],
    summary: 'Download SBOM report',
    successDescription: 'Returns a SBOM report',
  })
  .input(
    type({ project: type('string'), file_format: type('string'), download_cookie: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectGenerateSbomDownloadUrlFileFormat = os
  .route({
    method: 'GET',
    path: '/project/{project}/generate-sbom-download-url/{file_format}',
    tags: ['Project'],
    summary: 'Generate SBOM for project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), file_format: type('string') }))
  .output(ProjectGenerateSbomDownloadUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectEvents = os
  .route({
    method: 'GET',
    path: '/project/{project}/events',
    tags: ['Project'],
    summary: 'Get project event log entries',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectGetEventLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectInvite = os
  .route({
    method: 'POST',
    path: '/project/{project}/invite',
    tags: ['Project'],
    summary: 'Send project membership invitation',
    description:
      '<p>The API endpoint /v1/project/{project}/invite is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-07-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectInviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectInviteInviteVerificationCode = os
  .route({
    method: 'POST',
    path: '/project/{project}/invite/{invite_verification_code}',
    tags: ['Project'],
    summary: 'Confirm project invite',
    description:
      '<p>The API endpoint /v1/project/{project}/invite/{invite_verification_code} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/weblink/{invite_verification_code} instead. It will be removed on 2026-07-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), invite_verification_code: type('string') }))
  .output(ProjectInviteAcceptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectInviteInvitedEmail = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/invite/{invited_email}',
    tags: ['Project'],
    summary: 'Delete an invitation to a project',
    description:
      '<p>The API endpoint /v1/project/{project}/invite/{invited_email} is deprecated and will be removed on 2026-04-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), invited_email: type('string') }))
  .output(ProjectInviteDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectPrivatelinkAvailability = os
  .route({
    method: 'GET',
    path: '/project/{project}/privatelink-availability',
    tags: ['Project'],
    summary: 'List Privatelink cloud availability and prices for a project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectPrivatelinkAvailabilityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceTypesServiceTypePlans = os
  .route({
    method: 'GET',
    path: '/project/{project}/service-types/{service_type}/plans',
    tags: ['Project'],
    summary: 'List service plans',
    description: '<p>Returns a list of the plans available for a service type.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_type: type('string') }))
  .output(ProjectServicePlanListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloud = os
  .route({
    method: 'GET',
    path: '/project/{project}/pricing/service-types/{service_type}/plans/{service_plan}/clouds/{cloud}',
    tags: ['Project'],
    summary: 'Get plan pricing',
    description: '<p>Returns pricing information for a service plan.</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_type: type('string'),
      service_plan: type('string'),
      cloud: type('string'),
    }),
  )
  .output(ProjectServicePlanPriceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceTypesServiceTypePlansServicePlan = os
  .route({
    method: 'GET',
    path: '/project/{project}/service-types/{service_type}/plans/{service_plan}',
    tags: ['Project'],
    summary: 'Get service plan details',
    description:
      '<p>Returns information about a plan for a service type such as the disk storage and backup configuration.</p>',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_type: type('string'), service_plan: type('string') }),
  )
  .output(ProjectServicePlanSpecsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceTypesServiceType = os
  .route({
    method: 'GET',
    path: '/project/{project}/service-types/{service_type}',
    tags: ['Project'],
    summary: 'Get service type details',
    description: '<p>Returns the configuration options for a service type.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_type: type('string') }))
  .output(ProjectServiceTypesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceTypes = os
  .route({
    method: 'GET',
    path: '/project/{project}/service-types',
    tags: ['Project'],
    summary: 'List service types',
    description:
      '<p>Returns a list of all available service types and their configuration options.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectServiceTypesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectTags = os
  .route({
    method: 'GET',
    path: '/project/{project}/tags',
    tags: ['Project'],
    summary: 'List all tags attached to this project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectTagsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectTags = os
  .route({
    method: 'PUT',
    path: '/project/{project}/tags',
    tags: ['Project'],
    summary: 'Replace all project tags with a new set of tags, deleting old ones',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), tags: type({}).describe('Set of resource tags') }))
  .output(ProjectTagsReplaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectProjectTags = os
  .route({
    method: 'PATCH',
    path: '/project/{project}/tags',
    tags: ['Project'],
    summary:
      "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), tags: type({}).describe('Set of resource tags') }))
  .output(ProjectTagsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectUsers = os
  .route({
    method: 'GET',
    path: '/project/{project}/users',
    tags: ['Project'],
    summary:
      'List users with access to the project. May contain same user multiple times if they belong to multiple teams associated to the project',
    description:
      '<p>The API endpoint /v1/project/{project}/users is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectUserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectUserUserEmail = os
  .route({
    method: 'PUT',
    path: '/project/{project}/user/{user_email}',
    tags: ['Project'],
    summary: 'Update a project user',
    description:
      '<p>The API endpoint /v1/project/{project}/user/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), user_email: type('string') }))
  .output(ProjectUserUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectUserUserEmail = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/user/{user_email}',
    tags: ['Project'],
    summary: 'Remove user from the project',
    description:
      '<p>The API endpoint /v1/project/{project}/user/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), user_email: type('string') }))
  .output(ProjectUserRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectVpcs = os
  .route({
    method: 'GET',
    path: '/project/{project}/vpcs',
    tags: ['Project'],
    summary: 'List VPCs for a project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(VpcListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectVpcs = os
  .route({
    method: 'POST',
    path: '/project/{project}/vpcs',
    tags: ['Project'],
    summary: 'Create a VPC in a cloud for the project',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      cloud_name: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Target cloud'),
      network_cidr: type('string')
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
        .describe('IPv4 network range CIDR'),
      peering_connections: type(
        type(
          type({
            'peer_azure_app_id?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
              ),
            'peer_azure_tenant_id?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Azure tenant id in UUID4 form'),
            peer_cloud_account: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              ),
            'peer_region?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
              ),
            'peer_resource_group?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Azure resource group name of the peered VPC'),
            peer_vpc: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              ),
            'user_peer_network_cidrs?': type('string[]')
              .and(type('unknown[] <= 128'))
              .describe('List of private IPv4 ranges to route through the peering connection'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 128'))
        .describe('List of peering connection requests for the VPC'),
    }),
  )
  .output(VpcCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectVpcsProjectVpcId = os
  .route({
    method: 'GET',
    path: '/project/{project}/vpcs/{project_vpc_id}',
    tags: ['Project'],
    summary: 'Get VPC information',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), project_vpc_id: type('string') }))
  .output(VpcGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectVpcsProjectVpcId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/vpcs/{project_vpc_id}',
    tags: ['Project'],
    summary: 'Delete a project VPC',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), project_vpc_id: type('string') }))
  .output(VpcDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectVpcsProjectVpcIdPeeringConnections = os
  .route({
    method: 'POST',
    path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections',
    tags: ['Project'],
    summary: 'Create a peering connection for a project VPC',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      project_vpc_id: type('string'),
      'peer_azure_app_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
        ),
      'peer_azure_tenant_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Azure tenant id in UUID4 form'),
      peer_cloud_account: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
        ),
      'peer_region?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
        ),
      'peer_resource_group?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Azure resource group name of the peered VPC'),
      peer_vpc: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
        ),
      'user_peer_network_cidrs?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('List of private IPv4 ranges to route through the peering connection'),
    }),
  )
  .output(VpcPeeringConnectionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpc =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-vpcs/{peer_vpc}',
      tags: ['Project'],
      summary: 'Delete a peering connection for a project VPC',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        project_vpc_id: type('string'),
        peer_cloud_account: type('string'),
        peer_vpc: type('string'),
      }),
    )
    .output(VpcPeeringConnectionDeleteResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrs = os
  .route({
    method: 'PUT',
    path: '/project/{project}/vpcs/{project_vpc_id}/user-peer-network-cidrs',
    tags: ['Project'],
    summary: 'Update user-defined peer network CIDRs for a project VPC',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      project_vpc_id: type('string'),
      'add?': type(
        type(
          type({
            cidr: type('string')
              .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
              .describe('IPv4 network range CIDR'),
            peer_cloud_account: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              ),
            'peer_resource_group?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Azure resource group name of the peered VPC'),
            peer_vpc: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              ),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 128'))
        .describe('CIDRs to add using a specific peering connection'),
      'delete?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe(
          "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
        ),
    }),
  )
  .output(VpcPeeringConnectionUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegion =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-vpcs/{peer_vpc}/peer-regions/{peer_region}',
      tags: ['Project'],
      summary: 'Delete a peering connection for a project VPC',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        project_vpc_id: type('string'),
        peer_cloud_account: type('string'),
        peer_vpc: type('string'),
        peer_region: type('string'),
      }),
    )
    .output(VpcPeeringConnectionWithRegionDeleteResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpc =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-resource-groups/{peer_resource_group}/peer-vpcs/{peer_vpc}',
      tags: ['Project'],
      summary: 'Delete a peering connection for a project VPC',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        project_vpc_id: type('string'),
        peer_cloud_account: type('string'),
        peer_resource_group: type('string'),
        peer_vpc: type('string'),
      }),
    )
    .output(VpcPeeringConnectionWithResourceGroupDeleteResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefresh = os
  .route({
    method: 'POST',
    path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/refresh',
    tags: ['Project'],
    summary: 'Check if the state of peering connections in the cloud has changed',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Triggers an asynchronous refresh of the peering connection states for a project VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the project VPC using <code>GET /project/{project}/vpcs/{project_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), project_vpc_id: type('string') }))
  .output(VpcPeeringConnectionsRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectCredits = os
  .route({
    method: 'GET',
    path: '/project/{project}/credits',
    tags: ['Project_Billing'],
    summary: 'List credits available to the project',
    description:
      '<p>List all credits available to the project. Credits are assigned at the billing group.</p><p>The API endpoint /v1/project/{project}/credits is deprecated. Use https://api.aiven.io/v1/billing-group/{billing_group_id}/credits instead. It will be removed on 2026-08-15.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectCreditsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectCredits = os
  .route({
    method: 'POST',
    path: '/project/{project}/credits',
    tags: ['Project_Billing'],
    summary: 'Claim a credit code',
    description:
      '<p>The API endpoint /v1/project/{project}/credits is deprecated. Use https://api.aiven.io/v1/billing-group/{billing_group_id}/credits instead. It will be removed on 2026-03-11.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectCreditsClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectInvoiceInvoiceNumberDownloadCookie = os
  .route({
    method: 'GET',
    path: '/project/{project}/invoice/{invoice_number}/{download_cookie}',
    tags: ['Project_Billing'],
    summary: 'Download PDF invoice',
    description:
      '<p>The API endpoint /v1/project/{project}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-16.</p>',
    deprecated: true,
    successDescription: 'Returns a PDF report',
  })
  .input(
    type({
      project: type('string'),
      invoice_number: type('string'),
      download_cookie: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectInvoice = os
  .route({
    method: 'GET',
    path: '/project/{project}/invoice',
    tags: ['Project_Billing'],
    summary: 'List project invoices',
    description:
      '<p>The API endpoint /v1/project/{project}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-07-16.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectInvoiceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectKmsCa = os
  .route({
    method: 'GET',
    path: '/project/{project}/kms/ca',
    tags: ['Project_Key_Management'],
    summary: 'Retrieve project CA certificate',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectKmsGetCAResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSecretsCmksCmkIdAccessCheck = os
  .route({
    method: 'POST',
    path: '/project/{project}/secrets/cmks/{cmk_id}/access_check',
    tags: ['Secrets'],
    summary: 'Trigger an access check on CMK',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), cmk_id: type('string') }))
  .output(CMKAccessCheckTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSecretsCmksAccessors = os
  .route({
    method: 'GET',
    path: '/project/{project}/secrets/cmks/accessors',
    tags: ['Secrets'],
    summary: 'List CMK accessors',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(CMKAccessorsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSecretsCmks = os
  .route({
    method: 'GET',
    path: '/project/{project}/secrets/cmks',
    tags: ['Secrets'],
    summary: 'List CMKs',
    description:
      '<p>Response example: { &quot;cmks&quot;: [ { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } ] }</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(CMKListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSecretsCmks = os
  .route({
    method: 'POST',
    path: '/project/{project}/secrets/cmks',
    tags: ['Secrets'],
    summary: 'Create new CMK',
    description:
      '<p>Request example: { &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot; } Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;default_cmk&quot;: False, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'default_cmk?': type('boolean').describe(
        'Mark the created CMK as default for all newly created services.',
      ),
      provider: type("'aws' | 'azure' | 'gcp' | 'oci'").describe('CMK provider'),
      resource: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('Resource name'),
    }),
  )
  .output(CMKCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSecretsCmksCmkId = os
  .route({
    method: 'GET',
    path: '/project/{project}/secrets/cmks/{cmk_id}',
    tags: ['Secrets'],
    summary: 'Get CMK details',
    description:
      '<p>Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), cmk_id: type('string') }))
  .output(CMKGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSecretsCmksCmkId = os
  .route({
    method: 'POST',
    path: '/project/{project}/secrets/cmks/{cmk_id}',
    tags: ['Secrets'],
    summary: 'Update CMK',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      cmk_id: type('string'),
      'default_cmk?': type('boolean').describe(
        'Mark the created CMK as default for all newly created services.',
      ),
    }),
  )
  .output(CMKUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectSecretsCmksCmkId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/secrets/cmks/{cmk_id}',
    tags: ['Secrets'],
    summary: 'Delete CMK',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), cmk_id: type('string') }))
  .output(CMKDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSecretsCmksCmkIdServiceAssociations = os
  .route({
    method: 'GET',
    path: '/project/{project}/secrets/cmks/{cmk_id}/service_associations',
    tags: ['Secrets'],
    summary: 'List services associated with a CMK',
    description:
      '<p>Returns a list of services associated with a given CMK and their association status. Response example: { &quot;service_associations&quot;: [ {&quot;service_name&quot;: &quot;my-pg-service&quot;, &quot;status&quot;: &quot;active&quot;}, {&quot;service_name&quot;: &quot;my-kafka&quot;, &quot;status&quot;: &quot;activating&quot;} ] }</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), cmk_id: type('string') }))
  .output(CMKServiceAssociationsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameApplicationRedeploy = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/application/redeploy',
    tags: ['Service:_Application'],
    summary: 'Trigger a rebuild and deploy of the application from its configured branch',
    successStatus: 204,
    successDescription:
      'Trigger a rebuild and deploy of the application from its configured branch',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameClickhouseQuery = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/clickhouse/query',
    tags: ['Service:_ClickHouse'],
    summary: 'List active queries',
    description: '<p>Returns a list of active queries on a cluster.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceClickHouseCurrentQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameClickhouseQuery = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/clickhouse/query',
    tags: ['Service:_ClickHouse'],
    summary: 'Execute an SQL query',
    description: '<p>Executes an SQL query.</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      database: type('string')
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('Service database name'),
      query: type('string')
        .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
        .describe('Query'),
    }),
  )
  .output(ServiceClickHouseQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameClickhouseDb = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/clickhouse/db',
    tags: ['Service:_ClickHouse'],
    summary: 'List all databases',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceClickHouseDatabaseListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameClickhouseDb = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/clickhouse/db',
    tags: ['Service:_ClickHouse'],
    summary: 'Create a database',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      database: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Service database name'),
    }),
  )
  .output(ServiceClickHouseDatabaseCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameClickhouseDbDatabase = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/clickhouse/db/{database}',
    tags: ['Service:_ClickHouse'],
    summary: 'Delete a database',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), database: type('string') }))
  .output(ServiceClickHouseDatabaseDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameClickhouseUserUserUuidPassword = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/clickhouse/user/{user_uuid}/password',
    tags: ['Service:_ClickHouse'],
    summary: "Reset a user's password",
    description: '<p>Resets the password for a ClickHouse user.</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      user_uuid: type('string'),
      password: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('User password'),
    }),
  )
  .output(ServiceClickHousePasswordResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameClickhouseQueryStats = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/clickhouse/query/stats',
    tags: ['Service:_ClickHouse'],
    summary: 'Return statistics on recent queries',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type(
        "'calls:asc' | 'calls:desc' | 'min_time:asc' | 'min_time:desc' | 'max_time:asc' | 'max_time:desc' | 'mean_time:asc' | 'mean_time:desc' | 'p95_time:asc' | 'p95_time:desc' | 'stddev_time:asc' | 'stddev_time:desc' | 'total_time:asc' | 'total_time:desc'",
      ),
    }),
  )
  .output(ServiceClickHouseQueryStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuid = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/clickhouse/role/{role_uuid}',
    tags: ['Service:_ClickHouse'],
    summary: 'Delete a role',
    description: '<p>Deletes a role from ClickHouse.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), role_uuid: type('string') }))
  .output(ServiceClickHouseRoleDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameClickhouseRole = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/clickhouse/role',
    tags: ['Service:_ClickHouse'],
    summary: 'List all roles',
    description: '<p>Lists all roles in ClickHouse.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceClickHouseRoleListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameClickhouseTieredStorageSummary = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/clickhouse/tiered-storage/summary',
    tags: ['Service:_ClickHouse'],
    summary: 'Get the ClickHouse tiered storage summary',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceClickHouseTieredStorageSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameClickhouseUser = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/clickhouse/user',
    tags: ['Service:_ClickHouse'],
    summary: 'List all users',
    description: '<p>Lists all users in ClickHouse.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceClickHouseUserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameClickhouseUser = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/clickhouse/user',
    tags: ['Service:_ClickHouse'],
    summary: 'Create a ClickHouse user',
    description: '<p>Creates a new user in ClickHouse.</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('User name'),
      'password?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('User password'),
      'roles?': type(
        type(
          type({
            uuid: type('string')
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
              .describe('Role uuid'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 50'))
        .describe('User roles'),
    }),
  )
  .output(ServiceClickHouseUserCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameClickhouseUserUserUuid = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/clickhouse/user/{user_uuid}',
    tags: ['Service:_ClickHouse'],
    summary: 'Delete a user',
    description: '<p>Deletes a user from ClickHouse.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), user_uuid: type('string') }))
  .output(ServiceClickHouseUserDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancel =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}/cancel',
      tags: ['Service:_Flink'],
      summary: 'Cancel an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkCancelApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancel =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment/{deployment_id}/cancel',
      tags: ['Service:_Flink'],
      summary: 'Cancel a JarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkCancelJarApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkApplication = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/application',
    tags: ['Service:_Flink'],
    summary: 'Get all Flink Applications',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceFlinkListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkApplication = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/application',
    tags: ['Service:_Flink'],
    summary: 'Create a Flink Application',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'application_version?': type({
        sinks: type(
          type(
            type({
              create_table: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('The CREATE TABLE statement'),
              'integration_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                )
                .describe('Integration ID'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe('Sinks'),
        sources: type(
          type(
            type({
              create_table: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('The CREATE TABLE statement'),
              'integration_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
                )
                .describe('Integration ID'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 64'))
          .describe('Sources'),
        statement: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
          )
          .describe('The INSERT INTO SQL statement that will be performed as a job'),
      }).describe('Flink ApplicationVersion'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Application name'),
    }),
  )
  .output(ServiceFlinkCreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment',
    tags: ['Service:_Flink'],
    summary: 'Get all ApplicationDeployments',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkListApplicationDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment',
    tags: ['Service:_Flink'],
    summary: 'Create an ApplicationDeployment',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      application_id: type('string'),
      'parallelism?': type('number.integer >= 1 & number.integer <= 128').describe(
        'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
      ),
      'restart_enabled?': type('boolean').describe(
        'Specifies whether a Flink Job is restarted in case it fails',
      ),
      'starting_savepoint?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Job savepoint'),
      version_id: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('ApplicationVersion ID'),
    }),
  )
  .output(ServiceFlinkCreateApplicationDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersion = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version',
    tags: ['Service:_Flink'],
    summary: 'Create a Flink ApplicationVersion',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      application_id: type('string'),
      sinks: type(
        type(
          type({
            create_table: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('The CREATE TABLE statement'),
            'integration_id?': type('string')
              .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
              .describe('Integration ID'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 64'))
        .describe('Sinks'),
      sources: type(
        type(
          type({
            create_table: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('The CREATE TABLE statement'),
            'integration_id?': type('string')
              .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
              .describe('Integration ID'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 64'))
        .describe('Sources'),
      statement: type('string')
        .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
        .describe('The INSERT INTO SQL statement that will be performed as a job'),
    }),
  )
  .output(ServiceFlinkCreateApplicationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJarApplication = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/jar_application',
    tags: ['Service:_Flink'],
    summary: 'Get all Flink JarApplications',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceFlinkListJarApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkJarApplication = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/jar_application',
    tags: ['Service:_Flink'],
    summary: 'Create a Flink JarApplication',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Application name'),
    }),
  )
  .output(ServiceFlinkCreateJarApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment',
    tags: ['Service:_Flink'],
    summary: 'Get all JarApplicationDeployments',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkListJarApplicationDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment',
    tags: ['Service:_Flink'],
    summary: 'Create an JarApplicationDeployment',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      application_id: type('string'),
      'entry_class?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The fully qualified name of the entry class to pass during Flink job submission through the entryClass parameter',
        ),
      'parallelism?': type('number.integer >= 1 & number.integer <= 128').describe(
        'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
      ),
      'program_args?': type('string[]')
        .and(type('unknown[] <= 32'))
        .describe(
          'Arguments to pass during Flink job submission through the programArgsList parameter',
        ),
      'restart_enabled?': type('boolean').describe(
        'Specifies whether a Flink Job is restarted in case it fails',
      ),
      'starting_savepoint?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Job savepoint'),
      version_id: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('ApplicationVersion ID'),
    }),
  )
  .output(ServiceFlinkCreateJarApplicationDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersion = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/version',
    tags: ['Service:_Flink'],
    summary: 'Create a Flink JarApplicationVersion',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkCreateJarApplicationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkApplicationApplicationId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}',
    tags: ['Service:_Flink'],
    summary: 'Get a Flink Application',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkGetApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameFlinkApplicationApplicationId = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}',
    tags: ['Service:_Flink'],
    summary: 'Update a Flink Application',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      application_id: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Application name'),
    }),
  )
  .output(ServiceFlinkUpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameFlinkApplicationApplicationId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}',
    tags: ['Service:_Flink'],
    summary: 'Delete a Flink Application',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkDeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}',
      tags: ['Service:_Flink'],
      summary: 'Get an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkGetApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkDeleteApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version/{application_version_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a Flink ApplicationVersion',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        application_version_id: type('string'),
      }),
    )
    .output(ServiceFlinkGetApplicationVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version/{application_version_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete a Flink ApplicationVersion',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        application_version_id: type('string'),
      }),
    )
    .output(ServiceFlinkDeleteApplicationVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJarApplicationApplicationId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}',
    tags: ['Service:_Flink'],
    summary: 'Get a Flink JarApplication',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkGetJarApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameFlinkJarApplicationApplicationId = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}',
    tags: ['Service:_Flink'],
    summary: 'Update a Flink JarApplication',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      application_id: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Application name'),
    }),
  )
  .output(ServiceFlinkUpdateJarApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}',
    tags: ['Service:_Flink'],
    summary: 'Delete a Flink JarApplication',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), application_id: type('string') }),
  )
  .output(ServiceFlinkDeleteJarApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment/{deployment_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a JarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkGetJarApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment/{deployment_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete a JarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/version/{application_version_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a Flink JarApplicationVersion',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        application_version_id: type('string'),
      }),
    )
    .output(ServiceFlinkGetJarApplicationVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/version/{application_version_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete a Flink JarApplicationVersion',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        application_version_id: type('string'),
      }),
    )
    .output(ServiceFlinkDeleteJarApplicationVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJobJobId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/job/{job_id}',
    tags: ['Service:_Flink'],
    summary: 'Get a Flink job info',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), job_id: type('string') }))
  .output(ServiceFlinkJobDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkJob = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/job',
    tags: ['Service:_Flink'],
    summary: 'Get all Flink jobs',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceFlinkJobsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameFlinkOverview = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/flink/overview',
    tags: ['Service:_Flink'],
    summary: 'Get a cluster overview',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceFlinkOverviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStop =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}/stop',
      tags: ['Service:_Flink'],
      summary: 'Stop an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkStopApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStop =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment/{deployment_id}/stop',
      tags: ['Service:_Flink'],
      summary: 'Stop an JarApplicationDeployment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        application_id: type('string'),
        deployment_id: type('string'),
      }),
    )
    .output(ServiceFlinkStopJarApplicationDeploymentResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidate = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version/validate',
    tags: ['Service:_Flink'],
    summary: 'Validate a Flink ApplicationVersion',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      application_id: type('string'),
      sinks: type(
        type(
          type({
            create_table: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('The CREATE TABLE statement'),
            'integration_id?': type('string')
              .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
              .describe('Integration ID'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 64'))
        .describe('Sinks'),
      sources: type(
        type(
          type({
            create_table: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('The CREATE TABLE statement'),
            'integration_id?': type('string')
              .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
              .describe('Integration ID'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 64'))
        .describe('Sources'),
      'statement?': type('string')
        .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
        .describe('The INSERT INTO SQL statement that will be performed as a job'),
    }),
  )
  .output(ServiceFlinkValidateApplicationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameAcl = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/acl',
    tags: ['Service:_Kafka'],
    summary: 'List Aiven ACL entries for Kafka service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaAclListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameAcl = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/acl',
    tags: ['Service:_Kafka'],
    summary: 'Add Aiven Kafka ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      permission: type("'admin' | 'read' | 'readwrite' | 'write'").describe(
        'Permission of an Aiven Kafka ACL entry, as opposed to a Kafka-native one.',
      ),
      topic: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Topic name pattern'),
      username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Username'),
    }),
  )
  .output(ServiceKafkaAclAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameAclKafkaAclId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/acl/{kafka_acl_id}',
    tags: ['Service:_Kafka'],
    summary: 'Delete a Kafka ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), kafka_acl_id: type('string') }),
  )
  .output(ServiceKafkaAclDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameConnectors = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/connectors',
    tags: ['Service:_Kafka'],
    summary: 'Lists Kafka connectors',
    description:
      "<p>Returns successfully resolved connectors in 'connectors' array. If any connectors fail plugin resolution, they are returned in 'failed_connectors' array with an 'error' field explaining the issue.</p>",
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaConnectListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectors = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connectors',
    tags: ['Service:_Kafka'],
    summary: 'Create a Kafka Connect connector',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'connector.class': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The Java class for the connector'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Unique name for the connector'),
    }),
  )
  .output(ServiceKafkaConnectCreateConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameConnectorsConnectorName = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}',
    tags: ['Service:_Kafka'],
    summary: 'Edit Kafka Connect connector',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      connector_name: type('string'),
      'connector.class': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The Java class for the connector'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Unique name for the connector'),
    }),
  )
  .output(ServiceKafkaConnectEditConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameConnectorsConnectorName = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}',
    tags: ['Service:_Kafka'],
    summary: 'Delete Kafka Connect connector',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectDeleteConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameAvailableConnectors = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/available-connectors',
    tags: ['Service:_Kafka'],
    summary: 'Get available Kafka Connect connectors',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaConnectGetAvailableConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfiguration = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/connector-plugins/{connector_name}/configuration',
    tags: ['Service:_Kafka'],
    summary: 'Get Kafka Connect connector configuration schema',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectGetConnectorConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameConnectorsConnectorNameStatus = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}/status',
    tags: ['Service:_Kafka'],
    summary: 'Get a Kafka Connect Connector status',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectGetConnectorStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectorsConnectorNamePause = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}/pause',
    tags: ['Service:_Kafka'],
    summary: 'Pause a Kafka Connect Connector',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectPauseConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectorsConnectorNameRestart = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}/restart',
    tags: ['Service:_Kafka'],
    summary: 'Restart a Kafka Connect Connector',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectRestartConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestart = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}/tasks/{task_id}/restart',
    tags: ['Service:_Kafka'],
    summary: 'Restart a Kafka Connect Connector task',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      connector_name: type('string'),
      task_id: type('string'),
    }),
  )
  .output(ServiceKafkaConnectRestartConnectorTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectorsConnectorNameResume = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}/resume',
    tags: ['Service:_Kafka'],
    summary: 'Resume a Kafka Connect Connector',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectResumeConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectorsConnectorNameStop = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connectors/{connector_name}/stop',
    tags: ['Service:_Kafka'],
    summary: 'Stop a Kafka Connect Connector',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), connector_name: type('string') }),
  )
  .output(ServiceKafkaConnectStopConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameValidateCustomPluginClasses = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/validate-custom-plugin-classes',
    tags: ['Service:_Kafka'],
    summary:
      'Check that a custom plugin file can be installed on a service without connector class conflicts',
    description:
      '<p>Validates the <code>custom_plugins</code> configuration the service would have if the plugin file were installed on it: the file replaces any other version of the same plugin already configured and is added to the other configured plugins. Nothing is changed on the service. Fails if a connector class of the plugin file is already provided by a managed connector or by another plugin configured on the service.</p>',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      plugin_file_id: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('ID of the custom plugin file to check against the service.'),
    }),
  )
  .output(ServiceKafkaConnectValidateCustomPluginClassesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaAcl = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/acl',
    tags: ['Service:_Kafka'],
    summary: 'List Kafka-native ACL entries',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaNativeAclListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameKafkaAcl = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/kafka/acl',
    tags: ['Service:_Kafka'],
    summary: 'Add a Kafka-native ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'host?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('the host or * for all hosts'),
      operation: type(
        "'All' | 'Alter' | 'AlterConfigs' | 'ClusterAction' | 'Create' | 'CreateTokens' | 'Delete' | 'Describe' | 'DescribeConfigs' | 'DescribeTokens' | 'IdempotentWrite' | 'Read' | 'Write'",
      ).describe('Operation a Kafka-native ACL grants or denies permission to perform.'),
      pattern_type: type("'LITERAL' | 'PREFIXED'").describe(
        'How a Kafka-native ACL matches its resource name.',
      ),
      permission_type: type("'ALLOW' | 'DENY'").describe(
        'Whether a Kafka-native ACL allows or denies its operation.',
      ),
      principal: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("principal is in 'PrincipalType:name' format"),
      resource_name: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Resource pattern used to match specified resources'),
      resource_type: type(
        "'Topic' | 'Group' | 'Cluster' | 'TransactionalId' | 'DelegationToken' | 'User'",
      ).describe('Type of resource a Kafka-native ACL can be applied to.'),
    }),
  )
  .output(ServiceKafkaNativeAclAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaAclKafkaAclId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/acl/{kafka_acl_id}',
    tags: ['Service:_Kafka'],
    summary: 'Get single Kafka-native ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), kafka_acl_id: type('string') }),
  )
  .output(ServiceKafkaNativeAclGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameKafkaAclKafkaAclId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/kafka/acl/{kafka_acl_id}',
    tags: ['Service:_Kafka'],
    summary: 'Delete a Kafka-native ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), kafka_acl_id: type('string') }),
  )
  .output(ServiceKafkaNativeAclDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameQuota = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/quota',
    tags: ['Service:_Kafka'],
    summary: 'List Kafka quotas',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaQuotaListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameQuota = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/quota',
    tags: ['Service:_Kafka'],
    summary: 'Create Kafka quota',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'client\\-id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
        ),
      'consumer_byte_rate?': type('number >= 0 & number <= 1073741824').describe(
        'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
      ),
      'producer_byte_rate?': type('number >= 0 & number <= 1073741824').describe(
        'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
      ),
      'request_percentage?': type('number >= 0 & number <= 100').describe(
        'Sets the maximum percentage of CPU time that a client group can use on request handler I/O and network threads per broker within a quota window. Exceeding this limit triggers throttling. The quota, expressed as a percentage, also indicates the total allowable CPU usage for the client groups sharing the quota.',
      ),
      'user?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
        ),
    }),
  )
  .output(ServiceKafkaQuotaCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameQuota = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/quota',
    tags: ['Service:_Kafka'],
    summary: 'Delete Kafka quota',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'client-id?': type('string'),
      'user?': type('string'),
    }),
  )
  .output(ServiceKafkaQuotaDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameQuotaDescribe = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/quota/describe',
    tags: ['Service:_Kafka'],
    summary: 'Describe Specific Kafka quotas',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'client-id?': type('string'),
      'user?': type('string'),
    }),
  )
  .output(ServiceKafkaQuotaDescribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopic = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/tiered-storage/storage-usage/by-topic',
    tags: ['Service:_Kafka'],
    summary: 'Get the Kafka tiered storage object storage usage by topic',
    description:
      '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotal = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/tiered-storage/storage-usage/total',
    tags: ['Service:_Kafka'],
    summary: 'Get the Kafka tiered storage total object storage usage',
    description:
      '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaTieredStorageSummary = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/tiered-storage/summary',
    tags: ['Service:_Kafka'],
    summary: 'Get the Kafka tiered storage summary',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaTieredStorageSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameTopic = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/topic',
    tags: ['Service:_Kafka'],
    summary: 'Get Kafka topic list',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaTopicListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameTopic = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/topic',
    tags: ['Service:_Kafka'],
    summary: 'Create a Kafka topic',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
        "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
      ),
      'config?': type({
        'cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
          "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
        ),
        'compression_type?': type(
          "'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'",
        ).describe(
          "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
        ),
        'delete_retention_ms?': type('number.integer >= 0').describe(
          'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
        ),
        'diskless_enable?': type('boolean').describe(
          'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
        ),
        'file_delete_delay_ms?': type('number.integer >= 0').describe(
          'The time to wait before deleting a file from the filesystem.',
        ),
        'flush_messages?': type('number.integer >= 0').describe(
          "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
        ),
        'flush_ms?': type('number.integer >= 0').describe(
          "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
        ),
        'index_interval_bytes?': type('number.integer >= 0').describe(
          "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
        ),
        'local_retention_bytes?': type('number.integer').describe(
          "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
        ),
        'local_retention_ms?': type('number.integer').describe(
          "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
        ),
        'max_compaction_lag_ms?': type('number.integer >= 0').describe(
          'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
        ),
        'max_message_bytes?': type('number.integer >= 0').describe(
          "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
        ),
        'message_downconversion_enable?': type('boolean').describe(
          'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
        ),
        'message_format_version?': type
          .enumerated(
            '0.8.0',
            '0.8.1',
            '0.8.2',
            '0.9.0',
            '0.10.0',
            '0.10.0-IV0',
            '0.10.0-IV1',
            '0.10.1',
            '0.10.1-IV0',
            '0.10.1-IV1',
            '0.10.1-IV2',
            '0.10.2',
            '0.10.2-IV0',
            '0.11.0',
            '0.11.0-IV0',
            '0.11.0-IV1',
            '0.11.0-IV2',
            '1.0',
            '1.0-IV0',
            '1.1',
            '1.1-IV0',
            '2.0',
            '2.0-IV0',
            '2.0-IV1',
            '2.1',
            '2.1-IV0',
            '2.1-IV1',
            '2.1-IV2',
            '2.2',
            '2.2-IV0',
            '2.2-IV1',
            '2.3',
            '2.3-IV0',
            '2.3-IV1',
            '2.4',
            '2.4-IV0',
            '2.4-IV1',
            '2.5',
            '2.5-IV0',
            '2.6',
            '2.6-IV0',
            '2.7',
            '2.7-IV0',
            '2.7-IV1',
            '2.7-IV2',
            '2.8',
            '2.8-IV0',
            '2.8-IV1',
            '3.0',
            '3.0-IV0',
            '3.0-IV1',
            '3.1',
            '3.1-IV0',
            '3.2',
            '3.2-IV0',
            '3.3',
            '3.3-IV0',
            '3.3-IV1',
            '3.3-IV2',
            '3.3-IV3',
            '3.4',
            '3.4-IV0',
            '3.5',
            '3.5-IV0',
            '3.5-IV1',
            '3.5-IV2',
            '3.6',
            '3.6-IV0',
            '3.6-IV1',
            '3.6-IV2',
            '3.7',
            '3.7-IV0',
            '3.7-IV1',
            '3.7-IV2',
            '3.7-IV3',
            '3.7-IV4',
            '3.8',
            '3.8-IV0',
            '3.9',
            '3.9-IV0',
            '3.9-IV1',
            '4.0',
            '4.0-IV0',
            '4.1',
            '4.1-IV0',
            '4.2',
            '4.2-IV0',
            '4.3',
            '4.3-IV0',
          )
          .describe(
            "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
          ),
        'message_timestamp_after_max_ms?': type('number.integer >= 0').describe(
          "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
        ),
        'message_timestamp_before_max_ms?': type('number.integer >= 0').describe(
          "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
        ),
        'message_timestamp_difference_max_ms?': type('number.integer >= 0').describe(
          'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
        ),
        'message_timestamp_type?': type("'CreateTime' | 'LogAppendTime'").describe(
          'Define whether the timestamp in the message is message create time or log append time.',
        ),
        'min_cleanable_dirty_ratio?': type('number >= 0 & number <= 1').describe(
          'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
        ),
        'min_compaction_lag_ms?': type('number.integer >= 0').describe(
          'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
        ),
        'min_insync_replicas?': type('number.integer >= 1').describe(
          "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
        ),
        'preallocate?': type('boolean').describe(
          'True if we should preallocate the file on disk when creating a new log segment.',
        ),
        'remote_storage_enable?': type('boolean').describe(
          'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
        ),
        'retention_bytes?': type('number.integer').describe(
          "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
        ),
        'retention_ms?': type('number.integer').describe(
          "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
        ),
        'segment_bytes?': type('number.integer >= 14').describe(
          'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
        ),
        'segment_index_bytes?': type('number.integer >= 0').describe(
          'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
        ),
        'segment_jitter_ms?': type('number.integer >= 0').describe(
          'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
        ),
        'segment_ms?': type('number.integer >= 1').describe(
          "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
        ),
        'unclean_leader_election_enable?': type('boolean').describe(
          'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
        ),
      }).describe('Kafka topic configuration'),
      'min_insync_replicas?': type('number.integer >= 1').describe(
        "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
      ),
      'owner_user_group_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The user group that owns this topic'),
      'partitions?': type('number.integer >= 1 & number.integer <= 1000000').describe(
        'Number of partitions',
      ),
      'replication?': type('number.integer >= 1').describe('Number of replicas'),
      'retention_bytes?': type('number.integer').describe(
        "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
      ),
      'retention_hours?': type('number.integer <= 2562047788015').describe(
        'DEPRECATED: use config.retention_ms',
      ),
      'tags?': type(
        type(
          type({
            key: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Tag key'),
            value: type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Tag value'),
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 25'))
        .describe('Topic tags'),
      'topic_description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Topic description'),
      topic_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Topic name'),
    }),
  )
  .output(ServiceKafkaTopicCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameTopicTopicName = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/topic/{topic_name}',
    tags: ['Service:_Kafka'],
    summary: 'Get Kafka topic info',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), topic_name: type('string') }),
  )
  .output(ServiceKafkaTopicGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameTopicTopicName = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/topic/{topic_name}',
    tags: ['Service:_Kafka'],
    summary: 'Update a Kafka topic',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      topic_name: type('string'),
      'config?': type({
        'cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
          "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
        ),
        'compression_type?': type(
          "'snappy' | 'gzip' | 'lz4' | 'producer' | 'uncompressed' | 'zstd'",
        ).describe(
          "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
        ),
        'delete_retention_ms?': type('number.integer >= 0').describe(
          'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
        ),
        'diskless_enable?': type('boolean').describe(
          'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
        ),
        'file_delete_delay_ms?': type('number.integer >= 0').describe(
          'The time to wait before deleting a file from the filesystem.',
        ),
        'flush_messages?': type('number.integer >= 0').describe(
          "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
        ),
        'flush_ms?': type('number.integer >= 0').describe(
          "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
        ),
        'index_interval_bytes?': type('number.integer >= 0').describe(
          "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
        ),
        'local_retention_bytes?': type('number.integer').describe(
          "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
        ),
        'local_retention_ms?': type('number.integer').describe(
          "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
        ),
        'max_compaction_lag_ms?': type('number.integer >= 0').describe(
          'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
        ),
        'max_message_bytes?': type('number.integer >= 0').describe(
          "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
        ),
        'message_downconversion_enable?': type('boolean').describe(
          'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
        ),
        'message_format_version?': type
          .enumerated(
            '0.8.0',
            '0.8.1',
            '0.8.2',
            '0.9.0',
            '0.10.0',
            '0.10.0-IV0',
            '0.10.0-IV1',
            '0.10.1',
            '0.10.1-IV0',
            '0.10.1-IV1',
            '0.10.1-IV2',
            '0.10.2',
            '0.10.2-IV0',
            '0.11.0',
            '0.11.0-IV0',
            '0.11.0-IV1',
            '0.11.0-IV2',
            '1.0',
            '1.0-IV0',
            '1.1',
            '1.1-IV0',
            '2.0',
            '2.0-IV0',
            '2.0-IV1',
            '2.1',
            '2.1-IV0',
            '2.1-IV1',
            '2.1-IV2',
            '2.2',
            '2.2-IV0',
            '2.2-IV1',
            '2.3',
            '2.3-IV0',
            '2.3-IV1',
            '2.4',
            '2.4-IV0',
            '2.4-IV1',
            '2.5',
            '2.5-IV0',
            '2.6',
            '2.6-IV0',
            '2.7',
            '2.7-IV0',
            '2.7-IV1',
            '2.7-IV2',
            '2.8',
            '2.8-IV0',
            '2.8-IV1',
            '3.0',
            '3.0-IV0',
            '3.0-IV1',
            '3.1',
            '3.1-IV0',
            '3.2',
            '3.2-IV0',
            '3.3',
            '3.3-IV0',
            '3.3-IV1',
            '3.3-IV2',
            '3.3-IV3',
            '3.4',
            '3.4-IV0',
            '3.5',
            '3.5-IV0',
            '3.5-IV1',
            '3.5-IV2',
            '3.6',
            '3.6-IV0',
            '3.6-IV1',
            '3.6-IV2',
            '3.7',
            '3.7-IV0',
            '3.7-IV1',
            '3.7-IV2',
            '3.7-IV3',
            '3.7-IV4',
            '3.8',
            '3.8-IV0',
            '3.9',
            '3.9-IV0',
            '3.9-IV1',
            '4.0',
            '4.0-IV0',
            '4.1',
            '4.1-IV0',
            '4.2',
            '4.2-IV0',
            '4.3',
            '4.3-IV0',
          )
          .describe(
            "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
          ),
        'message_timestamp_after_max_ms?': type('number.integer >= 0').describe(
          "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
        ),
        'message_timestamp_before_max_ms?': type('number.integer >= 0').describe(
          "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
        ),
        'message_timestamp_difference_max_ms?': type('number.integer >= 0').describe(
          'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
        ),
        'message_timestamp_type?': type("'CreateTime' | 'LogAppendTime'").describe(
          'Define whether the timestamp in the message is message create time or log append time.',
        ),
        'min_cleanable_dirty_ratio?': type('number >= 0 & number <= 1').describe(
          'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
        ),
        'min_compaction_lag_ms?': type('number.integer >= 0').describe(
          'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
        ),
        'min_insync_replicas?': type('number.integer >= 1').describe(
          "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
        ),
        'preallocate?': type('boolean').describe(
          'True if we should preallocate the file on disk when creating a new log segment.',
        ),
        'remote_storage_enable?': type('boolean').describe(
          'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
        ),
        'retention_bytes?': type('number.integer').describe(
          "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
        ),
        'retention_ms?': type('number.integer').describe(
          "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
        ),
        'segment_bytes?': type('number.integer >= 14').describe(
          'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
        ),
        'segment_index_bytes?': type('number.integer >= 0').describe(
          'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
        ),
        'segment_jitter_ms?': type('number.integer >= 0').describe(
          'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
        ),
        'segment_ms?': type('number.integer >= 1').describe(
          "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
        ),
        'unclean_leader_election_enable?': type('boolean').describe(
          'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
        ),
      }).describe('Kafka topic configuration'),
      'min_insync_replicas?': type('number.integer >= 1').describe(
        "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
      ),
      'owner_user_group_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The user group that owns this topic'),
      'partitions?': type('number.integer >= 1 & number.integer <= 1000000').describe(
        'Number of partitions',
      ),
      'replication?': type('number.integer >= 1').describe('Number of replicas'),
      'retention_bytes?': type('number.integer').describe(
        "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
      ),
      'retention_hours?': type('number.integer <= 2562047788015').describe(
        'DEPRECATED: use config.retention_ms',
      ),
      'tags?': type(
        type(
          type({
            key: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Tag key'),
            value: type('string')
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Tag value'),
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 25'))
        .describe('Topic tags'),
      'topic_description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Topic description'),
    }),
  )
  .output(ServiceKafkaTopicUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameTopicTopicName = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/topic/{topic_name}',
    tags: ['Service:_Kafka'],
    summary: 'Delete a Kafka topic',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), topic_name: type('string') }),
  )
  .output(ServiceKafkaTopicDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessages = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/kafka/rest/topics/{topic_name}/messages',
    tags: ['Service:_Kafka'],
    summary: 'List kafka topic messages',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      topic_name: type('string'),
      'format?': type("'binary' | 'json' | 'avro' | 'protobuf' | 'jsonschema'").describe(
        'The format of consumed messages, which is used to convert messages into a JSON-compatible form. If unspecified, defaults to binary',
      ),
      'max_bytes?': type('number.integer >= 1024 & number.integer <= 1000000000').describe(
        'The maximum number of bytes of unencoded keys and values that should be included in the response. This provides approximate control over the size of responses and the amount of memory required to store the decoded response. The actual limit will be the minimum of this setting and the server-side configuration consumer.request.max.bytes. Default is unlimited',
      ),
      partitions: type({}).describe('Object of desired partition / offset mappings'),
      'timeout?': type('number.integer >= 3000 & number.integer <= 40000').describe(
        'The maximum total time to wait for messages for a request if the maximum request size has not yet been reached',
      ),
    }),
  )
  .output(ServiceKafkaTopicMessageListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduce = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/kafka/rest/topics/{topic_name}/produce',
    tags: ['Service:_Kafka'],
    summary: 'Produce message into a kafka topic',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      topic_name: type('string'),
      format: type("'binary' | 'json' | 'avro' | 'protobuf' | 'jsonschema'").describe(
        'The format of the content.',
      ),
      'key_schema?': type('string')
        .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Full schema encoded as a string (e.g. JSON serialized for Avro data)'),
      'key_schema_id?': type('number.integer >= 1 & number.integer <= 50000').describe(
        'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
      ),
      records: type(
        type(
          type({
            'key?': type({}).describe('Key for the produced record'),
            'partition?': type('number.integer >= 0 & number.integer <= 10000').describe(
              'Optionally specify the partition where to produce the record',
            ),
            'value?': type({}).describe('Value for the produced record'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 32'))
        .describe('List of records to produce to the topic'),
      'value_schema?': type('string')
        .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Full schema encoded as a string (e.g. JSON serialized for Avro data)'),
      'value_schema_id?': type('number.integer >= 1 & number.integer <= 50000').describe(
        'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
      ),
    }),
  )
  .output(ServiceKafkaTopicMessageProduceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaRegistryAcl = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl',
    tags: ['Service:_Kafka'],
    summary: 'List Schema Registry ACL entries',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceSchemaRegistryAclListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameKafkaSchemaRegistryAcl = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl',
    tags: ['Service:_Kafka'],
    summary: 'Add a Schema Registry ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      permission: type("'schema_registry_read' | 'schema_registry_write'").describe(
        'ACL entry for Schema Registry',
      ),
      resource: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Schema Registry ACL entry resource name pattern'),
      username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Username'),
    }),
  )
  .output(ServiceSchemaRegistryAclAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl/{schema_registry_acl_id}',
    tags: ['Service:_Kafka'],
    summary: 'Delete a Schema Registry ACL entry',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      schema_registry_acl_id: type('string'),
    }),
  )
  .output(ServiceSchemaRegistryAclDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionId =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/kafka/schema/compatibility/subjects/{subject_name}/versions/{version_id}',
      tags: ['Service:_Kafka'],
      summary: 'Check compatibility of schema in Schema Registry',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        subject_name: type('string'),
        version_id: type('string'),
        schema: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('Schema'),
        'schemaType?': type("'AVRO' | 'JSON' | 'PROTOBUF'").describe('Schema type'),
      }),
    )
    .output(ServiceSchemaRegistryCompatibilityResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaConfig = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema/config',
    tags: ['Service:_Kafka'],
    summary: 'Get global configuration for Schema Registry',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceSchemaRegistryGlobalConfigGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameKafkaSchemaConfig = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/kafka/schema/config',
    tags: ['Service:_Kafka'],
    summary: 'Edit global configuration for Schema Registry',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      compatibility: type(
        "'BACKWARD' | 'BACKWARD_TRANSITIVE' | 'FORWARD' | 'FORWARD_TRANSITIVE' | 'FULL' | 'FULL_TRANSITIVE' | 'NONE'",
      ).describe('Compatibility level'),
    }),
  )
  .output(ServiceSchemaRegistryGlobalConfigPutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema/schemas/ids/{schema_id}',
    tags: ['Service:_Kafka'],
    summary: 'Get schema in Schema Registry',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), schema_id: type('string') }))
  .output(ServiceSchemaRegistrySchemaGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema/config/{subject_name}',
    tags: ['Service:_Kafka'],
    summary: 'Get configuration for Schema Registry subject',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), subject_name: type('string') }),
  )
  .output(ServiceSchemaRegistrySubjectConfigGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/kafka/schema/config/{subject_name}',
    tags: ['Service:_Kafka'],
    summary: 'Edit configuration for Schema Registry subject',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      subject_name: type('string'),
      compatibility: type(
        "'BACKWARD' | 'BACKWARD_TRANSITIVE' | 'FORWARD' | 'FORWARD_TRANSITIVE' | 'FULL' | 'FULL_TRANSITIVE' | 'NONE'",
      ).describe('Compatibility level'),
    }),
  )
  .output(ServiceSchemaRegistrySubjectConfigPutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectName = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}',
    tags: ['Service:_Kafka'],
    summary: 'Delete Schema Registry subject',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), subject_name: type('string') }),
  )
  .output(ServiceSchemaRegistrySubjectDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}',
    tags: ['Service:_Kafka'],
    summary: 'Get Schema Registry Subject version',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      subject_name: type('string'),
      version_id: type('string'),
    }),
  )
  .output(ServiceSchemaRegistrySubjectVersionGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}',
      tags: ['Service:_Kafka'],
      summary: 'Delete Schema Registry subject version',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        subject_name: type('string'),
        version_id: type('string'),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions',
    tags: ['Service:_Kafka'],
    summary: 'Get Schema Registry subject versions',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), subject_name: type('string') }),
  )
  .output(ServiceSchemaRegistrySubjectVersionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions',
    tags: ['Service:_Kafka'],
    summary: 'Register a new Schema in Schema Registry',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      subject_name: type('string'),
      'references?': type(
        type(
          type({
            name: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('The name used to reference the provided subject and version'),
            subject: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Subject'),
            version: type('number.integer >= 0').describe('Version'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 128'))
        .describe('Schema references'),
      schema: type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('Schema'),
      'schemaType?': type("'AVRO' | 'JSON' | 'PROTOBUF'").describe('Schema type'),
    }),
  )
  .output(ServiceSchemaRegistrySubjectVersionPostResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchema =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}/schema',
      tags: ['Service:_Kafka'],
      summary: 'Get raw schema of a specific version in Schema Registry',
      description:
        '<p>The API endpoint /v1/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}/schema is deprecated and will be removed.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        subject_name: type('string'),
        version_id: type('string'),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameKafkaSchemaSubjects = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/kafka/schema/subjects',
    tags: ['Service:_Kafka'],
    summary: 'Lists Schema Registry subjects',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceSchemaRegistrySubjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameMirrormakerReplicationFlows = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows',
    tags: ['Service:_Kafka_MirrorMaker'],
    summary: 'Get replication flows',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameMirrormakerReplicationFlows = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows',
    tags: ['Service:_Kafka_MirrorMaker'],
    summary: 'Create a replication flow',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'config_properties_exclude?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
        ),
      'diskless_az_enabled?': type('boolean').describe(
        "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
      ),
      'emit_backward_heartbeats_enabled?': type('boolean').describe(
        'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
      ),
      'emit_heartbeats_enabled?': type('boolean').describe(
        'Whether to emit heartbeats to the target cluster',
      ),
      enabled: type('boolean').describe('Is replication flow enabled'),
      'exactly_once_delivery_enabled?': type('boolean').describe(
        'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
      ),
      'follower_fetching_enabled?': type('boolean').describe(
        'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
      ),
      'offset_lag_max?': type('number.integer >= 0').describe(
        'How out-of-sync a remote partition can be before it is resynced (default: 100)',
      ),
      'offset_syncs_topic_location?': type("'source' | 'target'").describe(
        'The location of the offset-syncs topic',
      ),
      'replication_factor?': type('number.integer >= 1').describe(
        'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
      ),
      'replication_policy_class?': type(
        "'org.apache.kafka.connect.mirror.DefaultReplicationPolicy' | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'",
      ).describe('Class which defines the remote topic naming convention'),
      source_cluster: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          "The alias of the source cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
        ),
      'sync_group_offsets_enabled?': type('boolean').describe(
        'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
      ),
      'sync_group_offsets_interval_seconds?': type('number.integer >= 1').describe(
        'Frequency at which consumer group offsets are synced (default: 60, every minute)',
      ),
      target_cluster: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          "The alias of the target cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
        ),
      'topics?': type('string[]')
        .and(type('unknown[] <= 8192'))
        .describe(
          'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
        ),
      'topics.blacklist?': type('string[]')
        .and(type('unknown[] <= 8192'))
        .describe(
          'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
        ),
      'topics.exclude?': type('string[]')
        .and(type('unknown[] <= 8192'))
        .describe(
          'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
        ),
      'topics_exclude?': type('string[]')
        .and(type('unknown[] <= 8192'))
        .describe(
          'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
        ),
    }),
  )
  .output(ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Get a replication flow',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        source_cluster: type('string'),
        target_cluster: type('string'),
      }),
    )
    .output(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster =
  os
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Update a replication flow',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        source_cluster: type('string'),
        target_cluster: type('string'),
        'config_properties_exclude?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
          ),
        'diskless_az_enabled?': type('boolean').describe(
          "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
        ),
        'emit_backward_heartbeats_enabled?': type('boolean').describe(
          'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
        ),
        'emit_heartbeats_enabled?': type('boolean').describe(
          'Whether to emit heartbeats to the target cluster',
        ),
        'enabled?': type('boolean').describe('Is replication flow enabled'),
        'exactly_once_delivery_enabled?': type('boolean').describe(
          'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
        ),
        'follower_fetching_enabled?': type('boolean').describe(
          'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
        ),
        'offset_lag_max?': type('number.integer >= 0').describe(
          'How out-of-sync a remote partition can be before it is resynced (default: 100)',
        ),
        'offset_syncs_topic_location?': type("'source' | 'target'").describe(
          'The location of the offset-syncs topic',
        ),
        'replication_factor?': type('number.integer >= 1').describe(
          'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
        ),
        'replication_policy_class?': type(
          "'org.apache.kafka.connect.mirror.DefaultReplicationPolicy' | 'org.apache.kafka.connect.mirror.IdentityReplicationPolicy'",
        ).describe('Class which defines the remote topic naming convention'),
        'sync_group_offsets_enabled?': type('boolean').describe(
          'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
        ),
        'sync_group_offsets_interval_seconds?': type('number.integer >= 1').describe(
          'Frequency at which consumer group offsets are synced (default: 60, every minute)',
        ),
        'topics?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
          ),
        'topics.blacklist?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          ),
        'topics.exclude?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          ),
        'topics_exclude?': type('string[]')
          .and(type('unknown[] <= 8192'))
          .describe(
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          ),
      }),
    )
    .output(ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster =
  os
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Delete a replication flow',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        source_cluster: type('string'),
        target_cluster: type('string'),
      }),
    )
    .output(ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameMysqlQueryStats = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/mysql/query/stats',
    tags: ['Service:_MySQL'],
    summary: 'Fetch MySQL service query statistics',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'limit?': type('number.integer >= 1 & number.integer <= 5000').describe(
        'Limit for number of results',
      ),
      'offset?': type('number.integer >= 0').describe(
        'Offset for retrieved results based on sort order',
      ),
      'order_by?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: avg_timer_wait, count_star, digest, digest_text, first_seen, last_seen, max_timer_wait, min_timer_wait, query_sample_seen, query_sample_text, query_sample_timer_wait, quantile_95, quantile_99, quantile_999, schema_name, sum_created_tmp_disk_tables, sum_created_tmp_tables, sum_errors, sum_lock_time, sum_no_good_index_used, sum_no_index_used, sum_rows_affected, sum_rows_examined, sum_rows_sent, sum_select_full_join, sum_select_full_range_join, sum_select_range, sum_select_range_check, sum_select_scan, sum_sort_merge_passes, sum_sort_range, sum_sort_rows, sum_sort_scan, sum_timer_wait, sum_warnings',
        ),
    }),
  )
  .output(MySQLServiceQueryStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchAcl = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/acl',
    tags: ['Service:_OpenSearch'],
    summary: 'Show OpenSearch ACL configuration',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceOpenSearchAclGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchAcl = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/opensearch/acl',
    tags: ['Service:_OpenSearch'],
    summary: 'Set OpenSearch ACL configuration',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      opensearch_acl_config: type({
        acls: type(
          type(
            type({
              rules: type(
                type(
                  type({
                    index: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 249 || ctx.mustBe('at most 249 characters'),
                      )
                      .describe('OpenSearch index pattern'),
                    permission: type("'deny' | 'admin' | 'read' | 'readwrite' | 'write'").describe(
                      'OpenSearch permission',
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 256'))
                .describe('OpenSearch rules'),
              username: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Username'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 512'))
          .describe('List of OpenSearch ACLs'),
        enabled: type('boolean').describe(
          'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
        ),
      }).describe('OpenSearch ACL configuration'),
    }),
  )
  .output(ServiceOpenSearchAclSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameOpensearchAcl = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/opensearch/acl',
    tags: ['Service:_OpenSearch'],
    summary: 'Update OpenSearch ACL configuration',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      opensearch_acl_config: type({
        'acls?': type(
          type(
            type({
              rules: type(
                type(
                  type({
                    index: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 249 || ctx.mustBe('at most 249 characters'),
                      )
                      .describe('OpenSearch index pattern'),
                    permission: type("'deny' | 'admin' | 'read' | 'readwrite' | 'write'").describe(
                      'OpenSearch permission',
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 256'))
                .describe('OpenSearch rules'),
              username: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Username'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 512'))
          .describe('List of OpenSearch ACLs'),
        'enabled?': type('boolean').describe(
          'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
        ),
      }).describe('OpenSearch ACL configuration'),
    }),
  )
  .output(ServiceOpenSearchAclUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchIndexPatternClose = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/opensearch/{index_pattern}/_close',
    tags: ['Service:_OpenSearch'],
    summary: 'Open OpenSearch indices',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), index_pattern: type('string') }),
  )
  .output(ServiceOpenSearchIndexCloseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameIndexCloseMultiple = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/index/close_multiple',
    tags: ['Service:_OpenSearch'],
    summary: 'Close multiple OpenSearch indexes',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      indices: type('string[]').and(type('unknown[] <= 10000')).describe('Indices list to close'),
    }),
  )
  .output(ServiceOpenSearchIndexCloseMultipleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameIndexIndexPattern = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/index/{index_pattern}',
    tags: ['Service:_OpenSearch'],
    summary: 'Delete an OpenSearch index',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), index_pattern: type('string') }),
  )
  .output(ServiceOpenSearchIndexDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameIndex = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/index',
    tags: ['Service:_OpenSearch'],
    summary: 'List OpenSearch indexes',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceOpenSearchIndexListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchIndexPatternOpen = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/opensearch/{index_pattern}/_open',
    tags: ['Service:_OpenSearch'],
    summary: 'Open OpenSearch indices',
    successDescription: 'Response',
  })
  .input(
    type({ project: type('string'), service_name: type('string'), index_pattern: type('string') }),
  )
  .output(ServiceOpenSearchIndexOpenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameIndexOpenMultiple = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/index/open_multiple',
    tags: ['Service:_OpenSearch'],
    summary: 'Open multiple OpenSearch indexes',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      indices: type('string[]').and(type('unknown[] <= 10000')).describe('Indices list to open'),
    }),
  )
  .output(ServiceOpenSearchIndexOpenMultipleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSecurity = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/security',
    tags: ['Service:_OpenSearch'],
    summary: 'Show OpenSearch security configuration status',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceOpenSearchSecurityGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchSecurityAdmin = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/opensearch/security/admin',
    tags: ['Service:_OpenSearch'],
    summary: 'Enable Opensearch Security Admin by setting the password',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      admin_password: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('os-sec-admin password'),
    }),
  )
  .output(ServiceOpenSearchSecuritySetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameOpensearchSecurityAdmin = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/opensearch/security/admin',
    tags: ['Service:_OpenSearch'],
    summary: 'Change Opensearch Security Admin password',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      admin_password: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Current os-sec-admin password'),
      new_password: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('New os-sec-admin password'),
    }),
  )
  .output(ServiceOpenSearchSecurityResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}',
    tags: ['Service:_OpenSearch'],
    summary: 'Show snapshot details',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      repository_name: type('string'),
      snapshot_name: type('string'),
    }),
  )
  .output(ServiceOpensearchCustomRepoShowSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}',
    tags: ['Service:_OpenSearch'],
    summary: 'Create a snapshot to custom repository',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      repository_name: type('string'),
      snapshot_name: type('string'),
      'ignore_unavailable?': type('boolean').describe('Ignore indices that do not exist'),
      'include_global_state?': type('boolean').describe('Include global state'),
      'indices?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Comma separated list of index patterns to snapshot'),
      'partial?': type('boolean').describe('Allow partial snapshots'),
    }),
  )
  .output(ServiceOpensearchCustomRepoCreateSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}',
    tags: ['Service:_OpenSearch'],
    summary: 'Delete a snapshot from custom repository',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      repository_name: type('string'),
      snapshot_name: type('string'),
    }),
  )
  .output(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAll = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/_all',
    tags: ['Service:_OpenSearch'],
    summary: 'List all snapshots in custom repository',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      repository_name: type('string'),
    }),
  )
  .output(ServiceOpensearchCustomRepoListSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerify = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/_verify',
    tags: ['Service:_OpenSearch'],
    summary: 'Verify custom repo name is allowed',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      repository_name: type('string'),
    }),
  )
  .output(ServiceOpensearchCustomRepoNameVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestore =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}/_restore',
      tags: ['Service:_OpenSearch'],
      summary: 'Restore a snapshot from custom repository',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        repository_name: type('string'),
        snapshot_name: type('string'),
        'ignore_index_settings?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Comma-delimited list of index settings to ignore'),
        'ignore_unavailable?': type('boolean').describe(
          'Ignore indices that are missing or closed',
        ),
        'include_aliases?': type('boolean').describe('Include aliases'),
        'include_global_state?': type('boolean').describe('Restore global state'),
        'index_settings?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Comma-delimited list of index settings to override.'),
        indices: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Comma-separated list of index patterns to restore'),
        'partial?': type('boolean').describe(
          'Allows to restore snapshot of indices with unavailable shards',
        ),
        'rename_alias_pattern?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Rename pattern for aliases'),
        'rename_alias_replacement?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Rename replacement for aliases'),
        'rename_pattern?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Rename pattern for indices'),
        'rename_replacement?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Rename replacement for indices'),
      }),
    )
    .output(ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheck =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}/_restore_check',
      tags: ['Service:_OpenSearch'],
      summary: 'Dry run endpoint to check for conflicted indices before restoring a snapshot',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        repository_name: type('string'),
        snapshot_name: type('string'),
        'ignore_unavailable?': type('boolean').describe(
          'Ignore indices that are missing or closed',
        ),
        'include_aliases?': type('boolean').describe('Include aliases'),
        indices: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Comma-separated list of index patterns to check'),
        'rename_pattern?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Rename pattern for indices'),
        'rename_replacement?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Rename replacement for indices'),
      }),
    )
    .output(ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatus =
  os
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}/_status',
      tags: ['Service:_OpenSearch'],
      summary: 'Show full status of a snapshot in custom repository',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        repository_name: type('string'),
        snapshot_name: type('string'),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatus = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/_status',
    tags: ['Service:_OpenSearch'],
    summary: 'List currently running snapshots for a custom repository',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      repository_name: type('string'),
    }),
  )
  .output(ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSnapshot = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot',
    tags: ['Service:_OpenSearch'],
    summary: 'List custom repositories defined for OpenSearch service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceOpensearchListCustomReposResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgress = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/_snapshot/restoration_in_progress',
    tags: ['Service:_OpenSearch'],
    summary: 'List restorations in progress for this service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceOpensearchListRestorationsInProgressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameOpensearchTieredStorageSummary = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/opensearch/tiered-storage/summary',
    tags: ['Service:_OpenSearch'],
    summary: 'Get OpenSearch tiered storage summary',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceOpensearchTieredStorageSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePgAvailableExtensions = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/pg/available-extensions',
    tags: ['Service:_PostgreSQL'],
    summary: 'List PostgreSQL extensions that can be loaded with CREATE EXTENSION in this service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(PGServiceAvailableExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePgQueryStats = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/pg/query/stats',
    tags: ['Service:_PostgreSQL'],
    summary: 'Fetch PostgreSQL service query statistics',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'limit?': type('number.integer >= 1 & number.integer <= 5000').describe(
        'Limit for number of results',
      ),
      'offset?': type('number.integer >= 0').describe(
        'Offset for retrieved results based on sort order',
      ),
      'order_by?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: blk_read_time, blk_write_time, calls, database_name, local_blks_dirtied, local_blks_hit, local_blks_read, local_blks_written, max_plan_time, max_time, mean_plan_time, mean_time, min_plan_time, min_time, query, queryid, rows, shared_blks_dirtied, shared_blks_hit, shared_blks_read, shared_blks_written, stddev_plan_time, stddev_time, temp_blks_read, temp_blks_written, total_plan_time, total_time, user_name, wal_bytes, wal_fpi, wal_records',
        ),
    }),
  )
  .output(PGServiceQueryStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameQueryStats = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/query/stats',
    tags: ['Service:_PostgreSQL'],
    summary:
      'Fetch PostgreSQL service query statistics (DEPRECATED: Use /project/$project/service/$service/pg/query/stats instead)',
    description:
      '<p>The API endpoint /v1/project/{project}/service/{service_name}/query/stats is deprecated and will be removed on 2026-03-11.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(PGServiceQueryStatisticsDeprecatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameConnectionPool = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/connection_pool',
    tags: ['Service:_PostgreSQL'],
    summary: 'Create a new connection pool for service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      database: type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Service database name'),
      'pool_mode?': type("'session' | 'transaction' | 'statement'").describe('PGBouncer pool mode'),
      pool_name: type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Connection pool name'),
      'pool_size?': type('number.integer >= 1 & number.integer <= 10000').describe(
        "Size of PGBouncer's PostgreSQL side connection pool",
      ),
      'username?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service username'),
    }),
  )
  .output(ServicePGBouncerCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameConnectionPoolPoolName = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/connection_pool/{pool_name}',
    tags: ['Service:_PostgreSQL'],
    summary: 'Update a connection pool',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      pool_name: type('string'),
      'database?': type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Service database name'),
      'pool_mode?': type("'session' | 'transaction' | 'statement'").describe('PGBouncer pool mode'),
      'pool_size?': type('number.integer >= 1 & number.integer <= 10000').describe(
        "Size of PGBouncer's PostgreSQL side connection pool",
      ),
      'username?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service username'),
    }),
  )
  .output(ServicePGBouncerUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameConnectionPoolPoolName = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/connection_pool/{pool_name}',
    tags: ['Service:_PostgreSQL'],
    summary: 'Delete a connection pool',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), pool_name: type('string') }))
  .output(ServicePGBouncerDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameThanosStorageSummary = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/thanos/storage/summary',
    tags: ['Service:_Thanos'],
    summary: 'Get Thanos object storage summary',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceThanosStorageSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceTypes = os
  .route({
    method: 'GET',
    path: '/project/{project}/service_types',
    tags: ['Service'],
    summary: 'List service types for a project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ListProjectServiceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameLogs = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/logs',
    tags: ['Service'],
    summary: 'Get service log entries',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'build_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
        ),
      'limit?': type('number.integer >= 1 & number.integer <= 500').describe(
        'How many log entries to receive at most',
      ),
      'log_type?': type("'application-build' | 'application-run'").describe(
        'Filter to entries of a specific application log type. Only supported for application services. When omitted on application services, runtime logs (application-run) are returned.',
      ),
      'offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Opaque offset identifier'),
      'severity?': type(
        "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
      ).describe('Filter to entries with severity at least as severe as this value'),
      'sort_order?': type("'desc' | 'asc'").describe('Sort order for log messages'),
    }),
  )
  .output(ProjectGetServiceLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameTags = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/tags',
    tags: ['Service'],
    summary: 'List all tags attached to the service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ProjectServiceTagsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameTags = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/tags',
    tags: ['Service'],
    summary: 'Replace all project tags with a new set of tags, deleting old ones',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      tags: type({}).describe('Set of resource tags'),
    }),
  )
  .output(ProjectServiceTagsReplaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectProjectServiceServiceNameTags = os
  .route({
    method: 'PATCH',
    path: '/project/{project}/service/{service_name}/tags',
    tags: ['Service'],
    summary:
      "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      tags: type({}).describe('Set of resource tags'),
    }),
  )
  .output(ProjectServiceTagsUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameAlerts = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/alerts',
    tags: ['Service'],
    summary: 'List active alerts for service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceAlertsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameBackupToAnotherRegionReport = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/backup_to_another_region/report',
    tags: ['Service'],
    summary: "Get service's backup to another region information",
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'kafka_topic_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Metrics at Kafka service topic level'),
      'period?': type("'hour' | 'day' | 'week' | 'month' | 'year'").describe('Metrics time period'),
    }),
  )
  .output(ServiceBackupToAnotherRegionReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameBackups = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/backups',
    tags: ['Service'],
    summary: 'Get service backup information',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceBackupsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameQueryCancel = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/query/cancel',
    tags: ['Service'],
    summary: 'Cancel specified query from service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'pid?': type('number.integer >= 0').describe('Database server connection ID'),
      'terminate?': type('boolean').describe(
        'Request immediate termination instead of soft cancel',
      ),
    }),
  )
  .output(ServiceCancelQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectService = os
  .route({
    method: 'GET',
    path: '/project/{project}/service',
    tags: ['Service'],
    summary: 'List services',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ServiceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectService = os
  .route({
    method: 'POST',
    path: '/project/{project}/service',
    tags: ['Service'],
    summary: 'Create a service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'cloud?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Target cloud'),
      'cmk_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('Customer Managed Key identifier (CMK ID)'),
      'copy_tags?': type('boolean').describe(
        'If this is a forked service, copy tags from the source service. If request contains additional tags, the tags copied from source are updated with them.',
      ),
      'disk_space_mb?': type('number.integer >= 0').describe(
        'Megabytes of disk space for data storage',
      ),
      'group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Service group name (DEPRECATED: do not use)'),
      'maintenance?': type({
        'dow?': type(
          "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
        ).describe('Day of week for installing updates'),
        'time?': type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'project_vpc_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('Project VPC ID'),
      'service_integrations?': type(
        type(
          type({
            'dest_endpoint_id?': type('string')
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
              .describe('Integration destination endpoint ID'),
            'dest_project?': type('string')
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe('Defaults to project in the request path'),
            'dest_service?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Destination service name'),
            integration_type: type
              .enumerated(
                'alert_triage_kafka',
                'alertmanager',
                'application_service_credential',
                'autoscaler',
                'autoscaler_service',
                'caching',
                'clickhouse_credentials',
                'clickhouse_kafka',
                'clickhouse_postgresql',
                'context_catalog_postgresql',
                'dashboard',
                'datadog',
                'datahub_metadata_ingestion',
                'datasource',
                'disaster_recovery',
                'external_aws_cloudwatch_logs',
                'external_aws_cloudwatch_metrics',
                'external_elasticsearch_logs',
                'external_google_cloud_logging',
                'external_opensearch_logs',
                'flink',
                'flink_external_bigquery',
                'flink_external_kafka',
                'flink_external_postgresql',
                'internal_connectivity',
                'jolokia',
                'kafka_connect',
                'kafka_connect_postgresql',
                'kafka_inkless_postgresql',
                'kafka_logs',
                'kafka_mirrormaker',
                'logs',
                'metrics',
                'opensearch_cross_cluster_replication',
                'opensearch_cross_cluster_search',
                'opentelemetry',
                'pg_for_analytics_credentials',
                'postgresql_clickhouse_cdc',
                'prometheus',
                'read_replica',
                'rsyslog',
                'schema_registry_proxy',
                'service_composition',
                'stresstester',
                'thanos_distributed_query',
                'thanos_migrate',
                'thanos_object_storage',
                'thanoscompactor',
                'thanosquery',
                'thanosruler',
                'thanosstore',
                'vector',
                'vmalert',
              )
              .describe('Service integration type'),
            'source_endpoint_id?': type('string')
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
              .describe('Integration source endpoint ID'),
            'source_project?': type('string')
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe('Defaults to project in the request path'),
            'source_service?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Source service name'),
            'user_config?': type({}).describe('Service type-specific settings'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 64'))
        .describe(
          'Service integrations to enable for the service. Some integration types affect how a service is created and they must be provided as part of the creation call instead of being defined later.',
        ),
      service_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service name'),
      service_type: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service type code'),
      'static_ips?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('Static IP addresses to associate with the service'),
      'tags?': type({}).describe('Set of resource tags'),
      'tech_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('List of service technical email addresses'),
      'termination_protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'user_config?': type({}).describe('Service type-specific settings'),
    }),
  )
  .output(ServiceCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameRotateInternalSecrets = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/rotate-internal-secrets',
    tags: ['Service'],
    summary: 'Rotate DataHub internal authentication secrets',
    description:
      '<p>Generates fresh values for DATAHUB_SECRET (Play session signing key) and DATAHUB_SYSTEM_CLIENT_SECRET (system OAuth client secret), updates every DataHub app child accordingly, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every active browser session is invalidated -- all currently logged-in users will be signed out and must re-login after the coordinated restart. Inter-service calls may briefly return 401 errors while the rotation is in flight. DATAHUB_SYSTEM_CLIENT_ID is the fixed identifier &quot;__datahub_system&quot; and is intentionally left untouched.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceDataHubRotateInternalSecretsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKey = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/rotate-secret-service-encryption-key',
    tags: ['Service'],
    summary: 'Rotate the DataHub secret-service encryption key',
    description:
      '<p>Generates a fresh SECRET_SERVICE_ENCRYPTION_KEY (the key GMS uses to encrypt ingestion source credentials and other sensitive values at rest), re-encrypts every stored secret from the old key to the new one, and then restarts GMS on the new key. Because the stored secrets are migrated in place, ingestion resumes on its own after the restart. USER-VISIBLE SIDE EFFECT: none for API tokens or browser sessions. Ingestion pauses only for the duration of the GMS restart and then continues.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameRotateTokenServiceSecrets = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/rotate-token-service-secrets',
    tags: ['Service'],
    summary: 'Rotate DataHub token-service secrets',
    description:
      '<p>Generates fresh values for DATAHUB_TOKEN_SERVICE_SIGNING_KEY (the key GMS uses to sign API access tokens) and DATAHUB_TOKEN_SERVICE_SALT (the salt behind the token revocation-check hash), updates every DataHub app child that carries them, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every previously issued API access token (personal access tokens, service tokens) is permanently invalidated. The tokens are stateless JWTs, so the old key and salt cannot be recovered and matching tokens cannot be reissued. Users and automations must create new API tokens through the UI or GraphQL API. Browser sessions (cookie-based) are unaffected.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceDataHubRotateTokenServiceSecretsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameDb = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/db',
    tags: ['Service'],
    summary: 'List service databases',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'maxItems?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string'),
    }),
  )
  .output(ServiceDatabaseListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameDb = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/db',
    tags: ['Service'],
    summary: 'Create a new logical database for service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      database: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Service database name'),
      'lc_collate?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Default string sort order (LC_COLLATE) for PostgreSQL database'),
      'lc_ctype?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Default character classification (LC_CTYPE) for PostgreSQL database'),
    }),
  )
  .output(ServiceDatabaseCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameDbDbname = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/db/{dbname}',
    tags: ['Service'],
    summary: 'Delete a logical database',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), dbname: type('string') }))
  .output(ServiceDatabaseDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceName = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}',
    tags: ['Service'],
    summary: 'Get service information',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ServiceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceName = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}',
    tags: ['Service'],
    summary: 'Update service configuration',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'allow_unclean_poweroff?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'cloud?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Target cloud'),
      'cmk_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('Customer Managed Key identifier (CMK ID)'),
      'disk_space_mb?': type('number.integer >= 0').describe(
        'Megabytes of disk space for data storage',
      ),
      'group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Service group name (DEPRECATED: do not use)'),
      'karapace?': type('boolean').describe(
        'Switch the service to use Karapace for schema registry and REST proxy',
      ),
      'maintenance?': type({
        'dow?': type(
          "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'",
        ).describe('Day of week for installing updates'),
        'time?': type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'powered?': type('boolean').describe('Power-on the service (true) or power-off (false)'),
      'project_vpc_id?': type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('Project VPC ID'),
      'schema_registry_authz?': type('boolean').describe(
        'Enable or disable Schema Registry authorization',
      ),
      'tech_emails?': type(
        type(
          type({
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
              )
              .describe('User email address'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('List of service technical email addresses'),
      'termination_protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'user_config?': type({}).describe('Service type-specific settings'),
    }),
  )
  .output(ServiceUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceName = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}',
    tags: ['Service'],
    summary: 'Terminate a service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameEnableWrites = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/enable-writes',
    tags: ['Service'],
    summary:
      'Temporarily enable writes for a service in read-only mode. Will only work if disk usage is lower than 99.0%',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceEnableWritesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameMigration = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/migration',
    tags: ['Service'],
    summary: 'Get migration status',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceGetMigrationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/maintenance/start',
    tags: ['Service'],
    summary: 'Start maintenance updates',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceMaintenanceStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameMetrics = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/metrics',
    tags: ['Service'],
    summary: 'Fetch service metrics',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'kafka_topic_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
        .describe('Metrics at Kafka service topic level'),
      'period?': type("'hour' | 'day' | 'week' | 'month' | 'year'").describe('Metrics time period'),
    }),
  )
  .output(ServiceMetricsFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePrivatelinkAwsConnections = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/privatelink/aws/connections',
    tags: ['Service'],
    summary: 'List VPC Endpoint connections for an AWS Privatelink Endpoint Service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAWSConnectionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePrivatelinkAws = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/privatelink/aws',
    tags: ['Service'],
    summary: 'Get AWS Privatelink Endpoint Service information',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAWSGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkAws = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/privatelink/aws',
    tags: ['Service'],
    summary: 'Create an AWS Privatelink Endpoint Service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      principals: type('string[]')
        .and(type('1 <= unknown[] <= 16'))
        .describe('ARNs of principals allowed connecting to the service'),
      'supported_regions?': type('string[]')
        .and(type('0 <= unknown[] <= 64'))
        .describe('List of AWS regions to allow cross-region privatelink connections from'),
    }),
  )
  .output(ServicePrivatelinkAWSCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNamePrivatelinkAws = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/privatelink/aws',
    tags: ['Service'],
    summary: 'Update an AWS Privatelink Endpoint Service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'principals?': type('string[]')
        .and(type('1 <= unknown[] <= 16'))
        .describe('ARNs of principals allowed connecting to the service'),
      'supported_regions?': type('string[]')
        .and(type('0 <= unknown[] <= 64'))
        .describe('List of AWS regions to allow cross-region privatelink connections from'),
    }),
  )
  .output(ServicePrivatelinkAWSUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNamePrivatelinkAws = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/privatelink/aws',
    tags: ['Service'],
    summary: 'Delete an AWS Privatelink Endpoint Service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAWSDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApprove =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/azure/connections/{privatelink_connection_id}/approve',
      tags: ['Service'],
      summary: 'Approve an Azure private endpoint connection pending user approval',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        privatelink_connection_id: type('string'),
      }),
    )
    .output(ServicePrivatelinkAzureConnectionApprovalResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePrivatelinkAzureConnections = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/privatelink/azure/connections',
    tags: ['Service'],
    summary: 'List private endpoint connections for an Azure Privatelink Service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAzureConnectionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionId =
  os
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/privatelink/azure/connections/{privatelink_connection_id}',
      tags: ['Service'],
      summary: 'Update a private endpoint connection for an Azure Privatelink Service',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        privatelink_connection_id: type('string'),
        user_ip_address: type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('(Private) IP address of Privatelink endpoint'),
      }),
    )
    .output(ServicePrivatelinkAzureConnectionUpdateResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePrivatelinkAzure = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/privatelink/azure',
    tags: ['Service'],
    summary: 'Get Azure Privatelink Service information',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAzureGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkAzure = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/privatelink/azure',
    tags: ['Service'],
    summary: 'Create an Azure Privatelink Service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      user_subscription_ids: type('string[]')
        .and(type('unknown[] <= 16'))
        .describe('IDs of Azure subscriptions allowed to connect to the service'),
    }),
  )
  .output(ServicePrivatelinkAzureCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNamePrivatelinkAzure = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/privatelink/azure',
    tags: ['Service'],
    summary: 'Update an Azure Privatelink Service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      user_subscription_ids: type('string[]')
        .and(type('unknown[] <= 16'))
        .describe('IDs of Azure subscriptions allowed to connect to the service'),
    }),
  )
  .output(ServicePrivatelinkAzureUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNamePrivatelinkAzure = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/privatelink/azure',
    tags: ['Service'],
    summary: 'Delete an Azure Privatelink Service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAzureDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkAzureRefresh = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/privatelink/azure/refresh',
    tags: ['Service'],
    summary: 'Refresh the list of Azure private endpoint connections',
    description:
      '<p>Updates the connection list with the private endpoints currently connected to the Private Link service. Call this after creating a private endpoint, then list the connections to get its connection ID. The update runs in the background, so a new connection may take a moment to appear in the list.</p>',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkAzureRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApprove =
  os
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/google/connections/{privatelink_connection_id}/approve',
      tags: ['Service'],
      summary: 'Approve a new Google Private Service Connect connection',
      successDescription: 'Response',
    })
    .input(
      type({
        project: type('string'),
        service_name: type('string'),
        privatelink_connection_id: type('string'),
        user_ip_address: type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('(Private) IP address of Private Service Connect endpoint'),
      }),
    )
    .output(ServicePrivatelinkGoogleConnectionCreateResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePrivatelinkGoogleConnections = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/privatelink/google/connections',
    tags: ['Service'],
    summary: 'List Google Private Service Connect connections for a service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkGoogleConnectionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNamePrivatelinkGoogle = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/privatelink/google',
    tags: ['Service'],
    summary: 'Return status of Google Private Service Connect endpoint',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkGoogleGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkGoogle = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/privatelink/google',
    tags: ['Service'],
    summary: 'Create a Google Private Service Connect endpoint for a service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkGoogleCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNamePrivatelinkGoogle = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/privatelink/google',
    tags: ['Service'],
    summary: 'Delete a Google Private Service Connect endpoint for a service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkGoogleDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNamePrivatelinkGoogleRefresh = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/privatelink/google/refresh',
    tags: ['Service'],
    summary: 'Initiate fetch from cloud & update to aiven DB of connections to this privatelink',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServicePrivatelinkGoogleRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameQueryActivity = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/query/activity',
    tags: ['Service'],
    summary: 'Fetch current queries for the service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'limit?': type('number.integer >= 1 & number.integer <= 5000').describe(
        'Limit for number of results',
      ),
      'offset?': type('number.integer >= 0').describe(
        'Offset for retrieved results based on sort order',
      ),
      'order_by?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc.',
        ),
    }),
  )
  .output(ServiceQueryActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameQueryStatsReset = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/query/stats/reset',
    tags: ['Service'],
    summary: "Reset service's query statistics",
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceQueryStatisticsResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectProjectServiceServiceNameServiceType = os
  .route({
    method: 'PATCH',
    path: '/project/{project}/service/{service_name}/service_type',
    tags: ['Service'],
    summary: 'Update the service type of a service',
    description:
      '<p>The API endpoint /v1/project/{project}/service/{service_name}/service_type is deprecated and will be removed on 2026-11-05.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      service_type: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service type code'),
    }),
  )
  .output(ServiceServiceTypeUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameTask = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/task',
    tags: ['Service'],
    summary: 'Create a new task for service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'create_searchable_snapshot?': type({
        indices: type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The indices to move to a searchable snapshot. Use , to create a list of indexes, * to specify an index pattern, and - to exclude certain indexes.',
          ),
      }).describe('Move indices to a searchable snaphshot'),
      'create_user_backup?': type({
        backup_name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The output file name.'),
      }).describe('Payload to be used with create_user_backup'),
      'dataset_import?': type({
        dataset_name: type("'pagila'").describe(
          'Name of the dataset to import to PostgreSQL database. Used with dataset_import.',
        ),
      }).describe('Payload to be used with dataset_import'),
      'migration_check?': type({
        'ignore_dbs?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL and PostgreSQL only at the moment)',
          ),
        'ignore_roles?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of database roles, which should be ignored during migration (supported by PostgreSQL only at the moment)',
          ),
        'method?': type("'dump' | 'replication'").describe(
          'The migration method to be used (currently supported only by Redis, MySQL and PostgreSQL service types)',
        ),
        'source_project_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Project name'),
        'source_service_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Service name'),
        'source_service_uri?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'Service URI of the source MySQL or PostgreSQL database with admin credentials. Used with migration_check.',
          ),
      }).describe('Payload to be used with migration_check'),
      'target_version?': type('string')
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe("Deprecated! Use 'upgrade_check' field"),
      task_type: type(
        "'upgrade_check' | 'migration_check' | 'dataset_import' | 'create_user_backup' | 'create_searchable_snapshot'",
      ).describe('Service task type'),
      'upgrade_check?': type({
        'async?': type('boolean').describe('Run task asynchronously and return immediately'),
        target_version: type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Target version used with upgrade_check'),
      }).describe('Payload to be used with upgrade_check'),
    }),
  )
  .output(ServiceTaskCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameTaskTaskId = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/task/{task_id}',
    tags: ['Service'],
    summary: 'Get task result',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string'), task_id: type('string') }))
  .output(ServiceTaskGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameUser = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/user',
    tags: ['Service'],
    summary: 'Create a new (sub) user for service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'access_control?': type({
        'pg_allow_replication?': type('boolean').describe('Enable REPLICATION role option'),
        'redis_acl_categories?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Command category rules'),
        'redis_acl_channels?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe(
            'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
          ),
        'redis_acl_commands?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Rules for individual commands'),
        'redis_acl_keys?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Key access rules'),
        'valkey_acl_categories?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Command category rules'),
        'valkey_acl_channels?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe(
            'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
          ),
        'valkey_acl_commands?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Rules for individual commands'),
        'valkey_acl_databases?': type('string[]')
          .and(type('unknown[] <= 1024'))
          .describe(
            "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
          ),
        'valkey_acl_keys?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Key access rules'),
      }).describe(
        'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
      ),
      'authentication?': type(
        "'null' | 'caching_sha2_password' | 'mysql_native_password'",
      ).describe(
        "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
      ),
      'mysql_grants?': type('string[]')
        .and(type('unknown[] <= 28'))
        .describe('MySQL grants for the service user'),
      username: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service username'),
    }),
  )
  .output(ServiceUserCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameUserServiceUsername = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/user/{service_username}',
    tags: ['Service'],
    summary: 'Get details for a single user',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      service_username: type('string'),
      'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ServiceUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameUserServiceUsername = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/user/{service_username}',
    tags: ['Service'],
    summary: 'Modify service user credentials',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      service_username: type('string'),
      'access_control?': type({
        'pg_allow_replication?': type('boolean').describe('Enable REPLICATION role option'),
        'redis_acl_categories?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Command category rules'),
        'redis_acl_channels?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe(
            'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
          ),
        'redis_acl_commands?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Rules for individual commands'),
        'redis_acl_keys?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Key access rules'),
        'valkey_acl_categories?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Command category rules'),
        'valkey_acl_channels?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe(
            'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
          ),
        'valkey_acl_commands?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Rules for individual commands'),
        'valkey_acl_databases?': type('string[]')
          .and(type('unknown[] <= 1024'))
          .describe(
            "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
          ),
        'valkey_acl_keys?': type('string[]')
          .and(type('unknown[] <= 256'))
          .describe('Key access rules'),
      }).describe(
        'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
      ),
      'authentication?': type(
        "'null' | 'caching_sha2_password' | 'mysql_native_password'",
      ).describe(
        "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
      ),
      'new_password?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('New password'),
      operation: type(
        "'acknowledge-renewal' | 'reset-credentials' | 'set-access-control'",
      ).describe('Operation type'),
    }),
  )
  .output(ServiceUserCredentialsModifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectServiceServiceNameUserServiceUsername = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/service/{service_name}/user/{service_username}',
    tags: ['Service'],
    summary: 'Delete a service user',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      service_username: type('string'),
    }),
  )
  .output(ServiceUserDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectServiceServiceNameUserServiceUsernameCredentialsReset = os
  .route({
    method: 'PUT',
    path: '/project/{project}/service/{service_name}/user/{service_username}/credentials/reset',
    tags: ['Service'],
    summary: 'Reset service user credentials',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      service_username: type('string'),
    }),
  )
  .output(ServiceUserCredentialsResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectIntegration = os
  .route({
    method: 'POST',
    path: '/project/{project}/integration',
    tags: ['Service_Integrations'],
    summary: 'Create a new service integration',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      'dest_endpoint_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Integration destination endpoint ID'),
      'dest_project?': type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Defaults to project in the request path'),
      'dest_service?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Destination service name'),
      integration_type: type
        .enumerated(
          'alert_triage_kafka',
          'alertmanager',
          'application_service_credential',
          'autoscaler',
          'autoscaler_service',
          'caching',
          'clickhouse_credentials',
          'clickhouse_kafka',
          'clickhouse_postgresql',
          'context_catalog_postgresql',
          'dashboard',
          'datadog',
          'datahub_metadata_ingestion',
          'datasource',
          'disaster_recovery',
          'external_aws_cloudwatch_logs',
          'external_aws_cloudwatch_metrics',
          'external_elasticsearch_logs',
          'external_google_cloud_logging',
          'external_opensearch_logs',
          'flink',
          'flink_external_bigquery',
          'flink_external_kafka',
          'flink_external_postgresql',
          'internal_connectivity',
          'jolokia',
          'kafka_connect',
          'kafka_connect_postgresql',
          'kafka_inkless_postgresql',
          'kafka_logs',
          'kafka_mirrormaker',
          'logs',
          'metrics',
          'opensearch_cross_cluster_replication',
          'opensearch_cross_cluster_search',
          'opentelemetry',
          'pg_for_analytics_credentials',
          'postgresql_clickhouse_cdc',
          'prometheus',
          'read_replica',
          'rsyslog',
          'schema_registry_proxy',
          'service_composition',
          'stresstester',
          'thanos_distributed_query',
          'thanos_migrate',
          'thanos_object_storage',
          'thanoscompactor',
          'thanosquery',
          'thanosruler',
          'thanosstore',
          'vector',
          'vmalert',
        )
        .describe('Service integration type'),
      'source_endpoint_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('Integration source endpoint ID'),
      'source_project?': type('string')
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('Defaults to project in the request path'),
      'source_service?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Source service name'),
      'user_config?': type({}).describe('Service type-specific settings'),
    }),
  )
  .output(ServiceIntegrationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectIntegrationIntegrationId = os
  .route({
    method: 'GET',
    path: '/project/{project}/integration/{integration_id}',
    tags: ['Service_Integrations'],
    summary: 'Get service integration',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), integration_id: type('string') }))
  .output(ServiceIntegrationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectIntegrationIntegrationId = os
  .route({
    method: 'PUT',
    path: '/project/{project}/integration/{integration_id}',
    tags: ['Service_Integrations'],
    summary: 'Update a service integration',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      integration_id: type('string'),
      user_config: type({}).describe('Service integration settings'),
    }),
  )
  .output(ServiceIntegrationUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectIntegrationIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/integration/{integration_id}',
    tags: ['Service_Integrations'],
    summary: 'Delete a service integration',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), integration_id: type('string') }))
  .output(ServiceIntegrationDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectIntegrationEndpoint = os
  .route({
    method: 'GET',
    path: '/project/{project}/integration_endpoint',
    tags: ['Service_Integrations'],
    summary: 'List available integration endpoints for project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ServiceIntegrationEndpointListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectIntegrationEndpoint = os
  .route({
    method: 'POST',
    path: '/project/{project}/integration_endpoint',
    tags: ['Service_Integrations'],
    summary: 'Create a new service integration endpoint',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      endpoint_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Integration endpoint name'),
      endpoint_type: type
        .enumerated(
          'autoscaler',
          'autoscaler_service',
          'datadog',
          'external_aws_cloudwatch_logs',
          'external_aws_cloudwatch_metrics',
          'external_aws_s3',
          'external_azure_blob_storage',
          'external_clickhouse',
          'external_elasticsearch_logs',
          'external_google_cloud_bigquery',
          'external_google_cloud_logging',
          'external_kafka',
          'external_mysql',
          'external_object_storage_config',
          'external_opensearch_logs',
          'external_postgresql',
          'external_prometheus',
          'external_redis',
          'external_schema_registry',
          'external_sumologic_logs',
          'jolokia',
          'opentelemetry',
          'prometheus',
          'rsyslog',
        )
        .describe('Service integration endpoint type'),
      user_config: type({}).describe('Service integration endpoint settings'),
    }),
  )
  .output(ServiceIntegrationEndpointCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectIntegrationEndpointIntegrationEndpointId = os
  .route({
    method: 'GET',
    path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
    tags: ['Service_Integrations'],
    summary: 'Get service integration endpoint',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      integration_endpoint_id: type('string'),
      'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ServiceIntegrationEndpointGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectProjectIntegrationEndpointIntegrationEndpointId = os
  .route({
    method: 'PUT',
    path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
    tags: ['Service_Integrations'],
    summary: 'Update service integration endpoint',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      integration_endpoint_id: type('string'),
      user_config: type({}).describe('Service integration endpoint settings'),
    }),
  )
  .output(ServiceIntegrationEndpointUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectIntegrationEndpointIntegrationEndpointId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
    tags: ['Service_Integrations'],
    summary: 'Delete a service integration endpoint',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), integration_endpoint_id: type('string') }))
  .output(ServiceIntegrationEndpointDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectIntegrationEndpointTypes = os
  .route({
    method: 'GET',
    path: '/project/{project}/integration_endpoint_types',
    tags: ['Service_Integrations'],
    summary: 'List available service integration endpoint types',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ServiceIntegrationEndpointTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectServiceServiceNameIntegration = os
  .route({
    method: 'GET',
    path: '/project/{project}/service/{service_name}/integration',
    tags: ['Service_Integrations'],
    summary: 'List available integrations for a service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), service_name: type('string') }))
  .output(ServiceIntegrationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectIntegrationTypes = os
  .route({
    method: 'GET',
    path: '/project/{project}/integration_types',
    tags: ['Service_Integrations'],
    summary: 'List available service integration types',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ServiceIntegrationTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectStaticIpsStaticIpAddressIdAssociation = os
  .route({
    method: 'POST',
    path: '/project/{project}/static-ips/{static_ip_address_id}/association',
    tags: ['StaticIP'],
    summary: 'Associate a static IP address with a service',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      static_ip_address_id: type('string'),
      service_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Service name'),
    }),
  )
  .output(ProjectStaticIPAssociateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectStaticIpsStaticIpAddressIdAssociation = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/static-ips/{static_ip_address_id}/association',
    tags: ['StaticIP'],
    summary: 'Dissociate a static IP address from a service',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), static_ip_address_id: type('string') }))
  .output(ProjectStaticIPDissociateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectStaticIpAvailability = os
  .route({
    method: 'GET',
    path: '/project/{project}/static-ip-availability',
    tags: ['StaticIP'],
    summary: 'List static IP address cloud availability and prices for a project',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(ProjectStaticIPAvailabilityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectStaticIpsStaticIpAddressId = os
  .route({
    method: 'DELETE',
    path: '/project/{project}/static-ips/{static_ip_address_id}',
    tags: ['StaticIP'],
    summary: 'Delete a static IP address',
    successDescription: 'Response',
  })
  .input(type({ project: type('string'), static_ip_address_id: type('string') }))
  .output(StaticIPDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectProjectStaticIpsStaticIpAddressId = os
  .route({
    method: 'PATCH',
    path: '/project/{project}/static-ips/{static_ip_address_id}',
    tags: ['StaticIP'],
    summary: 'Update a static IP address configuration',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      static_ip_address_id: type('string'),
      'termination_protection?': type('boolean').describe(
        'Static IP address is protected against deletion',
      ),
    }),
  )
  .output(ProjectStaticIPPatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectStaticIps = os
  .route({
    method: 'GET',
    path: '/project/{project}/static-ips',
    tags: ['StaticIP'],
    summary: 'List static IP addresses',
    successDescription: 'Response',
  })
  .input(type({ project: type('string') }))
  .output(StaticIPListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectStaticIps = os
  .route({
    method: 'POST',
    path: '/project/{project}/static-ips',
    tags: ['StaticIP'],
    summary: 'Create static IP address',
    successDescription: 'Response',
  })
  .input(
    type({
      project: type('string'),
      cloud_name: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Target cloud'),
      'termination_protection?': type('boolean').describe(
        'Static IP address is protected against deletion',
      ),
    }),
  )
  .output(StaticIPCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectServiceServiceNameUpgradeValidation = os
  .route({
    method: 'POST',
    path: '/project/{project}/service/{service_name}/upgrade-validation',
    tags: ['Upgrade_pipeline'],
    summary: 'Validate upgrade step',
    description:
      '<p>Validate maintenance level currently running on the given service, unblocking it for any service(s) that are targets of a upgrade pipeline step with this service as the source service. This allows the destination services of the pipeline steps to have all maintenances applied to the source service automatically applied to them.</p>',
    successStatus: 204,
    successDescription: 'Validate upgrade step',
  })
  .input(
    type({
      project: type('string'),
      service_name: type('string'),
      'comment?': type('string').describe('Validation comment'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
