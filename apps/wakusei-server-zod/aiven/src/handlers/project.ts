import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      project: z.string(),
      include_revoked: z.stringbool().exactOptional(),
      include_expired: z.stringbool().exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(30).max(999),
        )
        .exactOptional(),
      order_by: z.enum(['asc', 'desc']).exactOptional(),
      owner_user_id: z.string().exactOptional(),
      owner_type: z.enum(['human', 'application_user']).exactOptional(),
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
    z.object({
      project: z.string(),
      budget: z
        .object({})
        .meta({ description: "Caps on the key's spend, unless left as they are" })
        .exactOptional(),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Longer description on how the key is used' })
        .exactOptional(),
      expiry_time: z
        .string()
        .max(36)
        .meta({ description: 'Time the key expires, or null for a key that never expires' })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(30)
        .meta({ description: 'Short human readable identifier for the key' }),
      owner_user_id: z
        .string()
        .min(4)
        .max(20)
        .meta({ description: 'User ID of the key owner; defaults to the calling user' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), key_id: z.string() }))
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
  .input(z.object({ project: z.string(), key_id: z.string() }))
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
    z.object({
      project: z.string(),
      key_id: z.string(),
      budget: z
        .object({})
        .meta({ description: "Caps on the key's spend, unless left as they are" })
        .exactOptional(),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Longer description on how the key is used' })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(30)
        .meta({ description: 'Short human readable identifier for the key' })
        .exactOptional(),
      owner_user_id: z
        .string()
        .min(4)
        .max(20)
        .meta({ description: 'User ID of the new key owner' })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(30).max(999),
        )
        .exactOptional(),
      order_by: z.enum(['asc', 'desc']).exactOptional(),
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      key_id: z.string().exactOptional(),
      starting_time: z.string().exactOptional(),
      ending_time: z.string().exactOptional(),
      granularity: z.enum(['minute', 'hour', 'day']).default('day').exactOptional(),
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
    z.object({
      project: z.string(),
      sort_by_proximity: z.stringbool().default(true).exactOptional(),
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      account_id: z.string().max(36).meta({ description: 'Account ID' }).exactOptional(),
      add_account_owners_admin_access: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] If account_id is set, grant account owner team admin access to this project. This flag is ignored and assumed true.',
        })
        .exactOptional(),
      address_lines: z
        .array(z.string())
        .max(3)
        .meta({ description: '[DEPRECATED] Address lines' })
        .exactOptional(),
      billing_address: z
        .string()
        .max(1000)
        .meta({
          description:
            'DEPRECATED: use split address fields like company, address_lines, zip_code, city and state instead',
        })
        .exactOptional(),
      billing_currency: z
        .enum(['AUD', 'CAD', 'CHF', 'DKK', 'EUR', 'GBP', 'JPY', 'NOK', 'NZD', 'SEK', 'SGD', 'USD'])
        .meta({ description: '[DEPRECATED] Billing currency' })
        .exactOptional(),
      billing_emails: z
        .array(z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }))
        .max(10)
        .meta({ description: '[DEPRECATED] List of project billing email addresses' })
        .exactOptional(),
      billing_extra_text: z
        .string()
        .max(1000)
        .meta({
          description:
            '[DEPRECATED] Extra text to be included in all project invoices, e.g. purchase order or cost center number',
        })
        .exactOptional(),
      billing_group_id: z
        .string()
        .length(36)
        .meta({ description: 'Billing group ID' })
        .exactOptional(),
      card_id: z
        .string()
        .max(64)
        .meta({ description: '[DEPRECATED] Credit card ID' })
        .exactOptional(),
      city: z.string().max(50).meta({ description: '[DEPRECATED] Address city' }).exactOptional(),
      cloud: z.string().max(256).meta({ description: 'Target cloud' }).exactOptional(),
      company: z
        .string()
        .max(83)
        .meta({ description: '[DEPRECATED] Name of company' })
        .exactOptional(),
      country_code: z
        .string()
        .max(2)
        .meta({ description: '[DEPRECATED] Two letter country code for billing country' })
        .exactOptional(),
      project_name: z.string().max(63).meta({ description: 'Project name' }).exactOptional(),
      state: z.string().max(30).meta({ description: '[DEPRECATED] Address state' }).exactOptional(),
      tags: z.object({}).meta({ description: 'Set of resource tags' }).exactOptional(),
      tech_emails: z
        .array(z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }))
        .max(10)
        .meta({ description: 'List of project tech email addresses' })
        .exactOptional(),
      vat_id: z
        .string()
        .max(64)
        .meta({ description: '[DEPRECATED] EU VAT Identification Number' })
        .exactOptional(),
      zip_code: z
        .string()
        .max(36)
        .meta({ description: '[DEPRECATED] Address zip code' })
        .exactOptional(),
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), file_format: z.string(), download_cookie: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectGenerateSbomDownloadUrlFileFormat = os
  .route({
    method: 'GET',
    path: '/project/{project}/generate-sbom-download-url/{file_format}',
    tags: ['Project'],
    summary: 'Generate SBOM for project',
    successDescription: 'Response',
  })
  .input(z.object({ project: z.string(), file_format: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), invite_verification_code: z.string() }))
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
  .input(z.object({ project: z.string(), invited_email: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), service_type: z.string() }))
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
    z.object({
      project: z.string(),
      service_type: z.string(),
      service_plan: z.string(),
      cloud: z.string(),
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
  .input(z.object({ project: z.string(), service_type: z.string(), service_plan: z.string() }))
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
  .input(z.object({ project: z.string(), service_type: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(
    z.object({
      project: z.string(),
      tags: z.object({}).meta({ description: 'Set of resource tags' }),
    }),
  )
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
  .input(
    z.object({
      project: z.string(),
      tags: z.object({}).meta({ description: 'Set of resource tags' }),
    }),
  )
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), user_email: z.string() }))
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
  .input(z.object({ project: z.string(), user_email: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      cloud_name: z.string().max(256).meta({ description: 'Target cloud' }),
      network_cidr: z.string().max(18).meta({ description: 'IPv4 network range CIDR' }),
      peering_connections: z
        .array(
          z.object({
            peer_azure_app_id: z
              .string()
              .max(1024)
              .meta({
                description:
                  'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
              })
              .exactOptional(),
            peer_azure_tenant_id: z
              .string()
              .max(1024)
              .meta({ description: 'Azure tenant id in UUID4 form' })
              .exactOptional(),
            peer_cloud_account: z
              .string()
              .max(1024)
              .meta({
                description:
                  'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              }),
            peer_region: z
              .string()
              .max(1024)
              .meta({
                description:
                  "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
              })
              .exactOptional(),
            peer_resource_group: z
              .string()
              .max(1024)
              .meta({ description: 'Azure resource group name of the peered VPC' })
              .exactOptional(),
            peer_vpc: z
              .string()
              .max(1024)
              .meta({
                description:
                  'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              }),
            user_peer_network_cidrs: z
              .array(z.string())
              .max(128)
              .meta({
                description: 'List of private IPv4 ranges to route through the peering connection',
              })
              .exactOptional(),
          }),
        )
        .max(128)
        .meta({ description: 'List of peering connection requests for the VPC' }),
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
  .input(z.object({ project: z.string(), project_vpc_id: z.string() }))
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
  .input(z.object({ project: z.string(), project_vpc_id: z.string() }))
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
    z.object({
      project: z.string(),
      project_vpc_id: z.string(),
      peer_azure_app_id: z
        .string()
        .max(1024)
        .meta({
          description:
            'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
        })
        .exactOptional(),
      peer_azure_tenant_id: z
        .string()
        .max(1024)
        .meta({ description: 'Azure tenant id in UUID4 form' })
        .exactOptional(),
      peer_cloud_account: z
        .string()
        .max(1024)
        .meta({
          description:
            'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
        }),
      peer_region: z
        .string()
        .max(1024)
        .meta({
          description:
            "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
        })
        .exactOptional(),
      peer_resource_group: z
        .string()
        .max(1024)
        .meta({ description: 'Azure resource group name of the peered VPC' })
        .exactOptional(),
      peer_vpc: z
        .string()
        .max(1024)
        .meta({
          description:
            'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
        }),
      user_peer_network_cidrs: z
        .array(z.string())
        .max(128)
        .meta({
          description: 'List of private IPv4 ranges to route through the peering connection',
        })
        .exactOptional(),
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
      z.object({
        project: z.string(),
        project_vpc_id: z.string(),
        peer_cloud_account: z.string(),
        peer_vpc: z.string(),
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
    z.object({
      project: z.string(),
      project_vpc_id: z.string(),
      add: z
        .array(
          z.object({
            cidr: z.string().max(18).meta({ description: 'IPv4 network range CIDR' }),
            peer_cloud_account: z
              .string()
              .max(1024)
              .meta({
                description:
                  'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
              }),
            peer_resource_group: z
              .string()
              .max(1024)
              .meta({ description: 'Azure resource group name of the peered VPC' })
              .exactOptional(),
            peer_vpc: z
              .string()
              .max(1024)
              .meta({
                description:
                  'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
              }),
          }),
        )
        .max(128)
        .meta({ description: 'CIDRs to add using a specific peering connection' })
        .exactOptional(),
      delete: z
        .array(z.string())
        .max(128)
        .meta({
          description:
            "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
        })
        .exactOptional(),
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
      z.object({
        project: z.string(),
        project_vpc_id: z.string(),
        peer_cloud_account: z.string(),
        peer_vpc: z.string(),
        peer_region: z.string(),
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
      z.object({
        project: z.string(),
        project_vpc_id: z.string(),
        peer_cloud_account: z.string(),
        peer_resource_group: z.string(),
        peer_vpc: z.string(),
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
  .input(z.object({ project: z.string(), project_vpc_id: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), invoice_number: z.string(), download_cookie: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), cmk_id: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      default_cmk: z
        .boolean()
        .meta({ description: 'Mark the created CMK as default for all newly created services.' })
        .exactOptional(),
      provider: z.enum(['aws', 'azure', 'gcp', 'oci']).meta({ description: 'CMK provider' }),
      resource: z.string().min(1).max(512).meta({ description: 'Resource name' }),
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
  .input(z.object({ project: z.string(), cmk_id: z.string() }))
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
    z.object({
      project: z.string(),
      cmk_id: z.string(),
      default_cmk: z
        .boolean()
        .meta({ description: 'Mark the created CMK as default for all newly created services.' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), cmk_id: z.string() }))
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
  .input(z.object({ project: z.string(), cmk_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      database: z.string().max(250).meta({ description: 'Service database name' }),
      query: z.string().max(20000).meta({ description: 'Query' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      database: z.string().max(40).meta({ description: 'Service database name' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), database: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      user_uuid: z.string(),
      password: z.string().max(256).meta({ description: 'User password' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      order_by: z
        .enum([
          'calls:asc',
          'calls:desc',
          'min_time:asc',
          'min_time:desc',
          'max_time:asc',
          'max_time:desc',
          'mean_time:asc',
          'mean_time:desc',
          'p95_time:asc',
          'p95_time:desc',
          'stddev_time:asc',
          'stddev_time:desc',
          'total_time:asc',
          'total_time:desc',
        ])
        .default('total_time:desc')
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), role_uuid: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      name: z.string().max(64).meta({ description: 'User name' }),
      password: z.string().max(256).meta({ description: 'User password' }).exactOptional(),
      roles: z
        .array(z.object({ uuid: z.string().max(36).meta({ description: 'Role uuid' }) }))
        .max(50)
        .meta({ description: 'User roles' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), user_uuid: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_version: z
        .object({
          sinks: z
            .array(
              z.object({
                create_table: z
                  .string()
                  .max(4096)
                  .meta({ description: 'The CREATE TABLE statement' }),
                integration_id: z
                  .string()
                  .length(36)
                  .meta({ description: 'Integration ID' })
                  .exactOptional(),
              }),
            )
            .max(64)
            .meta({ description: 'Sinks' }),
          sources: z
            .array(
              z.object({
                create_table: z
                  .string()
                  .max(4096)
                  .meta({ description: 'The CREATE TABLE statement' }),
                integration_id: z
                  .string()
                  .length(36)
                  .meta({ description: 'Integration ID' })
                  .exactOptional(),
              }),
            )
            .max(64)
            .meta({ description: 'Sources' }),
          statement: z
            .string()
            .max(50000)
            .meta({ description: 'The INSERT INTO SQL statement that will be performed as a job' }),
        })
        .meta({ description: 'Flink ApplicationVersion' })
        .exactOptional(),
      name: z.string().max(128).meta({ description: 'Application name' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_id: z.string(),
      parallelism: z
        .int()
        .min(1)
        .max(128)
        .default(1)
        .meta({
          description:
            'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
        })
        .exactOptional(),
      restart_enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Specifies whether a Flink Job is restarted in case it fails' })
        .exactOptional(),
      starting_savepoint: z
        .string()
        .min(1)
        .max(2048)
        .meta({ description: 'Job savepoint' })
        .exactOptional(),
      version_id: z.string().length(36).meta({ description: 'ApplicationVersion ID' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_id: z.string(),
      sinks: z
        .array(
          z.object({
            create_table: z.string().max(4096).meta({ description: 'The CREATE TABLE statement' }),
            integration_id: z
              .string()
              .length(36)
              .meta({ description: 'Integration ID' })
              .exactOptional(),
          }),
        )
        .max(64)
        .meta({ description: 'Sinks' }),
      sources: z
        .array(
          z.object({
            create_table: z.string().max(4096).meta({ description: 'The CREATE TABLE statement' }),
            integration_id: z
              .string()
              .length(36)
              .meta({ description: 'Integration ID' })
              .exactOptional(),
          }),
        )
        .max(64)
        .meta({ description: 'Sources' }),
      statement: z
        .string()
        .max(50000)
        .meta({ description: 'The INSERT INTO SQL statement that will be performed as a job' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      name: z.string().max(128).meta({ description: 'Application name' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_id: z.string(),
      entry_class: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'The fully qualified name of the entry class to pass during Flink job submission through the entryClass parameter',
        })
        .exactOptional(),
      parallelism: z
        .int()
        .min(1)
        .max(128)
        .default(1)
        .meta({
          description:
            'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
        })
        .exactOptional(),
      program_args: z
        .array(z.string())
        .max(32)
        .meta({
          description:
            'Arguments to pass during Flink job submission through the programArgsList parameter',
        })
        .exactOptional(),
      restart_enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Specifies whether a Flink Job is restarted in case it fails' })
        .exactOptional(),
      starting_savepoint: z
        .string()
        .min(1)
        .max(2048)
        .meta({ description: 'Job savepoint' })
        .exactOptional(),
      version_id: z.string().length(36).meta({ description: 'ApplicationVersion ID' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_id: z.string(),
      name: z.string().max(128).meta({ description: 'Application name' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_id: z.string(),
      name: z.string().max(128).meta({ description: 'Application name' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), job_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      application_id: z.string(),
      sinks: z
        .array(
          z.object({
            create_table: z.string().max(4096).meta({ description: 'The CREATE TABLE statement' }),
            integration_id: z
              .string()
              .length(36)
              .meta({ description: 'Integration ID' })
              .exactOptional(),
          }),
        )
        .max(64)
        .meta({ description: 'Sinks' }),
      sources: z
        .array(
          z.object({
            create_table: z.string().max(4096).meta({ description: 'The CREATE TABLE statement' }),
            integration_id: z
              .string()
              .length(36)
              .meta({ description: 'Integration ID' })
              .exactOptional(),
          }),
        )
        .max(64)
        .meta({ description: 'Sources' }),
      statement: z
        .string()
        .max(50000)
        .meta({ description: 'The INSERT INTO SQL statement that will be performed as a job' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      permission: z
        .enum(['admin', 'read', 'readwrite', 'write'])
        .meta({
          description: 'Permission of an Aiven Kafka ACL entry, as opposed to a Kafka-native one.',
        }),
      topic: z.string().min(1).max(249).meta({ description: 'Topic name pattern' }),
      username: z.string().min(1).max(64).meta({ description: 'Username' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      'connector.class': z
        .string()
        .max(1024)
        .meta({ description: 'The Java class for the connector' }),
      name: z.string().max(1024).meta({ description: 'Unique name for the connector' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      connector_name: z.string(),
      'connector.class': z
        .string()
        .max(1024)
        .meta({ description: 'The Java class for the connector' }),
      name: z.string().max(1024).meta({ description: 'Unique name for the connector' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      connector_name: z.string(),
      task_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      plugin_file_id: z
        .string()
        .length(36)
        .meta({ description: 'ID of the custom plugin file to check against the service.' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      host: z
        .string()
        .max(256)
        .default('*')
        .meta({ description: 'the host or * for all hosts' })
        .exactOptional(),
      operation: z
        .enum([
          'All',
          'Alter',
          'AlterConfigs',
          'ClusterAction',
          'Create',
          'CreateTokens',
          'Delete',
          'Describe',
          'DescribeConfigs',
          'DescribeTokens',
          'IdempotentWrite',
          'Read',
          'Write',
        ])
        .meta({
          description: 'Operation a Kafka-native ACL grants or denies permission to perform.',
        }),
      pattern_type: z
        .enum(['LITERAL', 'PREFIXED'])
        .meta({ description: 'How a Kafka-native ACL matches its resource name.' }),
      permission_type: z
        .enum(['ALLOW', 'DENY'])
        .meta({ description: 'Whether a Kafka-native ACL allows or denies its operation.' }),
      principal: z
        .string()
        .max(256)
        .meta({ description: "principal is in 'PrincipalType:name' format" }),
      resource_name: z
        .string()
        .max(256)
        .meta({ description: 'Resource pattern used to match specified resources' }),
      resource_type: z
        .enum(['Topic', 'Group', 'Cluster', 'TransactionalId', 'DelegationToken', 'User'])
        .meta({ description: 'Type of resource a Kafka-native ACL can be applied to.' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      'client\\-id': z
        .string()
        .max(255)
        .meta({
          description:
            'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
        })
        .exactOptional(),
      consumer_byte_rate: z
        .number()
        .min(0)
        .max(1073741824)
        .meta({
          description:
            'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
        })
        .exactOptional(),
      producer_byte_rate: z
        .number()
        .min(0)
        .max(1073741824)
        .meta({
          description:
            'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
        })
        .exactOptional(),
      request_percentage: z
        .number()
        .min(0)
        .max(100)
        .meta({
          description:
            'Sets the maximum percentage of CPU time that a client group can use on request handler I/O and network threads per broker within a quota window. Exceeding this limit triggers throttling. The quota, expressed as a percentage, also indicates the total allowable CPU usage for the client groups sharing the quota.',
        })
        .exactOptional(),
      user: z
        .string()
        .max(64)
        .meta({
          description:
            'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      'client-id': z.string().exactOptional(),
      user: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      'client-id': z.string().exactOptional(),
      user: z.string().exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      cleanup_policy: z
        .enum(['delete', 'compact', 'compact,delete'])
        .meta({
          description:
            "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
        })
        .exactOptional(),
      config: z
        .object({
          cleanup_policy: z
            .enum(['delete', 'compact', 'compact,delete'])
            .meta({
              description:
                "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
            })
            .exactOptional(),
          compression_type: z
            .enum(['snappy', 'gzip', 'lz4', 'producer', 'uncompressed', 'zstd'])
            .meta({
              description:
                "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
            })
            .exactOptional(),
          delete_retention_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
            })
            .exactOptional(),
          diskless_enable: z
            .boolean()
            .meta({
              description:
                'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
            })
            .exactOptional(),
          file_delete_delay_ms: z
            .int()
            .min(0)
            .meta({ description: 'The time to wait before deleting a file from the filesystem.' })
            .exactOptional(),
          flush_messages: z
            .int()
            .min(0)
            .meta({
              description:
                "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
            })
            .exactOptional(),
          flush_ms: z
            .int()
            .min(0)
            .meta({
              description:
                "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
            })
            .exactOptional(),
          index_interval_bytes: z
            .int()
            .min(0)
            .meta({
              description:
                "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
            })
            .exactOptional(),
          local_retention_bytes: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
            })
            .exactOptional(),
          local_retention_ms: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
            })
            .exactOptional(),
          max_compaction_lag_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
            })
            .exactOptional(),
          max_message_bytes: z
            .int()
            .min(0)
            .meta({
              description:
                "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
            })
            .exactOptional(),
          message_downconversion_enable: z
            .boolean()
            .meta({
              description:
                'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
            })
            .exactOptional(),
          message_format_version: z
            .enum([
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
            ])
            .meta({
              description:
                "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
            })
            .exactOptional(),
          message_timestamp_after_max_ms: z
            .int()
            .min(0)
            .meta({
              description:
                "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
            })
            .exactOptional(),
          message_timestamp_before_max_ms: z
            .int()
            .min(0)
            .meta({
              description:
                "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
            })
            .exactOptional(),
          message_timestamp_difference_max_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
            })
            .exactOptional(),
          message_timestamp_type: z
            .enum(['CreateTime', 'LogAppendTime'])
            .meta({
              description:
                'Define whether the timestamp in the message is message create time or log append time.',
            })
            .exactOptional(),
          min_cleanable_dirty_ratio: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
            })
            .exactOptional(),
          min_compaction_lag_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
            })
            .exactOptional(),
          min_insync_replicas: z
            .int()
            .min(1)
            .meta({
              description:
                "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
            })
            .exactOptional(),
          preallocate: z
            .boolean()
            .meta({
              description:
                'True if we should preallocate the file on disk when creating a new log segment.',
            })
            .exactOptional(),
          remote_storage_enable: z
            .boolean()
            .meta({
              description:
                'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
            })
            .exactOptional(),
          retention_bytes: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
            })
            .exactOptional(),
          retention_ms: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
            })
            .exactOptional(),
          segment_bytes: z
            .int()
            .min(14)
            .meta({
              description:
                'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
            })
            .exactOptional(),
          segment_index_bytes: z
            .int()
            .min(0)
            .meta({
              description:
                'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
            })
            .exactOptional(),
          segment_jitter_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
            })
            .exactOptional(),
          segment_ms: z
            .int()
            .min(1)
            .meta({
              description:
                "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
            })
            .exactOptional(),
          unclean_leader_election_enable: z
            .boolean()
            .meta({
              description:
                'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Kafka topic configuration' })
        .exactOptional(),
      min_insync_replicas: z
        .int()
        .min(1)
        .meta({
          description:
            "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
        })
        .exactOptional(),
      owner_user_group_id: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The user group that owns this topic' })
        .exactOptional(),
      partitions: z
        .int()
        .min(1)
        .max(1000000)
        .meta({ description: 'Number of partitions' })
        .exactOptional(),
      replication: z.int().min(1).meta({ description: 'Number of replicas' }).exactOptional(),
      retention_bytes: z
        .int()
        .meta({
          description:
            "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
        })
        .exactOptional(),
      retention_hours: z
        .int()
        .max(2562047788015)
        .meta({ description: 'DEPRECATED: use config.retention_ms' })
        .exactOptional(),
      tags: z
        .array(
          z.object({
            key: z.string().min(1).max(64).meta({ description: 'Tag key' }),
            value: z.string().min(0).max(256).meta({ description: 'Tag value' }),
          }),
        )
        .min(0)
        .max(25)
        .meta({ description: 'Topic tags' })
        .exactOptional(),
      topic_description: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'Topic description' })
        .exactOptional(),
      topic_name: z.string().min(1).max(249).meta({ description: 'Topic name' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      topic_name: z.string(),
      config: z
        .object({
          cleanup_policy: z
            .enum(['delete', 'compact', 'compact,delete'])
            .meta({
              description:
                "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
            })
            .exactOptional(),
          compression_type: z
            .enum(['snappy', 'gzip', 'lz4', 'producer', 'uncompressed', 'zstd'])
            .meta({
              description:
                "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
            })
            .exactOptional(),
          delete_retention_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
            })
            .exactOptional(),
          diskless_enable: z
            .boolean()
            .meta({
              description:
                'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
            })
            .exactOptional(),
          file_delete_delay_ms: z
            .int()
            .min(0)
            .meta({ description: 'The time to wait before deleting a file from the filesystem.' })
            .exactOptional(),
          flush_messages: z
            .int()
            .min(0)
            .meta({
              description:
                "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
            })
            .exactOptional(),
          flush_ms: z
            .int()
            .min(0)
            .meta({
              description:
                "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
            })
            .exactOptional(),
          index_interval_bytes: z
            .int()
            .min(0)
            .meta({
              description:
                "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
            })
            .exactOptional(),
          local_retention_bytes: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
            })
            .exactOptional(),
          local_retention_ms: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
            })
            .exactOptional(),
          max_compaction_lag_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
            })
            .exactOptional(),
          max_message_bytes: z
            .int()
            .min(0)
            .meta({
              description:
                "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
            })
            .exactOptional(),
          message_downconversion_enable: z
            .boolean()
            .meta({
              description:
                'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
            })
            .exactOptional(),
          message_format_version: z
            .enum([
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
            ])
            .meta({
              description:
                "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
            })
            .exactOptional(),
          message_timestamp_after_max_ms: z
            .int()
            .min(0)
            .meta({
              description:
                "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
            })
            .exactOptional(),
          message_timestamp_before_max_ms: z
            .int()
            .min(0)
            .meta({
              description:
                "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
            })
            .exactOptional(),
          message_timestamp_difference_max_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
            })
            .exactOptional(),
          message_timestamp_type: z
            .enum(['CreateTime', 'LogAppendTime'])
            .meta({
              description:
                'Define whether the timestamp in the message is message create time or log append time.',
            })
            .exactOptional(),
          min_cleanable_dirty_ratio: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
            })
            .exactOptional(),
          min_compaction_lag_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
            })
            .exactOptional(),
          min_insync_replicas: z
            .int()
            .min(1)
            .meta({
              description:
                "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
            })
            .exactOptional(),
          preallocate: z
            .boolean()
            .meta({
              description:
                'True if we should preallocate the file on disk when creating a new log segment.',
            })
            .exactOptional(),
          remote_storage_enable: z
            .boolean()
            .meta({
              description:
                'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
            })
            .exactOptional(),
          retention_bytes: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
            })
            .exactOptional(),
          retention_ms: z
            .int()
            .meta({
              description:
                "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
            })
            .exactOptional(),
          segment_bytes: z
            .int()
            .min(14)
            .meta({
              description:
                'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
            })
            .exactOptional(),
          segment_index_bytes: z
            .int()
            .min(0)
            .meta({
              description:
                'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
            })
            .exactOptional(),
          segment_jitter_ms: z
            .int()
            .min(0)
            .meta({
              description:
                'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
            })
            .exactOptional(),
          segment_ms: z
            .int()
            .min(1)
            .meta({
              description:
                "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
            })
            .exactOptional(),
          unclean_leader_election_enable: z
            .boolean()
            .meta({
              description:
                'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Kafka topic configuration' })
        .exactOptional(),
      min_insync_replicas: z
        .int()
        .min(1)
        .meta({
          description:
            "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
        })
        .exactOptional(),
      owner_user_group_id: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The user group that owns this topic' })
        .exactOptional(),
      partitions: z
        .int()
        .min(1)
        .max(1000000)
        .meta({ description: 'Number of partitions' })
        .exactOptional(),
      replication: z.int().min(1).meta({ description: 'Number of replicas' }).exactOptional(),
      retention_bytes: z
        .int()
        .meta({
          description:
            "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
        })
        .exactOptional(),
      retention_hours: z
        .int()
        .max(2562047788015)
        .meta({ description: 'DEPRECATED: use config.retention_ms' })
        .exactOptional(),
      tags: z
        .array(
          z.object({
            key: z.string().min(1).max(64).meta({ description: 'Tag key' }),
            value: z.string().min(0).max(256).meta({ description: 'Tag value' }),
          }),
        )
        .min(0)
        .max(25)
        .meta({ description: 'Topic tags' })
        .exactOptional(),
      topic_description: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'Topic description' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      topic_name: z.string(),
      format: z
        .enum(['binary', 'json', 'avro', 'protobuf', 'jsonschema'])
        .meta({
          description:
            'The format of consumed messages, which is used to convert messages into a JSON-compatible form. If unspecified, defaults to binary',
        })
        .exactOptional(),
      max_bytes: z
        .int()
        .min(1024)
        .max(1000000000)
        .meta({
          description:
            'The maximum number of bytes of unencoded keys and values that should be included in the response. This provides approximate control over the size of responses and the amount of memory required to store the decoded response. The actual limit will be the minimum of this setting and the server-side configuration consumer.request.max.bytes. Default is unlimited',
        })
        .exactOptional(),
      partitions: z
        .object({})
        .meta({ description: 'Object of desired partition / offset mappings' }),
      timeout: z
        .int()
        .min(3000)
        .max(40000)
        .meta({
          description:
            'The maximum total time to wait for messages for a request if the maximum request size has not yet been reached',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      topic_name: z.string(),
      format: z
        .enum(['binary', 'json', 'avro', 'protobuf', 'jsonschema'])
        .meta({ description: 'The format of the content.' }),
      key_schema: z
        .string()
        .min(18)
        .max(2048)
        .meta({
          description: 'Full schema encoded as a string (e.g. JSON serialized for Avro data)',
        })
        .exactOptional(),
      key_schema_id: z
        .int()
        .min(1)
        .max(50000)
        .meta({
          description:
            'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
        })
        .exactOptional(),
      records: z
        .array(
          z.object({
            key: z.object({}).meta({ description: 'Key for the produced record' }).exactOptional(),
            partition: z
              .int()
              .min(0)
              .max(10000)
              .meta({ description: 'Optionally specify the partition where to produce the record' })
              .exactOptional(),
            value: z
              .object({})
              .meta({ description: 'Value for the produced record' })
              .exactOptional(),
          }),
        )
        .max(32)
        .meta({ description: 'List of records to produce to the topic' }),
      value_schema: z
        .string()
        .min(18)
        .max(2048)
        .meta({
          description: 'Full schema encoded as a string (e.g. JSON serialized for Avro data)',
        })
        .exactOptional(),
      value_schema_id: z
        .int()
        .min(1)
        .max(50000)
        .meta({
          description:
            'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      permission: z
        .enum(['schema_registry_read', 'schema_registry_write'])
        .meta({ description: 'ACL entry for Schema Registry' }),
      resource: z
        .string()
        .min(1)
        .max(249)
        .meta({ description: 'Schema Registry ACL entry resource name pattern' }),
      username: z.string().min(1).max(64).meta({ description: 'Username' }),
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
    z.object({ project: z.string(), service_name: z.string(), schema_registry_acl_id: z.string() }),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
        schema: z.string().max(1048576).meta({ description: 'Schema' }),
        schemaType: z
          .enum(['AVRO', 'JSON', 'PROTOBUF'])
          .meta({ description: 'Schema type' })
          .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      compatibility: z
        .enum([
          'BACKWARD',
          'BACKWARD_TRANSITIVE',
          'FORWARD',
          'FORWARD_TRANSITIVE',
          'FULL',
          'FULL_TRANSITIVE',
          'NONE',
        ])
        .meta({ description: 'Compatibility level' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), schema_id: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      subject_name: z.string(),
      compatibility: z
        .enum([
          'BACKWARD',
          'BACKWARD_TRANSITIVE',
          'FORWARD',
          'FORWARD_TRANSITIVE',
          'FULL',
          'FULL_TRANSITIVE',
          'NONE',
        ])
        .meta({ description: 'Compatibility level' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      subject_name: z.string(),
      version_id: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      subject_name: z.string(),
      references: z
        .array(
          z.object({
            name: z
              .string()
              .max(1024)
              .meta({ description: 'The name used to reference the provided subject and version' }),
            subject: z.string().max(1024).meta({ description: 'Subject' }),
            version: z.int().min(0).meta({ description: 'Version' }),
          }),
        )
        .max(128)
        .meta({ description: 'Schema references' })
        .exactOptional(),
      schema: z.string().max(1048576).meta({ description: 'Schema' }),
      schemaType: z
        .enum(['AVRO', 'JSON', 'PROTOBUF'])
        .meta({ description: 'Schema type' })
        .exactOptional(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      config_properties_exclude: z
        .string()
        .max(2048)
        .meta({
          description:
            'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
        })
        .exactOptional(),
      diskless_az_enabled: z
        .boolean()
        .meta({
          description:
            "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
        })
        .exactOptional(),
      emit_backward_heartbeats_enabled: z
        .boolean()
        .meta({
          description:
            'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
        })
        .exactOptional(),
      emit_heartbeats_enabled: z
        .boolean()
        .meta({ description: 'Whether to emit heartbeats to the target cluster' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Is replication flow enabled' }),
      exactly_once_delivery_enabled: z
        .boolean()
        .meta({
          description:
            'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
        })
        .exactOptional(),
      follower_fetching_enabled: z
        .boolean()
        .meta({
          description:
            'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
        })
        .exactOptional(),
      offset_lag_max: z
        .int()
        .min(0)
        .meta({
          description:
            'How out-of-sync a remote partition can be before it is resynced (default: 100)',
        })
        .exactOptional(),
      offset_syncs_topic_location: z
        .enum(['source', 'target'])
        .meta({ description: 'The location of the offset-syncs topic' })
        .exactOptional(),
      replication_factor: z
        .int()
        .min(1)
        .meta({
          description:
            'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
        })
        .exactOptional(),
      replication_policy_class: z
        .enum([
          'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
          'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
        ])
        .meta({ description: 'Class which defines the remote topic naming convention' })
        .exactOptional(),
      source_cluster: z
        .string()
        .max(128)
        .meta({
          description:
            "The alias of the source cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
        }),
      sync_group_offsets_enabled: z
        .boolean()
        .meta({
          description:
            'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
        })
        .exactOptional(),
      sync_group_offsets_interval_seconds: z
        .int()
        .min(1)
        .meta({
          description:
            'Frequency at which consumer group offsets are synced (default: 60, every minute)',
        })
        .exactOptional(),
      target_cluster: z
        .string()
        .max(128)
        .meta({
          description:
            "The alias of the target cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
        }),
      topics: z
        .array(z.string())
        .max(8192)
        .meta({
          description:
            'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
        })
        .exactOptional(),
      'topics.blacklist': z
        .array(z.string())
        .max(8192)
        .meta({
          description:
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
        })
        .exactOptional(),
      'topics.exclude': z
        .array(z.string())
        .max(8192)
        .meta({
          description:
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
        })
        .exactOptional(),
      topics_exclude: z
        .array(z.string())
        .max(8192)
        .meta({
          description:
            'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
        })
        .exactOptional(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        source_cluster: z.string(),
        target_cluster: z.string(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        source_cluster: z.string(),
        target_cluster: z.string(),
        config_properties_exclude: z
          .string()
          .max(2048)
          .meta({
            description:
              'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
          })
          .exactOptional(),
        diskless_az_enabled: z
          .boolean()
          .meta({
            description:
              "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
          })
          .exactOptional(),
        emit_backward_heartbeats_enabled: z
          .boolean()
          .meta({
            description:
              'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
          })
          .exactOptional(),
        emit_heartbeats_enabled: z
          .boolean()
          .meta({ description: 'Whether to emit heartbeats to the target cluster' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Is replication flow enabled' }).exactOptional(),
        exactly_once_delivery_enabled: z
          .boolean()
          .meta({
            description:
              'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
          })
          .exactOptional(),
        follower_fetching_enabled: z
          .boolean()
          .meta({
            description:
              'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
          })
          .exactOptional(),
        offset_lag_max: z
          .int()
          .min(0)
          .meta({
            description:
              'How out-of-sync a remote partition can be before it is resynced (default: 100)',
          })
          .exactOptional(),
        offset_syncs_topic_location: z
          .enum(['source', 'target'])
          .meta({ description: 'The location of the offset-syncs topic' })
          .exactOptional(),
        replication_factor: z
          .int()
          .min(1)
          .meta({
            description:
              'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
          })
          .exactOptional(),
        replication_policy_class: z
          .enum([
            'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
            'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
          ])
          .meta({ description: 'Class which defines the remote topic naming convention' })
          .exactOptional(),
        sync_group_offsets_enabled: z
          .boolean()
          .meta({
            description:
              'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
          })
          .exactOptional(),
        sync_group_offsets_interval_seconds: z
          .int()
          .min(1)
          .meta({
            description:
              'Frequency at which consumer group offsets are synced (default: 60, every minute)',
          })
          .exactOptional(),
        topics: z
          .array(z.string())
          .max(8192)
          .meta({
            description:
              'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
          })
          .exactOptional(),
        'topics.blacklist': z
          .array(z.string())
          .max(8192)
          .meta({
            description:
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          })
          .exactOptional(),
        'topics.exclude': z
          .array(z.string())
          .max(8192)
          .meta({
            description:
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          })
          .exactOptional(),
        topics_exclude: z
          .array(z.string())
          .max(8192)
          .meta({
            description:
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        source_cluster: z.string(),
        target_cluster: z.string(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      limit: z
        .int()
        .min(1)
        .max(5000)
        .default(100)
        .meta({ description: 'Limit for number of results' })
        .exactOptional(),
      offset: z
        .int()
        .min(0)
        .default(0)
        .meta({ description: 'Offset for retrieved results based on sort order' })
        .exactOptional(),
      order_by: z
        .string()
        .max(256)
        .default('count_star:desc')
        .meta({
          description:
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: avg_timer_wait, count_star, digest, digest_text, first_seen, last_seen, max_timer_wait, min_timer_wait, query_sample_seen, query_sample_text, query_sample_timer_wait, quantile_95, quantile_99, quantile_999, schema_name, sum_created_tmp_disk_tables, sum_created_tmp_tables, sum_errors, sum_lock_time, sum_no_good_index_used, sum_no_index_used, sum_rows_affected, sum_rows_examined, sum_rows_sent, sum_select_full_join, sum_select_full_range_join, sum_select_range, sum_select_range_check, sum_select_scan, sum_sort_merge_passes, sum_sort_range, sum_sort_rows, sum_sort_scan, sum_timer_wait, sum_warnings',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      opensearch_acl_config: z
        .object({
          acls: z
            .array(
              z.object({
                rules: z
                  .array(
                    z.object({
                      index: z
                        .string()
                        .min(1)
                        .max(249)
                        .meta({ description: 'OpenSearch index pattern' }),
                      permission: z
                        .enum(['deny', 'admin', 'read', 'readwrite', 'write'])
                        .meta({ description: 'OpenSearch permission' }),
                    }),
                  )
                  .max(256)
                  .meta({ description: 'OpenSearch rules' }),
                username: z.string().min(1).max(64).meta({ description: 'Username' }),
              }),
            )
            .max(512)
            .meta({ description: 'List of OpenSearch ACLs' }),
          enabled: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
            }),
        })
        .meta({ description: 'OpenSearch ACL configuration' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      opensearch_acl_config: z
        .object({
          acls: z
            .array(
              z.object({
                rules: z
                  .array(
                    z.object({
                      index: z
                        .string()
                        .min(1)
                        .max(249)
                        .meta({ description: 'OpenSearch index pattern' }),
                      permission: z
                        .enum(['deny', 'admin', 'read', 'readwrite', 'write'])
                        .meta({ description: 'OpenSearch permission' }),
                    }),
                  )
                  .max(256)
                  .meta({ description: 'OpenSearch rules' }),
                username: z.string().min(1).max(64).meta({ description: 'Username' }),
              }),
            )
            .max(512)
            .meta({ description: 'List of OpenSearch ACLs' })
            .exactOptional(),
          enabled: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
            })
            .exactOptional(),
        })
        .meta({ description: 'OpenSearch ACL configuration' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      indices: z.array(z.string()).max(10000).meta({ description: 'Indices list to close' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      indices: z.array(z.string()).max(10000).meta({ description: 'Indices list to open' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      admin_password: z.string().min(8).max(256).meta({ description: 'os-sec-admin password' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      admin_password: z
        .string()
        .min(8)
        .max(256)
        .meta({ description: 'Current os-sec-admin password' }),
      new_password: z.string().min(8).max(256).meta({ description: 'New os-sec-admin password' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      repository_name: z.string(),
      snapshot_name: z.string(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      repository_name: z.string(),
      snapshot_name: z.string(),
      ignore_unavailable: z
        .boolean()
        .default(false)
        .meta({ description: 'Ignore indices that do not exist' })
        .exactOptional(),
      include_global_state: z
        .boolean()
        .default(true)
        .meta({ description: 'Include global state' })
        .exactOptional(),
      indices: z
        .string()
        .max(4096)
        .meta({ description: 'Comma separated list of index patterns to snapshot' })
        .exactOptional(),
      partial: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow partial snapshots' })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      repository_name: z.string(),
      snapshot_name: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
        ignore_index_settings: z
          .string()
          .max(4096)
          .meta({ description: 'Comma-delimited list of index settings to ignore' })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({ description: 'Ignore indices that are missing or closed' })
          .exactOptional(),
        include_aliases: z.boolean().meta({ description: 'Include aliases' }).exactOptional(),
        include_global_state: z
          .boolean()
          .meta({ description: 'Restore global state' })
          .exactOptional(),
        index_settings: z
          .string()
          .max(4096)
          .meta({ description: 'Comma-delimited list of index settings to override.' })
          .exactOptional(),
        indices: z
          .string()
          .max(4096)
          .meta({ description: 'Comma-separated list of index patterns to restore' }),
        partial: z
          .boolean()
          .meta({ description: 'Allows to restore snapshot of indices with unavailable shards' })
          .exactOptional(),
        rename_alias_pattern: z
          .string()
          .max(4096)
          .meta({ description: 'Rename pattern for aliases' })
          .exactOptional(),
        rename_alias_replacement: z
          .string()
          .max(4096)
          .meta({ description: 'Rename replacement for aliases' })
          .exactOptional(),
        rename_pattern: z
          .string()
          .max(4096)
          .meta({ description: 'Rename pattern for indices' })
          .exactOptional(),
        rename_replacement: z
          .string()
          .max(4096)
          .meta({ description: 'Rename replacement for indices' })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
        ignore_unavailable: z
          .boolean()
          .meta({ description: 'Ignore indices that are missing or closed' })
          .exactOptional(),
        include_aliases: z.boolean().meta({ description: 'Include aliases' }).exactOptional(),
        indices: z
          .string()
          .max(4096)
          .meta({ description: 'Comma-separated list of index patterns to check' }),
        rename_pattern: z
          .string()
          .max(4096)
          .meta({ description: 'Rename pattern for indices' })
          .exactOptional(),
        rename_replacement: z
          .string()
          .max(4096)
          .meta({ description: 'Rename replacement for indices' })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      limit: z
        .int()
        .min(1)
        .max(5000)
        .default(100)
        .meta({ description: 'Limit for number of results' })
        .exactOptional(),
      offset: z
        .int()
        .min(0)
        .default(0)
        .meta({ description: 'Offset for retrieved results based on sort order' })
        .exactOptional(),
      order_by: z
        .string()
        .max(256)
        .default('calls:desc')
        .meta({
          description:
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: blk_read_time, blk_write_time, calls, database_name, local_blks_dirtied, local_blks_hit, local_blks_read, local_blks_written, max_plan_time, max_time, mean_plan_time, mean_time, min_plan_time, min_time, query, queryid, rows, shared_blks_dirtied, shared_blks_hit, shared_blks_read, shared_blks_written, stddev_plan_time, stddev_time, temp_blks_read, temp_blks_written, total_plan_time, total_time, user_name, wal_bytes, wal_fpi, wal_records',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      database: z.string().max(63).meta({ description: 'Service database name' }),
      pool_mode: z
        .enum(['session', 'transaction', 'statement'])
        .default('transaction')
        .meta({ description: 'PGBouncer pool mode' })
        .exactOptional(),
      pool_name: z.string().max(63).meta({ description: 'Connection pool name' }),
      pool_size: z
        .int()
        .min(1)
        .max(10000)
        .default(10)
        .meta({ description: "Size of PGBouncer's PostgreSQL side connection pool" })
        .exactOptional(),
      username: z.string().max(64).meta({ description: 'Service username' }).exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      pool_name: z.string(),
      database: z.string().max(63).meta({ description: 'Service database name' }).exactOptional(),
      pool_mode: z
        .enum(['session', 'transaction', 'statement'])
        .meta({ description: 'PGBouncer pool mode' })
        .exactOptional(),
      pool_size: z
        .int()
        .min(1)
        .max(10000)
        .meta({ description: "Size of PGBouncer's PostgreSQL side connection pool" })
        .exactOptional(),
      username: z.string().max(64).meta({ description: 'Service username' }).exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), pool_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      build_id: z
        .string()
        .max(36)
        .meta({
          description:
            'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
        })
        .exactOptional(),
      limit: z
        .int()
        .min(1)
        .max(500)
        .default(100)
        .meta({ description: 'How many log entries to receive at most' })
        .exactOptional(),
      log_type: z
        .enum(['application-build', 'application-run'])
        .meta({
          description:
            'Filter to entries of a specific application log type. Only supported for application services. When omitted on application services, runtime logs (application-run) are returned.',
        })
        .exactOptional(),
      offset: z.string().max(128).meta({ description: 'Opaque offset identifier' }).exactOptional(),
      severity: z
        .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
        .meta({ description: 'Filter to entries with severity at least as severe as this value' })
        .exactOptional(),
      sort_order: z
        .enum(['desc', 'asc'])
        .default('desc')
        .meta({ description: 'Sort order for log messages' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      tags: z.object({}).meta({ description: 'Set of resource tags' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      tags: z.object({}).meta({ description: 'Set of resource tags' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      kafka_topic_name: z
        .string()
        .max(249)
        .meta({ description: 'Metrics at Kafka service topic level' })
        .exactOptional(),
      period: z
        .enum(['hour', 'day', 'week', 'month', 'year'])
        .default('hour')
        .meta({ description: 'Metrics time period' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      pid: z.int().min(0).meta({ description: 'Database server connection ID' }).exactOptional(),
      terminate: z
        .boolean()
        .default(false)
        .meta({ description: 'Request immediate termination instead of soft cancel' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), include_secrets: z.stringbool().exactOptional() }))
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
    z.object({
      project: z.string(),
      cloud: z.string().max(256).meta({ description: 'Target cloud' }).exactOptional(),
      cmk_id: z
        .string()
        .length(36)
        .meta({ description: 'Customer Managed Key identifier (CMK ID)' })
        .exactOptional(),
      copy_tags: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If this is a forked service, copy tags from the source service. If request contains additional tags, the tags copied from source are updated with them.',
        })
        .exactOptional(),
      disk_space_mb: z
        .int()
        .min(0)
        .meta({ description: 'Megabytes of disk space for data storage' })
        .exactOptional(),
      group_name: z
        .string()
        .max(256)
        .meta({ description: 'Service group name (DEPRECATED: do not use)' })
        .exactOptional(),
      maintenance: z
        .object({
          dow: z
            .enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])
            .meta({ description: 'Day of week for installing updates' })
            .exactOptional(),
          time: z
            .string()
            .length(8)
            .meta({ description: 'Time for installing updates, UTC' })
            .exactOptional(),
        })
        .meta({ description: 'Automatic maintenance settings' })
        .exactOptional(),
      plan: z.string().max(128).meta({ description: 'Subscription plan' }),
      project_vpc_id: z.string().length(36).meta({ description: 'Project VPC ID' }).exactOptional(),
      service_integrations: z
        .array(
          z.object({
            dest_endpoint_id: z
              .string()
              .max(36)
              .meta({ description: 'Integration destination endpoint ID' })
              .exactOptional(),
            dest_project: z
              .string()
              .max(63)
              .meta({ description: 'Defaults to project in the request path' })
              .exactOptional(),
            dest_service: z
              .string()
              .max(64)
              .meta({ description: 'Destination service name' })
              .exactOptional(),
            integration_type: z
              .enum([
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
              ])
              .meta({ description: 'Service integration type' }),
            source_endpoint_id: z
              .string()
              .max(36)
              .meta({ description: 'Integration source endpoint ID' })
              .exactOptional(),
            source_project: z
              .string()
              .max(63)
              .meta({ description: 'Defaults to project in the request path' })
              .exactOptional(),
            source_service: z
              .string()
              .max(64)
              .meta({ description: 'Source service name' })
              .exactOptional(),
            user_config: z
              .object({})
              .meta({ description: 'Service type-specific settings' })
              .exactOptional(),
          }),
        )
        .max(64)
        .meta({
          description:
            'Service integrations to enable for the service. Some integration types affect how a service is created and they must be provided as part of the creation call instead of being defined later.',
        })
        .exactOptional(),
      service_name: z.string().min(1).max(64).meta({ description: 'Service name' }),
      service_type: z.string().max(64).meta({ description: 'Service type code' }),
      static_ips: z
        .array(z.string())
        .max(128)
        .meta({ description: 'Static IP addresses to associate with the service' })
        .exactOptional(),
      tags: z.object({}).meta({ description: 'Set of resource tags' }).exactOptional(),
      tech_emails: z
        .array(z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }))
        .max(10)
        .meta({ description: 'List of service technical email addresses' })
        .exactOptional(),
      termination_protection: z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      user_config: z
        .object({})
        .meta({ description: 'Service type-specific settings' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      maxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(250)
        .exactOptional(),
      after: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      database: z.string().max(40).meta({ description: 'Service database name' }),
      lc_collate: z
        .string()
        .max(128)
        .default('en_US.UTF-8')
        .meta({ description: 'Default string sort order (LC_COLLATE) for PostgreSQL database' })
        .exactOptional(),
      lc_ctype: z
        .string()
        .max(128)
        .default('en_US.UTF-8')
        .meta({
          description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), dbname: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      include_secrets: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      allow_unclean_poweroff: z.stringbool().default(true).exactOptional(),
      cloud: z.string().max(256).meta({ description: 'Target cloud' }).exactOptional(),
      cmk_id: z
        .string()
        .length(36)
        .meta({ description: 'Customer Managed Key identifier (CMK ID)' })
        .exactOptional(),
      disk_space_mb: z
        .int()
        .min(0)
        .meta({ description: 'Megabytes of disk space for data storage' })
        .exactOptional(),
      group_name: z
        .string()
        .max(256)
        .meta({ description: 'Service group name (DEPRECATED: do not use)' })
        .exactOptional(),
      karapace: z
        .boolean()
        .meta({
          description: 'Switch the service to use Karapace for schema registry and REST proxy',
        })
        .exactOptional(),
      maintenance: z
        .object({
          dow: z
            .enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])
            .meta({ description: 'Day of week for installing updates' })
            .exactOptional(),
          time: z
            .string()
            .length(8)
            .meta({ description: 'Time for installing updates, UTC' })
            .exactOptional(),
        })
        .meta({ description: 'Automatic maintenance settings' })
        .exactOptional(),
      plan: z.string().max(128).meta({ description: 'Subscription plan' }).exactOptional(),
      powered: z
        .boolean()
        .meta({ description: 'Power-on the service (true) or power-off (false)' })
        .exactOptional(),
      project_vpc_id: z.string().length(36).meta({ description: 'Project VPC ID' }).exactOptional(),
      schema_registry_authz: z
        .boolean()
        .meta({ description: 'Enable or disable Schema Registry authorization' })
        .exactOptional(),
      tech_emails: z
        .array(z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }))
        .max(10)
        .meta({ description: 'List of service technical email addresses' })
        .exactOptional(),
      termination_protection: z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      user_config: z
        .object({})
        .meta({ description: 'Service type-specific settings' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      kafka_topic_name: z
        .string()
        .max(249)
        .meta({ description: 'Metrics at Kafka service topic level' })
        .exactOptional(),
      period: z
        .enum(['hour', 'day', 'week', 'month', 'year'])
        .default('hour')
        .meta({ description: 'Metrics time period' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      principals: z
        .array(z.string())
        .min(1)
        .max(16)
        .meta({ description: 'ARNs of principals allowed connecting to the service' }),
      supported_regions: z
        .array(z.string())
        .min(0)
        .max(64)
        .meta({
          description: 'List of AWS regions to allow cross-region privatelink connections from',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      principals: z
        .array(z.string())
        .min(1)
        .max(16)
        .meta({ description: 'ARNs of principals allowed connecting to the service' })
        .exactOptional(),
      supported_regions: z
        .array(z.string())
        .min(0)
        .max(64)
        .meta({
          description: 'List of AWS regions to allow cross-region privatelink connections from',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        privatelink_connection_id: z.string(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        privatelink_connection_id: z.string(),
        user_ip_address: z
          .string()
          .max(15)
          .meta({ description: '(Private) IP address of Privatelink endpoint' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      user_subscription_ids: z
        .array(z.string())
        .max(16)
        .meta({ description: 'IDs of Azure subscriptions allowed to connect to the service' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      user_subscription_ids: z
        .array(z.string())
        .max(16)
        .meta({ description: 'IDs of Azure subscriptions allowed to connect to the service' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
      z.object({
        project: z.string(),
        service_name: z.string(),
        privatelink_connection_id: z.string(),
        user_ip_address: z
          .string()
          .max(15)
          .meta({ description: '(Private) IP address of Private Service Connect endpoint' }),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      limit: z
        .int()
        .min(1)
        .max(5000)
        .default(100)
        .meta({ description: 'Limit for number of results' })
        .exactOptional(),
      offset: z
        .int()
        .min(0)
        .default(0)
        .meta({ description: 'Offset for retrieved results based on sort order' })
        .exactOptional(),
      order_by: z
        .string()
        .max(256)
        .default('client_id:desc')
        .meta({
          description:
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc.',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      service_type: z.string().max(64).meta({ description: 'Service type code' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      create_searchable_snapshot: z
        .object({
          indices: z
            .string()
            .max(1000)
            .meta({
              description:
                'The indices to move to a searchable snapshot. Use , to create a list of indexes, * to specify an index pattern, and - to exclude certain indexes.',
            }),
        })
        .meta({ description: 'Move indices to a searchable snaphshot' })
        .exactOptional(),
      create_user_backup: z
        .object({ backup_name: z.string().max(256).meta({ description: 'The output file name.' }) })
        .meta({ description: 'Payload to be used with create_user_backup' })
        .exactOptional(),
      dataset_import: z
        .object({
          dataset_name: z
            .literal('pagila')
            .meta({
              description:
                'Name of the dataset to import to PostgreSQL database. Used with dataset_import.',
            }),
        })
        .meta({ description: 'Payload to be used with dataset_import' })
        .exactOptional(),
      migration_check: z
        .object({
          ignore_dbs: z
            .string()
            .max(2048)
            .meta({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL and PostgreSQL only at the moment)',
            })
            .exactOptional(),
          ignore_roles: z
            .string()
            .max(2048)
            .meta({
              description:
                'Comma-separated list of database roles, which should be ignored during migration (supported by PostgreSQL only at the moment)',
            })
            .exactOptional(),
          method: z
            .enum(['dump', 'replication'])
            .meta({
              description:
                'The migration method to be used (currently supported only by Redis, MySQL and PostgreSQL service types)',
            })
            .exactOptional(),
          source_project_name: z
            .string()
            .max(63)
            .meta({ description: 'Project name' })
            .exactOptional(),
          source_service_name: z
            .string()
            .min(1)
            .max(64)
            .meta({ description: 'Service name' })
            .exactOptional(),
          source_service_uri: z
            .string()
            .max(512)
            .meta({
              description:
                'Service URI of the source MySQL or PostgreSQL database with admin credentials. Used with migration_check.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Payload to be used with migration_check' })
        .exactOptional(),
      target_version: z
        .string()
        .max(32)
        .meta({ description: "Deprecated! Use 'upgrade_check' field" })
        .exactOptional(),
      task_type: z
        .enum([
          'upgrade_check',
          'migration_check',
          'dataset_import',
          'create_user_backup',
          'create_searchable_snapshot',
        ])
        .meta({ description: 'Service task type' }),
      upgrade_check: z
        .object({
          async: z
            .boolean()
            .default(true)
            .meta({ description: 'Run task asynchronously and return immediately' })
            .exactOptional(),
          target_version: z
            .string()
            .max(32)
            .meta({ description: 'Target version used with upgrade_check' }),
        })
        .meta({ description: 'Payload to be used with upgrade_check' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), service_name: z.string(), task_id: z.string() }))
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      access_control: z
        .object({
          pg_allow_replication: z
            .boolean()
            .meta({ description: 'Enable REPLICATION role option' })
            .exactOptional(),
          redis_acl_categories: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Command category rules' })
            .exactOptional(),
          redis_acl_channels: z
            .array(z.string())
            .max(256)
            .meta({
              description:
                'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            })
            .exactOptional(),
          redis_acl_commands: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Rules for individual commands' })
            .exactOptional(),
          redis_acl_keys: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Key access rules' })
            .exactOptional(),
          valkey_acl_categories: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Command category rules' })
            .exactOptional(),
          valkey_acl_channels: z
            .array(z.string())
            .max(256)
            .meta({
              description:
                'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            })
            .exactOptional(),
          valkey_acl_commands: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Rules for individual commands' })
            .exactOptional(),
          valkey_acl_databases: z
            .array(z.string())
            .max(1024)
            .meta({
              description:
                "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
            })
            .exactOptional(),
          valkey_acl_keys: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Key access rules' })
            .exactOptional(),
        })
        .meta({
          description:
            'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
        })
        .exactOptional(),
      authentication: z
        .enum(['null', 'caching_sha2_password', 'mysql_native_password'])
        .meta({
          description:
            "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
        })
        .exactOptional(),
      mysql_grants: z
        .array(z.string())
        .max(28)
        .meta({ description: 'MySQL grants for the service user' })
        .exactOptional(),
      username: z.string().max(64).meta({ description: 'Service username' }),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      service_username: z.string(),
      include_secrets: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      service_username: z.string(),
      access_control: z
        .object({
          pg_allow_replication: z
            .boolean()
            .meta({ description: 'Enable REPLICATION role option' })
            .exactOptional(),
          redis_acl_categories: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Command category rules' })
            .exactOptional(),
          redis_acl_channels: z
            .array(z.string())
            .max(256)
            .meta({
              description:
                'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            })
            .exactOptional(),
          redis_acl_commands: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Rules for individual commands' })
            .exactOptional(),
          redis_acl_keys: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Key access rules' })
            .exactOptional(),
          valkey_acl_categories: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Command category rules' })
            .exactOptional(),
          valkey_acl_channels: z
            .array(z.string())
            .max(256)
            .meta({
              description:
                'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
            })
            .exactOptional(),
          valkey_acl_commands: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Rules for individual commands' })
            .exactOptional(),
          valkey_acl_databases: z
            .array(z.string())
            .max(1024)
            .meta({
              description:
                "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
            })
            .exactOptional(),
          valkey_acl_keys: z
            .array(z.string())
            .max(256)
            .meta({ description: 'Key access rules' })
            .exactOptional(),
        })
        .meta({
          description:
            'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
        })
        .exactOptional(),
      authentication: z
        .enum(['null', 'caching_sha2_password', 'mysql_native_password'])
        .meta({
          description:
            "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
        })
        .exactOptional(),
      new_password: z
        .string()
        .min(8)
        .max(256)
        .meta({ description: 'New password' })
        .exactOptional(),
      operation: z
        .enum(['acknowledge-renewal', 'reset-credentials', 'set-access-control'])
        .meta({ description: 'Operation type' }),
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
  .input(z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }))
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
    z.object({
      project: z.string(),
      dest_endpoint_id: z
        .string()
        .max(36)
        .meta({ description: 'Integration destination endpoint ID' })
        .exactOptional(),
      dest_project: z
        .string()
        .max(63)
        .meta({ description: 'Defaults to project in the request path' })
        .exactOptional(),
      dest_service: z
        .string()
        .max(64)
        .meta({ description: 'Destination service name' })
        .exactOptional(),
      integration_type: z
        .enum([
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
        ])
        .meta({ description: 'Service integration type' }),
      source_endpoint_id: z
        .string()
        .max(36)
        .meta({ description: 'Integration source endpoint ID' })
        .exactOptional(),
      source_project: z
        .string()
        .max(63)
        .meta({ description: 'Defaults to project in the request path' })
        .exactOptional(),
      source_service: z
        .string()
        .max(64)
        .meta({ description: 'Source service name' })
        .exactOptional(),
      user_config: z
        .object({})
        .meta({ description: 'Service type-specific settings' })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), integration_id: z.string() }))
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
    z.object({
      project: z.string(),
      integration_id: z.string(),
      user_config: z.object({}).meta({ description: 'Service integration settings' }),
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
  .input(z.object({ project: z.string(), integration_id: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      endpoint_name: z.string().min(1).max(40).meta({ description: 'Integration endpoint name' }),
      endpoint_type: z
        .enum([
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
        ])
        .meta({ description: 'Service integration endpoint type' }),
      user_config: z.object({}).meta({ description: 'Service integration endpoint settings' }),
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
    z.object({
      project: z.string(),
      integration_endpoint_id: z.string(),
      include_secrets: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      integration_endpoint_id: z.string(),
      user_config: z.object({}).meta({ description: 'Service integration endpoint settings' }),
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
  .input(z.object({ project: z.string(), integration_endpoint_id: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), service_name: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      static_ip_address_id: z.string(),
      service_name: z.string().min(1).max(64).meta({ description: 'Service name' }),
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
  .input(z.object({ project: z.string(), static_ip_address_id: z.string() }))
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
  .input(z.object({ project: z.string() }))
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
  .input(z.object({ project: z.string(), static_ip_address_id: z.string() }))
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
    z.object({
      project: z.string(),
      static_ip_address_id: z.string(),
      termination_protection: z
        .boolean()
        .meta({ description: 'Static IP address is protected against deletion' })
        .exactOptional(),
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
  .input(z.object({ project: z.string() }))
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
    z.object({
      project: z.string(),
      cloud_name: z.string().max(256).meta({ description: 'Target cloud' }),
      termination_protection: z
        .boolean()
        .meta({ description: 'Static IP address is protected against deletion' })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      service_name: z.string(),
      comment: z.string().meta({ description: 'Validation comment' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
