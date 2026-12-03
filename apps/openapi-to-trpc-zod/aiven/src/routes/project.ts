import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectAiGatewayKeys: t.procedure
    .input(
      z.object({
        project: z.string(),
        include_revoked: z.boolean().exactOptional(),
        include_expired: z.boolean().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(30).max(999).exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
        owner_user_id: z.string().exactOptional(),
        owner_type: z.enum(['human', 'application_user']).exactOptional(),
      }),
    )
    .output(AIGatewayKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectAiGatewayKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(z.object({ project: z.string(), key_id: z.string() }))
    .output(AIGatewayKeyGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectAiGatewayKeysKeyId: t.procedure
    .input(z.object({ project: z.string(), key_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectAiGatewayKeysKeyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayKeyOwners: t.procedure
    .input(
      z.object({
        project: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(30).max(999).exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(AIGatewayKeyOwnerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayModels: t.procedure
    .input(z.object({ project: z.string() }))
    .output(AIGatewayModelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayBudget: t.procedure
    .input(z.object({ project: z.string() }))
    .output(AIGatewayProjectBudgetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectAiGatewayBudget: t.procedure
    .input(z.object({ project: z.string() }))
    .output(AIGatewayProjectBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAiGatewayUsage: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectClouds: t.procedure
    .input(
      z.object({
        project: z.string(),
        sort_by_proximity: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ListProjectCloudsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcPeeringConnectionTypes: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ListProjectVpcPeeringConnectionTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectAlerts: t.procedure
    .input(z.object({ project: z.string() }))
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
    .input(z.object({ project: z.string() }))
    .output(ProjectGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProject: t.procedure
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
          .enum([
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
          ])
          .meta({ description: '[DEPRECATED] Billing currency' })
          .exactOptional(),
        billing_emails: z
          .array(
            z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }),
          )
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
        state: z
          .string()
          .max(30)
          .meta({ description: '[DEPRECATED] Address state' })
          .exactOptional(),
        tags: z.object({}).meta({ description: 'Set of resource tags' }).exactOptional(),
        tech_emails: z
          .array(
            z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }),
          )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProject: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectDownloadSbomFileFormatDownloadCookie: t.procedure
    .input(z.object({ project: z.string(), file_format: z.string(), download_cookie: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectGenerateSbomDownloadUrlFileFormat: t.procedure
    .input(z.object({ project: z.string(), file_format: z.string() }))
    .output(ProjectGenerateSbomDownloadUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectEvents: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectGetEventLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInvite: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectInviteInviteVerificationCode: t.procedure
    .input(z.object({ project: z.string(), invite_verification_code: z.string() }))
    .output(ProjectInviteAcceptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectInviteInvitedEmail: t.procedure
    .input(z.object({ project: z.string(), invited_email: z.string() }))
    .output(ProjectInviteDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPrivatelinkAvailability: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectPrivatelinkAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlans: t.procedure
    .input(z.object({ project: z.string(), service_type: z.string() }))
    .output(ProjectServicePlanListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloud: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_type: z.string(),
        service_plan: z.string(),
        cloud: z.string(),
      }),
    )
    .output(ProjectServicePlanPriceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceTypePlansServicePlan: t.procedure
    .input(z.object({ project: z.string(), service_type: z.string(), service_plan: z.string() }))
    .output(ProjectServicePlanSpecsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypesServiceType: t.procedure
    .input(z.object({ project: z.string(), service_type: z.string() }))
    .output(ProjectServiceTypesGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectServiceTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectTags: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectTags: t.procedure
    .input(
      z.object({
        project: z.string(),
        tags: z.object({}).meta({ description: 'Set of resource tags' }),
      }),
    )
    .output(ProjectTagsReplaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectTags: t.procedure
    .input(
      z.object({
        project: z.string(),
        tags: z.object({}).meta({ description: 'Set of resource tags' }),
      }),
    )
    .output(ProjectTagsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectUsers: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectUserUserEmail: t.procedure
    .input(z.object({ project: z.string(), user_email: z.string() }))
    .output(ProjectUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectUserUserEmail: t.procedure
    .input(z.object({ project: z.string(), user_email: z.string() }))
    .output(ProjectUserRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcs: t.procedure
    .input(z.object({ project: z.string() }))
    .output(VpcListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcs: t.procedure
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
                  description:
                    'List of private IPv4 ranges to route through the peering connection',
                })
                .exactOptional(),
            }),
          )
          .max(128)
          .meta({ description: 'List of peering connection requests for the VPC' }),
      }),
    )
    .output(VpcCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectVpcsProjectVpcId: t.procedure
    .input(z.object({ project: z.string(), project_vpc_id: z.string() }))
    .output(VpcGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcId: t.procedure
    .input(z.object({ project: z.string(), project_vpc_id: z.string() }))
    .output(VpcDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectVpcsProjectVpcIdPeeringConnections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpc:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          project_vpc_id: z.string(),
          peer_cloud_account: z.string(),
          peer_vpc: z.string(),
        }),
      )
      .output(VpcPeeringConnectionDeleteResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegion:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpc:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefresh: t.procedure
    .input(z.object({ project: z.string(), project_vpc_id: z.string() }))
    .output(VpcPeeringConnectionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectCredits: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectCreditsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectCredits: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectCreditsClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      z.object({ project: z.string(), invoice_number: z.string(), download_cookie: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectInvoice: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectKmsCa: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectKmsGetCAResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkIdAccessCheck: t.procedure
    .input(z.object({ project: z.string(), cmk_id: z.string() }))
    .output(CMKAccessCheckTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksAccessors: t.procedure
    .input(z.object({ project: z.string() }))
    .output(CMKAccessorsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmks: t.procedure
    .input(z.object({ project: z.string() }))
    .output(CMKListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkId: t.procedure
    .input(z.object({ project: z.string(), cmk_id: z.string() }))
    .output(CMKGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSecretsCmksCmkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSecretsCmksCmkId: t.procedure
    .input(z.object({ project: z.string(), cmk_id: z.string() }))
    .output(CMKDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSecretsCmksCmkIdServiceAssociations: t.procedure
    .input(z.object({ project: z.string(), cmk_id: z.string() }))
    .output(CMKServiceAssociationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameApplicationRedeploy: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceClickHouseCurrentQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseQuery: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        database: z.string().max(250).meta({ description: 'Service database name' }),
        query: z.string().max(20000).meta({ description: 'Query' }),
      }),
    )
    .output(ServiceClickHouseQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceClickHouseDatabaseListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseDb: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        database: z.string().max(40).meta({ description: 'Service database name' }),
      }),
    )
    .output(ServiceClickHouseDatabaseCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseDbDatabase: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), database: z.string() }))
    .output(ServiceClickHouseDatabaseDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameClickhouseUserUserUuidPassword: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        user_uuid: z.string(),
        password: z.string().max(256).meta({ description: 'User password' }),
      }),
    )
    .output(ServiceClickHousePasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseQueryStats: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuid: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), role_uuid: z.string() }))
    .output(ServiceClickHouseRoleDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseRole: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceClickHouseRoleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseTieredStorageSummary: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceClickHouseTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameClickhouseUser: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceClickHouseUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameClickhouseUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameClickhouseUserUserUuid: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), user_uuid: z.string() }))
    .output(ServiceClickHouseUserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkCancelApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancel:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkCancelJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplication: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceFlinkListApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplication: t.procedure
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
              .meta({
                description: 'The INSERT INTO SQL statement that will be performed as a job',
              }),
          })
          .meta({ description: 'Flink ApplicationVersion' })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Application name' }),
      }),
    )
    .output(ServiceFlinkCreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkListApplicationDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersion: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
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
      }),
    )
    .output(ServiceFlinkCreateApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceFlinkListJarApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplication: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        name: z.string().max(128).meta({ description: 'Application name' }),
      }),
    )
    .output(ServiceFlinkCreateJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkListJarApplicationDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersion: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkCreateJarApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkGetApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        name: z.string().max(128).meta({ description: 'Application name' }),
      }),
    )
    .output(ServiceFlinkUpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkDeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkGetApplicationDeploymentResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkDeleteApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          application_version_id: z.string(),
        }),
      )
      .output(ServiceFlinkGetApplicationVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          application_version_id: z.string(),
        }),
      )
      .output(ServiceFlinkDeleteApplicationVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkGetJarApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        name: z.string().max(128).meta({ description: 'Application name' }),
      }),
    )
    .output(ServiceFlinkUpdateJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }))
    .output(ServiceFlinkDeleteJarApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkGetJarApplicationDeploymentResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          application_version_id: z.string(),
        }),
      )
      .output(ServiceFlinkGetJarApplicationVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          application_version_id: z.string(),
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameFlinkJobJobId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), job_id: z.string() }))
    .output(ServiceFlinkJobDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkJob: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceFlinkJobsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameFlinkOverview: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceFlinkOverviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkStopApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStop:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          application_id: z.string(),
          deployment_id: z.string(),
        }),
      )
      .output(ServiceFlinkStopJarApplicationDeploymentResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidate: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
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
          .meta({ description: 'The INSERT INTO SQL statement that will be performed as a job' })
          .exactOptional(),
      }),
    )
    .output(ServiceFlinkValidateApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAcl: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameAcl: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        permission: z
          .enum(['admin', 'read', 'readwrite', 'write'])
          .meta({
            description:
              'Permission of an Aiven Kafka ACL entry, as opposed to a Kafka-native one.',
          }),
        topic: z.string().min(1).max(249).meta({ description: 'Topic name pattern' }),
        username: z.string().min(1).max(64).meta({ description: 'Username' }),
      }),
    )
    .output(ServiceKafkaAclAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameAclKafkaAclId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }))
    .output(ServiceKafkaAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectors: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaConnectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectors: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectorsConnectorName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectDeleteConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAvailableConnectors: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaConnectGetAvailableConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfiguration: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectGetConnectorConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameConnectorsConnectorNameStatus: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectGetConnectorStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNamePause: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectPauseConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameRestart: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectRestartConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestart: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        connector_name: z.string(),
        task_id: z.string(),
      }),
    )
    .output(ServiceKafkaConnectRestartConnectorTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameResume: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectResumeConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectorsConnectorNameStop: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }))
    .output(ServiceKafkaConnectStopConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameValidateCustomPluginClasses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAcl: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaNativeAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaAcl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }))
    .output(ServiceKafkaNativeAclGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaAclKafkaAclId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }))
    .output(ServiceKafkaNativeAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuota: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaQuotaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameQuota: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        'client-id': z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(ServiceKafkaQuotaDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameQuotaDescribe: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        'client-id': z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(ServiceKafkaQuotaDescribeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopic: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotal: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaTieredStorageSummary: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopic: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaTopicListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTopic: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }))
    .output(ServiceKafkaTopicGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTopicTopicName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameTopicTopicName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }))
    .output(ServiceKafkaTopicDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduce: t.procedure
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
              key: z
                .object({})
                .meta({ description: 'Key for the produced record' })
                .exactOptional(),
              partition: z
                .int()
                .min(0)
                .max(10000)
                .meta({
                  description: 'Optionally specify the partition where to produce the record',
                })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceSchemaRegistryAclListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclId: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        schema_registry_acl_id: z.string(),
      }),
    )
    .output(ServiceSchemaRegistryAclDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionId:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceSchemaRegistryGlobalConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), schema_id: z.string() }))
    .output(ServiceSchemaRegistrySchemaGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }))
    .output(ServiceSchemaRegistrySubjectConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }))
    .output(ServiceSchemaRegistrySubjectDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }))
    .output(ServiceSchemaRegistrySubjectVersionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: t.procedure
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
                .meta({
                  description: 'The name used to reference the provided subject and version',
                }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchema:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          subject_name: z.string(),
          version_id: z.string(),
        }),
      )
      .output(ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameKafkaSchemaSubjects: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceSchemaRegistrySubjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMirrormakerReplicationFlows: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          source_cluster: z.string(),
          target_cluster: z.string(),
        }),
      )
      .output(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          source_cluster: z.string(),
          target_cluster: z.string(),
        }),
      )
      .output(ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameMysqlQueryStats: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchAcl: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceOpenSearchAclGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchAcl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchAcl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternClose: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }))
    .output(ServiceOpenSearchIndexCloseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexCloseMultiple: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        indices: z.array(z.string()).max(10000).meta({ description: 'Indices list to close' }),
      }),
    )
    .output(ServiceOpenSearchIndexCloseMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameIndexIndexPattern: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }))
    .output(ServiceOpenSearchIndexDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIndex: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceOpenSearchIndexListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchIndexPatternOpen: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }))
    .output(ServiceOpenSearchIndexOpenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameIndexOpenMultiple: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        indices: z.array(z.string()).max(10000).meta({ description: 'Indices list to open' }),
      }),
    )
    .output(ServiceOpenSearchIndexOpenMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSecurity: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceOpenSearchSecurityGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSecurityAdmin: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        admin_password: z.string().min(8).max(256).meta({ description: 'os-sec-admin password' }),
      }),
    )
    .output(ServiceOpenSearchSecuritySetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAll: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }))
    .output(ServiceOpensearchCustomRepoListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerify: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }))
    .output(ServiceOpensearchCustomRepoNameVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestore:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheck:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatus: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatus: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }))
    .output(ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshot: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceOpensearchListCustomReposResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgress: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceOpensearchListRestorationsInProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameOpensearchTieredStorageSummary: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceOpensearchTieredStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePgAvailableExtensions: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(PGServiceAvailableExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePgQueryStats: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryStats: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(PGServiceQueryStatisticsDeprecatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameConnectionPool: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameConnectionPoolPoolName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), pool_name: z.string() }))
    .output(ServicePGBouncerDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameThanosStorageSummary: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceThanosStorageSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceTypes: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ListProjectServiceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameLogs: t.procedure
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
        offset: z
          .string()
          .max(128)
          .meta({ description: 'Opaque offset identifier' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTags: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ProjectServiceTagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameTags: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        tags: z.object({}).meta({ description: 'Set of resource tags' }),
      }),
    )
    .output(ProjectServiceTagsReplaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameTags: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        tags: z.object({}).meta({ description: 'Set of resource tags' }),
      }),
    )
    .output(ProjectServiceTagsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameAlerts: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceAlertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameBackupToAnotherRegionReport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameBackups: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceBackupsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectService: t.procedure
    .input(z.object({ project: z.string(), include_secrets: z.boolean().exactOptional() }))
    .output(ServiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectService: t.procedure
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
        project_vpc_id: z
          .string()
          .length(36)
          .meta({ description: 'Project VPC ID' })
          .exactOptional(),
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
          .array(
            z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }),
          )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateInternalSecrets: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceDataHubRotateInternalSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKey: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameRotateTokenServiceSecrets: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceDataHubRotateTokenServiceSecretsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameDb: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        maxItems: z.int().default(250).exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(ServiceDatabaseListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameDb: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameDbDbname: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), dbname: z.string() }))
    .output(ServiceDatabaseDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceName: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        include_secrets: z.boolean().exactOptional(),
      }),
    )
    .output(ServiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceName: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        allow_unclean_poweroff: z.boolean().default(true).exactOptional(),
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
        project_vpc_id: z
          .string()
          .length(36)
          .meta({ description: 'Project VPC ID' })
          .exactOptional(),
        schema_registry_authz: z
          .boolean()
          .meta({ description: 'Enable or disable Schema Registry authorization' })
          .exactOptional(),
        tech_emails: z
          .array(
            z.object({ email: z.string().max(254).meta({ description: 'User email address' }) }),
          )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceName: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameEnableWrites: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceEnableWritesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameMigration: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceGetMigrationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameMaintenanceStart: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceMaintenanceStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameMetrics: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAwsConnections: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAWSConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAWSGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAws: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAWSDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
      .input(
        z.object({
          project: z.string(),
          service_name: z.string(),
          privatelink_connection_id: z.string(),
        }),
      )
      .output(ServicePrivatelinkAzureConnectionApprovalResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkAzureConnections: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAzureConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAzureGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkAzure: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAzureDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkAzureRefresh: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkAzureRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApprove:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectProjectServiceServiceNamePrivatelinkGoogleConnections: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkGoogleConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkGoogleGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkGoogleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNamePrivatelinkGoogle: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkGoogleDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNamePrivatelinkGoogleRefresh: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServicePrivatelinkGoogleRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameQueryActivity: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameQueryStatsReset: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceQueryStatisticsResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectServiceServiceNameServiceType: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        service_type: z.string().max(64).meta({ description: 'Service type code' }),
      }),
    )
    .output(ServiceServiceTypeUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameTask: t.procedure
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
          .object({
            backup_name: z.string().max(256).meta({ description: 'The output file name.' }),
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameTaskTaskId: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string(), task_id: z.string() }))
    .output(ServiceTaskGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        service_username: z.string(),
        include_secrets: z.boolean().exactOptional(),
      }),
    )
    .output(ServiceUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsername: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectServiceServiceNameUserServiceUsername: t.procedure
    .input(
      z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }),
    )
    .output(ServiceUserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectServiceServiceNameUserServiceUsernameCredentialsReset: t.procedure
    .input(
      z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }),
    )
    .output(ServiceUserCredentialsResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegration: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationIntegrationId: t.procedure
    .input(z.object({ project: z.string(), integration_id: z.string() }))
    .output(ServiceIntegrationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationIntegrationId: t.procedure
    .input(
      z.object({
        project: z.string(),
        integration_id: z.string(),
        user_config: z.object({}).meta({ description: 'Service integration settings' }),
      }),
    )
    .output(ServiceIntegrationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationIntegrationId: t.procedure
    .input(z.object({ project: z.string(), integration_id: z.string() }))
    .output(ServiceIntegrationDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpoint: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ServiceIntegrationEndpointListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectIntegrationEndpoint: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      z.object({
        project: z.string(),
        integration_endpoint_id: z.string(),
        include_secrets: z.boolean().exactOptional(),
      }),
    )
    .output(ServiceIntegrationEndpointGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(
      z.object({
        project: z.string(),
        integration_endpoint_id: z.string(),
        user_config: z.object({}).meta({ description: 'Service integration endpoint settings' }),
      }),
    )
    .output(ServiceIntegrationEndpointUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectIntegrationEndpointIntegrationEndpointId: t.procedure
    .input(z.object({ project: z.string(), integration_endpoint_id: z.string() }))
    .output(ServiceIntegrationEndpointDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationEndpointTypes: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ServiceIntegrationEndpointTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectServiceServiceNameIntegration: t.procedure
    .input(z.object({ project: z.string(), service_name: z.string() }))
    .output(ServiceIntegrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectIntegrationTypes: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ServiceIntegrationTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(
      z.object({
        project: z.string(),
        static_ip_address_id: z.string(),
        service_name: z.string().min(1).max(64).meta({ description: 'Service name' }),
      }),
    )
    .output(ProjectStaticIPAssociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressIdAssociation: t.procedure
    .input(z.object({ project: z.string(), static_ip_address_id: z.string() }))
    .output(ProjectStaticIPDissociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIpAvailability: t.procedure
    .input(z.object({ project: z.string() }))
    .output(ProjectStaticIPAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectStaticIpsStaticIpAddressId: t.procedure
    .input(z.object({ project: z.string(), static_ip_address_id: z.string() }))
    .output(StaticIPDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProjectStaticIpsStaticIpAddressId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectStaticIps: t.procedure
    .input(z.object({ project: z.string() }))
    .output(StaticIPListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectStaticIps: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectServiceServiceNameUpgradeValidation: t.procedure
    .input(
      z.object({
        project: z.string(),
        service_name: z.string(),
        comment: z.string().meta({ description: 'Validation comment' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
