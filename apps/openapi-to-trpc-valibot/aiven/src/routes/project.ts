import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectAiGatewayKeys: t.procedure
    .input(
      v.object({
        project: v.string(),
        include_revoked: v.optional(v.boolean()),
        include_expired: v.optional(v.boolean()),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(999))),
        order_by: v.optional(v.picklist(['asc', 'desc'])),
        owner_user_id: v.optional(v.string()),
        owner_type: v.optional(v.picklist(['human', 'application_user'])),
      }),
    )
    .output(AIGatewayKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectAiGatewayKeys: t.procedure
    .input(
      v.object({
        project: v.string(),
        budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description("Caps on the key's spend, unless left as they are"),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Longer description on how the key is used'),
          ),
        ),
        expiry_time: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('Time the key expires, or null for a key that never expires'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
          v.description('Short human readable identifier for the key'),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(20)),
            v.description('User ID of the key owner; defaults to the calling user'),
          ),
        ),
      }),
    )
    .output(AIGatewayKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(v.object({ project: v.string(), key_id: v.string() }))
    .output(AIGatewayKeyGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(v.object({ project: v.string(), key_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(
      v.object({
        project: v.string(),
        key_id: v.string(),
        budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description("Caps on the key's spend, unless left as they are"),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Longer description on how the key is used'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description('Short human readable identifier for the key'),
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(20)),
            v.description('User ID of the new key owner'),
          ),
        ),
      }),
    )
    .output(AIGatewayKeyUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeyOwners: t.procedure
    .input(
      v.object({
        project: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(999))),
        order_by: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(AIGatewayKeyOwnerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayModels: t.procedure
    .input(v.object({ project: v.string() }))
    .output(AIGatewayModelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayBudget: t.procedure
    .input(v.object({ project: v.string() }))
    .output(AIGatewayProjectBudgetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectAiGatewayBudget: t.procedure
    .input(v.object({ project: v.string() }))
    .output(AIGatewayProjectBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayUsage: t.procedure
    .input(
      v.object({
        project: v.string(),
        key_id: v.optional(v.string()),
        starting_time: v.optional(v.string()),
        ending_time: v.optional(v.string()),
        granularity: v.optional(v.picklist(['minute', 'hour', 'day']), 'day'),
      }),
    )
    .output(AIGatewayUsageGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectClouds: t.procedure
    .input(v.object({ project: v.string(), sort_by_proximity: v.optional(v.boolean(), true) }))
    .output(ListProjectCloudsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcPeeringConnectionTypes: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ListProjectVpcPeeringConnectionTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAlerts: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectAlertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProject: t.procedure.output(ProjectListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProject: t.procedure
    .input(ProjectCreateRequestBodySchema)
    .output(ProjectCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProject: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProject: t.procedure
    .input(
      v.object({
        project: v.string(),
        account_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Account ID')),
        ),
        add_account_owners_admin_access: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] If account_id is set, grant account owner team admin access to this project. This flag is ignored and assumed true.',
            ),
          ),
        ),
        address_lines: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(3)),
            v.description('[DEPRECATED] Address lines'),
          ),
        ),
        billing_address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'DEPRECATED: use split address fields like company, address_lines, zip_code, city and state instead',
            ),
          ),
        ),
        billing_currency: v.optional(
          v.pipe(
            v.picklist([
              'AUD',
              'CAD',
              'CHF',
              'DKK',
              'EUR',
              'GBP',
              'JPY',
              'NOK',
              'NZD',
              'SEK',
              'SGD',
              'USD',
            ]),
            v.description('[DEPRECATED] Billing currency'),
          ),
        ),
        billing_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('[DEPRECATED] List of project billing email addresses'),
          ),
        ),
        billing_extra_text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              '[DEPRECATED] Extra text to be included in all project invoices, e.g. purchase order or cost center number',
            ),
          ),
        ),
        billing_group_id: v.optional(
          v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Billing group ID')),
        ),
        card_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('[DEPRECATED] Credit card ID'),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('[DEPRECATED] Address city'),
          ),
        ),
        cloud: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Target cloud')),
        ),
        company: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(83)),
            v.description('[DEPRECATED] Name of company'),
          ),
        ),
        country_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2)),
            v.description('[DEPRECATED] Two letter country code for billing country'),
          ),
        ),
        project_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project name')),
        ),
        state: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('[DEPRECATED] Address state'),
          ),
        ),
        tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('List of project tech email addresses'),
          ),
        ),
        vat_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('[DEPRECATED] EU VAT Identification Number'),
          ),
        ),
        zip_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('[DEPRECATED] Address zip code'),
          ),
        ),
      }),
    )
    .output(ProjectUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProject: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectDownloadSbomFileFormatDownloadCookie: t.procedure
    .input(v.object({ project: v.string(), file_format: v.string(), download_cookie: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectGenerateSbomDownloadUrlFileFormat: t.procedure
    .input(v.object({ project: v.string(), file_format: v.string() }))
    .output(ProjectGenerateSbomDownloadUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectEvents: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectGetEventLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInvite: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInviteInviteVerificationCode: t.procedure
    .input(v.object({ project: v.string(), invite_verification_code: v.string() }))
    .output(ProjectInviteAcceptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectInviteInvitedEmail: t.procedure
    .input(v.object({ project: v.string(), invited_email: v.string() }))
    .output(ProjectInviteDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPrivatelinkAvailability: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectPrivatelinkAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlans: t.procedure
    .input(v.object({ project: v.string(), service_type: v.string() }))
    .output(ProjectServicePlanListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloud: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_type: v.string(),
        service_plan: v.string(),
        cloud: v.string(),
      }),
    )
    .output(ProjectServicePlanPriceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlansServicePlan: t.procedure
    .input(v.object({ project: v.string(), service_type: v.string(), service_plan: v.string() }))
    .output(ProjectServicePlanSpecsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceType: t.procedure
    .input(v.object({ project: v.string(), service_type: v.string() }))
    .output(ProjectServiceTypesGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectServiceTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectTags: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectTags: t.procedure
    .input(
      v.object({
        project: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectTagsReplaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectTags: t.procedure
    .input(
      v.object({
        project: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectTagsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectUsers: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectUserUserEmail: t.procedure
    .input(v.object({ project: v.string(), user_email: v.string() }))
    .output(ProjectUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectUserUserEmail: t.procedure
    .input(v.object({ project: v.string(), user_email: v.string() }))
    .output(ProjectUserRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcs: t.procedure
    .input(v.object({ project: v.string() }))
    .output(VpcListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcs: t.procedure
    .input(
      v.object({
        project: v.string(),
        cloud_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Target cloud')),
        network_cidr: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(18)),
          v.description('IPv4 network range CIDR'),
        ),
        peering_connections: v.pipe(
          v.pipe(
            v.array(
              v.object({
                peer_azure_app_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
                    ),
                  ),
                ),
                peer_azure_tenant_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('Azure tenant id in UUID4 form'),
                  ),
                ),
                peer_cloud_account: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                  ),
                ),
                peer_region: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
                    ),
                  ),
                ),
                peer_resource_group: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('Azure resource group name of the peered VPC'),
                  ),
                ),
                peer_vpc: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                  ),
                ),
                user_peer_network_cidrs: v.optional(
                  v.pipe(
                    v.pipe(v.array(v.string()), v.maxLength(128)),
                    v.description(
                      'List of private IPv4 ranges to route through the peering connection',
                    ),
                  ),
                ),
              }),
            ),
            v.maxLength(128),
          ),
          v.description('List of peering connection requests for the VPC'),
        ),
      }),
    )
    .output(VpcCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcsProjectVpcId: t.procedure
    .input(v.object({ project: v.string(), project_vpc_id: v.string() }))
    .output(VpcGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcId: t.procedure
    .input(v.object({ project: v.string(), project_vpc_id: v.string() }))
    .output(VpcDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcsProjectVpcIdPeeringConnections: t.procedure
    .input(
      v.object({
        project: v.string(),
        project_vpc_id: v.string(),
        peer_azure_app_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
            ),
          ),
        ),
        peer_azure_tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Azure tenant id in UUID4 form'),
          ),
        ),
        peer_cloud_account: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
          ),
        ),
        peer_region: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
            ),
          ),
        ),
        peer_resource_group: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Azure resource group name of the peered VPC'),
          ),
        ),
        peer_vpc: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
          ),
        ),
        user_peer_network_cidrs: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('List of private IPv4 ranges to route through the peering connection'),
          ),
        ),
      }),
    )
    .output(VpcPeeringConnectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpc:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          project_vpc_id: v.string(),
          peer_cloud_account: v.string(),
          peer_vpc: v.string(),
        }),
      )
      .output(VpcPeeringConnectionDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      v.object({
        project: v.string(),
        project_vpc_id: v.string(),
        add: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  cidr: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(18)),
                    v.description('IPv4 network range CIDR'),
                  ),
                  peer_cloud_account: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                    ),
                  ),
                  peer_resource_group: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1024)),
                      v.description('Azure resource group name of the peered VPC'),
                    ),
                  ),
                  peer_vpc: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                    ),
                  ),
                }),
              ),
              v.maxLength(128),
            ),
            v.description('CIDRs to add using a specific peering connection'),
          ),
        ),
        delete: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description(
              "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
            ),
          ),
        ),
      }),
    )
    .output(VpcPeeringConnectionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegion:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          project_vpc_id: v.string(),
          peer_cloud_account: v.string(),
          peer_vpc: v.string(),
          peer_region: v.string(),
        }),
      )
      .output(VpcPeeringConnectionWithRegionDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpc:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          project_vpc_id: v.string(),
          peer_cloud_account: v.string(),
          peer_resource_group: v.string(),
          peer_vpc: v.string(),
        }),
      )
      .output(VpcPeeringConnectionWithResourceGroupDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefresh: t.procedure
    .input(v.object({ project: v.string(), project_vpc_id: v.string() }))
    .output(VpcPeeringConnectionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectCredits: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectCreditsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectCredits: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectCreditsClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      v.object({ project: v.string(), invoice_number: v.string(), download_cookie: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoice: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectKmsCa: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectKmsGetCAResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkIdAccessCheck: t.procedure
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKAccessCheckTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksAccessors: t.procedure
    .input(v.object({ project: v.string() }))
    .output(CMKAccessorsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmks: t.procedure
    .input(v.object({ project: v.string() }))
    .output(CMKListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmks: t.procedure
    .input(
      v.object({
        project: v.string(),
        default_cmk: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Mark the created CMK as default for all newly created services.'),
          ),
        ),
        provider: v.pipe(v.picklist(['aws', 'azure', 'gcp', 'oci']), v.description('CMK provider')),
        resource: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description('Resource name'),
        ),
      }),
    )
    .output(CMKCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkId: t.procedure
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkId: t.procedure
    .input(
      v.object({
        project: v.string(),
        cmk_id: v.string(),
        default_cmk: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Mark the created CMK as default for all newly created services.'),
          ),
        ),
      }),
    )
    .output(CMKUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSecretsCmksCmkId: t.procedure
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkIdServiceAssociations: t.procedure
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKServiceAssociationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameApplicationRedeploy: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseCurrentQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        database: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(250)),
          v.description('Service database name'),
        ),
        query: v.pipe(v.pipe(v.string(), v.maxCodePoints(20000)), v.description('Query')),
      }),
    )
    .output(ServiceClickHouseQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseDatabaseListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        database: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Service database name'),
        ),
      }),
    )
    .output(ServiceClickHouseDatabaseCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseDbDatabase: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), database: v.string() }))
    .output(ServiceClickHouseDatabaseDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameClickhouseUserUserUuidPassword: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        user_uuid: v.string(),
        password: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('User password')),
      }),
    )
    .output(ServiceClickHousePasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQueryStats: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        order_by: v.optional(
          v.picklist([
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
          ]),
          'total_time:desc',
        ),
      }),
    )
    .output(ServiceClickHouseQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuid: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), role_uuid: v.string() }))
    .output(ServiceClickHouseRoleDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseRole: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseRoleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseTieredStorageSummary: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('User name')),
        password: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('User password')),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  uuid: v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Role uuid')),
                }),
              ),
              v.maxLength(50),
            ),
            v.description('User roles'),
          ),
        ),
      }),
    )
    .output(ServiceClickHouseUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseUserUserUuid: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), user_uuid: v.string() }))
    .output(ServiceClickHouseUserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkCancelApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkCancelJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkListApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_version: v.optional(
          v.pipe(
            v.object({
              sinks: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      create_table: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(4096)),
                        v.description('The CREATE TABLE statement'),
                      ),
                      integration_id: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.codePoints(36)),
                          v.description('Integration ID'),
                        ),
                      ),
                    }),
                  ),
                  v.maxLength(64),
                ),
                v.description('Sinks'),
              ),
              sources: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      create_table: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(4096)),
                        v.description('The CREATE TABLE statement'),
                      ),
                      integration_id: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.codePoints(36)),
                          v.description('Integration ID'),
                        ),
                      ),
                    }),
                  ),
                  v.maxLength(64),
                ),
                v.description('Sources'),
              ),
              statement: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50000)),
                v.description('The INSERT INTO SQL statement that will be performed as a job'),
              ),
            }),
            v.description('Flink ApplicationVersion'),
          ),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkCreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkListApplicationDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        parallelism: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)), 1),
          v.description(
            'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
          ),
        ),
        restart_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Specifies whether a Flink Job is restarted in case it fails'),
        ),
        starting_savepoint: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('Job savepoint'),
          ),
        ),
        version_id: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('ApplicationVersion ID'),
        ),
      }),
    )
    .output(ServiceFlinkCreateApplicationDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersion: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        sinks: v.pipe(
          v.pipe(
            v.array(
              v.object({
                create_table: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(4096)),
                  v.description('The CREATE TABLE statement'),
                ),
                integration_id: v.optional(
                  v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Integration ID')),
                ),
              }),
            ),
            v.maxLength(64),
          ),
          v.description('Sinks'),
        ),
        sources: v.pipe(
          v.pipe(
            v.array(
              v.object({
                create_table: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(4096)),
                  v.description('The CREATE TABLE statement'),
                ),
                integration_id: v.optional(
                  v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Integration ID')),
                ),
              }),
            ),
            v.maxLength(64),
          ),
          v.description('Sources'),
        ),
        statement: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50000)),
          v.description('The INSERT INTO SQL statement that will be performed as a job'),
        ),
      }),
    )
    .output(ServiceFlinkCreateApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkListJarApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkCreateJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkListJarApplicationDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        entry_class: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The fully qualified name of the entry class to pass during Flink job submission through the entryClass parameter',
            ),
          ),
        ),
        parallelism: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)), 1),
          v.description(
            'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
          ),
        ),
        program_args: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(32)),
            v.description(
              'Arguments to pass during Flink job submission through the programArgsList parameter',
            ),
          ),
        ),
        restart_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Specifies whether a Flink Job is restarted in case it fails'),
        ),
        starting_savepoint: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('Job savepoint'),
          ),
        ),
        version_id: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('ApplicationVersion ID'),
        ),
      }),
    )
    .output(ServiceFlinkCreateJarApplicationDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersion: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkCreateJarApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkGetApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkUpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkDeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkGetApplicationDeploymentResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkDeleteApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          application_version_id: v.string(),
        }),
      )
      .output(ServiceFlinkGetApplicationVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          application_version_id: v.string(),
        }),
      )
      .output(ServiceFlinkDeleteApplicationVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkGetJarApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkUpdateJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkDeleteJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkGetJarApplicationDeploymentResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          application_version_id: v.string(),
        }),
      )
      .output(ServiceFlinkGetJarApplicationVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          application_version_id: v.string(),
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJobJobId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), job_id: v.string() }))
    .output(ServiceFlinkJobDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJob: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkJobsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkOverview: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkOverviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkStopApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkStopJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidate: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        sinks: v.pipe(
          v.pipe(
            v.array(
              v.object({
                create_table: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(4096)),
                  v.description('The CREATE TABLE statement'),
                ),
                integration_id: v.optional(
                  v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Integration ID')),
                ),
              }),
            ),
            v.maxLength(64),
          ),
          v.description('Sinks'),
        ),
        sources: v.pipe(
          v.pipe(
            v.array(
              v.object({
                create_table: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(4096)),
                  v.description('The CREATE TABLE statement'),
                ),
                integration_id: v.optional(
                  v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Integration ID')),
                ),
              }),
            ),
            v.maxLength(64),
          ),
          v.description('Sources'),
        ),
        statement: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50000)),
            v.description('The INSERT INTO SQL statement that will be performed as a job'),
          ),
        ),
      }),
    )
    .output(ServiceFlinkValidateApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAcl: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameAcl: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        permission: v.pipe(
          v.picklist(['admin', 'read', 'readwrite', 'write']),
          v.description(
            'Permission of an Aiven Kafka ACL entry, as opposed to a Kafka-native one.',
          ),
        ),
        topic: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Topic name pattern'),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Username'),
        ),
      }),
    )
    .output(ServiceKafkaAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameAclKafkaAclId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }))
    .output(ServiceKafkaAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectors: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaConnectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectors: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        'connector.class': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The Java class for the connector'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Unique name for the connector'),
        ),
      }),
    )
    .output(ServiceKafkaConnectCreateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        connector_name: v.string(),
        'connector.class': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The Java class for the connector'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Unique name for the connector'),
        ),
      }),
    )
    .output(ServiceKafkaConnectEditConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectDeleteConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAvailableConnectors: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaConnectGetAvailableConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfiguration: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectGetConnectorConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorsConnectorNameStatus: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectGetConnectorStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNamePause: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectPauseConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameRestart: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectRestartConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestart: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        connector_name: v.string(),
        task_id: v.string(),
      }),
    )
    .output(ServiceKafkaConnectRestartConnectorTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameResume: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectResumeConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameStop: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectStopConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameValidateCustomPluginClasses: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        plugin_file_id: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('ID of the custom plugin file to check against the service.'),
        ),
      }),
    )
    .output(ServiceKafkaConnectValidateCustomPluginClassesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaNativeAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        host: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(256)), '*'),
          v.description('the host or * for all hosts'),
        ),
        operation: v.pipe(
          v.picklist([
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
          ]),
          v.description('Operation a Kafka-native ACL grants or denies permission to perform.'),
        ),
        pattern_type: v.pipe(
          v.picklist(['LITERAL', 'PREFIXED']),
          v.description('How a Kafka-native ACL matches its resource name.'),
        ),
        permission_type: v.pipe(
          v.picklist(['ALLOW', 'DENY']),
          v.description('Whether a Kafka-native ACL allows or denies its operation.'),
        ),
        principal: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description("principal is in 'PrincipalType:name' format"),
        ),
        resource_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Resource pattern used to match specified resources'),
        ),
        resource_type: v.pipe(
          v.picklist(['Topic', 'Group', 'Cluster', 'TransactionalId', 'DelegationToken', 'User']),
          v.description('Type of resource a Kafka-native ACL can be applied to.'),
        ),
      }),
    )
    .output(ServiceKafkaNativeAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }))
    .output(ServiceKafkaNativeAclGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }))
    .output(ServiceKafkaNativeAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuota: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaQuotaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        'client\\-id': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
            ),
          ),
        ),
        consumer_byte_rate: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1073741824)),
            v.description(
              'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
            ),
          ),
        ),
        producer_byte_rate: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1073741824)),
            v.description(
              'Defines the bandwidth limit in bytes/sec for each group of clients sharing a quota. Every distinct client group is allocated a specific quota, as defined by the cluster, on a per-broker basis. Exceeding this limit results in client throttling.',
            ),
          ),
        ),
        request_percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Sets the maximum percentage of CPU time that a client group can use on request handler I/O and network threads per broker within a quota window. Exceeding this limit triggers throttling. The quota, expressed as a percentage, also indicates the total allowable CPU usage for the client groups sharing the quota.',
            ),
          ),
        ),
        user: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description(
              'Represents a logical group of clients, assigned a unique name by the client application. Quotas can be applied based on user, client-id, or both. The most relevant quota is chosen for each connection. All connections within a quota group share the same quota.',
            ),
          ),
        ),
      }),
    )
    .output(ServiceKafkaQuotaCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        'client-id': v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    )
    .output(ServiceKafkaQuotaDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuotaDescribe: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        'client-id': v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    )
    .output(ServiceKafkaQuotaDescribeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopic: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotal: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageSummary: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopic: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTopicListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTopic: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        cleanup_policy: v.optional(
          v.pipe(
            v.picklist(['delete', 'compact', 'compact,delete']),
            v.description(
              "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
            ),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cleanup_policy: v.pipe(
                  v.picklist(['delete', 'compact', 'compact,delete']),
                  v.description(
                    "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
                  ),
                ),
                compression_type: v.pipe(
                  v.picklist(['snappy', 'gzip', 'lz4', 'producer', 'uncompressed', 'zstd']),
                  v.description(
                    "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
                  ),
                ),
                delete_retention_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
                  ),
                ),
                diskless_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
                  ),
                ),
                file_delete_delay_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('The time to wait before deleting a file from the filesystem.'),
                ),
                flush_messages: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                  ),
                ),
                flush_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                  ),
                ),
                index_interval_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
                  ),
                ),
                local_retention_bytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
                  ),
                ),
                local_retention_ms: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
                  ),
                ),
                max_compaction_lag_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
                  ),
                ),
                max_message_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
                  ),
                ),
                message_downconversion_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
                  ),
                ),
                message_format_version: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
                  ),
                ),
                message_timestamp_after_max_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
                  ),
                ),
                message_timestamp_before_max_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
                  ),
                ),
                message_timestamp_difference_max_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
                  ),
                ),
                message_timestamp_type: v.pipe(
                  v.picklist(['CreateTime', 'LogAppendTime']),
                  v.description(
                    'Define whether the timestamp in the message is message create time or log append time.',
                  ),
                ),
                min_cleanable_dirty_ratio: v.pipe(
                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                  v.description(
                    'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
                  ),
                ),
                min_compaction_lag_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
                  ),
                ),
                min_insync_replicas: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description(
                    "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
                  ),
                ),
                preallocate: v.pipe(
                  v.boolean(),
                  v.description(
                    'True if we should preallocate the file on disk when creating a new log segment.',
                  ),
                ),
                remote_storage_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
                  ),
                ),
                retention_bytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
                  ),
                ),
                retention_ms: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
                  ),
                ),
                segment_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(14)),
                  v.description(
                    'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
                  ),
                ),
                segment_index_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
                  ),
                ),
                segment_jitter_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
                  ),
                ),
                segment_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description(
                    "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
                  ),
                ),
                unclean_leader_election_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
                  ),
                ),
              }),
            ),
            v.description('Kafka topic configuration'),
          ),
        ),
        min_insync_replicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
            ),
          ),
        ),
        owner_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
            v.description('The user group that owns this topic'),
          ),
        ),
        partitions: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
            v.description('Number of partitions'),
          ),
        ),
        replication: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Number of replicas'),
          ),
        ),
        retention_bytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
            ),
          ),
        ),
        retention_hours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(2562047788015)),
            v.description('DEPRECATED: use config.retention_ms'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  key: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                    v.description('Tag key'),
                  ),
                  value: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
                    v.description('Tag value'),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(25),
            ),
            v.description('Topic tags'),
          ),
        ),
        topic_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('Topic description'),
          ),
        ),
        topic_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Topic name'),
        ),
      }),
    )
    .output(ServiceKafkaTopicCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }))
    .output(ServiceKafkaTopicGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        topic_name: v.string(),
        config: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cleanup_policy: v.pipe(
                  v.picklist(['delete', 'compact', 'compact,delete']),
                  v.description(
                    "The retention policy to use on old segments. Possible values include 'delete', 'compact', or a comma-separated list of them. The default policy ('delete') will discard old segments when their retention time or size limit has been reached. The 'compact' setting will enable log compaction on the topic.",
                  ),
                ),
                compression_type: v.pipe(
                  v.picklist(['snappy', 'gzip', 'lz4', 'producer', 'uncompressed', 'zstd']),
                  v.description(
                    "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
                  ),
                ),
                delete_retention_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The amount of time to retain delete tombstone markers for log compacted topics. This setting also gives a bound on the time in which a consumer must complete a read if they begin from offset 0 to ensure that they get a valid snapshot of the final stage (otherwise delete tombstones may be collected before they complete their scan).',
                  ),
                ),
                diskless_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether diskless should be enabled. This is only available for BYOC services with Diskless feature enabled.',
                  ),
                ),
                file_delete_delay_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('The time to wait before deleting a file from the filesystem.'),
                ),
                flush_messages: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "This setting allows specifying an interval at which we will force an fsync of data written to the log. For example if this was set to 1 we would fsync after every message; if it were 5 we would fsync after every five messages. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                  ),
                ),
                flush_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "This setting allows specifying a time interval at which we will force an fsync of data written to the log. For example if this was set to 1000 we would fsync after 1000 ms had passed. In general we recommend you not set this and use replication for durability and allow the operating system's background flush capabilities as it is more efficient.",
                  ),
                ),
                index_interval_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "This setting controls how frequently Kafka adds an index entry to its offset index. The default setting ensures that we index a message roughly every 4096 bytes. More indexing allows reads to jump closer to the exact position in the log but makes the index larger. You probably don't need to change this.",
                  ),
                ),
                local_retention_bytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum bytes tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the limit is equal to overall retention time. If set to -1, no limit is applied but it's possible only if overall retention is also -1.",
                  ),
                ),
                local_retention_ms: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum time tiered storage will retain segment files locally before it will discard old log segments to free up space. If set to -2, the time limit is equal to overall retention time. If set to -1, no time limit is applied but it's possible only if overall retention is also -1.",
                  ),
                ),
                max_compaction_lag_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The maximum time a message will remain ineligible for compaction in the log. Only applicable for logs that are being compacted.',
                  ),
                ),
                max_message_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "The largest record batch size allowed by Kafka (after compression if compression is enabled). If this is increased and there are consumers older than 0.10.2, the consumers' fetch size must also be increased so that the they can fetch record batches this large. In the latest message format version, records are always grouped into batches for efficiency. In previous message format versions, uncompressed records are not grouped into batches and this limit only applies to a single record in that case.",
                  ),
                ),
                message_downconversion_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. When set to false, broker will not perform down-conversion for consumers expecting an older message format. The broker responds with UNSUPPORTED_VERSION error for consume requests from such older clients. This configuration does not apply to any message format conversion that might be required for replication to followers.',
                  ),
                ),
                message_format_version: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    "Specify the message format version the broker will use to append messages to the logs. The value should be a valid ApiVersion. Some examples are: 0.8.2, 0.9.0.0, 0.10.0, check ApiVersion for more details. By setting a particular message format version, the user is certifying that all the existing messages on disk are smaller or equal than the specified version. Setting this value incorrectly will cause consumers with older versions to break as they will receive messages with a format that they don't understand. Deprecated in Kafka 4.0+: this configuration is removed and any supplied value will be ignored; for services upgraded to 4.0+, the returned value may be 'None'.",
                  ),
                ),
                message_timestamp_after_max_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps later than the broker's timestamp.",
                  ),
                ),
                message_timestamp_before_max_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    "The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. Applies only for messages with timestamps earlier than the broker's timestamp.",
                  ),
                ),
                message_timestamp_difference_max_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message. If message.timestamp.type=CreateTime, a message will be rejected if the difference in timestamp exceeds this threshold. This configuration is ignored if message.timestamp.type=LogAppendTime.',
                  ),
                ),
                message_timestamp_type: v.pipe(
                  v.picklist(['CreateTime', 'LogAppendTime']),
                  v.description(
                    'Define whether the timestamp in the message is message create time or log append time.',
                  ),
                ),
                min_cleanable_dirty_ratio: v.pipe(
                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                  v.description(
                    'This configuration controls how frequently the log compactor will attempt to clean the log (assuming log compaction is enabled). By default we will avoid cleaning a log where more than 50% of the log has been compacted. This ratio bounds the maximum space wasted in the log by duplicates (at 50% at most 50% of the log could be duplicates). A higher ratio will mean fewer, more efficient cleanings but will mean more wasted space in the log. If the max.compaction.lag.ms or the min.compaction.lag.ms configurations are also specified, then the log compactor considers the log to be eligible for compaction as soon as either: (i) the dirty ratio threshold has been met and the log has had dirty (uncompacted) records for at least the min.compaction.lag.ms duration, or (ii) if the log has had dirty (uncompacted) records for at most the max.compaction.lag.ms period.',
                  ),
                ),
                min_compaction_lag_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
                  ),
                ),
                min_insync_replicas: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description(
                    "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
                  ),
                ),
                preallocate: v.pipe(
                  v.boolean(),
                  v.description(
                    'True if we should preallocate the file on disk when creating a new log segment.',
                  ),
                ),
                remote_storage_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether tiered storage should be enabled. This is only available for services with Tiered Storage feature enabled.',
                  ),
                ),
                retention_bytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
                  ),
                ),
                retention_ms: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "This configuration controls the maximum time we will retain a log before we will discard old log segments to free up space if we are using the 'delete' retention policy. This represents an SLA on how soon consumers must read their data. If set to -1, no time limit is applied.",
                  ),
                ),
                segment_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(14)),
                  v.description(
                    'This configuration controls the segment file size for the log. Retention and cleaning is always done a file at a time so a larger segment size means fewer files but less granular control over retention. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 megabytes.',
                  ),
                ),
                segment_index_bytes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'This configuration controls the size of the index that maps offsets to file positions. We preallocate this index file and shrink it only after log rolls. You generally should not need to change this setting.',
                  ),
                ),
                segment_jitter_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The maximum random jitter subtracted from the scheduled segment roll time to avoid thundering herds of segment rolling',
                  ),
                ),
                segment_ms: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description(
                    "This configuration controls the period of time after which Kafka will force the log to roll even if the segment file isn't full to ensure that retention can delete or compact old data. Setting this to a very low value has consequences, and the Aiven management plane ignores values less than 10 seconds.",
                  ),
                ),
                unclean_leader_election_enable: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether to enable replicas not in the ISR set to be elected as leader as a last resort, even though doing so may result in data loss.',
                  ),
                ),
              }),
            ),
            v.description('Kafka topic configuration'),
          ),
        ),
        min_insync_replicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "When a producer sets acks to 'all' (or '-1'), this configuration specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful. If this minimum cannot be met, then the producer will raise an exception (either NotEnoughReplicas or NotEnoughReplicasAfterAppend). When used together, min.insync.replicas and acks allow you to enforce greater durability guarantees. A typical scenario would be to create a topic with a replication factor of 3, set min.insync.replicas to 2, and produce with acks of 'all'. This will ensure that the producer raises an exception if a majority of replicas do not receive a write.",
            ),
          ),
        ),
        owner_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
            v.description('The user group that owns this topic'),
          ),
        ),
        partitions: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
            v.description('Number of partitions'),
          ),
        ),
        replication: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Number of replicas'),
          ),
        ),
        retention_bytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "This configuration controls the maximum size a partition (which consists of log segments) can grow to before we will discard old log segments to free up space if we are using the 'delete' retention policy. By default there is no size limit only a time limit. Since this limit is enforced at the partition level, multiply it by the number of partitions to compute the topic retention in bytes.",
            ),
          ),
        ),
        retention_hours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(2562047788015)),
            v.description('DEPRECATED: use config.retention_ms'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  key: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                    v.description('Tag key'),
                  ),
                  value: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
                    v.description('Tag value'),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(25),
            ),
            v.description('Topic tags'),
          ),
        ),
        topic_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('Topic description'),
          ),
        ),
      }),
    )
    .output(ServiceKafkaTopicUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }))
    .output(ServiceKafkaTopicDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessages: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        topic_name: v.string(),
        format: v.optional(
          v.pipe(
            v.picklist(['binary', 'json', 'avro', 'protobuf', 'jsonschema']),
            v.description(
              'The format of consumed messages, which is used to convert messages into a JSON-compatible form. If unspecified, defaults to binary',
            ),
          ),
        ),
        max_bytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(1000000000)),
            v.description(
              'The maximum number of bytes of unencoded keys and values that should be included in the response. This provides approximate control over the size of responses and the amount of memory required to store the decoded response. The actual limit will be the minimum of this setting and the server-side configuration consumer.request.max.bytes. Default is unlimited',
            ),
          ),
        ),
        partitions: v.pipe(
          v.partial(v.object({})),
          v.description('Object of desired partition / offset mappings'),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(40000)),
            v.description(
              'The maximum total time to wait for messages for a request if the maximum request size has not yet been reached',
            ),
          ),
        ),
      }),
    )
    .output(ServiceKafkaTopicMessageListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduce: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        topic_name: v.string(),
        format: v.pipe(
          v.picklist(['binary', 'json', 'avro', 'protobuf', 'jsonschema']),
          v.description('The format of the content.'),
        ),
        key_schema: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(2048)),
            v.description('Full schema encoded as a string (e.g. JSON serialized for Avro data)'),
          ),
        ),
        key_schema_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)),
            v.description(
              'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
            ),
          ),
        ),
        records: v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.partial(v.object({})),
                    v.description('Key for the produced record'),
                  ),
                  partition: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
                    v.description('Optionally specify the partition where to produce the record'),
                  ),
                  value: v.pipe(
                    v.partial(v.object({})),
                    v.description('Value for the produced record'),
                  ),
                }),
              ),
            ),
            v.maxLength(32),
          ),
          v.description('List of records to produce to the topic'),
        ),
        value_schema: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(2048)),
            v.description('Full schema encoded as a string (e.g. JSON serialized for Avro data)'),
          ),
        ),
        value_schema_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)),
            v.description(
              'ID returned by a previous request using the same schema. This ID corresponds to the ID of the schema in the registry.',
            ),
          ),
        ),
      }),
    )
    .output(ServiceKafkaTopicMessageProduceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceSchemaRegistryAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        permission: v.pipe(
          v.picklist(['schema_registry_read', 'schema_registry_write']),
          v.description('ACL entry for Schema Registry'),
        ),
        resource: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Schema Registry ACL entry resource name pattern'),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Username'),
        ),
      }),
    )
    .output(ServiceSchemaRegistryAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclId: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        schema_registry_acl_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistryAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionId:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          subject_name: v.string(),
          version_id: v.string(),
          schema: v.pipe(v.pipe(v.string(), v.maxCodePoints(1048576)), v.description('Schema')),
          schemaType: v.optional(
            v.pipe(v.picklist(['AVRO', 'JSON', 'PROTOBUF']), v.description('Schema type')),
          ),
        }),
      )
      .output(ServiceSchemaRegistryCompatibilityResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceSchemaRegistryGlobalConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        compatibility: v.pipe(
          v.picklist([
            'BACKWARD',
            'BACKWARD_TRANSITIVE',
            'FORWARD',
            'FORWARD_TRANSITIVE',
            'FULL',
            'FULL_TRANSITIVE',
            'NONE',
          ]),
          v.description('Compatibility level'),
        ),
      }),
    )
    .output(ServiceSchemaRegistryGlobalConfigPutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), schema_id: v.string() }))
    .output(ServiceSchemaRegistrySchemaGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        compatibility: v.pipe(
          v.picklist([
            'BACKWARD',
            'BACKWARD_TRANSITIVE',
            'FORWARD',
            'FORWARD_TRANSITIVE',
            'FULL',
            'FULL_TRANSITIVE',
            'NONE',
          ]),
          v.description('Compatibility level'),
        ),
      }),
    )
    .output(ServiceSchemaRegistrySubjectConfigPutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectVersionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        references: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('The name used to reference the provided subject and version'),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('Subject'),
                  ),
                  version: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description('Version'),
                  ),
                }),
              ),
              v.maxLength(128),
            ),
            v.description('Schema references'),
          ),
        ),
        schema: v.pipe(v.pipe(v.string(), v.maxCodePoints(1048576)), v.description('Schema')),
        schemaType: v.optional(
          v.pipe(v.picklist(['AVRO', 'JSON', 'PROTOBUF']), v.description('Schema type')),
        ),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchema:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          subject_name: v.string(),
          version_id: v.string(),
        }),
      )
      .output(ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjects: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        config_properties_exclude: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
            ),
          ),
        ),
        diskless_az_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
            ),
          ),
        ),
        emit_backward_heartbeats_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
            ),
          ),
        ),
        emit_heartbeats_enabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether to emit heartbeats to the target cluster')),
        ),
        enabled: v.pipe(v.boolean(), v.description('Is replication flow enabled')),
        exactly_once_delivery_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
            ),
          ),
        ),
        follower_fetching_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
            ),
          ),
        ),
        offset_lag_max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'How out-of-sync a remote partition can be before it is resynced (default: 100)',
            ),
          ),
        ),
        offset_syncs_topic_location: v.optional(
          v.pipe(
            v.picklist(['source', 'target']),
            v.description('The location of the offset-syncs topic'),
          ),
        ),
        replication_factor: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
            ),
          ),
        ),
        replication_policy_class: v.optional(
          v.pipe(
            v.picklist([
              'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
              'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
            ]),
            v.description('Class which defines the remote topic naming convention'),
          ),
        ),
        source_cluster: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description(
            "The alias of the source cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
          ),
        ),
        sync_group_offsets_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
            ),
          ),
        ),
        sync_group_offsets_interval_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'Frequency at which consumer group offsets are synced (default: 60, every minute)',
            ),
          ),
        ),
        target_cluster: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description(
            "The alias of the target cluster to use in this replication flow. Can contain the following symbols: ASCII alphanumerics, '.', '_', and '-'.",
          ),
        ),
        topics: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(8192)),
            v.description(
              'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
            ),
          ),
        ),
        'topics.blacklist': v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(8192)),
            v.description(
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
            ),
          ),
        ),
        'topics.exclude': v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(8192)),
            v.description(
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
            ),
          ),
        ),
        topics_exclude: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(8192)),
            v.description(
              'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
            ),
          ),
        ),
      }),
    )
    .output(ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          source_cluster: v.string(),
          target_cluster: v.string(),
        }),
      )
      .output(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          source_cluster: v.string(),
          target_cluster: v.string(),
          config_properties_exclude: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description(
                'A comma separated list of topic configuration properties and/or regexes that should not be replicated. If omitted, MirrorMaker will use default list of exclusions. For stability reasons, we always include the unclean.leader.election.enable field in the excluded parameters. If you have specific requirements for this configuration, please reach out to our support team for assistance.',
              ),
            ),
          ),
          diskless_az_enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Adds a diskless_az= hint to the replication flow's Kafka client.id so that diskless Kafka clusters serve the flow from brokers in the same availability zone.",
              ),
            ),
          ),
          emit_backward_heartbeats_enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to emit heartbeats to the direction opposite to the flow, i.e. to the source cluster',
              ),
            ),
          ),
          emit_heartbeats_enabled: v.optional(
            v.pipe(v.boolean(), v.description('Whether to emit heartbeats to the target cluster')),
          ),
          enabled: v.optional(v.pipe(v.boolean(), v.description('Is replication flow enabled'))),
          exactly_once_delivery_enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to enable exactly-once message delivery. We recommend you set this to enabled for new replications.',
              ),
            ),
          ),
          follower_fetching_enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Assigns a Rack ID based on the availability-zone to enable follower fetching and rack awareness per replication flow.',
              ),
            ),
          ),
          offset_lag_max: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'How out-of-sync a remote partition can be before it is resynced (default: 100)',
              ),
            ),
          ),
          offset_syncs_topic_location: v.optional(
            v.pipe(
              v.picklist(['source', 'target']),
              v.description('The location of the offset-syncs topic'),
            ),
          ),
          replication_factor: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description(
                'Replication factor used when creating the remote topics. If the replication factor surpasses the number of nodes in the target cluster, topic creation will fail.',
              ),
            ),
          ),
          replication_policy_class: v.optional(
            v.pipe(
              v.picklist([
                'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
                'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
              ]),
              v.description('Class which defines the remote topic naming convention'),
            ),
          ),
          sync_group_offsets_enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to periodically write the translated offsets of replicated consumer groups (in the source cluster) to __consumer_offsets topic in target cluster, as long as no active consumers in that group are connected to the target cluster',
              ),
            ),
          ),
          sync_group_offsets_interval_seconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description(
                'Frequency at which consumer group offsets are synced (default: 60, every minute)',
              ),
            ),
          ),
          topics: v.optional(
            v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(8192)),
              v.description(
                'Topic names and regular expressions that match topic names that should be replicated. MirrorMaker will replicate these topics if they are not matched by &quot;topics.exclude&quot;. Currently defaults to [&quot;.*&quot;].',
              ),
            ),
          ),
          'topics.blacklist': v.optional(
            v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(8192)),
              v.description(
                'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
              ),
            ),
          ),
          'topics.exclude': v.optional(
            v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(8192)),
              v.description(
                'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
              ),
            ),
          ),
          topics_exclude: v.optional(
            v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(8192)),
              v.description(
                'Topic names and regular expressions that match topic names that should not be replicated. MirrorMaker will not replicate these topics even if they are matched by &quot;topics&quot;. If not set, MM2 uses the default exclusion.',
              ),
            ),
          ),
        }),
      )
      .output(ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          source_cluster: v.string(),
          target_cluster: v.string(),
        }),
      )
      .output(ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameMysqlQueryStats: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)), 100),
          v.description('Limit for number of results'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Offset for retrieved results based on sort order'),
        ),
        order_by: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'count_star:desc'),
          v.description(
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: avg_timer_wait, count_star, digest, digest_text, first_seen, last_seen, max_timer_wait, min_timer_wait, query_sample_seen, query_sample_text, query_sample_timer_wait, quantile_95, quantile_99, quantile_999, schema_name, sum_created_tmp_disk_tables, sum_created_tmp_tables, sum_errors, sum_lock_time, sum_no_good_index_used, sum_no_index_used, sum_rows_affected, sum_rows_examined, sum_rows_sent, sum_select_full_join, sum_select_full_range_join, sum_select_range, sum_select_range_check, sum_select_scan, sum_sort_merge_passes, sum_sort_range, sum_sort_rows, sum_sort_scan, sum_timer_wait, sum_warnings',
          ),
        ),
      }),
    )
    .output(MySQLServiceQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpenSearchAclGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        opensearch_acl_config: v.pipe(
          v.object({
            acls: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      rules: v.pipe(
                        v.pipe(
                          v.array(
                            v.object({
                              index: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
                                v.description('OpenSearch index pattern'),
                              ),
                              permission: v.pipe(
                                v.picklist(['deny', 'admin', 'read', 'readwrite', 'write']),
                                v.description('OpenSearch permission'),
                              ),
                            }),
                          ),
                          v.maxLength(256),
                        ),
                        v.description('OpenSearch rules'),
                      ),
                      username: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                        v.description('Username'),
                      ),
                    }),
                  ),
                  v.maxLength(512),
                ),
                v.description('List of OpenSearch ACLs'),
              ),
            ),
            enabled: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
              ),
            ),
          }),
          v.description('OpenSearch ACL configuration'),
        ),
      }),
    )
    .output(ServiceOpenSearchAclUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        opensearch_acl_config: v.pipe(
          v.object({
            acls: v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    rules: v.pipe(
                      v.pipe(
                        v.array(
                          v.object({
                            index: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
                              v.description('OpenSearch index pattern'),
                            ),
                            permission: v.pipe(
                              v.picklist(['deny', 'admin', 'read', 'readwrite', 'write']),
                              v.description('OpenSearch permission'),
                            ),
                          }),
                        ),
                        v.maxLength(256),
                      ),
                      v.description('OpenSearch rules'),
                    ),
                    username: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                      v.description('Username'),
                    ),
                  }),
                ),
                v.maxLength(512),
              ),
              v.description('List of OpenSearch ACLs'),
            ),
            enabled: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
              ),
            ),
          }),
          v.description('OpenSearch ACL configuration'),
        ),
      }),
    )
    .output(ServiceOpenSearchAclSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternClose: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }))
    .output(ServiceOpenSearchIndexCloseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexCloseMultiple: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        indices: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(10000)),
          v.description('Indices list to close'),
        ),
      }),
    )
    .output(ServiceOpenSearchIndexCloseMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameIndexIndexPattern: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }))
    .output(ServiceOpenSearchIndexDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIndex: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpenSearchIndexListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternOpen: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }))
    .output(ServiceOpenSearchIndexOpenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexOpenMultiple: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        indices: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(10000)),
          v.description('Indices list to open'),
        ),
      }),
    )
    .output(ServiceOpenSearchIndexOpenMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSecurity: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpenSearchSecurityGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        admin_password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
          v.description('Current os-sec-admin password'),
        ),
        new_password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
          v.description('New os-sec-admin password'),
        ),
      }),
    )
    .output(ServiceOpenSearchSecurityResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        admin_password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
          v.description('os-sec-admin password'),
        ),
      }),
    )
    .output(ServiceOpenSearchSecuritySetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
        ignore_unavailable: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Ignore indices that do not exist'),
        ),
        include_global_state: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Include global state'),
        ),
        indices: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description('Comma separated list of index patterns to snapshot'),
          ),
        ),
        partial: v.pipe(v.optional(v.boolean(), false), v.description('Allow partial snapshots')),
      }),
    )
    .output(ServiceOpensearchCustomRepoCreateSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAll: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }))
    .output(ServiceOpensearchCustomRepoListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerify: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }))
    .output(ServiceOpensearchCustomRepoNameVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestore:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          repository_name: v.string(),
          snapshot_name: v.string(),
          ignore_index_settings: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Comma-delimited list of index settings to ignore'),
            ),
          ),
          ignore_unavailable: v.optional(
            v.pipe(v.boolean(), v.description('Ignore indices that are missing or closed')),
          ),
          include_aliases: v.optional(v.pipe(v.boolean(), v.description('Include aliases'))),
          include_global_state: v.optional(
            v.pipe(v.boolean(), v.description('Restore global state')),
          ),
          index_settings: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Comma-delimited list of index settings to override.'),
            ),
          ),
          indices: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description('Comma-separated list of index patterns to restore'),
          ),
          partial: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allows to restore snapshot of indices with unavailable shards'),
            ),
          ),
          rename_alias_pattern: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Rename pattern for aliases'),
            ),
          ),
          rename_alias_replacement: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Rename replacement for aliases'),
            ),
          ),
          rename_pattern: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Rename pattern for indices'),
            ),
          ),
          rename_replacement: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Rename replacement for indices'),
            ),
          ),
        }),
      )
      .output(ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheck:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          repository_name: v.string(),
          snapshot_name: v.string(),
          ignore_unavailable: v.optional(
            v.pipe(v.boolean(), v.description('Ignore indices that are missing or closed')),
          ),
          include_aliases: v.optional(v.pipe(v.boolean(), v.description('Include aliases'))),
          indices: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description('Comma-separated list of index patterns to check'),
          ),
          rename_pattern: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Rename pattern for indices'),
            ),
          ),
          rename_replacement: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4096)),
              v.description('Rename replacement for indices'),
            ),
          ),
        }),
      )
      .output(ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatus: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatus: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }))
    .output(ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshot: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpensearchListCustomReposResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgress: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpensearchListRestorationsInProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchTieredStorageSummary: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpensearchTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePgAvailableExtensions: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(PGServiceAvailableExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePgQueryStats: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)), 100),
          v.description('Limit for number of results'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Offset for retrieved results based on sort order'),
        ),
        order_by: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'calls:desc'),
          v.description(
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: blk_read_time, blk_write_time, calls, database_name, local_blks_dirtied, local_blks_hit, local_blks_read, local_blks_written, max_plan_time, max_time, mean_plan_time, mean_time, min_plan_time, min_time, query, queryid, rows, shared_blks_dirtied, shared_blks_hit, shared_blks_read, shared_blks_written, stddev_plan_time, stddev_time, temp_blks_read, temp_blks_written, total_plan_time, total_time, user_name, wal_bytes, wal_fpi, wal_records',
          ),
        ),
      }),
    )
    .output(PGServiceQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryStats: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(PGServiceQueryStatisticsDeprecatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectionPool: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        database: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(63)),
          v.description('Service database name'),
        ),
        pool_mode: v.pipe(
          v.optional(v.picklist(['session', 'transaction', 'statement']), 'transaction'),
          v.description('PGBouncer pool mode'),
        ),
        pool_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(63)),
          v.description('Connection pool name'),
        ),
        pool_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
          v.description("Size of PGBouncer's PostgreSQL side connection pool"),
        ),
        username: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Service username')),
        ),
      }),
    )
    .output(ServicePGBouncerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        pool_name: v.string(),
        database: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Service database name')),
        ),
        pool_mode: v.optional(
          v.pipe(
            v.picklist(['session', 'transaction', 'statement']),
            v.description('PGBouncer pool mode'),
          ),
        ),
        pool_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
            v.description("Size of PGBouncer's PostgreSQL side connection pool"),
          ),
        ),
        username: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Service username')),
        ),
      }),
    )
    .output(ServicePGBouncerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), pool_name: v.string() }))
    .output(ServicePGBouncerDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameThanosStorageSummary: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceThanosStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ListProjectServiceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameLogs: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        build_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
          v.description('How many log entries to receive at most'),
        ),
        log_type: v.optional(
          v.pipe(
            v.picklist(['application-build', 'application-run']),
            v.description(
              'Filter to entries of a specific application log type. Only supported for application services. When omitted on application services, runtime logs (application-run) are returned.',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Opaque offset identifier'),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
            v.description('Filter to entries with severity at least as severe as this value'),
          ),
        ),
        sort_order: v.pipe(
          v.optional(v.picklist(['desc', 'asc']), 'desc'),
          v.description('Sort order for log messages'),
        ),
      }),
    )
    .output(ProjectGetServiceLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTags: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ProjectServiceTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTags: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectServiceTagsReplaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameTags: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectServiceTagsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAlerts: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceAlertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameBackupToAnotherRegionReport: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        kafka_topic_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(249)),
            v.description('Metrics at Kafka service topic level'),
          ),
        ),
        period: v.pipe(
          v.optional(v.picklist(['hour', 'day', 'week', 'month', 'year']), 'hour'),
          v.description('Metrics time period'),
        ),
      }),
    )
    .output(ServiceBackupToAnotherRegionReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameBackups: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceBackupsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryCancel: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        pid: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Database server connection ID'),
          ),
        ),
        terminate: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Request immediate termination instead of soft cancel'),
        ),
      }),
    )
    .output(ServiceCancelQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectService: t.procedure
    .input(v.object({ project: v.string(), include_secrets: v.optional(v.boolean()) }))
    .output(ServiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectService: t.procedure
    .input(
      v.object({
        project: v.string(),
        cloud: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Target cloud')),
        ),
        cmk_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description('Customer Managed Key identifier (CMK ID)'),
          ),
        ),
        copy_tags: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If this is a forked service, copy tags from the source service. If request contains additional tags, the tags copied from source are updated with them.',
          ),
        ),
        disk_space_mb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Megabytes of disk space for data storage'),
          ),
        ),
        group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Service group name (DEPRECATED: do not use)'),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dow: v.pipe(
                  v.picklist([
                    'monday',
                    'tuesday',
                    'wednesday',
                    'thursday',
                    'friday',
                    'saturday',
                    'sunday',
                  ]),
                  v.description('Day of week for installing updates'),
                ),
                time: v.pipe(
                  v.pipe(v.string(), v.codePoints(8)),
                  v.description('Time for installing updates, UTC'),
                ),
              }),
            ),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Subscription plan')),
        project_vpc_id: v.optional(
          v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Project VPC ID')),
        ),
        service_integrations: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  dest_endpoint_id: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(36)),
                      v.description('Integration destination endpoint ID'),
                    ),
                  ),
                  dest_project: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(63)),
                      v.description('Defaults to project in the request path'),
                    ),
                  ),
                  dest_service: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(64)),
                      v.description('Destination service name'),
                    ),
                  ),
                  integration_type: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Service integration type'),
                  ),
                  source_endpoint_id: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(36)),
                      v.description('Integration source endpoint ID'),
                    ),
                  ),
                  source_project: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(63)),
                      v.description('Defaults to project in the request path'),
                    ),
                  ),
                  source_service: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(64)),
                      v.description('Source service name'),
                    ),
                  ),
                  user_config: v.optional(
                    v.pipe(
                      v.partial(v.object({})),
                      v.description('Service type-specific settings'),
                    ),
                  ),
                }),
              ),
              v.maxLength(64),
            ),
            v.description(
              'Service integrations to enable for the service. Some integration types affect how a service is created and they must be provided as part of the creation call instead of being defined later.',
            ),
          ),
        ),
        service_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Service name'),
        ),
        service_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Service type code'),
        ),
        static_ips: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('Static IP addresses to associate with the service'),
          ),
        ),
        tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('List of service technical email addresses'),
          ),
        ),
        termination_protection: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        user_config: v.optional(
          v.pipe(v.partial(v.object({})), v.description('Service type-specific settings')),
        ),
      }),
    )
    .output(ServiceCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateInternalSecrets: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDataHubRotateInternalSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKey: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateTokenServiceSecrets: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDataHubRotateTokenServiceSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameDb: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        maxItems: v.optional(v.pipe(v.number(), v.integer()), 250),
        after: v.optional(v.string()),
      }),
    )
    .output(ServiceDatabaseListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameDb: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        database: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Service database name'),
        ),
        lc_collate: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(128)), 'en_US.UTF-8'),
          v.description('Default string sort order (LC_COLLATE) for PostgreSQL database'),
        ),
        lc_ctype: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(128)), 'en_US.UTF-8'),
          v.description('Default character classification (LC_CTYPE) for PostgreSQL database'),
        ),
      }),
    )
    .output(ServiceDatabaseCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameDbDbname: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), dbname: v.string() }))
    .output(ServiceDatabaseDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        include_secrets: v.optional(v.boolean()),
      }),
    )
    .output(ServiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceName: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        allow_unclean_poweroff: v.optional(v.boolean(), true),
        cloud: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Target cloud')),
        ),
        cmk_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description('Customer Managed Key identifier (CMK ID)'),
          ),
        ),
        disk_space_mb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Megabytes of disk space for data storage'),
          ),
        ),
        group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Service group name (DEPRECATED: do not use)'),
          ),
        ),
        karapace: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Switch the service to use Karapace for schema registry and REST proxy'),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dow: v.pipe(
                  v.picklist([
                    'monday',
                    'tuesday',
                    'wednesday',
                    'thursday',
                    'friday',
                    'saturday',
                    'sunday',
                  ]),
                  v.description('Day of week for installing updates'),
                ),
                time: v.pipe(
                  v.pipe(v.string(), v.codePoints(8)),
                  v.description('Time for installing updates, UTC'),
                ),
              }),
            ),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Subscription plan')),
        ),
        powered: v.optional(
          v.pipe(v.boolean(), v.description('Power-on the service (true) or power-off (false)')),
        ),
        project_vpc_id: v.optional(
          v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Project VPC ID')),
        ),
        schema_registry_authz: v.optional(
          v.pipe(v.boolean(), v.description('Enable or disable Schema Registry authorization')),
        ),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('List of service technical email addresses'),
          ),
        ),
        termination_protection: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        user_config: v.optional(
          v.pipe(v.partial(v.object({})), v.description('Service type-specific settings')),
        ),
      }),
    )
    .output(ServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceName: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameEnableWrites: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceEnableWritesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMigration: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceGetMigrationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameMaintenanceStart: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceMaintenanceStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMetrics: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        kafka_topic_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(249)),
            v.description('Metrics at Kafka service topic level'),
          ),
        ),
        period: v.pipe(
          v.optional(v.picklist(['hour', 'day', 'week', 'month', 'year']), 'hour'),
          v.description('Metrics time period'),
        ),
      }),
    )
    .output(ServiceMetricsFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAwsConnections: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAWSConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAWSGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        principals: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(16)),
            v.description('ARNs of principals allowed connecting to the service'),
          ),
        ),
        supported_regions: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(64)),
            v.description('List of AWS regions to allow cross-region privatelink connections from'),
          ),
        ),
      }),
    )
    .output(ServicePrivatelinkAWSUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        principals: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(16)),
          v.description('ARNs of principals allowed connecting to the service'),
        ),
        supported_regions: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(64)),
            v.description('List of AWS regions to allow cross-region privatelink connections from'),
          ),
        ),
      }),
    )
    .output(ServicePrivatelinkAWSCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAWSDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          privatelink_connection_id: v.string(),
        }),
      )
      .output(ServicePrivatelinkAzureConnectionApprovalResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkAzureConnections: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionId: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        privatelink_connection_id: v.string(),
        user_ip_address: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(15)),
          v.description('(Private) IP address of Privatelink endpoint'),
        ),
      }),
    )
    .output(ServicePrivatelinkAzureConnectionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        user_subscription_ids: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(16)),
          v.description('IDs of Azure subscriptions allowed to connect to the service'),
        ),
      }),
    )
    .output(ServicePrivatelinkAzureUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        user_subscription_ids: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(16)),
          v.description('IDs of Azure subscriptions allowed to connect to the service'),
        ),
      }),
    )
    .output(ServicePrivatelinkAzureCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureRefresh: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        v.object({
          project: v.string(),
          service_name: v.string(),
          privatelink_connection_id: v.string(),
          user_ip_address: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description('(Private) IP address of Private Service Connect endpoint'),
          ),
        }),
      )
      .output(ServicePrivatelinkGoogleConnectionCreateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkGoogleConnections: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleRefresh: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryActivity: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)), 100),
          v.description('Limit for number of results'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Offset for retrieved results based on sort order'),
        ),
        order_by: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'client_id:desc'),
          v.description(
            'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc.',
          ),
        ),
      }),
    )
    .output(ServiceQueryActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameQueryStatsReset: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceQueryStatisticsResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameServiceType: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        service_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Service type code'),
        ),
      }),
    )
    .output(ServiceServiceTypeUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTask: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        create_searchable_snapshot: v.optional(
          v.pipe(
            v.object({
              indices: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description(
                  'The indices to move to a searchable snapshot. Use , to create a list of indexes, * to specify an index pattern, and - to exclude certain indexes.',
                ),
              ),
            }),
            v.description('Move indices to a searchable snaphshot'),
          ),
        ),
        create_user_backup: v.optional(
          v.pipe(
            v.object({
              backup_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description('The output file name.'),
              ),
            }),
            v.description('Payload to be used with create_user_backup'),
          ),
        ),
        dataset_import: v.optional(
          v.pipe(
            v.object({
              dataset_name: v.pipe(
                v.literal('pagila'),
                v.description(
                  'Name of the dataset to import to PostgreSQL database. Used with dataset_import.',
                ),
              ),
            }),
            v.description('Payload to be used with dataset_import'),
          ),
        ),
        migration_check: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ignore_dbs: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL and PostgreSQL only at the moment)',
                  ),
                ),
                ignore_roles: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of database roles, which should be ignored during migration (supported by PostgreSQL only at the moment)',
                  ),
                ),
                method: v.pipe(
                  v.picklist(['dump', 'replication']),
                  v.description(
                    'The migration method to be used (currently supported only by Redis, MySQL and PostgreSQL service types)',
                  ),
                ),
                source_project_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(63)),
                  v.description('Project name'),
                ),
                source_service_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                  v.description('Service name'),
                ),
                source_service_uri: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(512)),
                  v.description(
                    'Service URI of the source MySQL or PostgreSQL database with admin credentials. Used with migration_check.',
                  ),
                ),
              }),
            ),
            v.description('Payload to be used with migration_check'),
          ),
        ),
        target_version: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description("Deprecated! Use 'upgrade_check' field"),
          ),
        ),
        task_type: v.pipe(
          v.picklist([
            'upgrade_check',
            'migration_check',
            'dataset_import',
            'create_user_backup',
            'create_searchable_snapshot',
          ]),
          v.description('Service task type'),
        ),
        upgrade_check: v.optional(
          v.pipe(
            v.object({
              async: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Run task asynchronously and return immediately'),
              ),
              target_version: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(32)),
                v.description('Target version used with upgrade_check'),
              ),
            }),
            v.description('Payload to be used with upgrade_check'),
          ),
        ),
      }),
    )
    .output(ServiceTaskCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTaskTaskId: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string(), task_id: v.string() }))
    .output(ServiceTaskGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUser: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        access_control: v.optional(
          v.pipe(
            v.partial(
              v.object({
                pg_allow_replication: v.pipe(
                  v.boolean(),
                  v.description('Enable REPLICATION role option'),
                ),
                redis_acl_categories: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Command category rules'),
                ),
                redis_acl_channels: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description(
                    'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  ),
                ),
                redis_acl_commands: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Rules for individual commands'),
                ),
                redis_acl_keys: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Key access rules'),
                ),
                valkey_acl_categories: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Command category rules'),
                ),
                valkey_acl_channels: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description(
                    'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  ),
                ),
                valkey_acl_commands: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Rules for individual commands'),
                ),
                valkey_acl_databases: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(1024)),
                  v.description(
                    "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
                  ),
                ),
                valkey_acl_keys: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Key access rules'),
                ),
              }),
            ),
            v.description(
              'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
            ),
          ),
        ),
        authentication: v.optional(
          v.pipe(
            v.picklist(['null', 'caching_sha2_password', 'mysql_native_password']),
            v.description(
              "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
            ),
          ),
        ),
        mysql_grants: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(28)),
            v.description('MySQL grants for the service user'),
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Service username'),
        ),
      }),
    )
    .output(ServiceUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        service_username: v.string(),
        include_secrets: v.optional(v.boolean()),
      }),
    )
    .output(ServiceUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        service_username: v.string(),
        access_control: v.optional(
          v.pipe(
            v.partial(
              v.object({
                pg_allow_replication: v.pipe(
                  v.boolean(),
                  v.description('Enable REPLICATION role option'),
                ),
                redis_acl_categories: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Command category rules'),
                ),
                redis_acl_channels: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description(
                    'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  ),
                ),
                redis_acl_commands: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Rules for individual commands'),
                ),
                redis_acl_keys: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Key access rules'),
                ),
                valkey_acl_categories: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Command category rules'),
                ),
                valkey_acl_channels: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description(
                    'Glob-style patterns defining which pub/sub channels can be accessed. If array is not defined, the default policy is used (allchannels).',
                  ),
                ),
                valkey_acl_commands: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Rules for individual commands'),
                ),
                valkey_acl_databases: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(1024)),
                  v.description(
                    "Database ids the user can access, Valkey 9.1 and later only. An empty array or 'alldbs' grants all databases, 'resetdbs' grants none. If array is not defined, all databases are permitted.",
                  ),
                ),
                valkey_acl_keys: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(256)),
                  v.description('Key access rules'),
                ),
              }),
            ),
            v.description(
              'Service type specific access control rules for user. Currently only used for configuring user ACLs for Redis version 6 and above.',
            ),
          ),
        ),
        authentication: v.optional(
          v.pipe(
            v.picklist(['null', 'caching_sha2_password', 'mysql_native_password']),
            v.description(
              "Service specific authentication details. Currently only used for MySQL where accepted options are 'mysql_native_password' and 'caching_sha2_password', latter being default when this is not explicitly set.",
            ),
          ),
        ),
        new_password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
            v.description('New password'),
          ),
        ),
        operation: v.pipe(
          v.picklist(['acknowledge-renewal', 'reset-credentials', 'set-access-control']),
          v.description('Operation type'),
        ),
      }),
    )
    .output(ServiceUserCredentialsModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    )
    .output(ServiceUserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsernameCredentialsReset: t.procedure
    .input(
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    )
    .output(ServiceUserCredentialsResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegration: t.procedure
    .input(
      v.object({
        project: v.string(),
        dest_endpoint_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('Integration destination endpoint ID'),
          ),
        ),
        dest_project: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(63)),
            v.description('Defaults to project in the request path'),
          ),
        ),
        dest_service: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('Destination service name'),
          ),
        ),
        integration_type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Service integration type'),
        ),
        source_endpoint_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('Integration source endpoint ID'),
          ),
        ),
        source_project: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(63)),
            v.description('Defaults to project in the request path'),
          ),
        ),
        source_service: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Source service name')),
        ),
        user_config: v.optional(
          v.pipe(v.partial(v.object({})), v.description('Service type-specific settings')),
        ),
      }),
    )
    .output(ServiceIntegrationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationIntegrationId: t.procedure
    .input(v.object({ project: v.string(), integration_id: v.string() }))
    .output(ServiceIntegrationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationIntegrationId: t.procedure
    .input(
      v.object({
        project: v.string(),
        integration_id: v.string(),
        user_config: v.pipe(v.partial(v.object({})), v.description('Service integration settings')),
      }),
    )
    .output(ServiceIntegrationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationIntegrationId: t.procedure
    .input(v.object({ project: v.string(), integration_id: v.string() }))
    .output(ServiceIntegrationDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpoint: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ServiceIntegrationEndpointListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegrationEndpoint: t.procedure
    .input(
      v.object({
        project: v.string(),
        endpoint_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description('Integration endpoint name'),
        ),
        endpoint_type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Service integration endpoint type'),
        ),
        user_config: v.pipe(
          v.partial(v.object({})),
          v.description('Service integration endpoint settings'),
        ),
      }),
    )
    .output(ServiceIntegrationEndpointCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      v.object({
        project: v.string(),
        integration_endpoint_id: v.string(),
        include_secrets: v.optional(v.boolean()),
      }),
    )
    .output(ServiceIntegrationEndpointGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      v.object({
        project: v.string(),
        integration_endpoint_id: v.string(),
        user_config: v.pipe(
          v.partial(v.object({})),
          v.description('Service integration endpoint settings'),
        ),
      }),
    )
    .output(ServiceIntegrationEndpointUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(v.object({ project: v.string(), integration_endpoint_id: v.string() }))
    .output(ServiceIntegrationEndpointDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointTypes: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ServiceIntegrationEndpointTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIntegration: t.procedure
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceIntegrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationTypes: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ServiceIntegrationTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(
      v.object({
        project: v.string(),
        static_ip_address_id: v.string(),
        service_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Service name'),
        ),
      }),
    )
    .output(ProjectStaticIPAssociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(v.object({ project: v.string(), static_ip_address_id: v.string() }))
    .output(ProjectStaticIPDissociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIpAvailability: t.procedure
    .input(v.object({ project: v.string() }))
    .output(ProjectStaticIPAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(v.object({ project: v.string(), static_ip_address_id: v.string() }))
    .output(StaticIPDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(
      v.object({
        project: v.string(),
        static_ip_address_id: v.string(),
        termination_protection: v.optional(
          v.pipe(v.boolean(), v.description('Static IP address is protected against deletion')),
        ),
      }),
    )
    .output(ProjectStaticIPPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIps: t.procedure
    .input(v.object({ project: v.string() }))
    .output(StaticIPListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIps: t.procedure
    .input(
      v.object({
        project: v.string(),
        cloud_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Target cloud')),
        termination_protection: v.optional(
          v.pipe(v.boolean(), v.description('Static IP address is protected against deletion')),
        ),
      }),
    )
    .output(StaticIPCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUpgradeValidation: t.procedure
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        comment: v.optional(v.pipe(v.string(), v.description('Validation comment'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
