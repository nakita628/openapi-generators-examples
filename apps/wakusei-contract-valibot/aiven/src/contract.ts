import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AIGatewayKeyCreateResponseSchema,
  AIGatewayKeyGetResponseSchema,
  AIGatewayKeyListResponseSchema,
  AIGatewayKeyOwnerListResponseSchema,
  AIGatewayKeyUpdateResponseSchema,
  AIGatewayModelListResponseSchema,
  AIGatewayOrganizationBudgetSetResponseSchema,
  AIGatewayOrganizationBudgetsGetResponseSchema,
  AIGatewayOrganizationKeyBudgetsUpdateResponseSchema,
  AIGatewayOrganizationKeyListResponseSchema,
  AIGatewayOrganizationOwnerBudgetSetResponseSchema,
  AIGatewayProjectBudgetGetResponseSchema,
  AIGatewayProjectBudgetSetResponseSchema,
  AIGatewayUsageGetResponseSchema,
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateResponseSchema,
  AccountAttachPaymentMethodResponseSchema,
  AccountAuthenticationMethodCreateResponseSchema,
  AccountAuthenticationMethodDeleteResponseSchema,
  AccountAuthenticationMethodGetResponseSchema,
  AccountAuthenticationMethodUpdateResponseSchema,
  AccountAuthenticationMethodsListResponseSchema,
  AccountBillingGroupListResponseSchema,
  AccountCreateRequestBodySchema,
  AccountCreateResponseSchema,
  AccountDeleteResponseSchema,
  AccountEventListResponseSchema,
  AccountGetResponseSchema,
  AccountListResponseSchema,
  AccountMoveResponseSchema,
  AccountPaymentMethodDeleteResponseSchema,
  AccountPaymentMethodsListResponseSchema,
  AccountProjectsListResponseSchema,
  AccountProjectsTeamsListResponseSchema,
  AccountTeamCreateResponseSchema,
  AccountTeamDeleteResponseSchema,
  AccountTeamGetResponseSchema,
  AccountTeamInvitesListResponseSchema,
  AccountTeamListResponseSchema,
  AccountTeamMemberCancelInviteResponseSchema,
  AccountTeamMemberVerifyInviteResponseSchema,
  AccountTeamMembersDeleteResponseSchema,
  AccountTeamMembersInviteResponseSchema,
  AccountTeamMembersListResponseSchema,
  AccountTeamProjectAssociateResponseSchema,
  AccountTeamProjectAssociationUpdateResponseSchema,
  AccountTeamProjectDisassociateResponseSchema,
  AccountTeamProjectListResponseSchema,
  AccountTeamUpdateResponseSchema,
  AccountUpdateResponseSchema,
  AccountUserProjectsListResponseSchema,
  AccountUserTeamsListResponseSchema,
  AccountUsersSearchResponseSchema,
  ApplicationUserAccessTokenCreateResponseSchema,
  ApplicationUserAccessTokensListResponseSchema,
  ApplicationUserCreateResponseSchema,
  ApplicationUserGetResponseSchema,
  ApplicationUserUpdateResponseSchema,
  ApplicationUsersListResponseSchema,
  BankTransferGetResponseSchema,
  BankTransferListResponseSchema,
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreateResponseSchema,
  BillingGroupCreditsClaimResponseSchema,
  BillingGroupCreditsListResponseSchema,
  BillingGroupDeleteResponseSchema,
  BillingGroupEventListResponseSchema,
  BillingGroupFeeBreakdownAggregateResponseSchema,
  BillingGroupGetResponseSchema,
  BillingGroupInvoiceGetResponseSchema,
  BillingGroupInvoiceLinesListResponseSchema,
  BillingGroupInvoiceListResponseSchema,
  BillingGroupListResponseSchema,
  BillingGroupProjectAssignResponseSchema,
  BillingGroupProjectListResponseSchema,
  BillingGroupProjectsAssignResponseSchema,
  BillingGroupUpdateResponseSchema,
  CMKAccessCheckTriggerResponseSchema,
  CMKAccessorsListResponseSchema,
  CMKCreateResponseSchema,
  CMKDeleteResponseSchema,
  CMKGetResponseSchema,
  CMKListResponseSchema,
  CMKServiceAssociationsListResponseSchema,
  CMKUpdateResponseSchema,
  CheckPasswordStrengthExistingUserRequestBodySchema,
  CheckPasswordStrengthExistingUserResponseSchema,
  CheckPasswordStrengthNewUserRequestBodySchema,
  CheckPasswordStrengthNewUserResponseSchema,
  CreditCardCreateResponseSchema,
  CreditCardDeleteResponseSchema,
  CreditCardGetResponseSchema,
  CreditCardListResponseSchema,
  CustomCloudEnvironmentCreateResponseSchema,
  CustomCloudEnvironmentDeleteResponseSchema,
  CustomCloudEnvironmentGetResponseSchema,
  CustomCloudEnvironmentPermissionsGetResponseSchema,
  CustomCloudEnvironmentPermissionsSetResponseSchema,
  CustomCloudEnvironmentProvisionResponseSchema,
  CustomCloudEnvironmentUpdateResponseSchema,
  DiscoveredOrganizationListResponseSchema,
  InvoiceGetResponseSchema,
  KafkaConnectCustomConnectorsListResponseSchema,
  KafkaConnectCustomPluginClassGetResponseSchema,
  KafkaConnectCustomPluginClassListByNameResponseSchema,
  KafkaConnectCustomPluginClassListResponseSchema,
  KafkaConnectCustomPluginClassUpdateResponseSchema,
  KafkaConnectCustomPluginFileClassListResponseSchema,
  KafkaConnectCustomPluginFileCreateResponseSchema,
  KafkaConnectCustomPluginFileGetLatestResponseSchema,
  KafkaConnectCustomPluginFileGetResponseSchema,
  KafkaConnectCustomPluginFileListByNameResponseSchema,
  KafkaConnectCustomPluginFileListResponseSchema,
  KafkaConnectCustomPluginFileUpdateResponseSchema,
  KafkaConnectCustomPluginGetResponseSchema,
  KafkaConnectCustomPluginListResponseSchema,
  KafkaConnectCustomPluginUpdateResponseSchema,
  KafkaConnectPluginDeploymentsListResponseSchema,
  ListCloudsResponseSchema,
  ListProjectCloudsResponseSchema,
  ListProjectServiceTypesResponseSchema,
  ListProjectVpcPeeringConnectionTypesResponseSchema,
  ListPublicServiceTypesResponseSchema,
  ListServiceVersionsResponseSchema,
  ManagedAgentsAgentCreateResponseSchema,
  ManagedAgentsAgentListResponseSchema,
  ManagedAgentsAgentScheduleCreateResponseSchema,
  ManagedAgentsAgentScheduleUpdateResponseSchema,
  ManagedAgentsAgentUpdateResponseSchema,
  ManagedAgentsEnvIntegrationCreateResponseSchema,
  ManagedAgentsIntegrationCatalogResponseSchema,
  ManagedAgentsMessageListResponseSchema,
  ManagedAgentsMessageSendResponseSchema,
  ManagedAgentsSessionCreateResponseSchema,
  ManagedAgentsSessionListResponseSchema,
  MySQLAccountQueryOptimizeResponseSchema,
  MySQLServiceDatabaseMetadataQueryResponseSchema,
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceMetadataValidateResponseSchema,
  MySQLServiceQueryStatisticsResponseSchema,
  MySQLServiceQueryValidateRequestBodySchema,
  MySQLServiceQueryValidateResponseSchema,
  OrganizationAddressCreateResponseSchema,
  OrganizationAddressDeleteResponseSchema,
  OrganizationAddressGetResponseSchema,
  OrganizationAddressListResponseSchema,
  OrganizationAddressUpdateResponseSchema,
  OrganizationAuthDomainListResponseSchema,
  OrganizationAuthenticationConfigGetResponseSchema,
  OrganizationAuthenticationConfigUpdateResponseSchema,
  OrganizationBillingGroupCreateResponseSchema,
  OrganizationBillingGroupGetResponseSchema,
  OrganizationBillingGroupListResponseSchema,
  OrganizationBillingGroupUpdateResponseSchema,
  OrganizationBillingInvoiceGetResponseSchema,
  OrganizationBillingInvoiceLinesListResponseSchema,
  OrganizationBillingInvoiceListResponseSchema,
  OrganizationBillingReportReadResponseSchema,
  OrganizationDomainAddResponseSchema,
  OrganizationDomainUpdateResponseSchema,
  OrganizationDomainVerifyResponseSchema,
  OrganizationDomainsListResponseSchema,
  OrganizationEmissionsGetResponseSchema,
  OrganizationEventLogsGetResponseSchema,
  OrganizationGetResponseSchema,
  OrganizationGovernanceAccessCreateResponseSchema,
  OrganizationGovernanceAccessCredentialsGetResponseSchema,
  OrganizationGovernanceAccessDeleteResponseSchema,
  OrganizationGovernanceAccessGetResponseSchema,
  OrganizationGovernanceAccessListResponseSchema,
  OrganizationIPAllowListGetResponseSchema,
  OrganizationMemberGroupsListResponseSchema,
  OrganizationMemberPermissionsListResponseSchema,
  OrganizationProjectsCreateResponseSchema,
  OrganizationProjectsGetResponseSchema,
  OrganizationProjectsListResponseSchema,
  OrganizationProjectsUpdateResponseSchema,
  OrganizationServiceLogCountsGetResponseSchema,
  OrganizationServiceLogsGetResponseSchema,
  OrganizationUpdateResponseSchema,
  OrganizationUserAuthenticationMethodsListResponseSchema,
  OrganizationUserGetResponseSchema,
  OrganizationUserInvitationsListResponseSchema,
  OrganizationUserListResponseSchema,
  OrganizationUserTokensListResponseSchema,
  OrganizationUserUpdateResponseSchema,
  OrganizationVpcCloudsListResponseSchema,
  OrganizationVpcCreateResponseSchema,
  OrganizationVpcDeleteResponseSchema,
  OrganizationVpcGetResponseSchema,
  OrganizationVpcListResponseSchema,
  OrganizationVpcPeeringConnectionCreateResponseSchema,
  OrganizationVpcPeeringConnectionDeleteByIdResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
  OrganizationVpcPeeringConnectionTypesListResponseSchema,
  OrganizationVpcPeeringConnectionsRefreshResponseSchema,
  OrganizationVpcUpdateResponseSchema,
  OsAvailablePluginsResponseSchema,
  PGAccountQueryOptimizeResponseSchema,
  PGServiceAvailableExtensionsResponseSchema,
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryStatisticsDeprecatedResponseSchema,
  PGServiceQueryStatisticsResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
  PaymentMethodCustomGetResponseSchema,
  PaymentMethodCustomListResponseSchema,
  PaymentMethodsListResponseSchema,
  PermissionsGetResponseSchema,
  PgAvailableExtensionsResponseSchema,
  ProjectAlertsListResponseSchema,
  ProjectCreateRequestBodySchema,
  ProjectCreateResponseSchema,
  ProjectCreditsClaimResponseSchema,
  ProjectCreditsListResponseSchema,
  ProjectDeleteResponseSchema,
  ProjectEventLogsGetResponseSchema,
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
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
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
  TwoFactorAuthConfigureOTPRequestBodySchema,
  TwoFactorAuthConfigureOTPResponseSchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureResponseSchema,
  UpgradePipelineStepCreateResponseSchema,
  UpgradePipelineStepGetResponseSchema,
  UpgradePipelineStepListResponseSchema,
  UpgradePipelineStepUpdateResponseSchema,
  UserAccountInvitesAcceptResponseSchema,
  UserAccountInvitesListResponseSchema,
  UserAccountInvitesRejectResponseSchema,
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
  UserAuthenticationMethodDeleteResponseSchema,
  UserAuthenticationMethodsListResponseSchema,
  UserCreditCardAddResponseSchema,
  UserCreditCardDeleteResponseSchema,
  UserCreditCardUpdateResponseSchema,
  UserCreditCardsListResponseSchema,
  UserExpireTokensResponseSchema,
  UserGroupCreateResponseSchema,
  UserGroupGetResponseSchema,
  UserGroupMemberListResponseSchema,
  UserGroupUpdateResponseSchema,
  UserGroupsListResponseSchema,
  UserInfoGetResponseSchema,
  UserInfoResponseSchema,
  UserLogoutResponseSchema,
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
  UserPasswordChangeRequestBodySchema,
  UserPasswordChangeResponseSchema,
  UserPasswordResetRequestRequestBodySchema,
  UserPasswordResetRequestResponseSchema,
  UserPasswordResetResponseSchema,
  UserUpdateRequestBodySchema,
  UserUpdateResponseSchema,
  UserVerifyEmailResponseSchema,
  ValidateCreditCodeResponseSchema,
  ValidateReferralCodeResponseSchema,
  VcsIntegrationListResponseSchema,
  VcsIntegrationRepositoryBranchListResponseSchema,
  VcsIntegrationRepositoryContainerManifestFilesListResponseSchema,
  VcsIntegrationRepositoryFileScanResponseSchema,
  VcsIntegrationRepositoryListResponseSchema,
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
} from './components'

export const contract = {
  getProjectProjectAiGatewayKeys: oc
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
      v.object({
        project: v.string(),
        include_revoked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_expired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
        ),
        order_by: v.optional(v.picklist(['asc', 'desc'])),
        owner_user_id: v.optional(v.string()),
        owner_type: v.optional(v.picklist(['human', 'application_user'])),
      }),
    )
    .output(AIGatewayKeyListResponseSchema),
  postProjectProjectAiGatewayKeys: oc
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
    .output(AIGatewayKeyCreateResponseSchema),
  getProjectProjectAiGatewayKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/ai-gateway/keys/{key_id}',
      tags: ['AIGateway'],
      summary: 'Get the AI Gateway key of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Get key by id.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), key_id: v.string() }))
    .output(AIGatewayKeyGetResponseSchema),
  deleteProjectProjectAiGatewayKeysKeyId: oc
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
    .input(v.object({ project: v.string(), key_id: v.string() })),
  patchProjectProjectAiGatewayKeysKeyId: oc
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
    .output(AIGatewayKeyUpdateResponseSchema),
  getProjectProjectAiGatewayKeyOwners: oc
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
      v.object({
        project: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
        ),
        order_by: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(AIGatewayKeyOwnerListResponseSchema),
  getProjectProjectAiGatewayModels: oc
    .route({
      method: 'GET',
      path: '/project/{project}/ai-gateway/models',
      tags: ['AIGateway'],
      summary: 'List the models the AI Gateway serves',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The catalogue of the AI Gateway management API, relayed as it lists it. Prices are in US dollars per million tokens. A featured model is meant to be shown ahead of the rest.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(AIGatewayModelListResponseSchema),
  putOrganizationOrganizationIdAiGatewayBudget: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/ai-gateway/budget',
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The caps on the whole organization, and the defaults for keys, key owners and projects that have none of their own. A scope or period left out stays as it is. Each period is a <code>limit</code>, where 0 refuses every request, or <code>unlimited</code>. The first update must give the default key budget a monthly limit, which sets the organization's budgets up; that limit can never be removed.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        default_key_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description('Caps on each key without its own, unless left as they are'),
          ),
        ),
        default_owner_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description('Caps on each key owner without their own, unless left as they are'),
          ),
        ),
        default_project_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description('Caps on each project without its own, unless left as they are'),
          ),
        ),
        organization_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description("Caps on the whole organization's spend, unless left as they are"),
          ),
        ),
      }),
    )
    .output(AIGatewayOrganizationBudgetSetResponseSchema),
  getOrganizationOrganizationIdAiGatewayBudgets: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/ai-gateway/budgets',
      tags: ['AIGateway'],
      summary: 'Get the AI Gateway budgets of an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The caps on the organization, its projects, and its human members and existing key owners, and what each has spent in the current UTC day and month.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(AIGatewayOrganizationBudgetsGetResponseSchema),
  patchOrganizationOrganizationIdAiGatewayKeysBudgets: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/ai-gateway/keys/budgets',
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of many keys',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Sets the same periods on each of <code>key_ids</code>, or on each key of <code>owner_user_id</code>, in one go. A period left out stays as it is; one that inherits uses the default key budget. An organization admin's <code>limit</code> is an exception that a lower default does not clip.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        key_ids: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(500)),
            v.description('Keys to update, unless owner_user_id is given'),
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
            v.description('Update every key of this owner instead'),
          ),
        ),
      }),
    )
    .output(AIGatewayOrganizationKeyBudgetsUpdateResponseSchema),
  getOrganizationOrganizationIdAiGatewayKeys: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/ai-gateway/keys',
      tags: ['AIGateway'],
      summary: 'List the AI Gateway keys of an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The keys of every project in the organization, with their caps and spend, newest first. Expired keys are not listed, unless <code>include_expired</code> is set. Revoked keys are not listed, unless <code>include_revoked</code> is set. The answer is not paginated and holds every matching key, so it grows with the organization's keys.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_name: v.optional(v.string()),
        owner_user_id: v.optional(v.string()),
        owner_type: v.optional(v.picklist(['human', 'application_user'])),
        include_revoked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_expired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(AIGatewayOrganizationKeyListResponseSchema),
  putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudget: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/ai-gateway/owner/{owner_user_id}/budget',
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of a key owner',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Caps the spend of all the owner's keys together. A period left out stays as it is; one that inherits uses the default owner budget. Both periods inheriting drop the owner's own budget.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), owner_user_id: v.string() }))
    .output(AIGatewayOrganizationOwnerBudgetSetResponseSchema),
  getProjectProjectAiGatewayBudget: oc
    .route({
      method: 'GET',
      path: '/project/{project}/ai-gateway/budget',
      tags: ['AIGateway'],
      summary: 'Get the AI Gateway budget of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The project's daily and monthly caps, and what it has spent in the current UTC day and month.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(AIGatewayProjectBudgetGetResponseSchema),
  putProjectProjectAiGatewayBudget: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/ai-gateway/budget',
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only an organization admin sets a project's caps, and only once the organization's budgets are set up. A period left out stays as it is. Each period is <code>inherit</code> (uses the default project budget), <code>unlimited</code> (exempts the project from the default), or <code>limit</code> (an exception that a lower default does not reduce, where 0 refuses every request). Both periods inheriting drop the project's own budget.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(AIGatewayProjectBudgetSetResponseSchema),
  getProjectProjectAiGatewayUsage: oc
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
      v.object({
        project: v.string(),
        key_id: v.optional(v.string()),
        starting_time: v.optional(v.string()),
        ending_time: v.optional(v.string()),
        granularity: v.optional(v.optional(v.picklist(['minute', 'hour', 'day']), 'day')),
      }),
    )
    .output(AIGatewayUsageGetResponseSchema),
  getAccountAccountIdPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/payment_methods',
      tags: ['Account'],
      summary: 'List credit cards attached as a payment method to the account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountPaymentMethodsListResponseSchema),
  postAccountAccountIdPaymentMethods: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/payment_methods',
      tags: ['Account'],
      summary: 'Attach payment method for account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountAttachPaymentMethodResponseSchema),
  getAccountAccountIdAuthentication: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/authentication',
      tags: ['Account'],
      summary: 'List authentication methods',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountAuthenticationMethodsListResponseSchema),
  postAccountAccountIdAuthentication: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/authentication',
      tags: ['Account'],
      summary: 'Create a new authentication method',
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        auth_token_extend_when_used: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Extend authentication token validity when used'),
          ),
        ),
        auth_token_max_age_seconds: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(1296000)),
              36000,
            ),
            v.description('Auth Token Max Age Seconds'),
          ),
        ),
        authentication_method_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Authentication Method Name'),
        ),
        authentication_method_type: v.pipe(
          v.picklist(['internal', 'saml']),
          v.description('An enumeration.'),
        ),
        auto_join_team_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description(
              'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
            ),
          ),
        ),
        auto_join_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              'Automatically add users to a group, when user signs up using this authentication method',
            ),
          ),
        ),
        linked_domains: v.optional(
          v.pipe(
            v.array(
              v.object({
                domain_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(36)),
                  v.description('Domain ID'),
                ),
              }),
            ),
            v.description('Linked Domains'),
          ),
        ),
        saml_assertion_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable WantAssertionsSigned")),
        ),
        saml_authn_requests_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable AuthnRequestsSigned")),
        ),
        saml_certificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description("Identity provider's certificate"),
          ),
        ),
        saml_digest_algorithm: v.optional(
          v.pipe(
            v.optional(v.picklist(['sha1', 'sha256', 'sha384', 'sha512']), 'sha256'),
            v.description('An enumeration.'),
          ),
        ),
        saml_entity_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Entity ID')),
        ),
        saml_field_mapping: v.optional(
          v.pipe(
            v.object({
              email: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description('Field name for user email'),
              ),
              first_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'first_name'),
                v.description("Field name for user's first name"),
              ),
              groups: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'groups'),
                v.description(
                  "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
                ),
              ),
              identity: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description(
                  "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
                ),
              ),
              last_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'last_name'),
                v.description("Field name for user's lastname"),
              ),
              real_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
                  ),
                ),
              ),
            }),
            v.description('SAMLFieldMapping'),
          ),
        ),
        saml_idp_login_allowed: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description("Set to 'true' to enable IdP initiated login"),
          ),
        ),
        saml_idp_url: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Idp Url')),
        ),
        saml_join_groups: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('SAML join groups enabled')),
        ),
        saml_requested_authn_context_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'false' to disable RequestedAuthnContext")),
        ),
        saml_signature_algorithm: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['rsa-sha1', 'dsa-sha1', 'rsa-sha256', 'rsa-sha384', 'rsa-sha512']),
              'rsa-sha256',
            ),
            v.description('An enumeration.'),
          ),
        ),
        saml_variant: v.optional(v.pipe(v.literal('adfs'), v.description('An enumeration.'))),
        scim_enabled: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('SCIM enabled')),
        ),
      }),
    )
    .output(AccountAuthenticationMethodCreateResponseSchema),
  getAccountAccountIdAuthenticationAccountAuthenticationMethodId: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/authentication/{account_authentication_method_id}',
      tags: ['Account'],
      summary: 'Get details of a single authentication method',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), account_authentication_method_id: v.string() }))
    .output(AccountAuthenticationMethodGetResponseSchema),
  putAccountAccountIdAuthenticationAccountAuthenticationMethodId: oc
    .route({
      method: 'PUT',
      path: '/account/{account_id}/authentication/{account_authentication_method_id}',
      tags: ['Account'],
      summary: 'Update authentication method',
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        account_authentication_method_id: v.string(),
        auth_token_extend_when_used: v.optional(
          v.pipe(v.boolean(), v.description('Extend authentication token validity when used')),
        ),
        auth_token_max_age_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(1296000)),
            v.description('Auth Token Max Age Seconds'),
          ),
        ),
        authentication_method_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, authentication method can be used to access account/projects in account. If false, authentication method can still be used to sign in',
            ),
          ),
        ),
        authentication_method_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Authentication Method Name'),
          ),
        ),
        auto_join_team_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description(
              'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
            ),
          ),
        ),
        auto_join_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              'Automatically add users to a group, when user signs up using this authentication method',
            ),
          ),
        ),
        saml_assertion_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable WantAssertionsSigned")),
        ),
        saml_authn_requests_signed_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable AuthnRequestsSigned")),
        ),
        saml_certificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description("Identity provider's certificate"),
          ),
        ),
        saml_digest_algorithm: v.optional(
          v.pipe(
            v.optional(v.picklist(['sha1', 'sha256', 'sha384', 'sha512']), 'sha256'),
            v.description('An enumeration.'),
          ),
        ),
        saml_entity_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Entity ID')),
        ),
        saml_field_mapping: v.optional(
          v.pipe(
            v.object({
              email: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description('Field name for user email'),
              ),
              first_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'first_name'),
                v.description("Field name for user's first name"),
              ),
              groups: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'groups'),
                v.description(
                  "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
                ),
              ),
              identity: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'email'),
                v.description(
                  "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
                ),
              ),
              last_name: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'last_name'),
                v.description("Field name for user's lastname"),
              ),
              real_name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
                  ),
                ),
              ),
            }),
            v.description('SAMLFieldMapping'),
          ),
        ),
        saml_idp_login_allowed: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'true' to enable IdP initiated login")),
        ),
        saml_idp_url: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Saml Idp Url')),
        ),
        saml_join_groups: v.optional(
          v.pipe(v.boolean(), v.description('SAML join groups enabled')),
        ),
        saml_requested_authn_context_enabled: v.optional(
          v.pipe(v.boolean(), v.description("Set to 'false' to disable RequestedAuthnContext")),
        ),
        saml_signature_algorithm: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['rsa-sha1', 'dsa-sha1', 'rsa-sha256', 'rsa-sha384', 'rsa-sha512']),
              'rsa-sha256',
            ),
            v.description('An enumeration.'),
          ),
        ),
        saml_variant: v.optional(v.pipe(v.literal('adfs'), v.description('An enumeration.'))),
        scim_enabled: v.optional(v.pipe(v.boolean(), v.description('SCIM enabled'))),
      }),
    )
    .output(AccountAuthenticationMethodUpdateResponseSchema),
  deleteAccountAccountIdAuthenticationAccountAuthenticationMethodId: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}/authentication/{account_authentication_method_id}',
      tags: ['Account'],
      summary: 'Delete authentication method',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), account_authentication_method_id: v.string() }))
    .output(AccountAuthenticationMethodDeleteResponseSchema),
  getAccountAccountIdBillingGroup: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/billing-group',
      tags: ['Account'],
      summary: 'List account billing groups',
      description:
        '<p>The API endpoint /v1/account/{account_id}/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountBillingGroupListResponseSchema),
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'List accounts you have access to',
      successDescription: 'Response',
    })
    .output(AccountListResponseSchema),
  postAccount: oc
    .route({
      method: 'POST',
      path: '/account',
      tags: ['Account'],
      summary: 'Create a new account',
      successDescription: 'Response',
    })
    .input(AccountCreateRequestBodySchema)
    .output(AccountCreateResponseSchema),
  getAccountAccountId: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}',
      tags: ['Account'],
      summary: 'Get account details',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountGetResponseSchema),
  putAccountAccountId: oc
    .route({
      method: 'PUT',
      path: '/account/{account_id}',
      tags: ['Account'],
      summary: 'Update existing account',
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        account_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(83)), v.description('Account name')),
        ),
        primary_billing_group_id: v.optional(
          v.pipe(v.pipe(v.string(), v.codePoints(36)), v.description('Billing group ID')),
        ),
      }),
    )
    .output(AccountUpdateResponseSchema),
  deleteAccountAccountId: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}',
      tags: ['Account'],
      summary: 'Delete empty account',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountDeleteResponseSchema),
  getAccountAccountIdEvents: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/events',
      tags: ['Account'],
      summary: 'List account events',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountEventListResponseSchema),
  putAccountAccountIdParentAccount: oc
    .route({
      method: 'PUT',
      path: '/account/{account_id}/parent_account',
      tags: ['Account'],
      summary: 'Move an existing organization unit',
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        parent_account_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('Account ID'),
        ),
      }),
    )
    .output(AccountMoveResponseSchema),
  deleteAccountAccountIdPaymentMethodCardId: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}/payment_method/{card_id}',
      tags: ['Account'],
      summary: 'Delete credit card attached to the account as a payment method',
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_method/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-07-17.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), card_id: v.string() }))
    .output(AccountPaymentMethodDeleteResponseSchema),
  getAccountAccountIdProjects: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/projects',
      tags: ['Account'],
      summary: 'List projects belonging to account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountProjectsListResponseSchema),
  getAccountAccountIdProjectProjectNameTeams: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/project/{project_name}/teams',
      tags: ['Account'],
      summary: 'List account teams associated to a project',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/project/{project_name}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), project_name: v.string() }))
    .output(AccountProjectsTeamsListResponseSchema),
  getAccountAccountIdTeams: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/teams',
      tags: ['Account'],
      summary: 'List teams belonging to an account',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountTeamListResponseSchema),
  postAccountAccountIdTeams: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/teams',
      tags: ['Account'],
      summary: 'Create a new team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-03-11.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string() }))
    .output(AccountTeamCreateResponseSchema),
  getAccountAccountIdTeamTeamId: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/team/{team_id}',
      tags: ['Account'],
      summary: 'Get details for a single team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamGetResponseSchema),
  putAccountAccountIdTeamTeamId: oc
    .route({
      method: 'PUT',
      path: '/account/{account_id}/team/{team_id}',
      tags: ['Account'],
      summary: 'Update team details',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        team_id: v.string(),
        team_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Team name')),
      }),
    )
    .output(AccountTeamUpdateResponseSchema),
  deleteAccountAccountIdTeamTeamId: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}/team/{team_id}',
      tags: ['Account'],
      summary: 'Delete a team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamDeleteResponseSchema),
  getAccountAccountIdTeamTeamIdInvites: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/team/{team_id}/invites',
      tags: ['Account'],
      summary: 'List pending invites',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-21.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamInvitesListResponseSchema),
  deleteAccountAccountIdTeamTeamIdInvitesUserEmail: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}/team/{team_id}/invites/{user_email}',
      tags: ['Account'],
      summary: 'Cancel pending user invite',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-21.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string(), user_email: v.string() }))
    .output(AccountTeamMemberCancelInviteResponseSchema),
  postAccountAccountIdInviteInviteVerificationCode: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/invite/{invite_verification_code}',
      tags: ['Account'],
      summary: 'Confirm account team invite',
      description:
        '<p>The API endpoint /v1/account/{account_id}/invite/{invite_verification_code} is deprecated and will be removed on 2026-03-23.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), invite_verification_code: v.string() }))
    .output(AccountTeamMemberVerifyInviteResponseSchema),
  deleteAccountAccountIdTeamTeamIdMemberUserId: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}/team/{team_id}/member/{user_id}',
      tags: ['Account'],
      summary: 'Remove a member from the team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/member/{user_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string(), user_id: v.string() }))
    .output(AccountTeamMembersDeleteResponseSchema),
  getAccountAccountIdTeamTeamIdMembers: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/team/{team_id}/members',
      tags: ['Account'],
      summary: 'List members of a single team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamMembersListResponseSchema),
  postAccountAccountIdTeamTeamIdMembers: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/team/{team_id}/members',
      tags: ['Account'],
      summary: 'Invite a new member to join the team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id} instead. It will be removed on 2026-03-23.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamMembersInviteResponseSchema),
  postAccountAccountIdTeamTeamIdProjectProject: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/team/{team_id}/project/{project}',
      tags: ['Account'],
      summary: 'Associate team to a project',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-03-23.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        team_id: v.string(),
        project: v.string(),
        team_type: v.pipe(
          v.picklist([
            'admin',
            'operator',
            'developer',
            'read_only',
            'project:ai_gateway_keys:read',
            'project:ai_gateway_keys:write',
            'project:integrations:read',
            'project:integrations:write',
            'project:networking:read',
            'project:networking:write',
            'project:permissions:read',
            'service:configuration:write',
            'service:logs:read',
            'project:services:read',
            'project:services:write',
            'project:audit_logs:read',
            'project:event_logs:read',
            'service:data:write',
            'service:secrets:read',
            'service:users:write',
            'service:metrics:read',
            'application:access:connect',
            'role:project:admin',
            'role:project:manager',
            'role:project:read',
            'role:services:maintenance',
            'role:services:recover',
            'organization:projects:write',
            'organization:billing:read',
            'organization:billing:write',
            'organization:event_logs:read',
            'organization:users:read',
            'organization:users:write',
            'organization:app_users:write',
            'organization:groups:read',
            'organization:groups:write',
            'organization:domains:write',
            'organization:networking:read',
            'organization:networking:write',
            'organization:sustainability:read',
            'role:organization:admin',
          ]),
          v.description('Team type (permission level)'),
        ),
      }),
    )
    .output(AccountTeamProjectAssociateResponseSchema),
  putAccountAccountIdTeamTeamIdProjectProject: oc
    .route({
      method: 'PUT',
      path: '/account/{account_id}/team/{team_id}/project/{project}',
      tags: ['Account'],
      summary: 'Update team-project association',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        team_id: v.string(),
        project: v.string(),
        team_type: v.optional(
          v.pipe(
            v.picklist([
              'admin',
              'operator',
              'developer',
              'read_only',
              'project:ai_gateway_keys:read',
              'project:ai_gateway_keys:write',
              'project:integrations:read',
              'project:integrations:write',
              'project:networking:read',
              'project:networking:write',
              'project:permissions:read',
              'service:configuration:write',
              'service:logs:read',
              'project:services:read',
              'project:services:write',
              'project:audit_logs:read',
              'project:event_logs:read',
              'service:data:write',
              'service:secrets:read',
              'service:users:write',
              'service:metrics:read',
              'application:access:connect',
              'role:project:admin',
              'role:project:manager',
              'role:project:read',
              'role:services:maintenance',
              'role:services:recover',
              'organization:projects:write',
              'organization:billing:read',
              'organization:billing:write',
              'organization:event_logs:read',
              'organization:users:read',
              'organization:users:write',
              'organization:app_users:write',
              'organization:groups:read',
              'organization:groups:write',
              'organization:domains:write',
              'organization:networking:read',
              'organization:networking:write',
              'organization:sustainability:read',
              'role:organization:admin',
            ]),
            v.description('Team type (permission level)'),
          ),
        ),
      }),
    )
    .output(AccountTeamProjectAssociationUpdateResponseSchema),
  deleteAccountAccountIdTeamTeamIdProjectProject: oc
    .route({
      method: 'DELETE',
      path: '/account/{account_id}/team/{team_id}/project/{project}',
      tags: ['Account'],
      summary: 'Disassociate team from a project',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string(), project: v.string() }))
    .output(AccountTeamProjectDisassociateResponseSchema),
  getAccountAccountIdTeamTeamIdProjects: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/team/{team_id}/projects',
      tags: ['Account'],
      summary: 'List projects associated to a team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), team_id: v.string() }))
    .output(AccountTeamProjectListResponseSchema),
  getAccountAccountIdUserUserIdProjects: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/user/{user_id}/projects',
      tags: ['Account'],
      summary: 'List projects associated with this account that user has access to',
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), user_id: v.string() }))
    .output(AccountUserProjectsListResponseSchema),
  getAccountAccountIdUserUserIdTeams: oc
    .route({
      method: 'GET',
      path: '/account/{account_id}/user/{user_id}/teams',
      tags: ['Account'],
      summary: 'List all teams for user',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/user/{user_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user/{member_user_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ account_id: v.string(), user_id: v.string() }))
    .output(AccountUserTeamsListResponseSchema),
  postAccountAccountIdUsersSearch: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/users/search',
      tags: ['Account'],
      summary: 'List/search users who are members of any team on this account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/users/search is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user instead. It will be removed on 2026-10-03.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
            v.description('Maximum number of results to return'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist([
              'user_email:asc',
              'user_email:desc',
              'user_id:asc',
              'user_id:desc',
              'real_name:asc',
              'real_name:desc',
            ]),
            v.description('Sorting criteria; desc is descending order and asc ascending'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Very simple filtering is used; a single word is recommended'),
          ),
        ),
      }),
    )
    .output(AccountUsersSearchResponseSchema),
  getOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application-users/{user_id}/access-tokens',
      tags: ['Application_Users'],
      summary: 'List application tokens',
      description: '<p>Returns a list of tokens for an application user.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .output(ApplicationUserAccessTokensListResponseSchema),
  postOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/application-users/{user_id}/access-tokens',
      tags: ['Application_Users'],
      summary: 'Create an application token',
      description: '<p>Creates a token for an application user.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description'),
        ),
        extend_when_used: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
            ),
          ),
        ),
        ip_allowlist: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description('List of allowed IP ranges'),
          ),
        ),
        max_age_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(315360000)),
            v.description(
              'Time the token remains valid since creation (or since last use if extend_when_used is true)',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description('Scopes this token is restricted to if specified'),
          ),
        ),
      }),
    )
    .output(ApplicationUserAccessTokenCreateResponseSchema),
  deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefix: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/application-users/{user_id}/access-tokens/{token_prefix}',
      tags: ['Application_Users'],
      summary: 'Delete an application token',
      description: "<p>Deletes an application user's token.</p>",
      successStatus: 204,
      successDescription: 'Delete an application token',
    })
    .input(
      v.object({ organization_id: v.string(), user_id: v.string(), token_prefix: v.string() }),
    ),
  getOrganizationOrganizationIdApplicationUsers: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application-users',
      tags: ['Application_Users'],
      summary: 'List application users',
      description: '<p>Returns a list of application users for an organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(ApplicationUsersListResponseSchema),
  postOrganizationOrganizationIdApplicationUsers: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/application-users',
      tags: ['Application_Users'],
      summary: 'Create an application user',
      description: '<p>Creates an application user in an organization.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        is_super_admin: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Alters super admin state of the organization application user'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name')),
      }),
    )
    .output(ApplicationUserCreateResponseSchema),
  getOrganizationOrganizationIdApplicationUsersUserId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application-users/{user_id}',
      tags: ['Application_Users'],
      summary: 'Get an application user',
      description: '<p>Gets profile information for an application user.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .output(ApplicationUserGetResponseSchema),
  deleteOrganizationOrganizationIdApplicationUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/application-users/{user_id}',
      tags: ['Application_Users'],
      summary: 'Delete an application user',
      description: '<p>Deletes an application user.</p>',
      successStatus: 204,
      successDescription: 'Delete an application user',
    })
    .input(v.object({ organization_id: v.string(), user_id: v.string() })),
  patchOrganizationOrganizationIdApplicationUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/application-users/{user_id}',
      tags: ['Application_Users'],
      summary: 'Update details on an application user of the organization',
      description: '<p>Update details on an application user of the organization.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        is_super_admin: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Alters super admin state of the organization application user'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name')),
      }),
    )
    .output(ApplicationUserUpdateResponseSchema),
  getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains',
      tags: ['Authentication_Methods'],
      summary: "List domains linked to an organization's identity provider",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), authentication_method_id: v.string() }))
    .output(OrganizationAuthDomainListResponseSchema),
  putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains',
      tags: ['Authentication_Methods'],
      summary: "Link a domain to an organization's identity provider",
      successStatus: 204,
      successDescription: "Link a domain to an organization's identity provider",
    })
    .input(
      v.object({
        organization_id: v.string(),
        authentication_method_id: v.string(),
        domain_id: v.pipe(v.string(), v.description('ID of the domain')),
      }),
    ),
  deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/authentication-methods/{authentication_method_id}/domains/{domain_id}',
      tags: ['Authentication_Methods'],
      summary: 'Unlink domain from authentication method',
      successStatus: 204,
      successDescription: 'Unlink domain from authentication method',
    })
    .input(
      v.object({
        organization_id: v.string(),
        authentication_method_id: v.string(),
        domain_id: v.string(),
      }),
    ),
  getBillingGroup: oc
    .route({
      method: 'GET',
      path: '/billing-group',
      tags: ['BillingGroup'],
      summary: 'List billing groups',
      description:
        '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .output(BillingGroupListResponseSchema),
  postBillingGroup: oc
    .route({
      method: 'POST',
      path: '/billing-group',
      tags: ['BillingGroup'],
      summary: 'Create a billing group',
      description:
        '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(BillingGroupCreateRequestBodySchema)
    .output(BillingGroupCreateResponseSchema),
  getBillingGroupBillingGroupIdCredits: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/credits',
      tags: ['BillingGroup'],
      summary: 'List billing group credits',
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupCreditsListResponseSchema),
  postBillingGroupBillingGroupIdCredits: oc
    .route({
      method: 'POST',
      path: '/billing-group/{billing_group_id}/credits',
      tags: ['BillingGroup'],
      summary: 'Claim a credit code',
      successDescription: 'Response',
    })
    .input(
      v.object({ billing_group_id: v.string(), code: v.pipe(v.string(), v.description('Code')) }),
    )
    .output(BillingGroupCreditsClaimResponseSchema),
  getBillingGroupBillingGroupId: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}',
      tags: ['BillingGroup'],
      summary: 'Get billing group details',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupGetResponseSchema),
  putBillingGroupBillingGroupId: oc
    .route({
      method: 'PUT',
      path: '/billing-group/{billing_group_id}',
      tags: ['BillingGroup'],
      summary: 'Update billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(
      v.object({
        billing_group_id: v.string(),
        account_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Account ID')),
        ),
        address_lines: v.optional(
          v.pipe(v.pipe(v.array(v.string()), v.maxLength(3)), v.description('Address lines')),
        ),
        billing_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Address ID')),
        ),
        billing_contact_emails: v.optional(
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
            v.description('List of billing groups contact email addresses'),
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
            v.description('Billing currency'),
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
            v.description('List of project billing email addresses'),
          ),
        ),
        billing_extra_text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'Extra text to be included in all project invoices, e.g. purchase order or cost center number',
            ),
          ),
        ),
        billing_group_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Billing group name')),
        ),
        card_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Credit card ID')),
        ),
        city: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Address city')),
        ),
        company: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(83)), v.description('Name of a company')),
        ),
        country_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2)),
            v.description('Two letter country code for billing country'),
          ),
        ),
        shipping_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Address ID')),
        ),
        state: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description('Address state or province'),
          ),
        ),
        vat_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('EU VAT Identification Number'),
          ),
        ),
        zip_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Address zip code')),
        ),
      }),
    )
    .output(BillingGroupUpdateResponseSchema),
  deleteBillingGroupBillingGroupId: oc
    .route({
      method: 'DELETE',
      path: '/billing-group/{billing_group_id}',
      tags: ['BillingGroup'],
      summary: 'Delete billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupDeleteResponseSchema),
  getBillingGroupBillingGroupIdEvents: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/events',
      tags: ['BillingGroup'],
      summary: 'List billing group events',
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupEventListResponseSchema),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdown: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown',
      tags: ['BillingGroup'],
      summary: 'Show fee breakdown for a billing group, aggregated by type of usage and/or service',
      description:
        "<p>Returns the charges a billing group accrued over one calendar month, aggregated so that each entry covers all usage of a single item type. Charges that belong to a project are grouped per project under <code>project_charges</code>, each with the per-service entries that make it up; charges that apply to the billing group as a whole, such as commitment fees and minimum support fees, are listed under <code>non_project_charges</code>. <code>total_charges_usd</code> is the sum of both lists. The breakdown covers usage metered for billing through the billing group's marketplace subscription. For a billing group billed in another way the request still succeeds, but <code>total_charges_usd</code> is <code>0</code> and <code>project_charges</code> and <code>non_project_charges</code> are empty; that is a valid result, not an error. A breakdown can likewise be empty, or cover only part of the month, if the way a billing group is billed changes during the reported period. These charges are billed through the marketplace rather than invoiced by Aiven, so the marketplace remains the authoritative record of what is actually charged; contact Aiven if a month that should be covered here returns no charges. The reported month is selected with the <code>since</code> parameter: the period always starts at 00:00 UTC on the first day of the month containing <code>since</code> and ends at 00:00 UTC on the first day of the following month, so <code>period_begin</code> is inclusive and <code>period_end</code> is exclusive. Metering data from before 2024-10-01 is not available; when <code>since</code> falls in an earlier month the period collapses to an empty range and no charges are returned. A month is reported once the usage it contains has been through billing finalization. Usage that has not been finalized yet is left out, so the figures for the current month grow as the month progresses and only settle after it has closed. Amounts are in USD, given as decimal strings rather than numbers so that no precision is lost, and they are stated before tax and before credits are applied. They are therefore not expected to match the amount the marketplace bills for the same period. Charges are collected per month by selecting every metering record that overlaps the month, so an individual entry may cover usage that starts before <code>period_begin</code> or ends after <code>period_end</code>; the <code>period_begin</code> and <code>period_end</code> of each entry report the usage window that entry actually covers. Because of this, the totals here can differ from the non-aggregated records returned by <code>GET /v1/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown/download</code>, which only includes records that fall entirely inside the month. Within an entry, <code>unit_price_usd</code> is the highest unit price seen among the aggregated charges, so <code>units</code> multiplied by <code>unit_price_usd</code> does not necessarily equal <code>item_price_usd</code>; <code>item_price_usd</code> is the authoritative amount. Sending an <code>Accept: text/csv</code> request header returns the same aggregated data as a CSV attachment instead of JSON. The CSV is flat, one row per aggregated entry, with the columns <code>project_name</code>, <code>item_type</code>, <code>total_units</code>, <code>unit_price_usd</code>, <code>item_total_price_usd</code>, <code>cloud_name</code>, <code>service_name</code>, <code>service_type</code>, <code>service_plan</code>, <code>usage_started_at</code> and <code>usage_finished_at</code>. <code>project_name</code> is empty for charges that are not tied to a project.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_id: v.string(),
        since: v.optional(v.string()),
      }),
    )
    .output(BillingGroupFeeBreakdownAggregateResponseSchema),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownload: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown/download',
      tags: ['BillingGroup'],
      summary: 'Download fee breakdown for a billing group in CSV format',
      description:
        "<p>Returns the individual metered charges a billing group accrued over one calendar month as a CSV attachment. Unlike <code>GET /v1/organization/{organization_id}/billing-group/{billing_group_id}/fee-breakdown</code>, which aggregates charges per item type, this endpoint returns one row per metered charge, including the discounts that were applied to it. The CSV covers usage metered for billing through the billing group's marketplace subscription. For a billing group billed in another way the request still succeeds, but the file contains only its header row; that is a valid result, not an error. A file can likewise be empty, or cover only part of the month, if the way a billing group is billed changes during the reported period. These charges are billed through the marketplace rather than invoiced by Aiven, so the marketplace remains the authoritative record of what is actually charged; contact Aiven if a month that should be covered here contains no rows. The reported month is selected with the <code>since</code> parameter: the period always starts at 00:00 UTC on the first day of the month containing <code>since</code> and ends at 00:00 UTC on the first day of the following month. Metering data from before 2024-10-01 is not available; when <code>since</code> falls in an earlier month the period collapses to an empty range and the CSV contains only its header row. A month is reported once the usage it contains has been through billing finalization. Usage that has not been finalized yet is left out, so the rows for the current month accumulate as the month progresses and only settle after it has closed. Amounts are in USD before tax and before credits are applied, and are therefore not expected to match the amount the marketplace bills for the same period. The response is a CSV attachment with the columns <code>billing_group_id</code>, <code>status</code>, <code>item_type</code>, <code>units</code>, <code>unit_price_usd</code>, <code>item_price_usd</code>, <code>cloud_name</code>, <code>project_name</code>, <code>service_name</code>, <code>service_type</code>, <code>service_plan</code>, <code>usage_duration</code> and <code>discounts</code>. <code>usage_duration</code> is a PostgreSQL timestamp range covering the charged usage, with the start included and the end excluded, and <code>discounts</code> is a list of the discounts applied to the charge. Columns that do not apply to a charge are empty, for example <code>project_name</code> and the service columns for charges that are not tied to a service. At most 100000 rows can be downloaded for one month. A billing group whose month exceeds that returns <code>too_many_records_to_download</code> rather than a truncated file; contact Aiven to obtain the full CSV.</p>",
      successDescription: 'Returns a CSV report',
    })
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_id: v.string(),
        since: v.optional(v.string()),
      }),
    ),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/invoice/{invoice_number}/csv',
      tags: ['BillingGroup'],
      summary: 'Get a single invoice as a CSV of invoice lines',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/csv is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/csv instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Returns a CSV report',
    })
    .input(
      v.object({
        billing_group_id: v.string(),
        invoice_number: v.string(),
        cookie: v.string(),
        project: v.optional(v.string()),
      }),
    ),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/invoice/{invoice_number}/{download_cookie}',
      tags: ['BillingGroup'],
      summary: 'Download PDF invoice',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-17.</p>',
      deprecated: true,
      successDescription: 'Returns a PDF report',
    })
    .input(
      v.object({
        billing_group_id: v.string(),
        invoice_number: v.string(),
        download_cookie: v.string(),
      }),
    ),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumber: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/invoice/{invoice_number}',
      tags: ['BillingGroup'],
      summary: 'Get a single invoice',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-07-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string(), invoice_number: v.string() }))
    .output(BillingGroupInvoiceGetResponseSchema),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/invoice/{invoice_number}/lines',
      tags: ['BillingGroup'],
      summary: 'Get invoice lines for a single invoice',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/lines is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/lines instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string(), invoice_number: v.string() }))
    .output(BillingGroupInvoiceLinesListResponseSchema),
  getBillingGroupBillingGroupIdInvoice: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/invoice',
      tags: ['BillingGroup'],
      summary: 'Get invoices generated for billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupInvoiceListResponseSchema),
  postBillingGroupBillingGroupIdProjectAssignProject: oc
    .route({
      method: 'POST',
      path: '/billing-group/{billing_group_id}/project-assign/{project}',
      tags: ['BillingGroup'],
      summary: 'Assign project to billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/project-assign/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string(), project: v.string() }))
    .output(BillingGroupProjectAssignResponseSchema),
  getBillingGroupBillingGroupIdProjects: oc
    .route({
      method: 'GET',
      path: '/billing-group/{billing_group_id}/projects',
      tags: ['BillingGroup'],
      summary: 'Get projects assigned to billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupProjectListResponseSchema),
  postBillingGroupBillingGroupIdProjectsAssign: oc
    .route({
      method: 'POST',
      path: '/billing-group/{billing_group_id}/projects-assign',
      tags: ['BillingGroup'],
      summary: 'Assign projects to billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects-assign is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ billing_group_id: v.string() }))
    .output(BillingGroupProjectsAssignResponseSchema),
  getInvoicesInvoiceNumber: oc
    .route({
      method: 'GET',
      path: '/invoices/{invoice_number}',
      tags: ['Billing'],
      summary: 'Get a single invoice',
      description:
        '<p>The API endpoint /v1/invoices/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ invoice_number: v.string() }))
    .output(InvoiceGetResponseSchema),
  getOrganizationOrganizationIdAddresses: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/addresses',
      tags: ['Billing'],
      summary: 'List addresses of an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationAddressListResponseSchema),
  postOrganizationOrganizationIdAddresses: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/addresses',
      tags: ['Billing'],
      summary: 'Create new address for an organization',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        address_lines: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
          v.description('Address lines'),
        ),
        city: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('City')),
        country_code: v.pipe(v.pipe(v.string(), v.maxCodePoints(2)), v.description('Country Code')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(83)),
          v.description('Name'),
        ),
        state: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('State'))),
        zip_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Zip Code')),
        ),
      }),
    )
    .output(OrganizationAddressCreateResponseSchema),
  getOrganizationOrganizationIdAddressAddressId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/address/{address_id}',
      tags: ['Billing'],
      summary: 'Get organization address info',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), address_id: v.string() }))
    .output(OrganizationAddressGetResponseSchema),
  deleteOrganizationOrganizationIdAddressAddressId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/address/{address_id}',
      tags: ['Billing'],
      summary: 'Delete an address of an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), address_id: v.string() }))
    .output(OrganizationAddressDeleteResponseSchema),
  patchOrganizationOrganizationIdAddressAddressId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/address/{address_id}',
      tags: ['Billing'],
      summary: 'Update an address of an organization',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        address_id: v.string(),
        address_lines: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
            v.description('Address lines'),
          ),
        ),
        city: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('City'))),
        country_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2)), v.description('Country Code')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(83)),
            v.description('Name'),
          ),
        ),
        state: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('State'))),
        zip_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Zip Code')),
        ),
      }),
    )
    .output(OrganizationAddressUpdateResponseSchema),
  getClouds: oc
    .route({
      method: 'GET',
      path: '/clouds',
      tags: ['Cloud_platforms'],
      summary: 'List cloud platforms',
      description: '<p>Returns a list of available cloud platforms.</p>',
      successDescription: 'Response',
    })
    .output(ListCloudsResponseSchema),
  getProjectProjectClouds: oc
    .route({
      method: 'GET',
      path: '/project/{project}/clouds',
      tags: ['Cloud_platforms'],
      summary: 'List cloud platforms for a project',
      description: '<p>Returns a list of cloud platforms available for a project.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        sort_by_proximity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(ListProjectCloudsResponseSchema),
  getTenantsTenantPrivatelinkAvailability: oc
    .route({
      method: 'GET',
      path: '/tenants/{tenant}/privatelink-availability',
      tags: ['Cloud_platforms'],
      summary: 'List privatelink clouds and prices',
      description:
        '<p>Returns a list of cloud platforms supporting privatelink along with privatelink costs for specific cloud platforms.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ tenant: v.string() }))
    .output(PublicPrivatelinkAvailabilityListResponseSchema),
  getTenantsTenantStaticIpAvailability: oc
    .route({
      method: 'GET',
      path: '/tenants/{tenant}/static-ip-availability',
      tags: ['Cloud_platforms'],
      summary: 'List static IP clouds and prices',
      description:
        '<p>Returns a list of cloud platforms supporting static IP addresses along with static IP addresses costs for specific cloud platforms.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ tenant: v.string() }))
    .output(PublicStaticIPAvailabilityListResponseSchema),
  postOrganizationOrganizationIdCustomCloudEnvironments: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/custom-cloud-environments',
      tags: ['Custom_Cloud'],
      summary: 'Create a custom cloud',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Creates a custom cloud environment in an organization.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        cloud_provider: v.pipe(
          v.picklist(['aws', 'azure', 'google', 'oracle']),
          v.description('Cloud provider for the BYOC cloud'),
        ),
        cloud_region: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('Cloud region for the BYOC cloud'),
        ),
        contact_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                  real_name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('User real name'),
                    ),
                  ),
                  role: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('Role of this user'),
                    ),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('Email addresses for notifications and alerts for this BYOC cloud'),
          ),
        ),
        deployment_model: v.pipe(
          v.picklist([
            'direct_ipsec_ingress',
            'ipsec_ingress',
            'standard',
            'standard_public',
            'pci_dss',
            'hipaa',
          ]),
          v.description('Deployment model for the BYOC cloud'),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Short name for this BYOC cloud'),
        ),
        reserved_cidr: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(18)),
          v.description('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
        ),
        tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
      }),
    )
    .output(CustomCloudEnvironmentCreateResponseSchema),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
      tags: ['Custom_Cloud'],
      summary: 'Retrieve a custom cloud',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Retrieves the details of a custom cloud environment.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
    .output(CustomCloudEnvironmentGetResponseSchema),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
      tags: ['Custom_Cloud'],
      summary: 'Update a custom cloud',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Updates a custom cloud environment.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        custom_cloud_environment_id: v.string(),
        aws_iam_role_arn: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Amazon Resource Name')),
        ),
        azure_subscription_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            ),
          ),
        ),
        azure_tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            ),
          ),
        ),
        cloud_provider: v.optional(
          v.pipe(
            v.picklist(['aws', 'azure', 'google', 'oracle']),
            v.description('Cloud provider for the BYOC cloud'),
          ),
        ),
        cloud_region: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Cloud region for the BYOC cloud'),
          ),
        ),
        contact_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                  real_name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('User real name'),
                    ),
                  ),
                  role: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('Role of this user'),
                    ),
                  ),
                }),
              ),
              v.minLength(1),
              v.maxLength(10),
            ),
            v.description('Email addresses for notifications and alerts for this BYOC cloud'),
          ),
        ),
        deployment_model: v.optional(
          v.pipe(
            v.picklist([
              'direct_ipsec_ingress',
              'ipsec_ingress',
              'standard',
              'standard_public',
              'pci_dss',
              'hipaa',
            ]),
            v.description('Deployment model for the BYOC cloud'),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('Short name for this BYOC cloud'),
          ),
        ),
        google_privilege_bearing_service_account_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(311)),
            v.description('Google account identifier'),
          ),
        ),
        oracle_compartment_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            ),
          ),
        ),
        reserved_cidr: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(18)),
            v.description('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
          ),
        ),
        tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
      }),
    )
    .output(CustomCloudEnvironmentUpdateResponseSchema),
  deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}',
      tags: ['Custom_Cloud'],
      summary: 'Delete a custom cloud',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Deletes a custom cloud environment from an organization.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
    .output(CustomCloudEnvironmentDeleteResponseSchema),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/permissions',
      tags: ['Custom_Cloud'],
      summary: 'Retrieve custom cloud permissions',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Retrieves details of the permissions for using a custom cloud environment.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
    .output(CustomCloudEnvironmentPermissionsGetResponseSchema),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/permissions',
      tags: ['Custom_Cloud'],
      summary: 'Update custom cloud permissions',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Updates the permissions to use a custom cloud environment.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        custom_cloud_environment_id: v.string(),
        accounts: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1000)),
          v.description('Accounts'),
        ),
        projects: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1000)),
          v.description('Projects'),
        ),
      }),
    )
    .output(CustomCloudEnvironmentPermissionsSetResponseSchema),
  postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvision: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/custom-cloud-environments/{custom_cloud_environment_id}/provision',
      tags: ['Custom_Cloud'],
      summary: 'Provision custom cloud resources in Aiven',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Call this endpoint after running the Terraform infrastructure template in your cloud provider account. This validates the creation of the custom cloud environment and provisions the resources required for building the environment.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        custom_cloud_environment_id: v.string(),
        aws_iam_role_arn: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Amazon Resource Name')),
        ),
        azure_subscription_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            ),
          ),
        ),
        azure_tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            ),
          ),
        ),
        google_privilege_bearing_service_account_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(311)),
            v.description('Google account identifier'),
          ),
        ),
        oracle_compartment_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            ),
          ),
        ),
      }),
    )
    .output(CustomCloudEnvironmentProvisionResponseSchema),
  getOrganizationOrganizationIdDomains: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/domains',
      tags: ['Domains'],
      summary: 'List domains',
      description: '<p>Returns a list of all verified domains in an organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationDomainsListResponseSchema),
  postOrganizationOrganizationIdDomains: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/domains',
      tags: ['Domains'],
      summary: 'Create a domain',
      description: '<p>Creates a new domain in an organization.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        domain_name: v.pipe(v.string(), v.description('Name of the domain to be added')),
        verification_type: v.optional(
          v.pipe(v.picklist(['dns', 'http']), v.description('An enumeration.')),
        ),
      }),
    )
    .output(OrganizationDomainAddResponseSchema),
  deleteOrganizationOrganizationIdDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Delete a domain',
      description: '<p>Deletes a domain from an organization.</p>',
      successStatus: 204,
      successDescription: 'Delete a domain',
    })
    .input(v.object({ organization_id: v.string(), domain_id: v.string() })),
  patchOrganizationOrganizationIdDomainsDomainId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Update a domain',
      description: '<p>Updates a domain in an organization.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        domain_id: v.string(),
        verification_type: v.optional(
          v.pipe(v.picklist(['dns', 'http']), v.description('An enumeration.')),
        ),
      }),
    )
    .output(OrganizationDomainUpdateResponseSchema),
  postOrganizationOrganizationIdDomainsDomainIdVerify: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/domains/{domain_id}/verify',
      tags: ['Domains'],
      summary: 'Verify a domain',
      description:
        '<p>Verifies a domain in an organization. If a user signs up to the Aiven platform with a verified domain, they are automatically added as managed users to the organization that has this domain verified.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .output(OrganizationDomainVerifyResponseSchema),
  getOrganizationOrganizationIdUserGroups: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user-groups',
      tags: ['Groups'],
      summary: 'List groups',
      description: '<p>List all user groups within an organization</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(UserGroupsListResponseSchema),
  postOrganizationOrganizationIdUserGroups: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/user-groups',
      tags: ['Groups'],
      summary: 'Create a group',
      description: '<p>Create a new user group in an organization</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('Description'),
        ),
        user_group_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('User Group Name'),
        ),
      }),
    )
    .output(UserGroupCreateResponseSchema),
  getOrganizationOrganizationIdUserGroupsUserGroupId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user-groups/{user_group_id}',
      tags: ['Groups'],
      summary: 'Retrieve a group',
      description: '<p>Retrieve the details of a user group</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
    .output(UserGroupGetResponseSchema),
  deleteOrganizationOrganizationIdUserGroupsUserGroupId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/user-groups/{user_group_id}',
      tags: ['Groups'],
      summary: 'Delete a group',
      description: '<p>Delete a user group from an organization</p>',
      successStatus: 204,
      successDescription: 'Delete a group',
    })
    .input(v.object({ organization_id: v.string(), user_group_id: v.string() })),
  patchOrganizationOrganizationIdUserGroupsUserGroupId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/user-groups/{user_group_id}',
      tags: ['Groups'],
      summary: 'Update a group',
      description: '<p>Update details of a user group</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_group_id: v.string(),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Description')),
        ),
        user_group_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('User Group Name')),
        ),
      }),
    )
    .output(UserGroupUpdateResponseSchema),
  getOrganizationOrganizationIdUserGroupsUserGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user-groups/{user_group_id}/members',
      tags: ['Groups'],
      summary: 'List group members',
      description: '<p>List members of a user group</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
    .output(UserGroupMemberListResponseSchema),
  patchOrganizationOrganizationIdUserGroupsUserGroupIdMembers: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/user-groups/{user_group_id}/members',
      tags: ['Groups'],
      summary: 'Add or remove group members',
      description: '<p>Add or remove members of a user group</p>',
      successStatus: 204,
      successDescription: 'Add or remove group members',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_group_id: v.string(),
        member_ids: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1024)),
          v.description('List of user IDs to apply the operation on'),
        ),
        operation: v.pipe(
          v.picklist(['add_members', 'remove_members']),
          v.description('An enumeration.'),
        ),
      }),
    ),
  getOrganizationOrganizationIdKafkaConnectCustomConnectors: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-connectors',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List custom connectors available in the organization',
      description:
        '<p>Returns one entry per plugin_name, combining plugin metadata, the latest non-deleted file version (by semver), the distinct plugin class types from that version, the total deployment_count across all versions (from user_config, synchronous), and the configuration_count of services actively running a connector class from this plugin (from service_state, collected asynchronously every ~15 minutes). Optionally filtered to a single plugin via plugin_name.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_name: v.optional(v.string()) }))
    .output(KafkaConnectCustomConnectorsListResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-classes/{plugin_class_name}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Get a single plugin class by fully-qualified class name',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_class_name: v.string() }))
    .output(KafkaConnectCustomPluginClassGetResponseSchema),
  putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-classes/{plugin_class_name}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Update user-editable metadata of a plugin class',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        plugin_class_name: v.string(),
        author: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Plugin author.')),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional user-provided description of the plugin class.'),
          ),
        ),
        doc_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('URL to the plugin class documentation.'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('Human-readable plugin class title.'),
          ),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginClassUpdateResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClasses: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-classes',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all plugin classes for the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectCustomPluginClassListResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClasses: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/classes',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary:
        'List plugin classes for a plugin, deduplicated by retaining the class from the latest non-deleted file version (by semver)',
      description:
        '<p>Only classes of type source, sink, transformation, predicate, converter or header_converter are returned. Returns an empty list if the plugin exists but all file versions are soft-deleted.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginClassListByNameResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Get a single custom plugin by plugin name',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginGetResponseSchema),
  putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Update user-editable metadata of a custom plugin',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        plugin_name: v.string(),
        plugin_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'Optional human-readable description of the plugin (applies to all versions).',
            ),
          ),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginUpdateResponseSchema),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Soft-delete a custom plugin and all its non-deleted file versions',
      description:
        '<p>All file versions for the plugin must have no active deployments across Kafka Connect services in the organization before deletion is allowed.</p>',
      successStatus: 204,
      successDescription: 'Soft-delete a custom plugin and all its non-deleted file versions',
    })
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() })),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}/classes',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all plugin classes discovered for a custom plugin file',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
    .output(KafkaConnectCustomPluginFileClassListResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFiles: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-files',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all non-deleted custom plugin files for the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectCustomPluginFileListResponseSchema),
  postOrganizationOrganizationIdKafkaConnectCustomPluginFiles: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-files',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Initiate a custom plugin file upload',
      description:
        '<p>Creates an organization_custom_plugin_files record and returns a presigned S3 PUT URL the client must use to upload the JAR directly. Poll GET to check file_status until it reaches READY or FAILED.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        content_type: v.optional(
          v.pipe(
            v.picklist(['application/java-archive', 'application/zip']),
            v.description(
              "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
            ),
          ),
        ),
        file_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional human-readable change notes specific to this plugin version.'),
          ),
        ),
        plugin_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'Optional human-readable description of the plugin (applies to all versions).',
            ),
          ),
        ),
        plugin_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
          ),
        ),
        plugin_version: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
          ),
        ),
        service_type: v.pipe(
          v.literal('kafka_connect'),
          v.description('The Aiven service type this plugin is intended for.'),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginFileCreateResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Get a single custom plugin file with its discovered plugin classes',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
    .output(KafkaConnectCustomPluginFileGetResponseSchema),
  putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Update user-editable metadata of a custom plugin file',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        plugin_file_id: v.string(),
        file_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional human-readable change notes specific to this plugin version.'),
          ),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginFileUpdateResponseSchema),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/kafka-connect/custom-plugin-files/{plugin_file_id}',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Soft-delete a custom plugin file and its solely-associated plugin classes',
      successStatus: 204,
      successDescription:
        'Soft-delete a custom plugin file and its solely-associated plugin classes',
    })
    .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() })),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/files/latest',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'Get the latest non-deleted file version (by semver) of a given plugin',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginFileGetLatestResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFiles: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins/{plugin_name}/files',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all non-deleted file versions for a given plugin name',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginFileListByNameResponseSchema),
  getOrganizationOrganizationIdKafkaConnectCustomPlugins: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/custom-plugins',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary: 'List all non-deleted custom plugins for the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectCustomPluginListResponseSchema),
  getOrganizationOrganizationIdKafkaConnectPluginDeployments: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/kafka-connect/plugin-deployments',
      tags: ['Kafka_Connect_Custom_Plugins'],
      summary:
        'List custom plugin versions configured across all active Kafka Connect services in the organization',
      description:
        '<p>Returns one entry per distinct (plugin_name, plugin_version) pair, with a count of how many active services are configured with that plugin version. Reflects the service user config directly.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectPluginDeploymentsListResponseSchema),
  getUserinfo: oc
    .route({
      method: 'GET',
      path: '/userinfo',
      tags: ['OAuth2'],
      summary: 'Return the identity of the authenticated user (OIDC UserInfo)',
      successDescription: 'Response',
    })
    .output(UserInfoGetResponseSchema),
  getOrganizationOrganizationIdBillingGroups: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/billing-groups',
      tags: ['OrganizationBillingGroup'],
      summary: 'List billing groups in an organization',
      description:
        '<p>Without <code>limit</code> or <code>cursor</code> all billing groups are returned in a single response. Billing groups are ordered by <code>billing_group_id</code> when paginating; follow <code>next</code> until it is absent.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
        ),
      }),
    )
    .output(OrganizationBillingGroupListResponseSchema),
  postOrganizationOrganizationIdBillingGroups: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/billing-groups',
      tags: ['OrganizationBillingGroup'],
      summary: 'Create an organization billing group',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        billing_address_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('Billing address ID'),
        ),
        billing_contact_emails: v.pipe(
          v.array(
            v.object({
              email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
            }),
          ),
          v.description('List of billing contact emails'),
        ),
        billing_emails: v.pipe(
          v.array(
            v.object({
              email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
            }),
          ),
          v.description('List of billing contact emails'),
        ),
        billing_group_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Billing Group Name'),
        ),
        custom_invoice_text: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Extra billing text')),
        ),
        payment_method: v.pipe(
          v.object({
            payment_method_id: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(36)),
              v.description('Payment method ID'),
            ),
            payment_method_type: v.pipe(
              v.picklist([
                'aws_subscription',
                'azure_subscription',
                'bank_transfer',
                'credit_card',
                'gcp_subscription',
                'custom',
              ]),
              v.description('An enumeration.'),
            ),
          }),
          v.description('Payment method'),
        ),
        shipping_address_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('Shipping address ID'),
        ),
        vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID'))),
      }),
    )
    .output(OrganizationBillingGroupCreateResponseSchema),
  getOrganizationOrganizationIdBillingGroupBillingGroupId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/billing-group/{billing_group_id}',
      tags: ['OrganizationBillingGroup'],
      summary: 'Get organization billing group details',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), billing_group_id: v.string() }))
    .output(OrganizationBillingGroupGetResponseSchema),
  putOrganizationOrganizationIdBillingGroupBillingGroupId: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/billing-group/{billing_group_id}',
      tags: ['OrganizationBillingGroup'],
      summary: 'Update organization billing group details',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_id: v.string(),
        billing_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Billing address ID')),
        ),
        billing_contact_emails: v.optional(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
              }),
            ),
            v.description('List of billing contact emails'),
          ),
        ),
        billing_emails: v.optional(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
              }),
            ),
            v.description('List of billing contact emails'),
          ),
        ),
        billing_group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Billing group name'),
          ),
        ),
        custom_invoice_text: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Extra billing text')),
        ),
        payment_method: v.optional(
          v.pipe(
            v.object({
              payment_method_id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(36)),
                v.description('Payment method ID'),
              ),
              payment_method_type: v.pipe(
                v.picklist([
                  'aws_subscription',
                  'azure_subscription',
                  'bank_transfer',
                  'credit_card',
                  'gcp_subscription',
                  'custom',
                ]),
                v.description('An enumeration.'),
              ),
            }),
            v.description('Payment method'),
          ),
        ),
        shipping_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Shipping address ID')),
        ),
        vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID'))),
      }),
    )
    .output(OrganizationBillingGroupUpdateResponseSchema),
  deleteOrganizationOrganizationIdBillingGroupBillingGroupId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/billing-group/{billing_group_id}',
      tags: ['OrganizationBillingGroup'],
      summary: 'Delete an organization billing group',
      successStatus: 204,
      successDescription: 'Delete an organization billing group',
    })
    .input(v.object({ organization_id: v.string(), billing_group_id: v.string() })),
  getOrganizationOrganizationIdInvoiceInvoiceNumberCsv: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/invoice/{invoice_number}/csv',
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a single invoice as a CSV of invoice lines',
      successDescription: 'Returns a CSV report',
    })
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() })),
  getOrganizationOrganizationIdInvoiceInvoiceNumber: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/invoice/{invoice_number}',
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a single invoice',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
    .output(OrganizationBillingInvoiceGetResponseSchema),
  getOrganizationOrganizationIdInvoiceInvoiceNumberLines: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/invoice/{invoice_number}/lines',
      tags: ['OrganizationBillingGroup'],
      summary: 'Get invoice lines for a single invoice',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
    .output(OrganizationBillingInvoiceLinesListResponseSchema),
  getOrganizationOrganizationIdInvoices: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/invoices',
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a list of invoices',
      description:
        '<p>Lists the invoices of an organization whose billing period overlaps the requested date range. The date range is always bounded, so leaving out <code>starting_date</code> and <code>ending_date</code> does not list every invoice of the organization. With neither given, the range defaults to the previous full calendar month: from the first day of the previous month to the first day of the current month, both inclusive. With only <code>starting_date</code> given, the range covers the one month starting from that date. With only <code>ending_date</code> given, it covers the one month ending at that date. With both given, the range is the period between them, and <code>ending_date</code> must be after <code>starting_date</code> or the request fails with <code>bad_request</code>.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        starting_date: v.optional(v.string()),
        ending_date: v.optional(v.string()),
      }),
    )
    .output(OrganizationBillingInvoiceListResponseSchema),
  getOrganizationOrganizationIdInvoiceInvoiceNumberPdf: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/invoice/{invoice_number}/pdf',
      tags: ['OrganizationBillingGroup'],
      summary: 'Get a PDF invoice',
      successDescription: 'Returns a PDF report',
    })
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() })),
  getOrganizationOrganizationIdEmissions: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/emissions',
      tags: ['OrganizationEmissions'],
      summary: 'Get organization emissions data',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        billing_group_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        starting_time: v.optional(v.string()),
        ending_time: v.optional(v.string()),
        granularity: v.optional(v.picklist(['day', 'month'])),
        group_by: v.optional(v.picklist(['none', 'project', 'billing_group'])),
      }),
    )
    .output(OrganizationEmissionsGetResponseSchema),
  getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-method/bank-transfer/{payment_method_id}',
      tags: ['OrganizationPaymentMethod'],
      summary: 'Get bank transfer payment method in the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(BankTransferGetResponseSchema),
  getOrganizationOrganizationIdPaymentMethodBankTransfers: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-method/bank-transfers',
      tags: ['OrganizationPaymentMethod'],
      summary: 'List bank transfers payment methods in an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(BankTransferListResponseSchema),
  getOrganizationOrganizationIdPaymentMethodCreditCards: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-method/credit-cards',
      tags: ['OrganizationPaymentMethod'],
      summary: 'List credit cards payment methods in an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(CreditCardListResponseSchema),
  postOrganizationOrganizationIdPaymentMethodCreditCards: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/payment-method/credit-cards',
      tags: ['OrganizationPaymentMethod'],
      summary: 'Create credit card payment method in the organization',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        stripe_payment_method_id: v.pipe(v.string(), v.description('Stripe payment method ID')),
      }),
    )
    .output(CreditCardCreateResponseSchema),
  getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-method/credit-card/{payment_method_id}',
      tags: ['OrganizationPaymentMethod'],
      summary: 'Get credit card payment method in the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(CreditCardGetResponseSchema),
  deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/payment-method/credit-card/{payment_method_id}',
      tags: ['OrganizationPaymentMethod'],
      summary: 'Delete credit card payment method in the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(CreditCardDeleteResponseSchema),
  getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-method/custom/{payment_method_id}',
      tags: ['OrganizationPaymentMethod'],
      summary: 'Get custom payment method in the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(PaymentMethodCustomGetResponseSchema),
  getOrganizationOrganizationIdPaymentMethodCustom: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-method/custom',
      tags: ['OrganizationPaymentMethod'],
      summary: 'List custom payment methods in an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(PaymentMethodCustomListResponseSchema),
  getOrganizationOrganizationIdPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/payment-methods',
      tags: ['OrganizationPaymentMethod'],
      summary: 'List payment methods for an organization',
      description:
        '<p>Returns a lightweight list of payment method identifiers and their types for the given organization. This endpoint does <strong>not</strong> return full payment method metadata; it is intended for selection/association workflows where only <code>(payment_method_id, payment_method_type)</code> are needed.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(PaymentMethodsListResponseSchema),
  getOrganizationOrganizationIdVpcClouds: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/vpc-clouds',
      tags: ['Organization_Vpc'],
      summary: 'List organization VPC clouds',
      description:
        '<p>List clouds available for creating organization VPCs in this organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationVpcCloudsListResponseSchema),
  getOrganizationOrganizationIdVpcs: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/vpcs',
      tags: ['Organization_Vpc'],
      summary: 'List organization VPCs',
      description: '<p>Lists organization VPCs in an organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationVpcListResponseSchema),
  postOrganizationOrganizationIdVpcs: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/vpcs',
      tags: ['Organization_Vpc'],
      summary: 'Create organization VPC',
      description:
        '<p>Creates an organization VPC. This requires the manage-organization-networking permissions and can be also achieved using the Aiven Console, the Aiven CLI, or the Aiven Terraform Provider.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        clouds: v.pipe(
          v.pipe(
            v.array(
              v.object({
                cloud_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description('Target cloud'),
                ),
                network_cidr: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(18)),
                  v.description('IPv4 network range CIDR'),
                ),
              }),
            ),
            v.length(1),
          ),
          v.description('Clouds to create this VPC in'),
        ),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('User defined display name for this VPC'),
          ),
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
    .output(OrganizationVpcCreateResponseSchema),
  getOrganizationOrganizationIdVpcOrganizationVpcId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
      tags: ['Organization_Vpc'],
      summary: 'Get organization VPC',
      description:
        '<p>Retrieves information about an organization VPC. This requires an organization ID and an organization VPC ID, which you can find in the Aiven Console or using the Aiven API or CLI to list your organizations or VPCs.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
    .output(OrganizationVpcGetResponseSchema),
  putOrganizationOrganizationIdVpcOrganizationVpcId: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
      tags: ['Organization_Vpc'],
      summary: 'Update organization VPC',
      description: '<p>Updates organization VPC properties that can be changed after creation.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('User defined display name for this VPC'),
          ),
        ),
      }),
    )
    .output(OrganizationVpcUpdateResponseSchema),
  deleteOrganizationOrganizationIdVpcOrganizationVpcId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}',
      tags: ['Organization_Vpc'],
      summary: 'Delete organization VPC',
      description:
        '<p>Deletes an organization VPC. This requires removing all services from the VCP before deleting it. To remove the services from the VCP, either migrate them out of the VCP or delete them. Deleting the organization VPC terminates its peering connections, if any.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
    .output(OrganizationVpcDeleteResponseSchema),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnections: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connections',
      tags: ['Organization_Vpc'],
      summary: 'Create organization VPC peering',
      description:
        '<p>Creates a peering connection for an organization VPC. This requires the manage-organization-networking permissions and two VPCs to peer: one in Aiven and one in your cloud account (Azure, AWS, Google Cloud, or UpCloud).</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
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
    .output(OrganizationVpcPeeringConnectionCreateResponseSchema),
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}',
      tags: ['Organization_Vpc'],
      summary: 'Delete organization VPC peering',
      description:
        '<p>Deletes a peering connection between an Aiven organization VPC and a VPC in your cloud account (Azure, AWS, Google Cloud, or UpCloud). This results in terminating all the traffic between the VPCs.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        peering_connection_id: v.string(),
      }),
    )
    .output(OrganizationVpcPeeringConnectionDeleteByIdResponseSchema),
  putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrs:
    oc
      .route({
        method: 'PUT',
        path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}/user-peer-network-cidrs',
        tags: ['Organization_Vpc'],
        summary: 'Update peering connection user peer network CIDRs',
        description:
          '<p>Updates user peer network CIDRS of an organization VPC peering connection.</p><p>The API endpoint /v1/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connection/{peering_connection_id}/user-peer-network-cidrs is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/vpc/{organization_vpc_id}/user-peer-network-cidrs instead. It will be removed on 2026-04-30.</p>',
        deprecated: true,
        successDescription: 'Response',
      })
      .input(
        v.object({
          organization_id: v.string(),
          organization_vpc_id: v.string(),
          peering_connection_id: v.string(),
        }),
      )
      .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema),
  putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrs: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}/user-peer-network-cidrs',
      tags: ['Organization_Vpc'],
      summary: 'Update organization VPC user peer network CIDRs',
      description: '<p>Updates organization VPC user peer network CIDRs.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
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
    .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema),
  getOrganizationOrganizationIdVpcPeeringConnectionTypes: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/vpc-peering-connection-types',
      tags: ['Organization_Vpc'],
      summary: 'List organization VPC peering connection types',
      description: '<p>Lists peering connection types available for VPCs in the organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationVpcPeeringConnectionTypesListResponseSchema),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefresh: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/vpc/{organization_vpc_id}/peering-connections/refresh',
      tags: ['Organization_Vpc'],
      summary: 'Check if the state of peering connections in the cloud has changed',
      description:
        '<p>Triggers an asynchronous refresh of the peering connection states for an organization VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the organization VPC using <code>GET /organization/{organization_id}/vpc/{organization_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
    .output(OrganizationVpcPeeringConnectionsRefreshResponseSchema),
  getOrganizationOrganizationIdDiscoveredOrganizations: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/discovered-organizations',
      tags: ['Organizations'],
      summary: 'List the other organizations that existing managed users are part of',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(DiscoveredOrganizationListResponseSchema),
  getOrganizationOrganizationIdConfigAuthentication: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/config/authentication',
      tags: ['Organizations'],
      summary: 'Retrieve authentication configuration',
      description: '<p>Retrieve current authentication configuration for an organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationAuthenticationConfigGetResponseSchema),
  patchOrganizationOrganizationIdConfigAuthentication: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/config/authentication',
      tags: ['Organizations'],
      summary: 'Update authentication configuration',
      description: '<p>Update current authentication configuration for an organization.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        mcp_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Users can use MCP clients with services and other resources they have access to in this organization.',
            ),
          ),
        ),
        mcp_read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'MCP connections in this organization are restricted to read-only operations.',
            ),
          ),
        ),
        oauth_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Organization users are able to use OAuth authentication.'),
          ),
        ),
        password_auth_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Organization users are able to use password authentication.'),
          ),
        ),
        personal_tokens_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
            ),
          ),
        ),
        personal_tokens_require_allowed_auth_method: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
            ),
          ),
        ),
        saml_allow_external: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Organization users are able to use SAML authentication of other organizations.',
            ),
          ),
        ),
        saml_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Organization users are able to use SAML authentication.'),
          ),
        ),
        two_factor_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description('2FA is required to access resources in this organization.'),
          ),
        ),
      }),
    )
    .output(OrganizationAuthenticationConfigUpdateResponseSchema),
  postOrganizationOrganizationIdBillingReport: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/billing-report',
      tags: ['Organizations'],
      summary: 'Get the billing report for an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_name: v.optional(
          v.pipe(v.string(), v.description('Name of the Billing Group to fetch invoice lines for')),
        ),
        ending_date: v.pipe(
          v.string(),
          v.description('Date before which invoice lines should be returned (exclusive)'),
        ),
        service_name: v.optional(
          v.pipe(v.string(), v.description('Name of the service to fetch invoice lines for')),
        ),
        starting_date: v.pipe(
          v.string(),
          v.description('Date after which invoice lines should be returned (inclusive)'),
        ),
      }),
    )
    .output(OrganizationBillingReportReadResponseSchema),
  getOrganizationOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}',
      tags: ['Organizations'],
      summary: 'Get information about an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationGetResponseSchema),
  deleteOrganizationOrganizationId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}',
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successStatus: 204,
      successDescription: 'Delete an organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        recursive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  patchOrganizationOrganizationId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}',
      tags: ['Organizations'],
      summary: "Update organization's details",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(83)),
            v.description('New name of the organization'),
          ),
        ),
        tier: v.optional(
          v.pipe(v.picklist(['business', 'personal']), v.description('An enumeration.')),
        ),
      }),
    )
    .output(OrganizationUpdateResponseSchema),
  postOrganizationOrganizationIdEventLogsDownload: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/event-logs/download',
      tags: ['Organizations'],
      summary: 'Download platform event log entries as CSV',
      successDescription: 'Returns a CSV report',
    })
    .input(
      v.object({
        organization_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                billing_group_id: v.pipe(v.string(), v.description('Billing Group ID')),
                project_id: v.pipe(v.string(), v.description('Project ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
                unit_id: v.pipe(v.string(), v.description('Unit ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    ),
  postOrganizationOrganizationIdEventLogs: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/event-logs',
      tags: ['Organizations'],
      summary: 'Get platform event log entries',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                billing_group_id: v.pipe(v.string(), v.description('Billing Group ID')),
                project_id: v.pipe(v.string(), v.description('Project ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
                unit_id: v.pipe(v.string(), v.description('Unit ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
            v.description('Number of entries per page.'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist(['create_time:asc', 'create_time:desc']),
            v.description(
              "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationEventLogsGetResponseSchema),
  getOrganizationOrganizationIdGovernanceAccess: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/governance/access',
      tags: ['Organizations'],
      summary: 'List access for organization',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
        ),
        resource_name: v.optional(v.string()),
        owner_user_group_id: v.optional(v.string()),
      }),
    )
    .output(OrganizationGovernanceAccessListResponseSchema),
  postOrganizationOrganizationIdGovernanceAccess: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/governance/access',
      tags: ['Organizations'],
      summary: 'Create organization access',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        access_data: v.pipe(
          v.object({
            acls: v.pipe(
              v.array(
                v.object({
                  host: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Acl host')),
                  operation: v.pipe(
                    v.picklist(['Read', 'Write']),
                    v.description('An enumeration.'),
                  ),
                  permission_type: v.pipe(v.literal('ALLOW'), v.description('An enumeration.')),
                  resource_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Acl resource name'),
                  ),
                  resource_type: v.pipe(v.literal('Topic'), v.description('An enumeration.')),
                }),
              ),
              v.description('Acls'),
            ),
            project_name: v.pipe(v.string(), v.description('Project name')),
            service_name: v.pipe(v.string(), v.description('Service name')),
            username: v.pipe(
              v.string(),
              v.description('The service username assigned to the access'),
            ),
          }),
          v.description('access type specific data'),
        ),
        access_name: v.pipe(v.string(), v.description('Label to describe the access')),
        access_type: v.pipe(v.literal('KAFKA'), v.description('An enumeration.')),
        owner_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('The ID of the group that will own the access'),
          ),
        ),
      }),
    )
    .output(OrganizationGovernanceAccessCreateResponseSchema),
  getOrganizationOrganizationIdGovernanceAccessAccessIdCredentials: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/governance/access/{access_id}/credentials',
      tags: ['Organizations'],
      summary: 'Get organization access credentials',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), access_id: v.string() }))
    .output(OrganizationGovernanceAccessCredentialsGetResponseSchema),
  getOrganizationOrganizationIdGovernanceAccessAccessId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/governance/access/{access_id}',
      tags: ['Organizations'],
      summary: 'Get organization access details',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), access_id: v.string() }))
    .output(OrganizationGovernanceAccessGetResponseSchema),
  deleteOrganizationOrganizationIdGovernanceAccessAccessId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/governance/access/{access_id}',
      tags: ['Organizations'],
      summary: 'Delete organization access',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), access_id: v.string() }))
    .output(OrganizationGovernanceAccessDeleteResponseSchema),
  getOrganizationOrganizationIdConfigApiClientIpAllowlist: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/config/api-client-ip-allowlist',
      tags: ['Organizations'],
      summary: 'Get organization IP range allowlist',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationIPAllowListGetResponseSchema),
  putOrganizationOrganizationIdConfigApiClientIpAllowlist: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/config/api-client-ip-allowlist',
      tags: ['Organizations'],
      summary: 'Set organization IP range allowlist',
      successStatus: 204,
      successDescription: 'Set organization IP range allowlist',
    })
    .input(
      v.object({
        organization_id: v.string(),
        api_client_ip_allowlist: v.pipe(
          v.array(v.string()),
          v.description('List of allowed IP ranges'),
        ),
        api_client_ip_allowlist_enabled: v.pipe(
          v.boolean(),
          v.description('If the IP allowlist is being enforced for this organization'),
        ),
      }),
    ),
  getOrganizationOrganizationIdProjects: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/projects',
      tags: ['Organizations'],
      summary: 'List projects under the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), billing_group_id: v.optional(v.string()) }))
    .output(OrganizationProjectsListResponseSchema),
  postOrganizationOrganizationIdProjects: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/projects',
      tags: ['Organizations'],
      summary: 'Create project under the organization',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        base_port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(30000)),
            v.description('Valid port number (10000-30000)'),
          ),
        ),
        billing_group_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Billing group ID to assign to the project.'),
        ),
        parent_id: v.optional(
          v.pipe(v.string(), v.description('Organization or unit ID to where to move the project')),
        ),
        project_id: v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project ID')),
        tags: v.pipe(
          v.partial(
            v.object({
              ANY: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Tag value')),
            }),
          ),
          v.description('Tags'),
        ),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('Technical contact email'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('Technical contact emails'),
          ),
        ),
      }),
    )
    .output(OrganizationProjectsCreateResponseSchema),
  getOrganizationOrganizationIdProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/project/{project_id}',
      tags: ['Organizations'],
      summary: 'Retrieve project under the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), project_id: v.string() }))
    .output(OrganizationProjectsGetResponseSchema),
  deleteOrganizationOrganizationIdProjectProjectId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/project/{project_id}',
      tags: ['Organizations'],
      summary: 'Delete project under the organization',
      successStatus: 204,
      successDescription: 'Delete project under the organization',
    })
    .input(v.object({ organization_id: v.string(), project_id: v.string() })),
  patchOrganizationOrganizationIdProjectProjectId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/project/{project_id}',
      tags: ['Organizations'],
      summary: 'Update project under the organization',
      description:
        '<p>Moving a project to a different unit requires organization admin privileges (role:organization:admin). Moving to a different organization requires admin privileges in both organizations, and specifying both the target organization and the target parent unit IDs.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        base_port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(30000)),
            v.description('Valid port number (10000-30000)'),
          ),
        ),
        billing_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "Billing group ID to assign to the project. It's required when moving projects between organizations",
            ),
          ),
        ),
        parent_id: v.optional(
          v.pipe(v.string(), v.description('Organization or unit ID to where to move the project')),
        ),
        project_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project name')),
        ),
        tags: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ANY: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Tag value')),
              }),
            ),
            v.description('Tags'),
          ),
        ),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('Technical contact email'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('Technical contact emails'),
          ),
        ),
      }),
    )
    .output(OrganizationProjectsUpdateResponseSchema),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCounts: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project_id}/service/{service_id}/logs/counts',
      tags: ['Organizations'],
      summary:
        'Get the number of service log entries per severity in a time window, in total and per time bucket',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        service_id: v.string(),
        build_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description(
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            ),
          ),
        ),
        component: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description("Filter to entries from this component, as in the entries' 'component'."),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
            ),
          ),
        ),
        hostname: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
            ),
          ),
        ),
        interval_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
            v.description(
              'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
            ),
          ),
        ),
        log_type: v.optional(
          v.pipe(
            v.picklist(['application-build', 'application-run']),
            v.description(
              'Values of the log_type filter on the project-level and organization-level service logs APIs.',
            ),
          ),
        ),
        node_role: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist([
              'emergency',
              'alert',
              'critical',
              'error',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
            v.description('Filter to entries with severity at least as severe as this value.'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationServiceLogCountsGetResponseSchema),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogs: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project_id}/service/{service_id}/logs',
      tags: ['Organizations'],
      summary: 'Get service log entries',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        service_id: v.string(),
        build_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description(
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            ),
          ),
        ),
        component: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description("Filter to entries from this component, as in the entries' 'component'."),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
            ),
          ),
        ),
        hostname: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
            v.description('Number of entries per page.'),
          ),
        ),
        log_type: v.optional(
          v.pipe(
            v.picklist(['application-build', 'application-run']),
            v.description(
              'Values of the log_type filter on the project-level and organization-level service logs APIs.',
            ),
          ),
        ),
        node_role: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
            ),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist(['log_time:asc', 'log_time:desc']),
            v.description(
              "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist([
              'emergency',
              'alert',
              'critical',
              'error',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
            v.description('Filter to entries with severity at least as severe as this value.'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationServiceLogsGetResponseSchema),
  postOrganizationOrganizationIdInvitationUserEmail: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/invitation/{user_email}',
      tags: ['Organizations'],
      summary: 'Accept a user invitation to the organization',
      successStatus: 204,
      successDescription: 'Accept a user invitation to the organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_email: v.string(),
        action: v.optional(
          v.pipe(
            v.optional(v.literal('accept'), 'accept'),
            v.description('Action to be performed on the invitation'),
          ),
        ),
      }),
    ),
  deleteOrganizationOrganizationIdInvitationUserEmail: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/invitation/{user_email}',
      tags: ['Organizations'],
      summary: 'Remove an invitation to the organization',
      successStatus: 204,
      successDescription: 'Remove an invitation to the organization',
    })
    .input(v.object({ organization_id: v.string(), user_email: v.string() })),
  getOrganizationOrganizationIdInvitation: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/invitation',
      tags: ['Organizations'],
      summary: 'List user invitations to the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationUserInvitationsListResponseSchema),
  postOrganizationOrganizationIdInvitation: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/invitation',
      tags: ['Organizations'],
      summary: 'Invite a user to the organization',
      successStatus: 204,
      successDescription: 'Invite a user to the organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('User Email')),
      }),
    ),
  postOrganizationOrganizationIdProjectProjectIdEventLogsDownload: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project_id}/event-logs/download',
      tags: ['Organizations'],
      summary: 'Download platform event log entries for a project as CSV',
      successDescription: 'Returns a CSV report',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    ),
  postOrganizationOrganizationIdProjectProjectIdEventLogs: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project_id}/event-logs',
      tags: ['Organizations'],
      summary: 'Get platform event log entries for a project',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
            v.description('Number of entries per page.'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist(['create_time:asc', 'create_time:desc']),
            v.description(
              "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectEventLogsGetResponseSchema),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'List organizations the user belongs to',
      successDescription: 'Response',
    })
    .output(UserOrganizationsListResponseSchema),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'Create an organization',
      successDescription: 'Response',
    })
    .input(UserOrganizationCreateRequestBodySchema)
    .output(UserOrganizationCreateResponseSchema),
  getOrganizationOrganizationIdApplicationVcsIntegrations: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application/vcs-integrations',
      tags: ['Organizations'],
      summary: 'List VCS integrations of an organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(VcsIntegrationListResponseSchema),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranches:
    oc
      .route({
        method: 'GET',
        path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/branches',
        tags: ['Organizations'],
        summary: 'List branches of a repository of a VCS integration',
        successDescription: 'Response',
      })
      .input(
        v.object({
          organization_id: v.string(),
          vcs_integration_id: v.string(),
          remote_repository_id: v.string(),
          cursor: v.optional(v.string()),
          limit: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 30, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(30),
              v.maxValue(100),
            ),
          ),
        }),
      )
      .output(VcsIntegrationRepositoryBranchListResponseSchema),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFiles:
    oc
      .route({
        method: 'GET',
        path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/refs/{commit_sha}/container-manifest-files',
        tags: ['Organizations'],
        summary:
          'List container manifest files (Docker and Docker Compose files) in a repository at a specific commit',
        successDescription: 'Response',
      })
      .input(
        v.object({
          organization_id: v.string(),
          vcs_integration_id: v.string(),
          remote_repository_id: v.string(),
          commit_sha: v.string(),
        }),
      )
      .output(VcsIntegrationRepositoryContainerManifestFilesListResponseSchema),
  postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifest:
    oc
      .route({
        method: 'POST',
        path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories/{remote_repository_id}/refs/{commit_sha}/scan-container-manifest',
        tags: ['Organizations'],
        summary: 'Scan a container manifest file by path, including detected ports',
        successDescription: 'Response',
      })
      .input(
        v.object({
          organization_id: v.string(),
          vcs_integration_id: v.string(),
          remote_repository_id: v.string(),
          commit_sha: v.string(),
          branch: v.pipe(v.string(), v.description('Branch name')),
          file_path: v.pipe(v.string(), v.description('File path')),
          repository_url: v.pipe(v.string(), v.description('Repository URL')),
        }),
      )
      .output(VcsIntegrationRepositoryFileScanResponseSchema),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositories: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/application/vcs-integrations/{vcs_integration_id}/repositories',
      tags: ['Organizations'],
      summary: 'List repositories of a VCS integration',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(100),
          ),
        ),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      }),
    )
    .output(VcsIntegrationRepositoryListResponseSchema),
  getCard: oc
    .route({
      method: 'GET',
      path: '/card',
      tags: ['Payment'],
      summary: "List user's credit cards",
      description:
        '<p>The API endpoint /v1/card is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .output(UserCreditCardsListResponseSchema),
  postCard: oc
    .route({
      method: 'POST',
      path: '/card',
      tags: ['Payment'],
      summary: 'Add credit card for user',
      description:
        '<p>The API endpoint /v1/card is deprecated and will be removed on 2026-03-11.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .output(UserCreditCardAddResponseSchema),
  putCardCardId: oc
    .route({
      method: 'PUT',
      path: '/card/{card_id}',
      tags: ['Payment'],
      summary: "Update user's credit card",
      description:
        '<p>The API endpoint /v1/card/{card_id} is deprecated and will be removed on 2026-03-11.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ card_id: v.string() }))
    .output(UserCreditCardUpdateResponseSchema),
  deleteCardCardId: oc
    .route({
      method: 'DELETE',
      path: '/card/{card_id}',
      tags: ['Payment'],
      summary: "Delete user's credit card",
      description:
        '<p>The API endpoint /v1/card/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-09-22.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .input(v.object({ card_id: v.string() }))
    .output(UserCreditCardDeleteResponseSchema),
  getOrganizationOrganizationIdPermissionsResourceTypeResourceId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
      tags: ['Permissions'],
      summary: 'List of permissions',
      description: '<p>Returns a list of permissions for a resource.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
      }),
    )
    .output(PermissionsGetResponseSchema),
  putOrganizationOrganizationIdPermissionsResourceTypeResourceId: oc
    .route({
      method: 'PUT',
      path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
      tags: ['Permissions'],
      summary: 'Set permissions',
      description:
        '<p>Replaces permissions for a resource. The entries entry provided in the request body are applied, replacing all the previously defined permissions defined on the specified resource. Updates are not atomic (changes are computed and each are individually applied); if an error occurs, permissions may have been partially updated. They are however idempotent, so in case of transient errors it is possible to simply retry the request.</p>',
      successStatus: 204,
      successDescription: 'Set permissions',
    })
    .input(
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
        permissions: v.pipe(
          v.array(
            v.object({
              permissions: v.pipe(v.array(v.string()), v.description('List of roles')),
              principal_id: v.pipe(v.string(), v.description('ID of the principal')),
              principal_type: v.pipe(
                v.picklist(['user', 'user_group']),
                v.description('An enumeration.'),
              ),
            }),
          ),
          v.description('List of roles to set'),
        ),
      }),
    ),
  patchOrganizationOrganizationIdPermissionsResourceTypeResourceId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/permissions/{resource_type}/{resource_id}',
      tags: ['Permissions'],
      summary: 'Update permissions',
      description:
        '<p>Updates permissions for a resource. Each entry provided in the request body is applied, replacing the previous assignment for the target principal. To remove permission assignments an entry with an empty set of permissions must be provided. Updates are not atomic (each entry is individually applied); if an error occurs, permissions may have been partially updated. They are however idempotent, so in case of transient errors it is possible to simply retry the request.</p>',
      successStatus: 204,
      successDescription: 'Update permissions',
    })
    .input(
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
        operation: v.optional(
          v.pipe(
            v.optional(v.picklist(['grant', 'set', 'revoke']), 'set'),
            v.description('An enumeration.'),
          ),
        ),
        permissions: v.pipe(
          v.array(
            v.object({
              permissions: v.pipe(v.array(v.string()), v.description('List of roles')),
              principal_id: v.pipe(v.string(), v.description('ID of the principal')),
              principal_type: v.pipe(
                v.picklist(['user', 'user_group']),
                v.description('An enumeration.'),
              ),
            }),
          ),
          v.description('List of roles to adjust'),
        ),
      }),
    ),
  getProjectProjectVpcPeeringConnectionTypes: oc
    .route({
      method: 'GET',
      path: '/project/{project}/vpc-peering-connection-types',
      tags: ['Project'],
      summary: 'List VPC peering connection types for a project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ListProjectVpcPeeringConnectionTypesResponseSchema),
  getProjectProjectAlerts: oc
    .route({
      method: 'GET',
      path: '/project/{project}/alerts',
      tags: ['Project'],
      summary: 'List active alerts for a project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectAlertsListResponseSchema),
  getProject: oc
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
    .output(ProjectListResponseSchema),
  postProject: oc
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
    .output(ProjectCreateResponseSchema),
  getProjectProject: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectGetResponseSchema),
  putProjectProject: oc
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
    .output(ProjectUpdateResponseSchema),
  deleteProjectProject: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectDeleteResponseSchema),
  getProjectProjectDownloadSbomFileFormatDownloadCookie: oc
    .route({
      method: 'GET',
      path: '/project/{project}/download-sbom/{file_format}/{download_cookie}',
      tags: ['Project'],
      summary: 'Download SBOM report',
      successDescription: 'Returns a SBOM report',
    })
    .input(v.object({ project: v.string(), file_format: v.string(), download_cookie: v.string() })),
  getProjectProjectGenerateSbomDownloadUrlFileFormat: oc
    .route({
      method: 'GET',
      path: '/project/{project}/generate-sbom-download-url/{file_format}',
      tags: ['Project'],
      summary: 'Generate SBOM for project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), file_format: v.string() }))
    .output(ProjectGenerateSbomDownloadUrlResponseSchema),
  getProjectProjectEvents: oc
    .route({
      method: 'GET',
      path: '/project/{project}/events',
      tags: ['Project'],
      summary: 'Get project event log entries',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectGetEventLogsResponseSchema),
  postProjectProjectInvite: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectInviteResponseSchema),
  postProjectProjectInviteInviteVerificationCode: oc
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
    .input(v.object({ project: v.string(), invite_verification_code: v.string() }))
    .output(ProjectInviteAcceptResponseSchema),
  deleteProjectProjectInviteInvitedEmail: oc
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
    .input(v.object({ project: v.string(), invited_email: v.string() }))
    .output(ProjectInviteDeleteResponseSchema),
  getProjectProjectPrivatelinkAvailability: oc
    .route({
      method: 'GET',
      path: '/project/{project}/privatelink-availability',
      tags: ['Project'],
      summary: 'List Privatelink cloud availability and prices for a project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectPrivatelinkAvailabilityListResponseSchema),
  getProjectProjectServiceTypesServiceTypePlans: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service-types/{service_type}/plans',
      tags: ['Project'],
      summary: 'List service plans',
      description: '<p>Returns a list of the plans available for a service type.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_type: v.string() }))
    .output(ProjectServicePlanListResponseSchema),
  getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloud: oc
    .route({
      method: 'GET',
      path: '/project/{project}/pricing/service-types/{service_type}/plans/{service_plan}/clouds/{cloud}',
      tags: ['Project'],
      summary: 'Get plan pricing',
      description: '<p>Returns pricing information for a service plan.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_type: v.string(),
        service_plan: v.string(),
        cloud: v.string(),
      }),
    )
    .output(ProjectServicePlanPriceGetResponseSchema),
  getProjectProjectServiceTypesServiceTypePlansServicePlan: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service-types/{service_type}/plans/{service_plan}',
      tags: ['Project'],
      summary: 'Get service plan details',
      description:
        '<p>Returns information about a plan for a service type such as the disk storage and backup configuration.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_type: v.string(), service_plan: v.string() }))
    .output(ProjectServicePlanSpecsGetResponseSchema),
  getProjectProjectServiceTypesServiceType: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service-types/{service_type}',
      tags: ['Project'],
      summary: 'Get service type details',
      description: '<p>Returns the configuration options for a service type.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_type: v.string() }))
    .output(ProjectServiceTypesGetResponseSchema),
  getProjectProjectServiceTypes: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service-types',
      tags: ['Project'],
      summary: 'List service types',
      description:
        '<p>Returns a list of all available service types and their configuration options.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectServiceTypesListResponseSchema),
  getProjectProjectTags: oc
    .route({
      method: 'GET',
      path: '/project/{project}/tags',
      tags: ['Project'],
      summary: 'List all tags attached to this project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectTagsListResponseSchema),
  putProjectProjectTags: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/tags',
      tags: ['Project'],
      summary: 'Replace all project tags with a new set of tags, deleting old ones',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectTagsReplaceResponseSchema),
  patchProjectProjectTags: oc
    .route({
      method: 'PATCH',
      path: '/project/{project}/tags',
      tags: ['Project'],
      summary:
        "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectTagsUpdateResponseSchema),
  getProjectProjectUsers: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectUserListResponseSchema),
  putProjectProjectUserUserEmail: oc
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
    .input(v.object({ project: v.string(), user_email: v.string() }))
    .output(ProjectUserUpdateResponseSchema),
  deleteProjectProjectUserUserEmail: oc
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
    .input(v.object({ project: v.string(), user_email: v.string() }))
    .output(ProjectUserRemoveResponseSchema),
  getProjectProjectVpcs: oc
    .route({
      method: 'GET',
      path: '/project/{project}/vpcs',
      tags: ['Project'],
      summary: 'List VPCs for a project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(VpcListResponseSchema),
  postProjectProjectVpcs: oc
    .route({
      method: 'POST',
      path: '/project/{project}/vpcs',
      tags: ['Project'],
      summary: 'Create a VPC in a cloud for the project',
      successDescription: 'Response',
    })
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
    .output(VpcCreateResponseSchema),
  getProjectProjectVpcsProjectVpcId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/vpcs/{project_vpc_id}',
      tags: ['Project'],
      summary: 'Get VPC information',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), project_vpc_id: v.string() }))
    .output(VpcGetResponseSchema),
  deleteProjectProjectVpcsProjectVpcId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/vpcs/{project_vpc_id}',
      tags: ['Project'],
      summary: 'Delete a project VPC',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), project_vpc_id: v.string() }))
    .output(VpcDeleteResponseSchema),
  postProjectProjectVpcsProjectVpcIdPeeringConnections: oc
    .route({
      method: 'POST',
      path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections',
      tags: ['Project'],
      summary: 'Create a peering connection for a project VPC',
      successDescription: 'Response',
    })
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
    .output(VpcPeeringConnectionCreateResponseSchema),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpc:
    oc
      .route({
        method: 'DELETE',
        path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-vpcs/{peer_vpc}',
        tags: ['Project'],
        summary: 'Delete a peering connection for a project VPC',
        successDescription: 'Response',
      })
      .input(
        v.object({
          project: v.string(),
          project_vpc_id: v.string(),
          peer_cloud_account: v.string(),
          peer_vpc: v.string(),
        }),
      )
      .output(VpcPeeringConnectionDeleteResponseSchema),
  putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrs: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/vpcs/{project_vpc_id}/user-peer-network-cidrs',
      tags: ['Project'],
      summary: 'Update user-defined peer network CIDRs for a project VPC',
      successDescription: 'Response',
    })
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
    .output(VpcPeeringConnectionUpdateResponseSchema),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegion:
    oc
      .route({
        method: 'DELETE',
        path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-vpcs/{peer_vpc}/peer-regions/{peer_region}',
        tags: ['Project'],
        summary: 'Delete a peering connection for a project VPC',
        successDescription: 'Response',
      })
      .input(
        v.object({
          project: v.string(),
          project_vpc_id: v.string(),
          peer_cloud_account: v.string(),
          peer_vpc: v.string(),
          peer_region: v.string(),
        }),
      )
      .output(VpcPeeringConnectionWithRegionDeleteResponseSchema),
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpc:
    oc
      .route({
        method: 'DELETE',
        path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/peer-accounts/{peer_cloud_account}/peer-resource-groups/{peer_resource_group}/peer-vpcs/{peer_vpc}',
        tags: ['Project'],
        summary: 'Delete a peering connection for a project VPC',
        successDescription: 'Response',
      })
      .input(
        v.object({
          project: v.string(),
          project_vpc_id: v.string(),
          peer_cloud_account: v.string(),
          peer_resource_group: v.string(),
          peer_vpc: v.string(),
        }),
      )
      .output(VpcPeeringConnectionWithResourceGroupDeleteResponseSchema),
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefresh: oc
    .route({
      method: 'POST',
      path: '/project/{project}/vpcs/{project_vpc_id}/peering-connections/refresh',
      tags: ['Project'],
      summary: 'Check if the state of peering connections in the cloud has changed',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Triggers an asynchronous refresh of the peering connection states for a project VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the project VPC using <code>GET /project/{project}/vpcs/{project_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), project_vpc_id: v.string() }))
    .output(VpcPeeringConnectionsRefreshResponseSchema),
  getProjectProjectCredits: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectCreditsListResponseSchema),
  postProjectProjectCredits: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectCreditsClaimResponseSchema),
  getProjectProjectInvoiceInvoiceNumberDownloadCookie: oc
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
      v.object({ project: v.string(), invoice_number: v.string(), download_cookie: v.string() }),
    ),
  getProjectProjectInvoice: oc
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
    .input(v.object({ project: v.string() }))
    .output(ProjectInvoiceListResponseSchema),
  getProjectProjectKmsCa: oc
    .route({
      method: 'GET',
      path: '/project/{project}/kms/ca',
      tags: ['Project_Key_Management'],
      summary: 'Retrieve project CA certificate',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectKmsGetCAResponseSchema),
  postProjectProjectSecretsCmksCmkIdAccessCheck: oc
    .route({
      method: 'POST',
      path: '/project/{project}/secrets/cmks/{cmk_id}/access_check',
      tags: ['Secrets'],
      summary: 'Trigger an access check on CMK',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKAccessCheckTriggerResponseSchema),
  getProjectProjectSecretsCmksAccessors: oc
    .route({
      method: 'GET',
      path: '/project/{project}/secrets/cmks/accessors',
      tags: ['Secrets'],
      summary: 'List CMK accessors',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(CMKAccessorsListResponseSchema),
  getProjectProjectSecretsCmks: oc
    .route({
      method: 'GET',
      path: '/project/{project}/secrets/cmks',
      tags: ['Secrets'],
      summary: 'List CMKs',
      description:
        '<p>Response example: { &quot;cmks&quot;: [ { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } ] }</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(CMKListResponseSchema),
  postProjectProjectSecretsCmks: oc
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
    .output(CMKCreateResponseSchema),
  getProjectProjectSecretsCmksCmkId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/secrets/cmks/{cmk_id}',
      tags: ['Secrets'],
      summary: 'Get CMK details',
      description:
        '<p>Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKGetResponseSchema),
  postProjectProjectSecretsCmksCmkId: oc
    .route({
      method: 'POST',
      path: '/project/{project}/secrets/cmks/{cmk_id}',
      tags: ['Secrets'],
      summary: 'Update CMK',
      successDescription: 'Response',
    })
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
    .output(CMKUpdateResponseSchema),
  deleteProjectProjectSecretsCmksCmkId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/secrets/cmks/{cmk_id}',
      tags: ['Secrets'],
      summary: 'Delete CMK',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKDeleteResponseSchema),
  getProjectProjectSecretsCmksCmkIdServiceAssociations: oc
    .route({
      method: 'GET',
      path: '/project/{project}/secrets/cmks/{cmk_id}/service_associations',
      tags: ['Secrets'],
      summary: 'List services associated with a CMK',
      description:
        '<p>Returns a list of services associated with a given CMK and their association status. Response example: { &quot;service_associations&quot;: [ {&quot;service_name&quot;: &quot;my-pg-service&quot;, &quot;status&quot;: &quot;active&quot;}, {&quot;service_name&quot;: &quot;my-kafka&quot;, &quot;status&quot;: &quot;activating&quot;} ] }</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), cmk_id: v.string() }))
    .output(CMKServiceAssociationsListResponseSchema),
  postProjectProjectServiceServiceNameApplicationRedeploy: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/application/redeploy',
      tags: ['Service:_Application'],
      summary: 'Trigger a rebuild and deploy of the application from its configured branch',
      successStatus: 204,
      successDescription:
        'Trigger a rebuild and deploy of the application from its configured branch',
    })
    .input(v.object({ project: v.string(), service_name: v.string() })),
  getProjectProjectServiceServiceNameClickhouseQuery: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/clickhouse/query',
      tags: ['Service:_ClickHouse'],
      summary: 'List active queries',
      description: '<p>Returns a list of active queries on a cluster.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseCurrentQueriesResponseSchema),
  postProjectProjectServiceServiceNameClickhouseQuery: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/clickhouse/query',
      tags: ['Service:_ClickHouse'],
      summary: 'Execute an SQL query',
      description: '<p>Executes an SQL query.</p>',
      successDescription: 'Response',
    })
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
    .output(ServiceClickHouseQueryResponseSchema),
  getProjectProjectServiceServiceNameClickhouseDb: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/clickhouse/db',
      tags: ['Service:_ClickHouse'],
      summary: 'List all databases',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseDatabaseListResponseSchema),
  postProjectProjectServiceServiceNameClickhouseDb: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/clickhouse/db',
      tags: ['Service:_ClickHouse'],
      summary: 'Create a database',
      successDescription: 'Response',
    })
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
    .output(ServiceClickHouseDatabaseCreateResponseSchema),
  deleteProjectProjectServiceServiceNameClickhouseDbDatabase: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/clickhouse/db/{database}',
      tags: ['Service:_ClickHouse'],
      summary: 'Delete a database',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), database: v.string() }))
    .output(ServiceClickHouseDatabaseDeleteResponseSchema),
  putProjectProjectServiceServiceNameClickhouseUserUserUuidPassword: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/clickhouse/user/{user_uuid}/password',
      tags: ['Service:_ClickHouse'],
      summary: "Reset a user's password",
      description: '<p>Resets the password for a ClickHouse user.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        user_uuid: v.string(),
        password: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('User password')),
      }),
    )
    .output(ServiceClickHousePasswordResetResponseSchema),
  getProjectProjectServiceServiceNameClickhouseQueryStats: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/clickhouse/query/stats',
      tags: ['Service:_ClickHouse'],
      summary: 'Return statistics on recent queries',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        order_by: v.optional(
          v.optional(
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
        ),
      }),
    )
    .output(ServiceClickHouseQueryStatsResponseSchema),
  deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuid: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/clickhouse/role/{role_uuid}',
      tags: ['Service:_ClickHouse'],
      summary: 'Delete a role',
      description: '<p>Deletes a role from ClickHouse.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), role_uuid: v.string() }))
    .output(ServiceClickHouseRoleDeleteResponseSchema),
  getProjectProjectServiceServiceNameClickhouseRole: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/clickhouse/role',
      tags: ['Service:_ClickHouse'],
      summary: 'List all roles',
      description: '<p>Lists all roles in ClickHouse.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseRoleListResponseSchema),
  getProjectProjectServiceServiceNameClickhouseTieredStorageSummary: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/clickhouse/tiered-storage/summary',
      tags: ['Service:_ClickHouse'],
      summary: 'Get the ClickHouse tiered storage summary',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseTieredStorageSummaryResponseSchema),
  getProjectProjectServiceServiceNameClickhouseUser: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/clickhouse/user',
      tags: ['Service:_ClickHouse'],
      summary: 'List all users',
      description: '<p>Lists all users in ClickHouse.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceClickHouseUserListResponseSchema),
  postProjectProjectServiceServiceNameClickhouseUser: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/clickhouse/user',
      tags: ['Service:_ClickHouse'],
      summary: 'Create a ClickHouse user',
      description: '<p>Creates a new user in ClickHouse.</p>',
      successDescription: 'Response',
    })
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
    .output(ServiceClickHouseUserCreateResponseSchema),
  deleteProjectProjectServiceServiceNameClickhouseUserUserUuid: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/clickhouse/user/{user_uuid}',
      tags: ['Service:_ClickHouse'],
      summary: 'Delete a user',
      description: '<p>Deletes a user from ClickHouse.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), user_uuid: v.string() }))
    .output(ServiceClickHouseUserDeleteResponseSchema),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancel: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}/cancel',
      tags: ['Service:_Flink'],
      summary: 'Cancel an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkCancelApplicationDeploymentResponseSchema),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancel:
    oc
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
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          deployment_id: v.string(),
        }),
      )
      .output(ServiceFlinkCancelJarApplicationDeploymentResponseSchema),
  getProjectProjectServiceServiceNameFlinkApplication: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application',
      tags: ['Service:_Flink'],
      summary: 'Get all Flink Applications',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkListApplicationsResponseSchema),
  postProjectProjectServiceServiceNameFlinkApplication: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application',
      tags: ['Service:_Flink'],
      summary: 'Create a Flink Application',
      successDescription: 'Response',
    })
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
    .output(ServiceFlinkCreateApplicationResponseSchema),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment',
      tags: ['Service:_Flink'],
      summary: 'Get all ApplicationDeployments',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkListApplicationDeploymentsResponseSchema),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeployment: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment',
      tags: ['Service:_Flink'],
      summary: 'Create an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        parallelism: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)), 1),
            v.description(
              'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
            ),
          ),
        ),
        restart_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Specifies whether a Flink Job is restarted in case it fails'),
          ),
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
    .output(ServiceFlinkCreateApplicationDeploymentResponseSchema),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersion: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version',
      tags: ['Service:_Flink'],
      summary: 'Create a Flink ApplicationVersion',
      successDescription: 'Response',
    })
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
    .output(ServiceFlinkCreateApplicationVersionResponseSchema),
  getProjectProjectServiceServiceNameFlinkJarApplication: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/jar_application',
      tags: ['Service:_Flink'],
      summary: 'Get all Flink JarApplications',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkListJarApplicationsResponseSchema),
  postProjectProjectServiceServiceNameFlinkJarApplication: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkCreateJarApplicationResponseSchema),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/deployment',
      tags: ['Service:_Flink'],
      summary: 'Get all JarApplicationDeployments',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkListJarApplicationDeploymentsResponseSchema),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeployment: oc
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
        parallelism: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)), 1),
            v.description(
              'Reading of Flink parallel execution documentation is recommended before setting this value to other than 1. Please do not set this value higher than (total number of nodes x number_of_task_slots), or every new job created will fail.',
            ),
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
        restart_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Specifies whether a Flink Job is restarted in case it fails'),
          ),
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
    .output(ServiceFlinkCreateJarApplicationDeploymentResponseSchema),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersion: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}/version',
      tags: ['Service:_Flink'],
      summary: 'Create a Flink JarApplicationVersion',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkCreateJarApplicationVersionResponseSchema),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a Flink Application',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkGetApplicationResponseSchema),
  putProjectProjectServiceServiceNameFlinkApplicationApplicationId: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}',
      tags: ['Service:_Flink'],
      summary: 'Update a Flink Application',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkUpdateApplicationResponseSchema),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete a Flink Application',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkDeleteApplicationResponseSchema),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}',
      tags: ['Service:_Flink'],
      summary: 'Get an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkGetApplicationDeploymentResponseSchema),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkDeleteApplicationDeploymentResponseSchema),
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version/{application_version_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a Flink ApplicationVersion',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    )
    .output(ServiceFlinkGetApplicationVersionResponseSchema),
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version/{application_version_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete a Flink ApplicationVersion',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    )
    .output(ServiceFlinkDeleteApplicationVersionResponseSchema),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a Flink JarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkGetJarApplicationResponseSchema),
  putProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Application name')),
      }),
    )
    .output(ServiceFlinkUpdateJarApplicationResponseSchema),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/flink/jar_application/{application_id}',
      tags: ['Service:_Flink'],
      summary: 'Delete a Flink JarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }))
    .output(ServiceFlinkDeleteJarApplicationResponseSchema),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkGetJarApplicationDeploymentResponseSchema),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentId: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkDeleteJarApplicationDeploymentResponseSchema),
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    )
    .output(ServiceFlinkGetJarApplicationVersionResponseSchema),
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionId:
    oc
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
        v.object({
          project: v.string(),
          service_name: v.string(),
          application_id: v.string(),
          application_version_id: v.string(),
        }),
      )
      .output(ServiceFlinkDeleteJarApplicationVersionResponseSchema),
  getProjectProjectServiceServiceNameFlinkJobJobId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/job/{job_id}',
      tags: ['Service:_Flink'],
      summary: 'Get a Flink job info',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), job_id: v.string() }))
    .output(ServiceFlinkJobDetailsResponseSchema),
  getProjectProjectServiceServiceNameFlinkJob: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/job',
      tags: ['Service:_Flink'],
      summary: 'Get all Flink jobs',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkJobsListResponseSchema),
  getProjectProjectServiceServiceNameFlinkOverview: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/flink/overview',
      tags: ['Service:_Flink'],
      summary: 'Get a cluster overview',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceFlinkOverviewResponseSchema),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStop: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/deployment/{deployment_id}/stop',
      tags: ['Service:_Flink'],
      summary: 'Stop an ApplicationDeployment',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkStopApplicationDeploymentResponseSchema),
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStop: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    )
    .output(ServiceFlinkStopJarApplicationDeploymentResponseSchema),
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidate: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/flink/application/{application_id}/version/validate',
      tags: ['Service:_Flink'],
      summary: 'Validate a Flink ApplicationVersion',
      successDescription: 'Response',
    })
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
    .output(ServiceFlinkValidateApplicationVersionResponseSchema),
  getProjectProjectServiceServiceNameAcl: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/acl',
      tags: ['Service:_Kafka'],
      summary: 'List Aiven ACL entries for Kafka service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaAclListResponseSchema),
  postProjectProjectServiceServiceNameAcl: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/acl',
      tags: ['Service:_Kafka'],
      summary: 'Add Aiven Kafka ACL entry',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaAclAddResponseSchema),
  deleteProjectProjectServiceServiceNameAclKafkaAclId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/acl/{kafka_acl_id}',
      tags: ['Service:_Kafka'],
      summary: 'Delete a Kafka ACL entry',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }))
    .output(ServiceKafkaAclDeleteResponseSchema),
  getProjectProjectServiceServiceNameConnectors: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/connectors',
      tags: ['Service:_Kafka'],
      summary: 'Lists Kafka connectors',
      description:
        "<p>Returns successfully resolved connectors in 'connectors' array. If any connectors fail plugin resolution, they are returned in 'failed_connectors' array with an 'error' field explaining the issue.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaConnectListResponseSchema),
  postProjectProjectServiceServiceNameConnectors: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connectors',
      tags: ['Service:_Kafka'],
      summary: 'Create a Kafka Connect connector',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaConnectCreateConnectorResponseSchema),
  putProjectProjectServiceServiceNameConnectorsConnectorName: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}',
      tags: ['Service:_Kafka'],
      summary: 'Edit Kafka Connect connector',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaConnectEditConnectorResponseSchema),
  deleteProjectProjectServiceServiceNameConnectorsConnectorName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}',
      tags: ['Service:_Kafka'],
      summary: 'Delete Kafka Connect connector',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectDeleteConnectorResponseSchema),
  getProjectProjectServiceServiceNameAvailableConnectors: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/available-connectors',
      tags: ['Service:_Kafka'],
      summary: 'Get available Kafka Connect connectors',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaConnectGetAvailableConnectorsResponseSchema),
  getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfiguration: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/connector-plugins/{connector_name}/configuration',
      tags: ['Service:_Kafka'],
      summary: 'Get Kafka Connect connector configuration schema',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectGetConnectorConfigurationResponseSchema),
  getProjectProjectServiceServiceNameConnectorsConnectorNameStatus: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}/status',
      tags: ['Service:_Kafka'],
      summary: 'Get a Kafka Connect Connector status',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectGetConnectorStatusResponseSchema),
  postProjectProjectServiceServiceNameConnectorsConnectorNamePause: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}/pause',
      tags: ['Service:_Kafka'],
      summary: 'Pause a Kafka Connect Connector',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectPauseConnectorResponseSchema),
  postProjectProjectServiceServiceNameConnectorsConnectorNameRestart: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}/restart',
      tags: ['Service:_Kafka'],
      summary: 'Restart a Kafka Connect Connector',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectRestartConnectorResponseSchema),
  postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestart: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}/tasks/{task_id}/restart',
      tags: ['Service:_Kafka'],
      summary: 'Restart a Kafka Connect Connector task',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        connector_name: v.string(),
        task_id: v.string(),
      }),
    )
    .output(ServiceKafkaConnectRestartConnectorTaskResponseSchema),
  postProjectProjectServiceServiceNameConnectorsConnectorNameResume: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}/resume',
      tags: ['Service:_Kafka'],
      summary: 'Resume a Kafka Connect Connector',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectResumeConnectorResponseSchema),
  postProjectProjectServiceServiceNameConnectorsConnectorNameStop: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connectors/{connector_name}/stop',
      tags: ['Service:_Kafka'],
      summary: 'Stop a Kafka Connect Connector',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }))
    .output(ServiceKafkaConnectStopConnectorResponseSchema),
  postProjectProjectServiceServiceNameValidateCustomPluginClasses: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        plugin_file_id: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('ID of the custom plugin file to check against the service.'),
        ),
      }),
    )
    .output(ServiceKafkaConnectValidateCustomPluginClassesResponseSchema),
  getProjectProjectServiceServiceNameKafkaAcl: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/acl',
      tags: ['Service:_Kafka'],
      summary: 'List Kafka-native ACL entries',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaNativeAclListResponseSchema),
  postProjectProjectServiceServiceNameKafkaAcl: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/kafka/acl',
      tags: ['Service:_Kafka'],
      summary: 'Add a Kafka-native ACL entry',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        host: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(256)), '*'),
            v.description('the host or * for all hosts'),
          ),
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
    .output(ServiceKafkaNativeAclAddResponseSchema),
  getProjectProjectServiceServiceNameKafkaAclKafkaAclId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/acl/{kafka_acl_id}',
      tags: ['Service:_Kafka'],
      summary: 'Get single Kafka-native ACL entry',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }))
    .output(ServiceKafkaNativeAclGetResponseSchema),
  deleteProjectProjectServiceServiceNameKafkaAclKafkaAclId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/kafka/acl/{kafka_acl_id}',
      tags: ['Service:_Kafka'],
      summary: 'Delete a Kafka-native ACL entry',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }))
    .output(ServiceKafkaNativeAclDeleteResponseSchema),
  getProjectProjectServiceServiceNameQuota: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/quota',
      tags: ['Service:_Kafka'],
      summary: 'List Kafka quotas',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaQuotaListResponseSchema),
  postProjectProjectServiceServiceNameQuota: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/quota',
      tags: ['Service:_Kafka'],
      summary: 'Create Kafka quota',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaQuotaCreateResponseSchema),
  deleteProjectProjectServiceServiceNameQuota: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/quota',
      tags: ['Service:_Kafka'],
      summary: 'Delete Kafka quota',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        'client-id': v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    )
    .output(ServiceKafkaQuotaDeleteResponseSchema),
  getProjectProjectServiceServiceNameQuotaDescribe: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/quota/describe',
      tags: ['Service:_Kafka'],
      summary: 'Describe Specific Kafka quotas',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        'client-id': v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    )
    .output(ServiceKafkaQuotaDescribeResponseSchema),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopic: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/tiered-storage/storage-usage/by-topic',
      tags: ['Service:_Kafka'],
      summary: 'Get the Kafka tiered storage object storage usage by topic',
      description:
        '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema),
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotal: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/tiered-storage/storage-usage/total',
      tags: ['Service:_Kafka'],
      summary: 'Get the Kafka tiered storage total object storage usage',
      description:
        '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTieredStorageStorageUsageTotalResponseSchema),
  getProjectProjectServiceServiceNameKafkaTieredStorageSummary: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/tiered-storage/summary',
      tags: ['Service:_Kafka'],
      summary: 'Get the Kafka tiered storage summary',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTieredStorageSummaryResponseSchema),
  getProjectProjectServiceServiceNameTopic: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/topic',
      tags: ['Service:_Kafka'],
      summary: 'Get Kafka topic list',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaTopicListResponseSchema),
  postProjectProjectServiceServiceNameTopic: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/topic',
      tags: ['Service:_Kafka'],
      summary: 'Create a Kafka topic',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaTopicCreateResponseSchema),
  getProjectProjectServiceServiceNameTopicTopicName: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/topic/{topic_name}',
      tags: ['Service:_Kafka'],
      summary: 'Get Kafka topic info',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }))
    .output(ServiceKafkaTopicGetResponseSchema),
  putProjectProjectServiceServiceNameTopicTopicName: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/topic/{topic_name}',
      tags: ['Service:_Kafka'],
      summary: 'Update a Kafka topic',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaTopicUpdateResponseSchema),
  deleteProjectProjectServiceServiceNameTopicTopicName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/topic/{topic_name}',
      tags: ['Service:_Kafka'],
      summary: 'Delete a Kafka topic',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }))
    .output(ServiceKafkaTopicDeleteResponseSchema),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessages: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/kafka/rest/topics/{topic_name}/messages',
      tags: ['Service:_Kafka'],
      summary: 'List kafka topic messages',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaTopicMessageListResponseSchema),
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduce: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/kafka/rest/topics/{topic_name}/produce',
      tags: ['Service:_Kafka'],
      summary: 'Produce message into a kafka topic',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaTopicMessageProduceResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl',
      tags: ['Service:_Kafka'],
      summary: 'List Schema Registry ACL entries',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceSchemaRegistryAclListResponseSchema),
  postProjectProjectServiceServiceNameKafkaSchemaRegistryAcl: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl',
      tags: ['Service:_Kafka'],
      summary: 'Add a Schema Registry ACL entry',
      successDescription: 'Response',
    })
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
    .output(ServiceSchemaRegistryAclAddResponseSchema),
  deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/kafka/schema-registry/acl/{schema_registry_acl_id}',
      tags: ['Service:_Kafka'],
      summary: 'Delete a Schema Registry ACL entry',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        schema_registry_acl_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistryAclDeleteResponseSchema),
  postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionId:
    oc
      .route({
        method: 'POST',
        path: '/project/{project}/service/{service_name}/kafka/schema/compatibility/subjects/{subject_name}/versions/{version_id}',
        tags: ['Service:_Kafka'],
        summary: 'Check compatibility of schema in Schema Registry',
        successDescription: 'Response',
      })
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
      .output(ServiceSchemaRegistryCompatibilityResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaConfig: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/config',
      tags: ['Service:_Kafka'],
      summary: 'Get global configuration for Schema Registry',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceSchemaRegistryGlobalConfigGetResponseSchema),
  putProjectProjectServiceServiceNameKafkaSchemaConfig: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/kafka/schema/config',
      tags: ['Service:_Kafka'],
      summary: 'Edit global configuration for Schema Registry',
      successDescription: 'Response',
    })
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
    .output(ServiceSchemaRegistryGlobalConfigPutResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/schemas/ids/{schema_id}',
      tags: ['Service:_Kafka'],
      summary: 'Get schema in Schema Registry',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), schema_id: v.string() }))
    .output(ServiceSchemaRegistrySchemaGetResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/config/{subject_name}',
      tags: ['Service:_Kafka'],
      summary: 'Get configuration for Schema Registry subject',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectConfigGetResponseSchema),
  putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectName: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/kafka/schema/config/{subject_name}',
      tags: ['Service:_Kafka'],
      summary: 'Edit configuration for Schema Registry subject',
      successDescription: 'Response',
    })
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
    .output(ServiceSchemaRegistrySubjectConfigPutResponseSchema),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}',
      tags: ['Service:_Kafka'],
      summary: 'Delete Schema Registry subject',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectDeleteResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}',
      tags: ['Service:_Kafka'],
      summary: 'Get Schema Registry Subject version',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionGetResponseSchema),
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}',
      tags: ['Service:_Kafka'],
      summary: 'Delete Schema Registry subject version',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionDeleteResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions',
      tags: ['Service:_Kafka'],
      summary: 'Get Schema Registry subject versions',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectVersionsGetResponseSchema),
  postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersions: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions',
      tags: ['Service:_Kafka'],
      summary: 'Register a new Schema in Schema Registry',
      successDescription: 'Response',
    })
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
    .output(ServiceSchemaRegistrySubjectVersionPostResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchema: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    )
    .output(ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema),
  getProjectProjectServiceServiceNameKafkaSchemaSubjects: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/kafka/schema/subjects',
      tags: ['Service:_Kafka'],
      summary: 'Lists Schema Registry subjects',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceSchemaRegistrySubjectsResponseSchema),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlows: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Get replication flows',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema),
  postProjectProjectServiceServiceNameMirrormakerReplicationFlows: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Create a replication flow',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema),
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Get a replication flow',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        source_cluster: v.string(),
        target_cluster: v.string(),
      }),
    )
    .output(ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema),
  putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Update a replication flow',
      successDescription: 'Response',
    })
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
    .output(ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema),
  deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetCluster: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/mirrormaker/replication-flows/{source_cluster}/{target_cluster}',
      tags: ['Service:_Kafka_MirrorMaker'],
      summary: 'Delete a replication flow',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        source_cluster: v.string(),
        target_cluster: v.string(),
      }),
    )
    .output(ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgent: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent',
      tags: ['Service:_Managed_Agents'],
      summary: 'List agents in an environment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Agents whose Aiven permissions exceed the caller's own project access are hidden.</p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), project: v.string() }))
    .output(ManagedAgentsAgentListResponseSchema),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgent: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent',
      tags: ['Service:_Managed_Agents'],
      summary: 'Create an agent in an environment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        model: v.pipe(v.string(), v.description('LLM model handle')),
        name: v.pipe(v.string(), v.description('Agent name')),
        system_instructions: v.optional(
          v.pipe(v.string(), v.description('System instructions for the agent')),
        ),
        tool_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tool IDs to attach (from MCP integration tools)'),
          ),
        ),
      }),
    )
    .output(ManagedAgentsAgentCreateResponseSchema),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSchedule: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/schedule',
      tags: ['Service:_Managed_Agents'],
      summary: 'Create a schedule for an agent',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        cron_expr: v.pipe(v.string(), v.description('Cron expression (5-field)')),
        enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether the schedule starts active'),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        name: v.pipe(v.string(), v.description('Schedule name')),
        prompt: v.pipe(v.string(), v.description('Prompt sent to the agent on each run')),
        timezone: v.optional(v.pipe(v.optional(v.string(), 'UTC'), v.description('IANA timezone'))),
      }),
    )
    .output(ManagedAgentsAgentScheduleCreateResponseSchema),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/schedule/{schedule_id}',
      tags: ['Service:_Managed_Agents'],
      summary: 'Update a schedule',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        schedule_id: v.string(),
        cron_expr: v.optional(v.pipe(v.string(), v.description('Updated cron expression'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable the schedule'))),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Updated schedule name'))),
        prompt: v.optional(v.pipe(v.string(), v.description('Updated prompt'))),
        timezone: v.optional(v.pipe(v.string(), v.description('Updated IANA timezone'))),
      }),
    )
    .output(ManagedAgentsAgentScheduleUpdateResponseSchema),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}',
      tags: ['Service:_Managed_Agents'],
      summary: 'Update an agent (partial: name, model, and/or system instructions)',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        model: v.optional(v.pipe(v.string(), v.description('Updated model handle'))),
        name: v.optional(v.pipe(v.string(), v.description('Updated agent name'))),
        system_instructions: v.optional(
          v.pipe(v.string(), v.description('Updated system instructions')),
        ),
        tool_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Updated tool IDs to attach (from MCP integration tools)'),
          ),
        ),
      }),
    )
    .output(ManagedAgentsAgentUpdateResponseSchema),
  postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegration: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/environment/{environment}/integration',
      tags: ['Service:_Managed_Agents'],
      summary: 'Connect an MCP integration to an environment',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        environment: v.string(),
        catalog_type: v.pipe(v.string(), v.description('Catalog integration type identifier')),
        credentials: v.optional(
          v.pipe(
            v.partial(v.object({ ANY: v.pipe(v.string(), v.description('Credential value')) })),
            v.description('Credential values keyed by catalog field name'),
          ),
        ),
        custom_url: v.optional(
          v.pipe(v.string(), v.description('Custom MCP server URL (for non-catalog integrations)')),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Unique instance name'),
        ),
        read_only: v.optional(
          v.pipe(v.optional(v.boolean(), true), v.description('Read-only mode')),
        ),
      }),
    )
    .output(ManagedAgentsEnvIntegrationCreateResponseSchema),
  getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalog: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/project/{project}/managed-agents/integration/catalog',
      tags: ['Service:_Managed_Agents'],
      summary: 'List available MCP integrations',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), project: v.string() }))
    .output(ManagedAgentsIntegrationCatalogResponseSchema),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session/{session_id}/message',
      tags: ['Service:_Managed_Agents'],
      summary: 'List messages in a session',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        session_id: v.string(),
      }),
    )
    .output(ManagedAgentsMessageListResponseSchema),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session/{session_id}/message',
      tags: ['Service:_Managed_Agents'],
      summary: 'Send a message to an agent within a session',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>When <code>stream</code> is set, the runtime's response is proxied to the client as Server-Sent Events. Streaming relies on a rapu-level passthrough; a runtime-agnostic redesign is tracked separately (deferred-streaming). Note for generated clients: the declared response schema describes the <code>stream: false</code> body only. OpenAPI here cannot express a streamed response, so with <code>stream: true</code> the actual response is <code>text/event-stream</code>: <code>data:</code>-prefixed JSON frames terminated by a <code>data: [DONE]</code> sentinel, with <code>: heartbeat</code> comment frames roughly every 15s to keep proxies from closing an idle connection (see <code>avn.rapu.sse_streaming</code>). The status commits to 200 before the first frame, so a late failure arrives in-band as an <code>error</code> event, not as an HTTP error. Console code must therefore take only the <strong>request</strong> type from the generated client for this endpoint and never its response type.</p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        session_id: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        message: v.pipe(v.string(), v.description('User message text')),
        stream: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Stream the response as Server-Sent Events'),
          ),
        ),
      }),
    )
    .output(ManagedAgentsMessageSendResponseSchema),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session',
      tags: ['Service:_Managed_Agents'],
      summary: "List an agent's sessions",
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(ManagedAgentsSessionListResponseSchema),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/project/{project}/managed-agents/agent/{agent_id}/session',
      tags: ['Service:_Managed_Agents'],
      summary: 'Create a session for an agent',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
      }),
    )
    .output(ManagedAgentsSessionCreateResponseSchema),
  postAccountAccountIdMysqlQueryOptimize: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/mysql/query/optimize',
      tags: ['Service:_MySQL'],
      summary: 'Get optimization recommendations for a query',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        do_not_store: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('Do not store details')),
        ),
        flags: v.pipe(v.array(v.string()), v.description('Optimization flags')),
        mysql_version: v.pipe(
          v.picklist(['5.0', '5.1', '5.5', '5.6', '5.7', '8.0', '8.1', '8.2', '8.3', '8.4']),
          v.description('An enumeration.'),
        ),
        query: v.pipe(v.string(), v.description('Query')),
        schema_metadata: v.optional(v.pipe(v.string(), v.description('Schema metadata'))),
      }),
    )
    .output(MySQLAccountQueryOptimizeResponseSchema),
  getMysqlDatabaseMetadataQuery: oc
    .route({
      method: 'GET',
      path: '/mysql/database-metadata-query',
      tags: ['Service:_MySQL'],
      summary: 'Retrieve metadata query for MySQL database',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .output(MySQLServiceDatabaseMetadataQueryResponseSchema),
  postMysqlQueryMetadataValidate: oc
    .route({
      method: 'POST',
      path: '/mysql/query/metadata-validate',
      tags: ['Service:_MySQL'],
      summary: 'Validate schema metadata structure and statistics',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(MySQLServiceMetadataValidateRequestBodySchema)
    .output(MySQLServiceMetadataValidateResponseSchema),
  postProjectProjectServiceServiceNameMysqlQueryStats: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/mysql/query/stats',
      tags: ['Service:_MySQL'],
      summary: 'Fetch MySQL service query statistics',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)), 100),
            v.description('Limit for number of results'),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
            v.description('Offset for retrieved results based on sort order'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'count_star:desc'),
            v.description(
              'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: avg_timer_wait, count_star, digest, digest_text, first_seen, last_seen, max_timer_wait, min_timer_wait, query_sample_seen, query_sample_text, query_sample_timer_wait, quantile_95, quantile_99, quantile_999, schema_name, sum_created_tmp_disk_tables, sum_created_tmp_tables, sum_errors, sum_lock_time, sum_no_good_index_used, sum_no_index_used, sum_rows_affected, sum_rows_examined, sum_rows_sent, sum_select_full_join, sum_select_full_range_join, sum_select_range, sum_select_range_check, sum_select_scan, sum_sort_merge_passes, sum_sort_range, sum_sort_rows, sum_sort_scan, sum_timer_wait, sum_warnings',
            ),
          ),
        ),
      }),
    )
    .output(MySQLServiceQueryStatisticsResponseSchema),
  postMysqlQueryValidate: oc
    .route({
      method: 'POST',
      path: '/mysql/query/validate',
      tags: ['Service:_MySQL'],
      summary: 'Validate SQL query syntax',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(MySQLServiceQueryValidateRequestBodySchema)
    .output(MySQLServiceQueryValidateResponseSchema),
  getProjectProjectServiceServiceNameOpensearchAcl: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/acl',
      tags: ['Service:_OpenSearch'],
      summary: 'Show OpenSearch ACL configuration',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpenSearchAclGetResponseSchema),
  postProjectProjectServiceServiceNameOpensearchAcl: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/acl',
      tags: ['Service:_OpenSearch'],
      summary: 'Set OpenSearch ACL configuration',
      successDescription: 'Response',
    })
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
    .output(ServiceOpenSearchAclSetResponseSchema),
  putProjectProjectServiceServiceNameOpensearchAcl: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/opensearch/acl',
      tags: ['Service:_OpenSearch'],
      summary: 'Update OpenSearch ACL configuration',
      successDescription: 'Response',
    })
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
    .output(ServiceOpenSearchAclUpdateResponseSchema),
  postProjectProjectServiceServiceNameOpensearchIndexPatternClose: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/{index_pattern}/_close',
      tags: ['Service:_OpenSearch'],
      summary: 'Open OpenSearch indices',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }))
    .output(ServiceOpenSearchIndexCloseResponseSchema),
  postProjectProjectServiceServiceNameIndexCloseMultiple: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/index/close_multiple',
      tags: ['Service:_OpenSearch'],
      summary: 'Close multiple OpenSearch indexes',
      successDescription: 'Response',
    })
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
    .output(ServiceOpenSearchIndexCloseMultipleResponseSchema),
  deleteProjectProjectServiceServiceNameIndexIndexPattern: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/index/{index_pattern}',
      tags: ['Service:_OpenSearch'],
      summary: 'Delete an OpenSearch index',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }))
    .output(ServiceOpenSearchIndexDeleteResponseSchema),
  getProjectProjectServiceServiceNameIndex: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/index',
      tags: ['Service:_OpenSearch'],
      summary: 'List OpenSearch indexes',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpenSearchIndexListResponseSchema),
  postProjectProjectServiceServiceNameOpensearchIndexPatternOpen: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/{index_pattern}/_open',
      tags: ['Service:_OpenSearch'],
      summary: 'Open OpenSearch indices',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }))
    .output(ServiceOpenSearchIndexOpenResponseSchema),
  postProjectProjectServiceServiceNameIndexOpenMultiple: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/index/open_multiple',
      tags: ['Service:_OpenSearch'],
      summary: 'Open multiple OpenSearch indexes',
      successDescription: 'Response',
    })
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
    .output(ServiceOpenSearchIndexOpenMultipleResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSecurity: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/security',
      tags: ['Service:_OpenSearch'],
      summary: 'Show OpenSearch security configuration status',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpenSearchSecurityGetResponseSchema),
  postProjectProjectServiceServiceNameOpensearchSecurityAdmin: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/security/admin',
      tags: ['Service:_OpenSearch'],
      summary: 'Enable Opensearch Security Admin by setting the password',
      successDescription: 'Response',
    })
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
    .output(ServiceOpenSearchSecuritySetResponseSchema),
  putProjectProjectServiceServiceNameOpensearchSecurityAdmin: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/opensearch/security/admin',
      tags: ['Service:_OpenSearch'],
      summary: 'Change Opensearch Security Admin password',
      successDescription: 'Response',
    })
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
    .output(ServiceOpenSearchSecurityResetResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}',
      tags: ['Service:_OpenSearch'],
      summary: 'Show snapshot details',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotResponseSchema),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}',
      tags: ['Service:_OpenSearch'],
      summary: 'Create a snapshot to custom repository',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
        ignore_unavailable: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('Ignore indices that do not exist')),
        ),
        include_global_state: v.optional(
          v.pipe(v.optional(v.boolean(), true), v.description('Include global state')),
        ),
        indices: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description('Comma separated list of index patterns to snapshot'),
          ),
        ),
        partial: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('Allow partial snapshots')),
        ),
      }),
    )
    .output(ServiceOpensearchCustomRepoCreateSnapshotResponseSchema),
  deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}',
      tags: ['Service:_OpenSearch'],
      summary: 'Delete a snapshot from custom repository',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAll: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/_all',
      tags: ['Service:_OpenSearch'],
      summary: 'List all snapshots in custom repository',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }))
    .output(ServiceOpensearchCustomRepoListSnapshotsResponseSchema),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerify: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/_verify',
      tags: ['Service:_OpenSearch'],
      summary: 'Verify custom repo name is allowed',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }))
    .output(ServiceOpensearchCustomRepoNameVerifyResponseSchema),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestore: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}/_restore',
      tags: ['Service:_OpenSearch'],
      summary: 'Restore a snapshot from custom repository',
      successDescription: 'Response',
    })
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
    .output(ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema),
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheck: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}/_restore_check',
      tags: ['Service:_OpenSearch'],
      summary: 'Dry run endpoint to check for conflicted indices before restoring a snapshot',
      successDescription: 'Response',
    })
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
    .output(ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatus: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/{snapshot_name}/_status',
      tags: ['Service:_OpenSearch'],
      summary: 'Show full status of a snapshot in custom repository',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    )
    .output(ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatus: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/{repository_name}/_status',
      tags: ['Service:_OpenSearch'],
      summary: 'List currently running snapshots for a custom repository',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }))
    .output(ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSnapshot: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot',
      tags: ['Service:_OpenSearch'],
      summary: 'List custom repositories defined for OpenSearch service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpensearchListCustomReposResponseSchema),
  getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgress: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/_snapshot/restoration_in_progress',
      tags: ['Service:_OpenSearch'],
      summary: 'List restorations in progress for this service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpensearchListRestorationsInProgressResponseSchema),
  getProjectProjectServiceServiceNameOpensearchTieredStorageSummary: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/opensearch/tiered-storage/summary',
      tags: ['Service:_OpenSearch'],
      summary: 'Get OpenSearch tiered storage summary',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceOpensearchTieredStorageSummaryResponseSchema),
  postAccountAccountIdPgQueryOptimize: oc
    .route({
      method: 'POST',
      path: '/account/{account_id}/pg/query/optimize',
      tags: ['Service:_PostgreSQL'],
      summary: 'Get query optimization recommendations for a query',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(
      v.object({
        account_id: v.string(),
        do_not_store: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('Do not store details')),
        ),
        flags: v.pipe(v.array(v.string()), v.description('Optimization flags')),
        pg_version: v.pipe(
          v.picklist(['18', '17', '16', '15', '14', '13', '12', '11', '10', '9', '8', '7']),
          v.description('An enumeration.'),
        ),
        query: v.pipe(v.string(), v.description('Query')),
        schema_metadata: v.optional(v.pipe(v.string(), v.description('Schema metadata'))),
      }),
    )
    .output(PGAccountQueryOptimizeResponseSchema),
  getProjectProjectServiceServiceNamePgAvailableExtensions: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/pg/available-extensions',
      tags: ['Service:_PostgreSQL'],
      summary:
        'List PostgreSQL extensions that can be loaded with CREATE EXTENSION in this service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(PGServiceAvailableExtensionsResponseSchema),
  getPgDatabaseMetadataQuery: oc
    .route({
      method: 'GET',
      path: '/pg/database-metadata-query',
      tags: ['Service:_PostgreSQL'],
      summary: 'Get the query used to retrieve schema metadata',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .output(PGServiceDatabaseMetadataQueryResponseSchema),
  postPgQueryMetadataValidate: oc
    .route({
      method: 'POST',
      path: '/pg/query/metadata-validate',
      tags: ['Service:_PostgreSQL'],
      summary: 'Validate schema metadata structure and statistics',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(PGServiceMetadataValidateRequestBodySchema)
    .output(PGServiceMetadataValidateResponseSchema),
  postProjectProjectServiceServiceNamePgQueryStats: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/pg/query/stats',
      tags: ['Service:_PostgreSQL'],
      summary: 'Fetch PostgreSQL service query statistics',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)), 100),
            v.description('Limit for number of results'),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
            v.description('Offset for retrieved results based on sort order'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'calls:desc'),
            v.description(
              'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc. Accepted sort columns are: blk_read_time, blk_write_time, calls, database_name, local_blks_dirtied, local_blks_hit, local_blks_read, local_blks_written, max_plan_time, max_time, mean_plan_time, mean_time, min_plan_time, min_time, query, queryid, rows, shared_blks_dirtied, shared_blks_hit, shared_blks_read, shared_blks_written, stddev_plan_time, stddev_time, temp_blks_read, temp_blks_written, total_plan_time, total_time, user_name, wal_bytes, wal_fpi, wal_records',
            ),
          ),
        ),
      }),
    )
    .output(PGServiceQueryStatisticsResponseSchema),
  postProjectProjectServiceServiceNameQueryStats: oc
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
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(PGServiceQueryStatisticsDeprecatedResponseSchema),
  postPgQueryValidate: oc
    .route({
      method: 'POST',
      path: '/pg/query/validate',
      tags: ['Service:_PostgreSQL'],
      summary: 'Validate SQL query syntax',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      successDescription: 'Response',
    })
    .input(PGServiceQueryValidateRequestBodySchema)
    .output(PGServiceQueryValidateResponseSchema),
  postProjectProjectServiceServiceNameConnectionPool: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/connection_pool',
      tags: ['Service:_PostgreSQL'],
      summary: 'Create a new connection pool for service',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        database: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(63)),
          v.description('Service database name'),
        ),
        pool_mode: v.optional(
          v.pipe(
            v.optional(v.picklist(['session', 'transaction', 'statement']), 'transaction'),
            v.description('PGBouncer pool mode'),
          ),
        ),
        pool_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(63)),
          v.description('Connection pool name'),
        ),
        pool_size: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 10),
            v.description("Size of PGBouncer's PostgreSQL side connection pool"),
          ),
        ),
        username: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Service username')),
        ),
      }),
    )
    .output(ServicePGBouncerCreateResponseSchema),
  putProjectProjectServiceServiceNameConnectionPoolPoolName: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/connection_pool/{pool_name}',
      tags: ['Service:_PostgreSQL'],
      summary: 'Update a connection pool',
      successDescription: 'Response',
    })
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
    .output(ServicePGBouncerUpdateResponseSchema),
  deleteProjectProjectServiceServiceNameConnectionPoolPoolName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/connection_pool/{pool_name}',
      tags: ['Service:_PostgreSQL'],
      summary: 'Delete a connection pool',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), pool_name: v.string() }))
    .output(ServicePGBouncerDeleteResponseSchema),
  getProjectProjectServiceServiceNameThanosStorageSummary: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/thanos/storage/summary',
      tags: ['Service:_Thanos'],
      summary: 'Get Thanos object storage summary',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceThanosStorageSummaryResponseSchema),
  getProjectProjectServiceTypes: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service_types',
      tags: ['Service'],
      summary: 'List service types for a project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ListProjectServiceTypesResponseSchema),
  getServiceTypes: oc
    .route({
      method: 'GET',
      path: '/service_types',
      tags: ['Service'],
      summary: 'List publicly available service types',
      successDescription: 'Response',
    })
    .output(ListPublicServiceTypesResponseSchema),
  getServiceVersions: oc
    .route({
      method: 'GET',
      path: '/service_versions',
      tags: ['Service'],
      summary: 'List service versions',
      successDescription: 'Response',
    })
    .input(
      v.object({
        visible_until: v.optional(
          v.optional(v.picklist(['end-of-availability', 'end-of-life']), 'end-of-availability'),
        ),
      }),
    )
    .output(ListServiceVersionsResponseSchema),
  getTenantsTenantOsAvailablePlugins: oc
    .route({
      method: 'GET',
      path: '/tenants/{tenant}/os-available-plugins',
      tags: ['Service'],
      summary: 'List OpenSearch plugins available for this tenant grouped by OpenSearch version',
      successDescription: 'Response',
    })
    .input(v.object({ tenant: v.string() }))
    .output(OsAvailablePluginsResponseSchema),
  getTenantsTenantPgAvailableExtensions: oc
    .route({
      method: 'GET',
      path: '/tenants/{tenant}/pg-available-extensions',
      tags: ['Service'],
      summary: 'List PostgreSQL extensions available for this tenant grouped by PG version',
      successDescription: 'Response',
    })
    .input(v.object({ tenant: v.string() }))
    .output(PgAvailableExtensionsResponseSchema),
  postProjectProjectServiceServiceNameLogs: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/logs',
      tags: ['Service'],
      summary: 'Get service log entries',
      successDescription: 'Response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
            v.description('How many log entries to receive at most'),
          ),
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
        sort_order: v.optional(
          v.pipe(
            v.optional(v.picklist(['desc', 'asc']), 'desc'),
            v.description('Sort order for log messages'),
          ),
        ),
      }),
    )
    .output(ProjectGetServiceLogsResponseSchema),
  getProjectProjectServiceServiceNameTags: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/tags',
      tags: ['Service'],
      summary: 'List all tags attached to the service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ProjectServiceTagsListResponseSchema),
  putProjectProjectServiceServiceNameTags: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/tags',
      tags: ['Service'],
      summary: 'Replace all project tags with a new set of tags, deleting old ones',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectServiceTagsReplaceResponseSchema),
  patchProjectProjectServiceServiceNameTags: oc
    .route({
      method: 'PATCH',
      path: '/project/{project}/service/{service_name}/tags',
      tags: ['Service'],
      summary:
        "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        tags: v.pipe(v.partial(v.object({})), v.description('Set of resource tags')),
      }),
    )
    .output(ProjectServiceTagsUpdateResponseSchema),
  getProjectProjectServiceServiceNameAlerts: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/alerts',
      tags: ['Service'],
      summary: 'List active alerts for service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceAlertsListResponseSchema),
  postProjectProjectServiceServiceNameBackupToAnotherRegionReport: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/backup_to_another_region/report',
      tags: ['Service'],
      summary: "Get service's backup to another region information",
      successDescription: 'Response',
    })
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
        period: v.optional(
          v.pipe(
            v.optional(v.picklist(['hour', 'day', 'week', 'month', 'year']), 'hour'),
            v.description('Metrics time period'),
          ),
        ),
      }),
    )
    .output(ServiceBackupToAnotherRegionReportResponseSchema),
  getProjectProjectServiceServiceNameBackups: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/backups',
      tags: ['Service'],
      summary: 'Get service backup information',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceBackupsGetResponseSchema),
  postProjectProjectServiceServiceNameQueryCancel: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/query/cancel',
      tags: ['Service'],
      summary: 'Cancel specified query from service',
      successDescription: 'Response',
    })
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
        terminate: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Request immediate termination instead of soft cancel'),
          ),
        ),
      }),
    )
    .output(ServiceCancelQueryResponseSchema),
  getProjectProjectService: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service',
      tags: ['Service'],
      summary: 'List services',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        include_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ServiceListResponseSchema),
  postProjectProjectService: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service',
      tags: ['Service'],
      summary: 'Create a service',
      successDescription: 'Response',
    })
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
        copy_tags: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If this is a forked service, copy tags from the source service. If request contains additional tags, the tags copied from source are updated with them.',
            ),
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
    .output(ServiceCreateResponseSchema),
  postProjectProjectServiceServiceNameRotateInternalSecrets: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/rotate-internal-secrets',
      tags: ['Service'],
      summary: 'Rotate DataHub internal authentication secrets',
      description:
        '<p>Generates fresh values for DATAHUB_SECRET (Play session signing key) and DATAHUB_SYSTEM_CLIENT_SECRET (system OAuth client secret), updates every DataHub app child accordingly, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every active browser session is invalidated -- all currently logged-in users will be signed out and must re-login after the coordinated restart. Inter-service calls may briefly return 401 errors while the rotation is in flight. DATAHUB_SYSTEM_CLIENT_ID is the fixed identifier &quot;__datahub_system&quot; and is intentionally left untouched.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDataHubRotateInternalSecretsResponseSchema),
  postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/rotate-secret-service-encryption-key',
      tags: ['Service'],
      summary: 'Rotate the DataHub secret-service encryption key',
      description:
        '<p>Generates a fresh SECRET_SERVICE_ENCRYPTION_KEY (the key GMS uses to encrypt ingestion source credentials and other sensitive values at rest), re-encrypts every stored secret from the old key to the new one, and then restarts GMS on the new key. Because the stored secrets are migrated in place, ingestion resumes on its own after the restart. USER-VISIBLE SIDE EFFECT: none for API tokens or browser sessions. Ingestion pauses only for the duration of the GMS restart and then continues.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema),
  postProjectProjectServiceServiceNameRotateTokenServiceSecrets: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/rotate-token-service-secrets',
      tags: ['Service'],
      summary: 'Rotate DataHub token-service secrets',
      description:
        '<p>Generates fresh values for DATAHUB_TOKEN_SERVICE_SIGNING_KEY (the key GMS uses to sign API access tokens) and DATAHUB_TOKEN_SERVICE_SALT (the salt behind the token revocation-check hash), updates every DataHub app child that carries them, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every previously issued API access token (personal access tokens, service tokens) is permanently invalidated. The tokens are stateless JWTs, so the old key and salt cannot be recovered and matching tokens cannot be reissued. Users and automations must create new API tokens through the UI or GraphQL API. Browser sessions (cookie-based) are unaffected.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDataHubRotateTokenServiceSecretsResponseSchema),
  getProjectProjectServiceServiceNameDb: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/db',
      tags: ['Service'],
      summary: 'List service databases',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        maxItems: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '250',
            ),
            v.metadata({ default: 250 }),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(ServiceDatabaseListResponseSchema),
  postProjectProjectServiceServiceNameDb: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/db',
      tags: ['Service'],
      summary: 'Create a new logical database for service',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        database: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Service database name'),
        ),
        lc_collate: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(128)), 'en_US.UTF-8'),
            v.description('Default string sort order (LC_COLLATE) for PostgreSQL database'),
          ),
        ),
        lc_ctype: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(128)), 'en_US.UTF-8'),
            v.description('Default character classification (LC_CTYPE) for PostgreSQL database'),
          ),
        ),
      }),
    )
    .output(ServiceDatabaseCreateResponseSchema),
  deleteProjectProjectServiceServiceNameDbDbname: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/db/{dbname}',
      tags: ['Service'],
      summary: 'Delete a logical database',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), dbname: v.string() }))
    .output(ServiceDatabaseDeleteResponseSchema),
  getProjectProjectServiceServiceName: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}',
      tags: ['Service'],
      summary: 'Get service information',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        include_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ServiceGetResponseSchema),
  putProjectProjectServiceServiceName: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}',
      tags: ['Service'],
      summary: 'Update service configuration',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        allow_unclean_poweroff: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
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
    .output(ServiceUpdateResponseSchema),
  deleteProjectProjectServiceServiceName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}',
      tags: ['Service'],
      summary: 'Terminate a service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceDeleteResponseSchema),
  postProjectProjectServiceServiceNameEnableWrites: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/enable-writes',
      tags: ['Service'],
      summary:
        'Temporarily enable writes for a service in read-only mode. Will only work if disk usage is lower than 99.0%',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceEnableWritesResponseSchema),
  getProjectProjectServiceServiceNameMigration: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/migration',
      tags: ['Service'],
      summary: 'Get migration status',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceGetMigrationStatusResponseSchema),
  putProjectProjectServiceServiceNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/maintenance/start',
      tags: ['Service'],
      summary: 'Start maintenance updates',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceMaintenanceStartResponseSchema),
  postProjectProjectServiceServiceNameMetrics: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/metrics',
      tags: ['Service'],
      summary: 'Fetch service metrics',
      successDescription: 'Response',
    })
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
        period: v.optional(
          v.pipe(
            v.optional(v.picklist(['hour', 'day', 'week', 'month', 'year']), 'hour'),
            v.description('Metrics time period'),
          ),
        ),
      }),
    )
    .output(ServiceMetricsFetchResponseSchema),
  getProjectProjectServiceServiceNamePrivatelinkAwsConnections: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/privatelink/aws/connections',
      tags: ['Service'],
      summary: 'List VPC Endpoint connections for an AWS Privatelink Endpoint Service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAWSConnectionListResponseSchema),
  getProjectProjectServiceServiceNamePrivatelinkAws: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/privatelink/aws',
      tags: ['Service'],
      summary: 'Get AWS Privatelink Endpoint Service information',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAWSGetResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkAws: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/aws',
      tags: ['Service'],
      summary: 'Create an AWS Privatelink Endpoint Service',
      successDescription: 'Response',
    })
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
    .output(ServicePrivatelinkAWSCreateResponseSchema),
  putProjectProjectServiceServiceNamePrivatelinkAws: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/privatelink/aws',
      tags: ['Service'],
      summary: 'Update an AWS Privatelink Endpoint Service',
      successDescription: 'Response',
    })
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
    .output(ServicePrivatelinkAWSUpdateResponseSchema),
  deleteProjectProjectServiceServiceNamePrivatelinkAws: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/privatelink/aws',
      tags: ['Service'],
      summary: 'Delete an AWS Privatelink Endpoint Service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAWSDeleteResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApprove: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/azure/connections/{privatelink_connection_id}/approve',
      tags: ['Service'],
      summary: 'Approve an Azure private endpoint connection pending user approval',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        privatelink_connection_id: v.string(),
      }),
    )
    .output(ServicePrivatelinkAzureConnectionApprovalResponseSchema),
  getProjectProjectServiceServiceNamePrivatelinkAzureConnections: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/privatelink/azure/connections',
      tags: ['Service'],
      summary: 'List private endpoint connections for an Azure Privatelink Service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureConnectionListResponseSchema),
  putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionId: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/privatelink/azure/connections/{privatelink_connection_id}',
      tags: ['Service'],
      summary: 'Update a private endpoint connection for an Azure Privatelink Service',
      successDescription: 'Response',
    })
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
    .output(ServicePrivatelinkAzureConnectionUpdateResponseSchema),
  getProjectProjectServiceServiceNamePrivatelinkAzure: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/privatelink/azure',
      tags: ['Service'],
      summary: 'Get Azure Privatelink Service information',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureGetResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkAzure: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/azure',
      tags: ['Service'],
      summary: 'Create an Azure Privatelink Service',
      successDescription: 'Response',
    })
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
    .output(ServicePrivatelinkAzureCreateResponseSchema),
  putProjectProjectServiceServiceNamePrivatelinkAzure: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/privatelink/azure',
      tags: ['Service'],
      summary: 'Update an Azure Privatelink Service',
      successDescription: 'Response',
    })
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
    .output(ServicePrivatelinkAzureUpdateResponseSchema),
  deleteProjectProjectServiceServiceNamePrivatelinkAzure: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/privatelink/azure',
      tags: ['Service'],
      summary: 'Delete an Azure Privatelink Service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureDeleteResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkAzureRefresh: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/azure/refresh',
      tags: ['Service'],
      summary: 'Refresh the list of Azure private endpoint connections',
      description:
        '<p>Updates the connection list with the private endpoints currently connected to the Private Link service. Call this after creating a private endpoint, then list the connections to get its connection ID. The update runs in the background, so a new connection may take a moment to appear in the list.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkAzureRefreshResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApprove: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/google/connections/{privatelink_connection_id}/approve',
      tags: ['Service'],
      summary: 'Approve a new Google Private Service Connect connection',
      successDescription: 'Response',
    })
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
    .output(ServicePrivatelinkGoogleConnectionCreateResponseSchema),
  getProjectProjectServiceServiceNamePrivatelinkGoogleConnections: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/privatelink/google/connections',
      tags: ['Service'],
      summary: 'List Google Private Service Connect connections for a service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleConnectionListResponseSchema),
  getProjectProjectServiceServiceNamePrivatelinkGoogle: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/privatelink/google',
      tags: ['Service'],
      summary: 'Return status of Google Private Service Connect endpoint',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleGetResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkGoogle: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/google',
      tags: ['Service'],
      summary: 'Create a Google Private Service Connect endpoint for a service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleCreateResponseSchema),
  deleteProjectProjectServiceServiceNamePrivatelinkGoogle: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/privatelink/google',
      tags: ['Service'],
      summary: 'Delete a Google Private Service Connect endpoint for a service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleDeleteResponseSchema),
  postProjectProjectServiceServiceNamePrivatelinkGoogleRefresh: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/privatelink/google/refresh',
      tags: ['Service'],
      summary: 'Initiate fetch from cloud & update to aiven DB of connections to this privatelink',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServicePrivatelinkGoogleRefreshResponseSchema),
  postProjectProjectServiceServiceNameQueryActivity: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/query/activity',
      tags: ['Service'],
      summary: 'Fetch current queries for the service',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)), 100),
            v.description('Limit for number of results'),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
            v.description('Offset for retrieved results based on sort order'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(256)), 'client_id:desc'),
            v.description(
              'Sort order can be either asc or desc and multiple comma separated columns with their own order can be specified: :asc,:desc.',
            ),
          ),
        ),
      }),
    )
    .output(ServiceQueryActivityResponseSchema),
  putProjectProjectServiceServiceNameQueryStatsReset: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/query/stats/reset',
      tags: ['Service'],
      summary: "Reset service's query statistics",
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceQueryStatisticsResetResponseSchema),
  patchProjectProjectServiceServiceNameServiceType: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        service_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Service type code'),
        ),
      }),
    )
    .output(ServiceServiceTypeUpdateResponseSchema),
  postProjectProjectServiceServiceNameTask: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/task',
      tags: ['Service'],
      summary: 'Create a new task for service',
      successDescription: 'Response',
    })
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
    .output(ServiceTaskCreateResponseSchema),
  getProjectProjectServiceServiceNameTaskTaskId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/task/{task_id}',
      tags: ['Service'],
      summary: 'Get task result',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string(), task_id: v.string() }))
    .output(ServiceTaskGetResponseSchema),
  postProjectProjectServiceServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/project/{project}/service/{service_name}/user',
      tags: ['Service'],
      summary: 'Create a new (sub) user for service',
      successDescription: 'Response',
    })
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
    .output(ServiceUserCreateResponseSchema),
  getProjectProjectServiceServiceNameUserServiceUsername: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/user/{service_username}',
      tags: ['Service'],
      summary: 'Get details for a single user',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        service_name: v.string(),
        service_username: v.string(),
        include_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ServiceUserGetResponseSchema),
  putProjectProjectServiceServiceNameUserServiceUsername: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/user/{service_username}',
      tags: ['Service'],
      summary: 'Modify service user credentials',
      successDescription: 'Response',
    })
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
    .output(ServiceUserCredentialsModifyResponseSchema),
  deleteProjectProjectServiceServiceNameUserServiceUsername: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/service/{service_name}/user/{service_username}',
      tags: ['Service'],
      summary: 'Delete a service user',
      successDescription: 'Response',
    })
    .input(
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    )
    .output(ServiceUserDeleteResponseSchema),
  putProjectProjectServiceServiceNameUserServiceUsernameCredentialsReset: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/service/{service_name}/user/{service_username}/credentials/reset',
      tags: ['Service'],
      summary: 'Reset service user credentials',
      successDescription: 'Response',
    })
    .input(
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    )
    .output(ServiceUserCredentialsResetResponseSchema),
  postProjectProjectIntegration: oc
    .route({
      method: 'POST',
      path: '/project/{project}/integration',
      tags: ['Service_Integrations'],
      summary: 'Create a new service integration',
      successDescription: 'Response',
    })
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
    .output(ServiceIntegrationCreateResponseSchema),
  getProjectProjectIntegrationIntegrationId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/integration/{integration_id}',
      tags: ['Service_Integrations'],
      summary: 'Get service integration',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), integration_id: v.string() }))
    .output(ServiceIntegrationGetResponseSchema),
  putProjectProjectIntegrationIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/integration/{integration_id}',
      tags: ['Service_Integrations'],
      summary: 'Update a service integration',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        integration_id: v.string(),
        user_config: v.pipe(v.partial(v.object({})), v.description('Service integration settings')),
      }),
    )
    .output(ServiceIntegrationUpdateResponseSchema),
  deleteProjectProjectIntegrationIntegrationId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/integration/{integration_id}',
      tags: ['Service_Integrations'],
      summary: 'Delete a service integration',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), integration_id: v.string() }))
    .output(ServiceIntegrationDeleteResponseSchema),
  getProjectProjectIntegrationEndpoint: oc
    .route({
      method: 'GET',
      path: '/project/{project}/integration_endpoint',
      tags: ['Service_Integrations'],
      summary: 'List available integration endpoints for project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ServiceIntegrationEndpointListResponseSchema),
  postProjectProjectIntegrationEndpoint: oc
    .route({
      method: 'POST',
      path: '/project/{project}/integration_endpoint',
      tags: ['Service_Integrations'],
      summary: 'Create a new service integration endpoint',
      successDescription: 'Response',
    })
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
    .output(ServiceIntegrationEndpointCreateResponseSchema),
  getProjectProjectIntegrationEndpointIntegrationEndpointId: oc
    .route({
      method: 'GET',
      path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
      tags: ['Service_Integrations'],
      summary: 'Get service integration endpoint',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        integration_endpoint_id: v.string(),
        include_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ServiceIntegrationEndpointGetResponseSchema),
  putProjectProjectIntegrationEndpointIntegrationEndpointId: oc
    .route({
      method: 'PUT',
      path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
      tags: ['Service_Integrations'],
      summary: 'Update service integration endpoint',
      successDescription: 'Response',
    })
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
    .output(ServiceIntegrationEndpointUpdateResponseSchema),
  deleteProjectProjectIntegrationEndpointIntegrationEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/integration_endpoint/{integration_endpoint_id}',
      tags: ['Service_Integrations'],
      summary: 'Delete a service integration endpoint',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), integration_endpoint_id: v.string() }))
    .output(ServiceIntegrationEndpointDeleteResponseSchema),
  getProjectProjectIntegrationEndpointTypes: oc
    .route({
      method: 'GET',
      path: '/project/{project}/integration_endpoint_types',
      tags: ['Service_Integrations'],
      summary: 'List available service integration endpoint types',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ServiceIntegrationEndpointTypesResponseSchema),
  getProjectProjectServiceServiceNameIntegration: oc
    .route({
      method: 'GET',
      path: '/project/{project}/service/{service_name}/integration',
      tags: ['Service_Integrations'],
      summary: 'List available integrations for a service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), service_name: v.string() }))
    .output(ServiceIntegrationListResponseSchema),
  getProjectProjectIntegrationTypes: oc
    .route({
      method: 'GET',
      path: '/project/{project}/integration_types',
      tags: ['Service_Integrations'],
      summary: 'List available service integration types',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ServiceIntegrationTypesResponseSchema),
  postProjectProjectStaticIpsStaticIpAddressIdAssociation: oc
    .route({
      method: 'POST',
      path: '/project/{project}/static-ips/{static_ip_address_id}/association',
      tags: ['StaticIP'],
      summary: 'Associate a static IP address with a service',
      successDescription: 'Response',
    })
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
    .output(ProjectStaticIPAssociateResponseSchema),
  deleteProjectProjectStaticIpsStaticIpAddressIdAssociation: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/static-ips/{static_ip_address_id}/association',
      tags: ['StaticIP'],
      summary: 'Dissociate a static IP address from a service',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), static_ip_address_id: v.string() }))
    .output(ProjectStaticIPDissociateResponseSchema),
  getProjectProjectStaticIpAvailability: oc
    .route({
      method: 'GET',
      path: '/project/{project}/static-ip-availability',
      tags: ['StaticIP'],
      summary: 'List static IP address cloud availability and prices for a project',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(ProjectStaticIPAvailabilityListResponseSchema),
  deleteProjectProjectStaticIpsStaticIpAddressId: oc
    .route({
      method: 'DELETE',
      path: '/project/{project}/static-ips/{static_ip_address_id}',
      tags: ['StaticIP'],
      summary: 'Delete a static IP address',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string(), static_ip_address_id: v.string() }))
    .output(StaticIPDeleteResponseSchema),
  patchProjectProjectStaticIpsStaticIpAddressId: oc
    .route({
      method: 'PATCH',
      path: '/project/{project}/static-ips/{static_ip_address_id}',
      tags: ['StaticIP'],
      summary: 'Update a static IP address configuration',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        static_ip_address_id: v.string(),
        termination_protection: v.optional(
          v.pipe(v.boolean(), v.description('Static IP address is protected against deletion')),
        ),
      }),
    )
    .output(ProjectStaticIPPatchResponseSchema),
  getProjectProjectStaticIps: oc
    .route({
      method: 'GET',
      path: '/project/{project}/static-ips',
      tags: ['StaticIP'],
      summary: 'List static IP addresses',
      successDescription: 'Response',
    })
    .input(v.object({ project: v.string() }))
    .output(StaticIPListResponseSchema),
  postProjectProjectStaticIps: oc
    .route({
      method: 'POST',
      path: '/project/{project}/static-ips',
      tags: ['StaticIP'],
      summary: 'Create static IP address',
      successDescription: 'Response',
    })
    .input(
      v.object({
        project: v.string(),
        cloud_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Target cloud')),
        termination_protection: v.optional(
          v.pipe(v.boolean(), v.description('Static IP address is protected against deletion')),
        ),
      }),
    )
    .output(StaticIPCreateResponseSchema),
  getOrganizationOrganizationIdUpgradePipelineSteps: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/upgrade-pipeline/steps',
      tags: ['Upgrade_pipeline'],
      summary: 'List upgrade steps',
      description: '<p>List upgrade steps in the organization.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
        ),
        source_project_name: v.optional(v.pipe(v.string(), v.maxCodePoints(63))),
        source_service_name: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
        destination_project_name: v.optional(v.pipe(v.string(), v.maxCodePoints(63))),
        destination_service_name: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
      }),
    )
    .output(UpgradePipelineStepListResponseSchema),
  postOrganizationOrganizationIdUpgradePipelineSteps: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/upgrade-pipeline/steps',
      tags: ['Upgrade_pipeline'],
      summary: 'Create an upgrade step',
      description:
        '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization). Initial validation is seeded based on the destination service type pinned release.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        auto_validation_delay_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Days before automatic validation (defaults to 7)'),
          ),
        ),
        destination_project_name: v.pipe(v.string(), v.description('Destination project name')),
        destination_service_name: v.pipe(v.string(), v.description('Destination service name')),
        source_project_name: v.pipe(v.string(), v.description('Source project name')),
        source_service_name: v.pipe(v.string(), v.description('Source service name')),
      }),
    )
    .output(UpgradePipelineStepCreateResponseSchema),
  getOrganizationOrganizationIdUpgradePipelineStepsStepId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/upgrade-pipeline/steps/{step_id}',
      tags: ['Upgrade_pipeline'],
      summary: 'Get details of a specific upgrade step',
      description: '<p>Customer must have access to both source and destination projects.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }))
    .output(UpgradePipelineStepGetResponseSchema),
  deleteOrganizationOrganizationIdUpgradePipelineStepsStepId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/upgrade-pipeline/steps/{step_id}',
      tags: ['Upgrade_pipeline'],
      summary: 'Delete an upgrade step',
      description:
        '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization).</p>',
      successStatus: 204,
      successDescription: 'Delete an upgrade step',
    })
    .input(
      v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }),
    ),
  patchOrganizationOrganizationIdUpgradePipelineStepsStepId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/upgrade-pipeline/steps/{step_id}',
      tags: ['Upgrade_pipeline'],
      summary: 'Update an upgrade step',
      description:
        '<p>Customer must have write access to both source and destination projects (read-only is not enough). Both services must belong to the organization in the URL (and thus the same organization). The new auto validation delay in days must be greater than zero.</p>',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        step_id: v.pipe(v.string(), v.codePoints(36)),
        auto_validation_delay_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Days before automatic validation'),
          ),
        ),
      }),
    )
    .output(UpgradePipelineStepUpdateResponseSchema),
  postProjectProjectServiceServiceNameUpgradeValidation: oc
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
      v.object({
        project: v.string(),
        service_name: v.string(),
        comment: v.optional(v.pipe(v.string(), v.description('Validation comment'))),
      }),
    ),
  getAccessToken: oc
    .route({
      method: 'GET',
      path: '/access_token',
      tags: ['Users'],
      summary: 'List all valid access tokens',
      successDescription: 'Response',
    })
    .output(AccessTokenListResponseSchema),
  postAccessToken: oc
    .route({
      method: 'POST',
      path: '/access_token',
      tags: ['Users'],
      summary: 'Create new access token',
      successDescription: 'Response',
    })
    .input(AccessTokenCreateRequestBodySchema)
    .output(AccessTokenCreateResponseSchema),
  putAccessTokenTokenPrefix: oc
    .route({
      method: 'PUT',
      path: '/access_token/{token_prefix}',
      tags: ['Users'],
      summary: 'Update an existing access token',
      successDescription: 'Response',
    })
    .input(
      v.object({
        token_prefix: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Name / description of an access token'),
        ),
      }),
    )
    .output(AccessTokenUpdateResponseSchema),
  deleteAccessTokenTokenPrefix: oc
    .route({
      method: 'DELETE',
      path: '/access_token/{token_prefix}',
      tags: ['Users'],
      summary: 'Revoke an access token',
      successDescription: 'Response',
    })
    .input(v.object({ token_prefix: v.string() }))
    .output(AccessTokenRevokeResponseSchema),
  postMePasswordStrength: oc
    .route({
      method: 'POST',
      path: '/me/password_strength',
      tags: ['Users'],
      summary: 'Check password strength for an existing user',
      successDescription: 'Response',
    })
    .input(CheckPasswordStrengthExistingUserRequestBodySchema)
    .output(CheckPasswordStrengthExistingUserResponseSchema),
  postUserPasswordStrength: oc
    .route({
      method: 'POST',
      path: '/user/password_strength',
      tags: ['Users'],
      summary: 'Check password strength for a new user',
      successDescription: 'Response',
    })
    .input(CheckPasswordStrengthNewUserRequestBodySchema)
    .output(CheckPasswordStrengthNewUserResponseSchema),
  getOrganizationOrganizationIdUserMemberUserIdUserGroups: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user/{member_user_id}/user-groups',
      tags: ['Users'],
      summary: "List user groups of the organization's member",
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationMemberGroupsListResponseSchema),
  getOrganizationOrganizationIdUserMemberUserIdPermissions: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user/{member_user_id}/permissions',
      tags: ['Users'],
      summary: "List resources permissions of the organization's member",
      description:
        '<p>Returns a comprehensive list of resources within an organization, including units, projects, and the organization itself, along with the specific permissions assigned to the user for each resource.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationMemberPermissionsListResponseSchema),
  getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethods: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user/{member_user_id}/authentication_methods',
      tags: ['Users'],
      summary: 'List authentication methods for a user in the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationUserAuthenticationMethodsListResponseSchema),
  getOrganizationOrganizationIdUserMemberUserId: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user/{member_user_id}',
      tags: ['Users'],
      summary: 'Get details on a user of the organization',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationUserGetResponseSchema),
  deleteOrganizationOrganizationIdUserMemberUserId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/user/{member_user_id}',
      tags: ['Users'],
      summary: 'Remove a user from the organization',
      successStatus: 204,
      successDescription: 'Remove a user from the organization',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() })),
  patchOrganizationOrganizationIdUserMemberUserId: oc
    .route({
      method: 'PATCH',
      path: '/organization/{organization_id}/user/{member_user_id}',
      tags: ['Users'],
      summary: 'Update details on a user of the organization',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        member_user_id: v.string(),
        city: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(512)), v.description('City'))),
        country: v.optional(v.pipe(v.string(), v.description('Country'))),
        department: v.optional(v.pipe(v.string(), v.description('Department'))),
        is_super_admin: v.optional(
          v.pipe(v.boolean(), v.description('Alters super admin state of the organization user')),
        ),
        job_title: v.optional(v.pipe(v.string(), v.description('Job Title'))),
        real_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Real Name')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['active', 'deactivated', 'deleted']),
            v.description('An enumeration.'),
          ),
        ),
      }),
    )
    .output(OrganizationUserUpdateResponseSchema),
  getOrganizationOrganizationIdUser: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user',
      tags: ['Users'],
      summary: 'List users of the organization',
      successDescription: 'Response',
    })
    .input(
      v.object({
        organization_id: v.string(),
        include_application_users: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OrganizationUserListResponseSchema),
  postOrganizationOrganizationIdUserMemberUserIdResetPassword: oc
    .route({
      method: 'POST',
      path: '/organization/{organization_id}/user/{member_user_id}/reset_password',
      tags: ['Users'],
      summary: 'Reset the password of a managed user in the organization',
      successStatus: 204,
      successDescription: 'Reset the password of a managed user in the organization',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() })),
  deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefix: oc
    .route({
      method: 'DELETE',
      path: '/organization/{organization_id}/user/{member_user_id}/access-token/{token_prefix}',
      tags: ['Users'],
      summary: 'Revoke the token of a managed user in the organization',
      successStatus: 204,
      successDescription: 'Revoke the token of a managed user in the organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        member_user_id: v.string(),
        token_prefix: v.string(),
      }),
    ),
  getOrganizationOrganizationIdUserMemberUserIdAccessTokens: oc
    .route({
      method: 'GET',
      path: '/organization/{organization_id}/user/{member_user_id}/access-tokens',
      tags: ['Users'],
      summary: "List tokens from an organization's member",
      description:
        '<p>Returns tokens generated using general authentication methods or authentication methods linked to the organization.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationUserTokensListResponseSchema),
  putMe2fa: oc
    .route({
      method: 'PUT',
      path: '/me/2fa',
      tags: ['Users'],
      summary: 'Configure two-factor authentication',
      successDescription: 'Response',
    })
    .input(TwoFactorAuthConfigureRequestBodySchema)
    .output(TwoFactorAuthConfigureResponseSchema),
  putMe2faOtp: oc
    .route({
      method: 'PUT',
      path: '/me/2fa/otp',
      tags: ['Users'],
      summary: 'Complete one-time password configuration',
      successDescription: 'Response',
    })
    .input(TwoFactorAuthConfigureOTPRequestBodySchema)
    .output(TwoFactorAuthConfigureOTPResponseSchema),
  deleteUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{user_id}',
      tags: ['Users'],
      summary: 'Delete user account',
      successStatus: 204,
      successDescription: 'Delete user account',
    })
    .input(v.object({ user_id: v.string() })),
  postMeAccountInvitesAccept: oc
    .route({
      method: 'POST',
      path: '/me/account/invites/accept',
      tags: ['Users'],
      summary: 'Accept all invites for a single account',
      description:
        '<p>The API endpoint /v1/me/account/invites/accept is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-19.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .output(UserAccountInvitesAcceptResponseSchema),
  getMeAccountInvites: oc
    .route({
      method: 'GET',
      path: '/me/account/invites',
      tags: ['Users'],
      summary: 'List pending account invites',
      description:
        '<p>The API endpoint /v1/me/account/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-19.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .output(UserAccountInvitesListResponseSchema),
  postMeAccountInvitesReject: oc
    .route({
      method: 'POST',
      path: '/me/account/invites/reject',
      tags: ['Users'],
      summary: 'Reject invite to a team',
      description:
        '<p>The API endpoint /v1/me/account/invites/reject is deprecated and will be removed on 2026-04-21.</p>',
      deprecated: true,
      successDescription: 'Response',
    })
    .output(UserAccountInvitesRejectResponseSchema),
  postUserauth: oc
    .route({
      method: 'POST',
      path: '/userauth',
      tags: ['Users'],
      summary: 'Authenticate user',
      description: '<p>Authenticate user and return token for following authorizations</p>',
      successDescription: 'Response',
    })
    .input(UserAuthRequestBodySchema)
    .output(UserAuthResponseSchema),
  postUserauthLoginOptions: oc
    .route({
      method: 'POST',
      path: '/userauth/login_options',
      tags: ['Users'],
      summary: 'Get available login options',
      description: '<p>Get available user login options</p>',
      successDescription: 'Response',
    })
    .input(UserAuthLoginOptionsRequestBodySchema)
    .output(UserAuthLoginOptionsResponseSchema),
  deleteMeAuthenticationMethodsUserAuthenticationMethodId: oc
    .route({
      method: 'DELETE',
      path: '/me/authentication_methods/{user_authentication_method_id}',
      tags: ['Users'],
      summary: 'Delete linked authentication method, and revoke all associated access tokens',
      successDescription: 'Response',
    })
    .input(v.object({ user_authentication_method_id: v.string() }))
    .output(UserAuthenticationMethodDeleteResponseSchema),
  getMeAuthenticationMethods: oc
    .route({
      method: 'GET',
      path: '/me/authentication_methods',
      tags: ['Users'],
      summary: 'List linked authentication methods',
      successDescription: 'Response',
    })
    .output(UserAuthenticationMethodsListResponseSchema),
  postMeExpireTokens: oc
    .route({
      method: 'POST',
      path: '/me/expire_tokens',
      tags: ['Users'],
      summary: 'Expire all authorization tokens',
      successDescription: 'Response',
    })
    .output(UserExpireTokensResponseSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Users'],
      summary: "Get information for the current session's user",
      successDescription: 'Response',
    })
    .output(UserInfoResponseSchema),
  patchMe: oc
    .route({
      method: 'PATCH',
      path: '/me',
      tags: ['Users'],
      summary: 'Edit profile',
      description:
        "<p>Updates details for the user. Returns user's updated information upon success.</p>",
      successDescription: 'Response',
    })
    .input(UserUpdateRequestBodySchema)
    .output(UserUpdateResponseSchema),
  postMeLogout: oc
    .route({
      method: 'POST',
      path: '/me/logout',
      tags: ['Users'],
      summary: 'Logout user, removing current authentication token',
      successDescription: 'Response',
    })
    .output(UserLogoutResponseSchema),
  putMePassword: oc
    .route({
      method: 'PUT',
      path: '/me/password',
      tags: ['Users'],
      summary: 'Change user password',
      description:
        '<p>Sets a new password for the user. Immediately expires all existing authentication tokens.</p>',
      successDescription: 'Response',
    })
    .input(UserPasswordChangeRequestBodySchema)
    .output(UserPasswordChangeResponseSchema),
  postUserPasswordResetVerificationCode: oc
    .route({
      method: 'POST',
      path: '/user/password_reset/{verification_code}',
      tags: ['Users'],
      summary: 'Confirm user password reset',
      successDescription: 'Response',
    })
    .input(
      v.object({
        verification_code: v.string(),
        new_password: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('New password'),
        ),
      }),
    )
    .output(UserPasswordResetResponseSchema),
  postUserPasswordResetRequest: oc
    .route({
      method: 'POST',
      path: '/user/password_reset_request',
      tags: ['Users'],
      summary: 'Request user password reset',
      description: "<p>Request a password reset code to be sent to the user's email address.</p>",
      successDescription: 'Response',
    })
    .input(UserPasswordResetRequestRequestBodySchema)
    .output(UserPasswordResetRequestResponseSchema),
  postUserVerifyEmailVerificationCode: oc
    .route({
      method: 'POST',
      path: '/user/verify_email/{verification_code}',
      tags: ['Users'],
      summary: 'Confirm user email address',
      description:
        '<p>Confirm user email address after user has received the confirm code via email.</p>',
      successDescription: 'Response',
    })
    .input(v.object({ verification_code: v.string() }))
    .output(UserVerifyEmailResponseSchema),
  getUserCreditCodeCreditCode: oc
    .route({
      method: 'GET',
      path: '/user/credit_code/{credit_code}',
      tags: ['Users'],
      summary: 'Validate campaign credit code',
      successDescription: 'Response',
    })
    .input(v.object({ credit_code: v.string() }))
    .output(ValidateCreditCodeResponseSchema),
  getMeReferralValidationReferralCode: oc
    .route({
      method: 'GET',
      path: '/me/referral/validation/{referral_code}',
      tags: ['Users'],
      summary: 'Validate referral_code code',
      successDescription: 'Response',
    })
    .input(v.object({ referral_code: v.string() }))
    .output(ValidateReferralCodeResponseSchema),
}
