import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AWSCustomDNSEnabledViewSchema,
  AWSKMSConfigurationSchema,
  AccountDetailsSchema,
  ActivityFeedLinkResponseSchema,
  AdaptiveSettingsOverridesSchema,
  AdaptiveSettingsResponseSchema,
  AddUserToTeamSchema,
  AdvancedDiskBackupSnapshotSchedulePolicySchema,
  AiModelApiKeyResponseSchema,
  AiModelRateLimitResponseSchema,
  AlertViewForNdsGroupSchema,
  ApiAtlasCheckpointViewSchema,
  ApiAtlasClusterAdvancedConfigurationViewSchema,
  ApiAtlasCollectionRestoreCollectionStateResponseSchema,
  ApiAtlasCollectionRestoreJobResponseSchema,
  ApiAtlasNonCompliantResourceViewSchema,
  ApiAtlasPolicyCreateViewSchema,
  ApiAtlasResourcePolicyViewSchema,
  ApiAtlasRestoreCollectionNamespaceViewSchema,
  ApiAtlasRestoreDatabaseNamespaceViewSchema,
  ApiAtlasSnapshotScheduleViewSchema,
  ApiBSONTimestampViewSchema,
  ApiHostViewAtlasSchema,
  ApiKeyUserDetailsSchema,
  ApiMeasurementsGeneralViewAtlasSchema,
  ApiPrivateDownloadDeliveryUrlSchema,
  ApiSearchAutoScalingViewSchema,
  ApiSearchDeploymentRequestSpecViewSchema,
  ApiSearchDeploymentResponseViewSchema,
  ApiSearchDeploymentSpecViewSchema,
  ApiStandbyLinkFailoverReadinessResponseSchema,
  ApiStandbyLinkFailoverResponseSchema,
  ApiStandbyLinkResponseSchema,
  AtlasClusterOutageSimulationOutageFilterSchema,
  AtlasOrganizationSchema,
  AuditLogSchema,
  AuthFederationRoleMappingSchema,
  AutoEmbeddingInferenceScopeResponseSchema,
  AutoEmbeddingInferenceScopeUpdateRequestConfiguredSchema,
  AutoExportPolicyViewSchema,
  AzureKeyVaultSchema,
  BackupComplianceOnDemandPolicyItemSchema,
  BackupComplianceScheduledPolicyItemSchema,
  BackupLabelSchema,
  BackupOnlineArchiveSchema,
  BackupRestoreJobDeliverySchema,
  BackupRestoreJobSchema,
  BackupSnapshotPartSchema,
  BackupSnapshotSchema,
  BaseNetworkPeeringConnectionSettingsSchema,
  BaseStreamsRegionSchema,
  BiConnectorSchema,
  BillingInvoiceSchema,
  CloudAccessRoleAssignmentSchema,
  CloudAppUserSchema,
  CloudDatabaseUserSchema,
  CloudProviderAccessRoleSchema,
  CloudProviderAccessRolesSchema,
  CloudProviderContainerSchema,
  CloudSearchMetricsSchema,
  ClusterAutoScalingSettingsSchema,
  ClusterConfigurationValidationResultSchema,
  ClusterConnectionStringsSchema,
  ClusterDescription20240805Schema,
  ClusterDescriptionAutoScalingModeConfigurationSchema,
  ClusterDescriptionProcessArgs20240805Schema,
  ClusterDescriptionProcessArgsSchema,
  ClusterOutageSimulationSchema,
  ClusterProviderSettingsSchema,
  ClusterSearchIndexSchema,
  ClusterServerlessBackupOptionsSchema,
  ClusterShardMeasurementsResponseSchema,
  ClusterStatusSchema,
  CollStatsLatencyNamespaceMetricsSchema,
  CollStatsRankedNamespacesViewSchema,
  CollationSchema,
  ComponentLabelSchema,
  ConnectedOrgConfigRoleAssignmentSchema,
  ConnectedOrgConfigSchema,
  ControlPlaneIPAddressesSchema,
  CostExplorerFilterResponseViewSchema,
  CostExplorerQueryResultSchema,
  CreateAtlasOrganizationApiKeySchema,
  CreateDataProcessRegionViewSchema,
  CreateEphemeralClusterRequestSchema,
  CreateOrganizationResponseSchema,
  CriteriaViewSchema,
  CustomSessionTimeoutsSchema,
  DBUserTLSX509SettingsSchema,
  DataExpirationRuleViewSchema,
  DataFederationLimitSchema,
  DataFederationTenantQueryLimitSchema,
  DataLakeCloudProviderConfigSchema,
  DataLakeDataProcessRegionSchema,
  DataLakeStorageSchema,
  DataLakeTenantSchema,
  DataProcessRegionViewSchema,
  DataProtectionSettingsSchema,
  DatabaseInheritedRoleSchema,
  DatabasePrivilegeActionSchema,
  DatabaseUserRoleSchema,
  DefaultGroupLimitResponseSchema,
  DeleteCopiedBackupsSchema,
  DestinationSchema,
  DiskBackupCollectionResponseSchema,
  DiskBackupCopySettingSchema,
  DiskBackupDatabaseResponseSchema,
  DiskBackupExportJobSchema,
  DiskBackupReplicaSetSchema,
  DiskBackupRestoreMemberSchema,
  DiskBackupShardedClusterSnapshotSchema,
  DiskBackupSnapshotAWSExportBucketRequestSchema,
  DiskBackupSnapshotAWSExportBucketResponseSchema,
  DiskBackupSnapshotRestoreJobSchema,
  DiskBackupSnapshotScheduleSchema,
  DiskBackupSnapshotSchema,
  DocumentSchema,
  EARPrivateEndpointSchema,
  EmployeeAccessGrantViewSchema,
  EncryptionAtRestSchema,
  EndpointServiceSchema,
  EnvelopedDropIndexSuggestionsResponseSchema,
  EnvelopedPerformanceAdvisorResponseSchema,
  EnvelopedSchemaAdvisorResponseSchema,
  EphemeralClusterCreatedSchema,
  EphemeralClusterStatusResponseSchema,
  EventTypeForNdsGroupSchema,
  EventTypeForOrgSchema,
  EventViewForNdsGroupSchema,
  EventViewForOrgSchema,
  ExtraRetentionSettingSchema,
  FederatedUserSchema,
  FederationOidcIdentityProviderSchema,
  FederationSamlIdentityProviderSchema,
  FlexBackupRestoreJob20241113Schema,
  FlexBackupSnapshot20241113Schema,
  FlexClusterDescription20241113Schema,
  FlexProviderSettingsCreate20241113Schema,
  GeoShardingSchema,
  GoogleCloudKMSSchema,
  GroupAlertsConfigSchema,
  GroupIPAddressesSchema,
  GroupInvitationSchema,
  GroupMaintenanceWindowSchema,
  GroupMcpConfigResponseSchema,
  GroupPaginatedEventViewSchema,
  GroupSchema,
  GroupServiceAccountSchema,
  GroupSettingsSchema,
  GroupUserResponseSchema,
  HeaderSchema,
  IndexOptionsSchema,
  InvoiceReportResponseSchema,
  LDAPSecuritySettingsSchema,
  LDAPVerifyConnectivityJobRequestSchema,
  LegacyAtlasClusterSchema,
  LegacyReplicationSpecSchema,
  LinkSchema,
  LiveImportAvailableProjectSchema,
  LiveImportValidationSchema,
  LiveMigrationResponseSchema,
  LogIntegrationResponseSchema,
  MatcherFieldViewSchema,
  MeasurementDiskPartitionSchema,
  MeasurementsCollStatsLatencyClusterSchema,
  MeasurementsCollStatsLatencyHostSchema,
  MeasurementsIndexesSchema,
  MeasurementsNonIndexSchema,
  MesurementsDatabaseSchema,
  MetricIntegrationResponseSchema,
  MongoDBAccessLogsListSchema,
  MongosRegionPlacementSchema,
  MongosTopologyResponseSchema,
  NamespacesSchema,
  NetworkPermissionEntrySchema,
  NetworkPermissionEntryStatusSchema,
  OAuthConfigRequestSchema,
  ObjectStoragePrivateEndpointResponseSchema,
  OnlineArchiveScheduleSchema,
  OperationResponseSchema,
  OrgAssociatedInvoiceResponseSchema,
  OrgDelegationSettingsResponseSchema,
  OrgFederationSettingsSchema,
  OrgLogIntegrationResponseSchema,
  OrgMcpConfigResponseSchema,
  OrgPaginatedEventViewSchema,
  OrgServiceAccountRequestSchema,
  OrgServiceAccountSchema,
  OrgUserResponseSchema,
  OrgUserRolesRequestSchema,
  OrganizationInvitationGroupRoleAssignmentsRequestSchema,
  OrganizationInvitationSchema,
  OrganizationMaintenanceSettingsResponseSchema,
  OrganizationSettingsSchema,
  OverloadProtectionSimulationResponseSchema,
  PaginatedAlertConfigViewSchema,
  PaginatedAlertViewSchema,
  PaginatedApiApiUserViewSchema,
  PaginatedApiAppUserViewSchema,
  PaginatedApiAtlasCheckpointViewSchema,
  PaginatedApiAtlasCollectionRestoreCollectionStateViewSchema,
  PaginatedApiAtlasCollectionRestoreJobViewSchema,
  PaginatedApiAtlasDatabaseUserViewSchema,
  PaginatedApiAtlasDiskBackupCollectionViewSchema,
  PaginatedApiAtlasDiskBackupDatabaseViewSchema,
  PaginatedApiAtlasDiskBackupExportJobViewSchema,
  PaginatedApiAtlasEARPrivateEndpointViewSchema,
  PaginatedApiAtlasFlexBackupRestoreJob20241113ViewSchema,
  PaginatedApiAtlasFlexBackupSnapshot20241113ViewSchema,
  PaginatedApiAtlasObjectStoragePrivateEndpointResponseViewSchema,
  PaginatedApiAtlasProviderRegionsViewSchema,
  PaginatedApiInvoiceMetadataViewSchema,
  PaginatedApiInvoiceViewSchema,
  PaginatedApiSKUViewSchema,
  PaginatedApiSkuServiceViewSchema,
  PaginatedApiStandbyLinkFailoverResponseSchema,
  PaginatedApiStandbyLinkResponseSchema,
  PaginatedApiStreamsConnectionViewSchema,
  PaginatedApiStreamsFailoverConnectionSchema,
  PaginatedApiStreamsPrivateLinkViewSchema,
  PaginatedApiStreamsStreamProcessorWithStatsViewSchema,
  PaginatedApiStreamsTenantViewSchema,
  PaginatedApiStreamsVPCPeeringConnectionViewSchema,
  PaginatedApiUserAccessListResponseViewSchema,
  PaginatedAppUserViewSchema,
  PaginatedAtlasAiModelApiKeysResponseSchema,
  PaginatedAtlasAiModelRateLimitsResponseSchema,
  PaginatedAtlasGroupViewSchema,
  PaginatedAvailableVersionViewSchema,
  PaginatedBackupSnapshotExportBucketViewSchema,
  PaginatedCloudBackupReplicaSetViewSchema,
  PaginatedCloudBackupRestoreJobViewSchema,
  PaginatedCloudBackupShardedClusterSnapshotViewSchema,
  PaginatedCloudProviderContainerViewSchema,
  PaginatedConnectedOrgConfigsViewSchema,
  PaginatedContainerPeerViewSchema,
  PaginatedDatabaseViewSchema,
  PaginatedDefaultGroupLimitResponseSchema,
  PaginatedDiskPartitionViewSchema,
  PaginatedEventTypeDetailsResponseSchema,
  PaginatedFederationIdentityProviderSchema,
  PaginatedFlexClusters20241113Schema,
  PaginatedGroupMcpConfigViewSchema,
  PaginatedGroupServiceAccountsSchema,
  PaginatedHostViewAtlasSchema,
  PaginatedIntegrationViewSchema,
  PaginatedInvoiceReportViewSchema,
  PaginatedLegacyClusterViewSchema,
  PaginatedLogIntegrationResponseSchema,
  PaginatedMcpConfigSecretViewSchema,
  PaginatedMetricIntegrationResponseSchema,
  PaginatedMongosTopologyResponseSchema,
  PaginatedNetworkAccessViewSchema,
  PaginatedOnlineArchiveViewSchema,
  PaginatedOperationResponseSchema,
  PaginatedOrgGroupViewSchema,
  PaginatedOrgLogIntegrationResponseSchema,
  PaginatedOrgMcpConfigViewSchema,
  PaginatedOrgServiceAccountsSchema,
  PaginatedOrganizationViewSchema,
  PaginatedOverloadProtectionSimulationResponseSchema,
  PaginatedPrivateEndpointConnectionStringResponseSchema,
  PaginatedPrivateNetworkEndpointIdEntryViewSchema,
  PaginatedPublicApiUsageDetailsLineItemViewSchema,
  PaginatedQueryShapesSchema,
  PaginatedRateLimitEndpointSetsSchema,
  PaginatedRestoreJobViewSchema,
  PaginatedRoleMappingViewSchema,
  PaginatedSandboxConfigsSchema,
  PaginatedServerlessInstanceDescriptionViewSchema,
  PaginatedServiceAccountGroupSchema,
  PaginatedServiceAccountIPAccessEntryViewSchema,
  PaginatedShardKeyAnalysisOperationResponseSchema,
  PaginatedShardKeyAnalysisResponseSchema,
  PaginatedShardMetricsResponseSchema,
  PaginatedSnapshotViewSchema,
  PaginatedStreamsWorkspacePrivateEndpointResponseSchema,
  PaginatedTeamRoleViewSchema,
  PaginatedTeamViewSchema,
  PaginatedUserCertViewSchema,
  PartitionFieldViewSchema,
  PemFileInfoUpdateSchema,
  PerformanceAdvisorResponseSchema,
  PerformanceAdvisorSlowQueryListSchema,
  PinnedNamespacesSchema,
  PrivateEndpointConnectionStringResponseSchema,
  PrivateEndpointHostnameSchema,
  PrivateIPModeViewSchema,
  PrivateLinkEndpointSchema,
  PrivateNetworkEndpointIdEntrySchema,
  ProjectSettingItemViewSchema,
  ProtectedHoursSchema,
  PushBasedLogExportProjectSchema,
  QuerySamplingResponseSchema,
  QueryShapeResponseSchema,
  QueryStatsDetailsResponseSchema,
  QueryStatsSummaryListResponseSchema,
  RateLimitEndpointSetResponseSchema,
  RegionSpecSchema,
  ReplicationSpec20240805Schema,
  RequestAcceptedSchema,
  ResourceTagSchema,
  RestoreJobFileHashSchema,
  SampleDatasetStatusSchema,
  SandboxClusterTemplateViewSchema,
  SandboxConfigResponseSchema,
  SearchAutoMigrationSchema,
  SearchIndexResponseSchema,
  ServerlessInstanceDescriptionConnectionStringsSchema,
  ServerlessInstanceDescriptionSchema,
  ServerlessProviderSettingsSchema,
  ServerlessTenantEndpointSchema,
  ServiceAccountIPAccessListEntrySchema,
  ServiceAccountSecretSchema,
  ShardKeyAnalysisOperationResponseSchema,
  ShardKeyAnalysisResponseSchema,
  ShardMeasurementsResponseSchema,
  ShardMetricsResponseSchema,
  ShardingInsightsResponseSchema,
  ShardingRecommendationsResponseSchema,
  ShardingRequestSchema,
  SkuResponseSchema,
  SourceSchema,
  SqlInterfaceStatusResponseSchema,
  StreamConfigSchema,
  StreamsAutoscalingSchema,
  StreamsConnectionSchema,
  StreamsDataProcessRegionSchema,
  StreamsFailoverConnectionSchema,
  StreamsModifyStreamProcessorOptionsSchema,
  StreamsOptionsSchema,
  StreamsPrivateLinkConnectionSchema,
  StreamsProcessorSchema,
  StreamsProcessorStatusSchema,
  StreamsProcessorWithStatsSchema,
  StreamsSampleConnectionsSchema,
  StreamsStartProcessorFailoverSchema,
  StreamsTenantSchema,
  StreamsWorkspacePrivateEndpointResponseSchema,
  SystemStatusSchema,
  TargetOrgSchema,
  TeamResponseSchema,
  TeamRoleSchema,
  TeamSchema,
  TenantWithSampleConnectionsSchema,
  TextSearchIndexDefinitionSchema,
  ThirdPartyIntegrationSchema,
  UpdateGroupRolesForUserSchema,
  UpdateOrgRolesForUserSchema,
  UsageDetailsFilterRequestSchema,
  UserAccessListRequestSchema,
  UserAccessListResponseSchema,
  UserAccessRoleAssignmentSchema,
  UserCustomDBRoleSchema,
  UserScopeSchema,
  UserSecuritySchema,
  VectorSearchIndexDefinitionSchema,
  ZoneMappingSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAtlasV2: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(SystemStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2AlertConfigsMatchersFieldNames: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(v.array(MatcherFieldViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2Clusters: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedOrgGroupViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2DefaultGroupLimits: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedDefaultGroupLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2DefaultGroupLimitsLimitName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        limitName: v.picklist([
          'MONGODB_USERS',
          'NUM_CLUSTERS',
          'NUM_SERVERLESS_MTMS',
          'NUM_USER_CUSTOM_ROLES',
          'MAX_NETWORK_PERMISSION_ENTRIES',
          'MAX_CROSS_REGION_NETWORK_PERMISSION_ENTRIES',
          'MAX_NODES_PER_PRIVATELINK_REGION',
          'BYTES_PROCESSED_QUERY',
          'BYTES_PROCESSED_DAILY',
          'BYTES_PROCESSED_WEEKLY',
          'BYTES_PROCESSED_MONTHLY',
          'NUM_PRIVATE_SERVICE_CONNECTIONS_PER_REGION_GROUP',
          'GCP_PSC_NAT_SUBNET_MASK',
        ]),
      }),
    )
    .output(DefaultGroupLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2EventTypes: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedEventTypeDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2FederationSettingsFederationSettingsId: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigs: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(PaginatedConnectedOrgConfigsViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(ConnectedOrgConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        dataAccessIdentityProviderIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique 24-hexadecimal digit string that represents the id of the identity providers that can be used for data access in this organization.',
                  ),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'The collection of unique ids representing the identity providers that can be used for data access in this organization.',
            ),
          ),
        ),
        domainAllowList: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Approved domains that restrict users who can join the organization based on their email address.',
            ),
          ),
        ),
        domainRestrictionEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Value that indicates whether domain restriction is enabled for this connected organization.',
          ),
        ),
        identityProviderId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^([a-f0-9]{20})$/))),
            v.description(
              'Legacy 20-hexadecimal digit string that identifies the UI access identity provider that this connected organization configuration is associated with. This id can be found within the Federation Management Console > Identity Providers tab by clicking the info icon in the IdP ID row of a configured identity provider.',
            ),
          ),
        ),
        postAuthRoleGrants: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.nullable(
                  v.picklist([
                    'ORG_OWNER',
                    'ORG_MEMBER',
                    'ORG_GROUP_CREATOR',
                    'ORG_BILLING_ADMIN',
                    'ORG_BILLING_READ_ONLY',
                    'ORG_STREAM_PROCESSING_ADMIN',
                    'ORG_READ_ONLY',
                  ]),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Atlas roles that are granted to a user in this organization after authenticating. Roles are a human-readable label that identifies the collection of privileges that MongoDB Cloud grants a specific MongoDB Cloud user. These roles can only be organization specific roles.',
            ),
          ),
        ),
        roleMappings: v.optional(
          v.pipe(
            v.pipe(
              v.array(AuthFederationRoleMappingSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Role mappings that are configured in this organization.'),
          ),
        ),
        userConflicts: v.optional(
          v.pipe(
            v.array(FederatedUserSchema),
            v.description(
              "List that contains the users who have an email address that doesn't match any domain on the allowed list.",
            ),
          ),
        ),
      }),
    )
    .output(ConnectedOrgConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappings:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          orgId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
          ),
        }),
      )
      .output(PaginatedRoleMappingViewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappings:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          orgId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
          ),
          externalGroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description(
              'Unique human-readable label that identifies the identity provider group to which this role mapping applies.',
            ),
          ),
          id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
              v.description(
                'Unique 24-hexadecimal digit string that identifies this role mapping.',
              ),
              v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
            ),
          ),
          roleAssignments: v.pipe(
            v.pipe(
              v.array(ConnectedOrgConfigRoleAssignmentSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Atlas roles and the unique identifiers of the groups and organizations associated with each role. The array must include at least one element with an Organization role and its respective `orgId`. Each element in the array can have a value for `orgId` or `groupId`, but not both.',
            ),
          ),
        }),
      )
      .output(AuthFederationRoleMappingSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          orgId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
          ),
        }),
      )
      .output(AuthFederationRoleMappingSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          orgId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
          ),
          externalGroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description(
              'Unique human-readable label that identifies the identity provider group to which this role mapping applies.',
            ),
          ),
          roleAssignments: v.pipe(
            v.pipe(
              v.array(ConnectedOrgConfigRoleAssignmentSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Atlas roles and the unique identifiers of the groups and organizations associated with each role. The array must include at least one element with an Organization role and its respective `orgId`. Each element in the array can have a value for `orgId` or `groupId`, but not both.',
            ),
          ),
        }),
      )
      .output(AuthFederationRoleMappingSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          orgId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProviders: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        protocol: v.optional(v.array(v.optional(v.picklist(['SAML', 'OIDC']), 'SAML'))),
        idpType: v.optional(
          v.array(v.optional(v.picklist(['WORKFORCE', 'WORKLOAD']), 'WORKFORCE')),
        ),
      }),
    )
    .output(PaginatedFederationIdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2FederationSettingsFederationSettingsIdIdentityProviders: t.procedure
    .input(
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        audience: v.optional(
          v.pipe(v.string(), v.description('Identifier of the intended recipient of the token.')),
        ),
        authorizationType: v.optional(
          v.pipe(
            v.picklist(['GROUP', 'USER']),
            v.description(
              'Indicates whether authorization is granted based on group membership or user ID.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the identity provider.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Human-readable label that identifies the identity provider.'),
          ),
        ),
        groupsClaim: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier of the claim which contains IdP Group IDs in the token.'),
          ),
        ),
        idpType: v.optional(
          v.pipe(
            v.picklist(['WORKFORCE', 'WORKLOAD']),
            v.description(
              'String enum that indicates the type of the identity provider. Default is WORKFORCE.',
            ),
          ),
        ),
        issuerUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique string that identifies the issuer of the SAML Assertion or OIDC metadata/discovery document URL.',
            ),
            v.metadata({ examples: ['urn:idp:default'] }),
          ),
        ),
        protocol: v.optional(
          v.pipe(
            v.picklist(['SAML', 'OIDC']),
            v.description(
              'String enum that indicates the protocol of the identity provider. Either SAML or OIDC.',
            ),
          ),
        ),
        userClaim: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier of the claim which contains the user ID in the token.'),
          ),
        ),
      }),
    )
    .output(FederationOidcIdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          identityProviderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
        }),
      )
      .output(FederationSamlIdentityProviderSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          identityProviderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          identityProviderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          associatedDomains: v.optional(
            v.pipe(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description(
                'List that contains the domains associated with the identity provider.',
              ),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('The description of the identity provider.'),
            ),
          ),
          displayName: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Human-readable label that identifies the identity provider.'),
            ),
          ),
          idpType: v.optional(
            v.pipe(
              v.picklist(['WORKFORCE', 'WORKLOAD']),
              v.description(
                'String enum that indicates the type of the identity provider. Default is WORKFORCE.',
              ),
            ),
          ),
          issuerUri: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Unique string that identifies the issuer of the SAML Assertion or OIDC metadata/discovery document URL.',
              ),
              v.metadata({ examples: ['urn:idp:default'] }),
            ),
          ),
          pemFileInfo: v.optional(PemFileInfoUpdateSchema),
          protocol: v.optional(
            v.pipe(
              v.picklist(['SAML', 'OIDC']),
              v.description(
                'String enum that indicates the protocol of the identity provider. Either SAML or OIDC.',
              ),
            ),
          ),
          requestBinding: v.optional(
            v.pipe(
              v.picklist(['HTTP-POST', 'HTTP-REDIRECT']),
              v.description(
                'SAML Authentication Request Protocol HTTP method binding (POST or REDIRECT) that Federated Authentication uses to send the authentication request.',
              ),
            ),
          ),
          responseSignatureAlgorithm: v.optional(
            v.pipe(
              v.picklist(['SHA-1', 'SHA-256']),
              v.description(
                'Signature algorithm that Federated Authentication uses to encrypt the identity provider signature.',
              ),
            ),
          ),
          slug: v.optional(
            v.pipe(v.string(), v.description('Custom SSO URL for the identity provider.')),
          ),
          ssoDebugEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the identity provider has SSO debug enabled.',
            ),
          ),
          ssoUrl: v.optional(
            v.pipe(
              v.string(),
              v.description('URL that points to the receiver of the SAML authentication request.'),
              v.metadata({ examples: ['https://example.com'] }),
            ),
          ),
          status: v.optional(
            v.pipe(
              v.nullable(v.picklist(['ACTIVE', 'INACTIVE'])),
              v.description('String enum that indicates whether the identity provider is active.'),
            ),
          ),
        }),
      )
      .output(FederationSamlIdentityProviderSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderIdJwks:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          identityProviderId: v.pipe(
            v.string(),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderIdMetadataXml:
    t.procedure
      .input(
        v.object({
          federationSettingsId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
          ),
          identityProviderId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{20})$/)),
            v.metadata({ examples: ['c2777a9eca931f29fc2f'] }),
          ),
        }),
      )
      .output(v.string())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2Groups: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAtlasGroupViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2Groups: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        projectOwnerId: v.optional(v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/))),
        clusterCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Quantity of MongoDB Cloud clusters deployed in this project.'),
          v.metadata({ readOnly: true }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Date and time when MongoDB Cloud created this project. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud project.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)),
          v.description(
            'Human-readable label that identifies the project included in the MongoDB Cloud organization.',
          ),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud organization to which the project belongs.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        regionUsageRestrictions: v.pipe(
          v.optional(
            v.picklist(['COMMERCIAL_FEDRAMP_REGIONS_ONLY', 'GOV_REGIONS_ONLY']),
            'COMMERCIAL_FEDRAMP_REGIONS_ONLY',
          ),
          v.description(
            'Applies to Atlas for Government only.\n\nIn Commercial Atlas, this field will be rejected in requests and missing in responses.\n\nThis field sets restrictions on available regions in the project.\n\n`COMMERCIAL_FEDRAMP_REGIONS_ONLY`: Only allows deployments in FedRAMP Moderate regions.\n\n`GOV_REGIONS_ONLY`: Only allows deployments in GovCloud regions.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.mongodb.com/docs/atlas/government/overview/supported-regions/#supported-cloud-providers-and-regions',
            },
          }),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the project.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://www.mongodb.com/docs/atlas/tags',
              },
            }),
          ),
        ),
        withDefaultAlertsSettings: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Flag that indicates whether to create the project with default alert settings.',
          ),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the project included in the MongoDB Cloud organization.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the project.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://www.mongodb.com/docs/atlas/tags',
              },
            }),
          ),
        ),
        withDefaultAlertsSettings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the project can automatically create default alerts.',
            ),
          ),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAccess: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('One or more project level roles to assign to the MongoDB Cloud user.'),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Cloud User Roles',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'Email address of the MongoDB Cloud user invited to the specified project.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedNetworkAccessViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        body: v.array(NetworkPermissionEntrySchema),
      }),
    )
    .output(PaginatedNetworkAccessViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAccessListEntryValue: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        entryValue: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
            ),
          ),
          v.metadata({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
        ),
      }),
    )
    .output(NetworkPermissionEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdAccessListEntryValue: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        entryValue: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
            ),
          ),
          v.metadata({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAccessListEntryValueStatus: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        entryValue: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
            ),
          ),
          v.metadata({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
        ),
      }),
    )
    .output(NetworkPermissionEntryStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdActivityFeed: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventType: v.optional(
          v.pipe(
            v.pipe(v.array(EventTypeForNdsGroupSchema), v.maxLength(20)),
            v.description('List of event types to filter the activity feed.'),
            v.metadata({
              externalDocs: {
                description: 'Event Types',
                url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
              },
            }),
          ),
        ),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        clusterName: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(20)),
            v.description('List of cluster names to filter the activity feed.'),
          ),
        ),
      }),
    )
    .output(ActivityFeedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits:
    t.procedure
      .input(
        v.object({
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloud: v.literal('ANY'),
          geography: v.literal('ANY'),
          modelGroupName: v.string(),
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits:
    t.procedure
      .input(
        v.object({
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloud: v.literal('ANY'),
          geography: v.literal('ANY'),
          modelGroupName: v.string(),
          requestsPerMinuteLimit: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The number of requests per minute allowed for this model group. Must be a positive integer. Cannot be more than the organization level limit for this group model.',
            ),
          ),
          tokensPerMinuteLimit: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'The number of tokens per minute allowed for this model group. Must be a positive integer. Cannot be more than the organization level limit for this group model.',
            ),
          ),
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimitsReset:
    t.procedure
      .input(
        v.object({
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloud: v.literal('ANY'),
          geography: v.literal('ANY'),
          modelGroupName: v.string(),
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdAiModelApiKeys: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAtlasAiModelApiKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAiModelApiKeys: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        cloud: v.pipe(
          v.literal('ANY'),
          v.description(
            'Cloud provider scope for this API key. Use "ANY" for a cloud-agnostic scope. Additional cloud values will be supported in future API versions.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        geography: v.pipe(
          v.picklist(['ANY', 'EU', 'US']),
          v.description(
            'Geography scope for this API key. Use "ANY" for a geography-agnostic scope. Additional geography values will be supported in future API versions.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('A name for the new API key that will be created.'),
        ),
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiKeyId: v.string(),
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiKeyId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiKeyId: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('A new name for the API key.'),
        ),
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAiModelApiRateLimits: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAtlasAiModelRateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAiModelApiRateLimitsReset: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAtlasAiModelRateLimitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertConfigs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAlertConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdAlertConfigs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        body: GroupAlertsConfigSchema,
      }),
    )
    .output(GroupAlertsConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(GroupAlertsConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        body: GroupAlertsConfigSchema,
      }),
    )
    .output(GroupAlertsConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable or disable the specified alert configuration in the specified project.',
            ),
          ),
        ),
      }),
    )
    .output(GroupAlertsConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigIdAlerts: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(PaginatedAlertViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlerts: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        status: v.optional(v.picklist(['OPEN', 'TRACKING', 'CLOSED'])),
      }),
    )
    .output(PaginatedAlertViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertsAlertId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(AlertViewForNdsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAlertsAlertId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        alertId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        acknowledgedUntil: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time until which this alert has been acknowledged. This parameter expresses its value in the ISO 8601 timestamp format in UTC. The resource returns this parameter if a MongoDB User previously acknowledged this alert.\n\n- To acknowledge this alert forever, set the parameter value to 100 years in the future.\n\n- To unacknowledge a previously acknowledged alert, do not set this parameter value.',
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        acknowledgementComment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'Comment that a MongoDB Cloud user submitted when acknowledging the alert.',
            ),
            v.metadata({ examples: ['Expiration on 3/19.  Silencing for 7 days.'] }),
          ),
        ),
        acknowledgingUsername: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'MongoDB Cloud username of the person who acknowledged the alert. The response returns this parameter if a MongoDB Cloud user previously acknowledged this alert.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the alert configuration that sets this alert.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Date and time when MongoDB Cloud created this alert. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
          ),
          v.metadata({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
            readOnly: true,
          }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description('Unique 24-hexadecimal digit string that identifies this alert.'),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
        lastNotified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time that any notifications were last sent for this alert. This parameter expresses its value in the ISO 8601 timestamp format in UTC. The resource returns this parameter if MongoDB Cloud has sent notifications for this alert.',
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
              readOnly: true,
            }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal character string that identifies the organization that owns the project to which this alert applies.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time that this alert changed to `"status" : "CLOSED"`. This parameter expresses its value in the ISO 8601 timestamp format in UTC. The resource returns this parameter once `"status" : "CLOSED"`.',
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
              readOnly: true,
            }),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist(['INFO', 'WARNING', 'ERROR', 'CRITICAL']),
            v.description('Severity of the event.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        status: v.pipe(
          v.picklist(['CANCELLED', 'CLOSED', 'OPEN', 'TRACKING']),
          v.description(
            'State of this alert at the time you requested its details. TRACKING indicates the alert condition exists but has not persisted for the minimum notification delay. OPEN indicates the alert condition currently exists. CLOSED indicates the alert condition has been resolved.',
          ),
          v.metadata({ examples: ['OPEN'], readOnly: true }),
        ),
        updated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Date and time when someone last updated this alert. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
          ),
          v.metadata({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
            readOnly: true,
          }),
        ),
      }),
    )
    .output(AlertViewForNdsGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAlertsAlertIdAlertConfigs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        alertId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(PaginatedAlertConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdApiKeys: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiApiUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdApiKeys: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        desc: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'Purpose or explanation provided when someone created this project API key.',
          ),
        ),
        roles: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this project.',
          ),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Cloud API Key Roles',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdApiKeysApiUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        body: v.pipe(
          v.array(UserAccessRoleAssignmentSchema),
          v.description(
            'Explanatory text that describes this API key, the list of roles to grant this API key, or both.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdApiKeysApiUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdApiKeysApiUserId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        desc: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description(
              'Purpose or explanation provided when someone creates this project API key.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this project.',
            ),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Cloud API Key Roles',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAuditLog: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(AuditLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAuditLog: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        auditAuthorizationSuccess: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether someone set auditing to track successful authentications. This only applies to the `"atype" : "authCheck"` audit filter. Setting this parameter to `true` degrades cluster performance.',
          ),
          v.metadata({
            externalDocs: {
              description: 'System Auditing Messages',
              url: 'https://docs.mongodb.com/manual/reference/audit-message/#audit-event-actions-details-and-results',
            },
          }),
        ),
        auditFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'JSON document that specifies which events to record. Escape any characters that may prevent parsing, such as single or double quotes, using a backslash (`\\`).',
            ),
            v.metadata({
              externalDocs: {
                description: 'Custom Auditing Filter',
                url: 'https://docs.atlas.mongodb.com/tutorial/auditing-custom-filter/',
              },
            }),
          ),
        ),
        configurationType: v.optional(
          v.pipe(
            v.picklist(['NONE', 'FILTER_BUILDER', 'FILTER_JSON']),
            v.description('Human-readable label that displays how to configure the audit filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether someone enabled database auditing for the specified project.',
          ),
        ),
      }),
    )
    .output(AuditLogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdAwsCustomDNS: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(AWSCustomDNSEnabledViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdAwsCustomDNS: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Flag that indicates whether the project\'s clusters deployed to Amazon Web Services (AWS) use a custom Domain Name System (DNS).\nWhen `"enabled": true`, connect to your cluster using Private IP for Peering connection strings.',
          ),
          v.metadata({
            externalDocs: {
              description:
                'To learn more, see FAQ: Connection String Options in the MongoDB Atlas documentation.',
              url: 'https://www.mongodb.com/docs/atlas/reference/faq/connection-changes/#how-does-this-affect-aws-vpc-peering-when-i-use-custom-dns-',
            },
          }),
        ),
      }),
    )
    .output(AWSCustomDNSEnabledViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpoints: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        cloudProvider: v.literal('AWS'),
      }),
    )
    .output(PaginatedApiAtlasObjectStoragePrivateEndpointResponseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpoints: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        cloudProvider: v.literal('AWS'),
        regionName: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist([
                  'US_GOV_WEST_1',
                  'US_GOV_EAST_1',
                  'US_EAST_1',
                  'US_EAST_2',
                  'US_WEST_1',
                  'US_WEST_2',
                  'CA_CENTRAL_1',
                  'EU_NORTH_1',
                  'EU_WEST_1',
                  'EU_WEST_2',
                  'EU_WEST_3',
                  'EU_CENTRAL_1',
                  'AP_EAST_1',
                  'AP_NORTHEAST_1',
                  'AP_NORTHEAST_2',
                  'AP_NORTHEAST_3',
                  'AP_SOUTHEAST_1',
                  'AP_SOUTHEAST_2',
                  'AP_SOUTHEAST_3',
                  'AP_SOUTH_1',
                  'SA_EAST_1',
                  'CN_NORTH_1',
                  'CN_NORTHWEST_1',
                  'ME_SOUTH_1',
                  'AF_SOUTH_1',
                  'EU_SOUTH_1',
                  'GLOBAL',
                ]),
                v.description(
                  'Physical location where MongoDB Cloud deploys your AWS-hosted MongoDB cluster nodes. The region you choose can affect network latency for clients accessing your databases.\nWhen MongoDB Cloud deploys a dedicated cluster, it checks if a VPC or VPC connection exists for that provider and region. If not, MongoDB Cloud creates them as part of the deployment. MongoDB Cloud assigns the VPC a CIDR block.\nTo limit a new VPC peering connection to one CIDR block and region, create the connection first. Deploy the cluster after the connection starts.',
                ),
              ),
            ]),
            v.description(
              'Cloud provider region of the S3 bucket that the Object Storage private endpoint accesses. For same-region endpoints, this is also the region where the VPC interface endpoint is deployed.',
            ),
          ),
        ),
        vpcRegionName: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist([
                  'US_GOV_WEST_1',
                  'US_GOV_EAST_1',
                  'US_EAST_1',
                  'US_EAST_2',
                  'US_WEST_1',
                  'US_WEST_2',
                  'CA_CENTRAL_1',
                  'EU_NORTH_1',
                  'EU_WEST_1',
                  'EU_WEST_2',
                  'EU_WEST_3',
                  'EU_CENTRAL_1',
                  'AP_EAST_1',
                  'AP_NORTHEAST_1',
                  'AP_NORTHEAST_2',
                  'AP_NORTHEAST_3',
                  'AP_SOUTHEAST_1',
                  'AP_SOUTHEAST_2',
                  'AP_SOUTHEAST_3',
                  'AP_SOUTH_1',
                  'SA_EAST_1',
                  'CN_NORTH_1',
                  'CN_NORTHWEST_1',
                  'ME_SOUTH_1',
                  'AF_SOUTH_1',
                  'EU_SOUTH_1',
                  'GLOBAL',
                ]),
                v.description(
                  'Physical location where MongoDB Cloud deploys your AWS-hosted MongoDB cluster nodes. The region you choose can affect network latency for clients accessing your databases.\nWhen MongoDB Cloud deploys a dedicated cluster, it checks if a VPC or VPC connection exists for that provider and region. If not, MongoDB Cloud creates them as part of the deployment. MongoDB Cloud assigns the VPC a CIDR block.\nTo limit a new VPC peering connection to one CIDR block and region, create the connection first. Deploy the cluster after the connection starts.',
                ),
              ),
            ]),
            v.description(
              'Cloud provider region in which the VPC interface endpoint is deployed. Omit to deploy the interface endpoint in the same region as the S3 bucket (same-region endpoint). Set to a region different from `regionName` to create a cross-region endpoint.',
            ),
          ),
        ),
      }),
    )
    .output(ObjectStoragePrivateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        cloudProvider: v.literal('AWS'),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(ObjectStoragePrivateEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        cloudProvider: v.literal('AWS'),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupExportBuckets: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedBackupSnapshotExportBucketViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdBackupExportBuckets: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        body: DiskBackupSnapshotAWSExportBucketRequestSchema,
      }),
    )
    .output(DiskBackupSnapshotAWSExportBucketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(DiskBackupSnapshotAWSExportBucketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        requirePrivateNetworking: v.pipe(
          v.boolean(),
          v.description('True to require private networking; false to disable it.'),
        ),
      }),
    )
    .output(DiskBackupSnapshotAWSExportBucketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdBackupCompliancePolicy: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(DataProtectionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdBackupCompliancePolicy: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        overwriteBackupPolicies: v.optional(v.boolean(), true),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        authorizedEmail: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'Email address of the user who authorized to update the Backup Compliance Policy  settings.',
          ),
        ),
        authorizedUserFirstName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'First name of the user who authorized to update the Backup Compliance Policy  settings.',
            ),
          ),
        ),
        authorizedUserLastName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Last name of the user who authorized to update the Backup Compliance Policy  settings.',
            ),
          ),
        ),
        copyProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether to prevent cluster users from deleting backups copied to other regions, even if those additional snapshot regions are removed. If unspecified, this value defaults to false.',
          ),
        ),
        deletable: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether the Backup Compliance Policy is allowed to be disabled. It is default to false and a support ticket needs to be filed to request setting to true.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Configure a Backup Compliance Policy',
              url: 'https://www.mongodb.com/docs/atlas/backup/cloud-backup/backup-compliance-policy/',
            },
            readOnly: true,
          }),
        ),
        encryptionAtRestEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether Encryption at Rest using Customer Key  Management is required for all clusters with a Backup Compliance Policy. If unspecified, this value defaults to false.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Encryption at Rest using Customer Key Management',
              url: 'https://www.mongodb.com/docs/atlas/security-kms-encryption/',
            },
          }),
        ),
        onDemandPolicyItem: v.optional(BackupComplianceOnDemandPolicyItemSchema),
        pitEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether the cluster uses Continuous Cloud Backups with a Backup Compliance Policy. If unspecified, this value defaults to false.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Continuous Cloud Backups',
              url: 'https://docs.atlas.mongodb.com/backup/cloud-backup/overview/',
            },
          }),
        ),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the project for the Backup Compliance Policy.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        restoreWindowDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "Number of previous days that you can restore back to with Continuous Cloud Backup with a Backup Compliance Policy. You must specify a positive, non-zero integer, and the maximum retention window can't exceed the hourly retention time. This parameter applies only to Continuous Cloud Backups with a Backup Compliance Policy.",
            ),
          ),
        ),
        scheduledPolicyItems: v.optional(
          v.pipe(
            v.array(BackupComplianceScheduledPolicyItemSchema),
            v.description('List that contains the specifications for one scheduled policy.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'ENABLING', 'UPDATING', 'DISABLING']),
            v.description(
              'Label that indicates the state of the Backup Compliance Policy settings. MongoDB Cloud ignores this setting when you enable or update the Backup Compliance Policy settings.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO 8601 timestamp format in UTC that indicates when the user updated the Data Protection Policy settings. MongoDB Cloud ignores this setting when you enable or update the Backup Compliance Policy settings.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedUser: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'Email address that identifies the user who updated the Backup Compliance Policy settings. MongoDB Cloud ignores this email setting when you enable or update the Backup Compliance Policy settings.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DataProtectionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdBackupCompliancePolicy: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCloudProviderAccess: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(CloudProviderAccessRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdCloudProviderAccess: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providerName: v.pipe(
          v.picklist(['AWS', 'AZURE', 'GCP']),
          v.description('Human-readable label that identifies the cloud provider of the role.'),
        ),
      }),
    )
    .output(CloudProviderAccessRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdCloudProviderAccessCloudProviderRoleId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        cloudProvider: v.picklist(['AWS', 'AZURE', 'GCP']),
        roleId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCloudProviderAccessRoleId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roleId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(CloudProviderAccessRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdCloudProviderAccessRoleId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roleId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        providerName: v.pipe(
          v.picklist(['AWS', 'AZURE', 'GCP']),
          v.description('Human-readable label that identifies the cloud provider of the role.'),
        ),
      }),
    )
    .output(CloudProviderAccessRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClusterConfigurationsValidate: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        advancedConfiguration: v.optional(ClusterDescriptionProcessArgs20240805Schema),
        clusterDescription: ClusterDescription20240805Schema,
        clusterName: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the existing cluster to validate against when editing is true.'),
          ),
        ),
        editing: v.pipe(
          v.boolean(),
          v.description(
            'When true, validates the configuration as an update to an existing cluster. When false, validates as a new cluster create.',
          ),
        ),
        searchDeploymentSpec: v.optional(ApiSearchDeploymentSpecViewSchema),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(ResourceTagSchema), v.maxLength(50)),
            v.description('Optional list of resource tags.'),
          ),
        ),
      }),
    )
    .output(ClusterConfigurationValidationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClusters: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeDeletedWithRetainedBackups: v.optional(v.boolean(), false),
      }),
    )
    .output(PaginatedLegacyClusterViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClusters: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        acceptDataRisksAndForceReplicaSetReconfig: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Reconfiguring a Replica Set during a regional outage',
                url: 'https://dochub.mongodb.org/core/regional-outage-reconfigure-replica-set',
              },
            }),
          ),
        ),
        advancedConfiguration: v.optional(ApiAtlasClusterAdvancedConfigurationViewSchema),
        autoScaling: v.optional(ClusterAutoScalingSettingsSchema),
        backupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether the cluster can perform backups. If set to `true`, the cluster can perform backups. You must set this value to `true` for NVMe clusters. Backup uses Cloud Backups for dedicated clusters and Shared Cluster Backups for tenant clusters. If set to `false`, the cluster doesn't use MongoDB Cloud backups.",
            ),
          ),
        ),
        biConnector: v.optional(BiConnectorSchema),
        clusterType: v.optional(
          v.pipe(
            v.picklist(['REPLICASET', 'SHARDED', 'GEOSHARDED']),
            v.description('Configuration of nodes that comprise the cluster.'),
          ),
        ),
        configServerManagementMode: v.pipe(
          v.optional(v.picklist(['ATLAS_MANAGED', 'FIXED_TO_DEDICATED']), 'ATLAS_MANAGED'),
          v.description(
            "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
          ),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Sharded Cluster Config Servers',
              url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
            },
          }),
        ),
        configServerType: v.optional(
          v.pipe(
            v.picklist(['DEDICATED', 'EMBEDDED']),
            v.description("Describes a sharded cluster's config server type."),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Sharded Cluster Config Servers',
                url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
              },
              readOnly: true,
            }),
          ),
        ),
        connectionStrings: v.optional(ClusterConnectionStringsSchema),
        createDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. This field applies only to flex and shared clusters. You can set it only when you create the cluster, or when you upgrade a flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
            ),
          ),
        ),
        deleteAfterCreationHours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of hours after cluster creation that this cluster will be automatically deleted.\n\nThis field is used to derive `deleteAfterDate` relative to `createDate`.\n\nWhen set to null or zero on cluster creation, the cluster will not be automatically deleted.\n\nWhen set to a positive value on cluster creation, the cluster will be automatically deleted after the specified number of hours.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to null, then existing values are preserved for this & `deleteAfterDate`.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to zero, then `deleteAfterDate` is reset to null (disable auto deletion) regardless of previous configurations.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to a positive value, then `createDate` + `deleteAfterCreationHours` must be later than now else the field update is ignored and existing values are preserved for this & `deleteAfterDate`.',
            ),
          ),
        ),
        deleteAfterDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date at which this cluster will be automatically deleted.\n\nThis parameter expresses its value in the ISO 8601 timestamp format in UTC and is derived based on the `createDate` + `deleteAfterCreationHours`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        diskSizeGB: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(10), v.maxValue(4096)),
            v.description(
              'Storage capacity of instance data volumes expressed in gigabytes. Increase this number to add capacity.\n\n This value is not configurable on M0/M2/M5 clusters.\n\n MongoDB Cloud requires this parameter if you set `replicationSpecs`.\n\n If you specify a disk size below the minimum (10 GB), this parameter defaults to the minimum disk size value. \n\n Storage charge calculations depend on whether you choose the default value or a custom value.\n\n The maximum value for disk storage cannot exceed 50 times the maximum RAM for the selected cluster. If you require more storage space, consider upgrading your cluster to a higher tier.',
            ),
          ),
        ),
        diskWarmingMode: v.pipe(
          v.optional(v.picklist(['FULLY_WARMED', 'VISIBLE_EARLIER']), 'FULLY_WARMED'),
          v.description('Disk warming mode selection.'),
          v.metadata({
            externalDocs: {
              description: 'Reduce Secondary Disk Warming Impact',
              url: 'https://docs.atlas.mongodb.com/reference/replica-set-tags/#reduce-secondary-disk-warming-impact',
            },
          }),
        ),
        effectiveDatabaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This field applies only to flex and shared clusters. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        encryptionAtRestProvider: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS', 'AZURE', 'GCP']),
            v.description(
              'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Encryption at Rest using Customer Key Management',
                url: 'https://www.mongodb.com/docs/atlas/security-kms-encryption/',
              },
            }),
          ),
        ),
        featureCompatibilityVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Feature compatibility version of the cluster.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        featureCompatibilityVersionExpirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Feature compatibility version expiration date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        globalClusterSelfManagedSharding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Creating a Global Cluster',
                url: 'https://dochub.mongodb.org/core/global-cluster-management',
              },
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the cluster.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(ComponentLabelSchema),
            v.description(
              "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
            ),
            v.metadata({
              deprecated: true,
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoDBEmployeeAccessGrant: v.optional(EmployeeAccessGrantViewSchema),
        mongoDBMajorVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MongoDB major version of the cluster.\n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLTSVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
            ),
            v.metadata({
              examples: ['5.0'],
              externalDocs: {
                description: 'Available MongoDB Versions in Atlas',
                url: 'https://www.mongodb.com/docs/atlas/reference/faq/database/#which-versions-of-mongodb-do-service-clusters-use-',
              },
            }),
          ),
        ),
        mongoDBVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/([\d]+\.[\d]+\.[\d]+)/)),
            v.description('Version of MongoDB that the cluster runs.'),
            v.metadata({ examples: ['5.0.25'] }),
          ),
        ),
        mongoURI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Base connection string that you can use to connect to the cluster. MongoDB Cloud displays the string only after the cluster starts, not while it builds the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoURIUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when someone last updated the connection string. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mongoURIWithOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Connection string that you can use to connect to the cluster including the `replicaSet`, `ssl`, and `authSource` query parameters with values appropriate for the cluster. You may need to add MongoDB database users. The response returns this parameter once the cluster can receive requests, not while it builds the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
            v.description('Human-readable label that identifies the cluster.'),
          ),
        ),
        numShards: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            1,
          ),
          v.description(
            'Number of shards up to 50 to deploy for a sharded cluster. The resource returns `1` to indicate a replica set and values of `2` and higher to indicate a sharded cluster. The returned value equals the number of shards in the cluster.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Sharding',
              url: 'https://docs.mongodb.com/manual/sharding/',
            },
          }),
        ),
        paused: v.optional(
          v.pipe(v.boolean(), v.description('Flag that indicates whether the cluster is paused.')),
        ),
        pitEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether the cluster uses continuous cloud backups.'),
            v.metadata({
              externalDocs: {
                description: 'Continuous Cloud Backups',
                url: 'https://docs.atlas.mongodb.com/backup/cloud-backup/overview/',
              },
            }),
          ),
        ),
        providerBackupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether the M10 or higher cluster can perform Cloud Backups. If set to `true`, the cluster can perform backups. If this and `backupEnabled` are set to `false`, the cluster doesn't use MongoDB Cloud backups.",
            ),
          ),
        ),
        providerSettings: v.optional(ClusterProviderSettingsSchema),
        replicaSetScalingStrategy: v.pipe(
          v.optional(v.picklist(['SEQUENTIAL', 'WORKLOAD_TYPE', 'NODE_TYPE']), 'WORKLOAD_TYPE'),
          v.description(
            'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Modify the Replica Set Scaling Mode',
              url: 'https://dochub.mongodb.org/core/scale-nodes',
            },
          }),
        ),
        replicationFactor: v.pipe(
          v.optional(v.union([v.literal(3), v.literal(5), v.literal(7)]), 3),
          v.description(
            'Deprecated: Use `replicationSpecs` instead. Number of members that belong to the replica set. Each member retains a copy of your databases, providing high availability and data redundancy.',
          ),
          v.metadata({ deprecated: true }),
        ),
        replicationSpec: v.optional(
          v.pipe(
            v.record(v.string(), RegionSpecSchema),
            v.description('Physical location where MongoDB Cloud provisions cluster nodes.'),
          ),
        ),
        replicationSpecs: v.optional(
          v.pipe(
            v.array(LegacyReplicationSpecSchema),
            v.description(
              'List of settings that configure your cluster regions.\n\n- For Global Clusters, each object in the array represents one zone where MongoDB Cloud deploys your clusters nodes.\n- For non-Global sharded clusters and replica sets, the single object represents where MongoDB Cloud deploys your clusters nodes.',
            ),
          ),
        ),
        rootCertType: v.pipe(
          v.optional(v.literal('ISRGROOTX1'), 'ISRGROOTX1'),
          v.description(
            'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
          ),
        ),
        srvAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Connection string that you can use to connect to the cluster. The `+srv` modifier forces the connection to use Transport Layer Security (TLS). The `mongoURI` parameter lists additional options.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        stateName: v.optional(
          v.pipe(
            v.picklist(['IDLE', 'CREATING', 'UPDATING', 'DELETING', 'REPAIRING']),
            v.description(
              'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
          ),
        ),
        versionReleaseSystem: v.pipe(
          v.optional(v.picklist(['LTS', 'CONTINUOUS']), 'LTS'),
          v.description(
            'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
          ),
        ),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        retainBackups: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        acceptDataRisksAndForceReplicaSetReconfig: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Reconfiguring a Replica Set during a regional outage',
                url: 'https://dochub.mongodb.org/core/regional-outage-reconfigure-replica-set',
              },
            }),
          ),
        ),
        advancedConfiguration: v.optional(ApiAtlasClusterAdvancedConfigurationViewSchema),
        autoScaling: v.optional(ClusterAutoScalingSettingsSchema),
        backupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether the cluster can perform backups. If set to `true`, the cluster can perform backups. You must set this value to `true` for NVMe clusters. Backup uses Cloud Backups for dedicated clusters and Shared Cluster Backups for tenant clusters. If set to `false`, the cluster doesn't use MongoDB Cloud backups.",
            ),
          ),
        ),
        biConnector: v.optional(BiConnectorSchema),
        clusterType: v.optional(
          v.pipe(
            v.picklist(['REPLICASET', 'SHARDED', 'GEOSHARDED']),
            v.description('Configuration of nodes that comprise the cluster.'),
          ),
        ),
        configServerManagementMode: v.pipe(
          v.optional(v.picklist(['ATLAS_MANAGED', 'FIXED_TO_DEDICATED']), 'ATLAS_MANAGED'),
          v.description(
            "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
          ),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Sharded Cluster Config Servers',
              url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
            },
          }),
        ),
        configServerType: v.optional(
          v.pipe(
            v.picklist(['DEDICATED', 'EMBEDDED']),
            v.description("Describes a sharded cluster's config server type."),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Sharded Cluster Config Servers',
                url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
              },
              readOnly: true,
            }),
          ),
        ),
        connectionStrings: v.optional(ClusterConnectionStringsSchema),
        createDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. This field applies only to flex and shared clusters. You can set it only when you create the cluster, or when you upgrade a flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
            ),
          ),
        ),
        deleteAfterCreationHours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of hours after cluster creation that this cluster will be automatically deleted.\n\nThis field is used to derive `deleteAfterDate` relative to `createDate`.\n\nWhen set to null or zero on cluster creation, the cluster will not be automatically deleted.\n\nWhen set to a positive value on cluster creation, the cluster will be automatically deleted after the specified number of hours.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to null, then existing values are preserved for this & `deleteAfterDate`.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to zero, then `deleteAfterDate` is reset to null (disable auto deletion) regardless of previous configurations.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to a positive value, then `createDate` + `deleteAfterCreationHours` must be later than now else the field update is ignored and existing values are preserved for this & `deleteAfterDate`.',
            ),
          ),
        ),
        deleteAfterDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date at which this cluster will be automatically deleted.\n\nThis parameter expresses its value in the ISO 8601 timestamp format in UTC and is derived based on the `createDate` + `deleteAfterCreationHours`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        diskSizeGB: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(10), v.maxValue(4096)),
            v.description(
              'Storage capacity of instance data volumes expressed in gigabytes. Increase this number to add capacity.\n\n This value is not configurable on M0/M2/M5 clusters.\n\n MongoDB Cloud requires this parameter if you set `replicationSpecs`.\n\n If you specify a disk size below the minimum (10 GB), this parameter defaults to the minimum disk size value. \n\n Storage charge calculations depend on whether you choose the default value or a custom value.\n\n The maximum value for disk storage cannot exceed 50 times the maximum RAM for the selected cluster. If you require more storage space, consider upgrading your cluster to a higher tier.',
            ),
          ),
        ),
        diskWarmingMode: v.pipe(
          v.optional(v.picklist(['FULLY_WARMED', 'VISIBLE_EARLIER']), 'FULLY_WARMED'),
          v.description('Disk warming mode selection.'),
          v.metadata({
            externalDocs: {
              description: 'Reduce Secondary Disk Warming Impact',
              url: 'https://docs.atlas.mongodb.com/reference/replica-set-tags/#reduce-secondary-disk-warming-impact',
            },
          }),
        ),
        effectiveDatabaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This field applies only to flex and shared clusters. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        encryptionAtRestProvider: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS', 'AZURE', 'GCP']),
            v.description(
              'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Encryption at Rest using Customer Key Management',
                url: 'https://www.mongodb.com/docs/atlas/security-kms-encryption/',
              },
            }),
          ),
        ),
        featureCompatibilityVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Feature compatibility version of the cluster.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        featureCompatibilityVersionExpirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Feature compatibility version expiration date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        globalClusterSelfManagedSharding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Creating a Global Cluster',
                url: 'https://dochub.mongodb.org/core/global-cluster-management',
              },
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the cluster.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(ComponentLabelSchema),
            v.description(
              "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
            ),
            v.metadata({
              deprecated: true,
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoDBEmployeeAccessGrant: v.optional(EmployeeAccessGrantViewSchema),
        mongoDBMajorVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MongoDB major version of the cluster.\n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLTSVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
            ),
            v.metadata({
              examples: ['5.0'],
              externalDocs: {
                description: 'Available MongoDB Versions in Atlas',
                url: 'https://www.mongodb.com/docs/atlas/reference/faq/database/#which-versions-of-mongodb-do-service-clusters-use-',
              },
            }),
          ),
        ),
        mongoDBVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/([\d]+\.[\d]+\.[\d]+)/)),
            v.description('Version of MongoDB that the cluster runs.'),
            v.metadata({ examples: ['5.0.25'] }),
          ),
        ),
        mongoURI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Base connection string that you can use to connect to the cluster. MongoDB Cloud displays the string only after the cluster starts, not while it builds the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoURIUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when someone last updated the connection string. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mongoURIWithOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Connection string that you can use to connect to the cluster including the `replicaSet`, `ssl`, and `authSource` query parameters with values appropriate for the cluster. You may need to add MongoDB database users. The response returns this parameter once the cluster can receive requests, not while it builds the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
            v.description('Human-readable label that identifies the cluster.'),
          ),
        ),
        numShards: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            1,
          ),
          v.description(
            'Number of shards up to 50 to deploy for a sharded cluster. The resource returns `1` to indicate a replica set and values of `2` and higher to indicate a sharded cluster. The returned value equals the number of shards in the cluster.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Sharding',
              url: 'https://docs.mongodb.com/manual/sharding/',
            },
          }),
        ),
        paused: v.optional(
          v.pipe(v.boolean(), v.description('Flag that indicates whether the cluster is paused.')),
        ),
        pitEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether the cluster uses continuous cloud backups.'),
            v.metadata({
              externalDocs: {
                description: 'Continuous Cloud Backups',
                url: 'https://docs.atlas.mongodb.com/backup/cloud-backup/overview/',
              },
            }),
          ),
        ),
        providerBackupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether the M10 or higher cluster can perform Cloud Backups. If set to `true`, the cluster can perform backups. If this and `backupEnabled` are set to `false`, the cluster doesn't use MongoDB Cloud backups.",
            ),
          ),
        ),
        providerSettings: v.optional(ClusterProviderSettingsSchema),
        replicaSetScalingStrategy: v.pipe(
          v.optional(v.picklist(['SEQUENTIAL', 'WORKLOAD_TYPE', 'NODE_TYPE']), 'WORKLOAD_TYPE'),
          v.description(
            'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Modify the Replica Set Scaling Mode',
              url: 'https://dochub.mongodb.org/core/scale-nodes',
            },
          }),
        ),
        replicationFactor: v.pipe(
          v.optional(v.union([v.literal(3), v.literal(5), v.literal(7)]), 3),
          v.description(
            'Deprecated: Use `replicationSpecs` instead. Number of members that belong to the replica set. Each member retains a copy of your databases, providing high availability and data redundancy.',
          ),
          v.metadata({ deprecated: true }),
        ),
        replicationSpec: v.optional(
          v.pipe(
            v.record(v.string(), RegionSpecSchema),
            v.description('Physical location where MongoDB Cloud provisions cluster nodes.'),
          ),
        ),
        replicationSpecs: v.optional(
          v.pipe(
            v.array(LegacyReplicationSpecSchema),
            v.description(
              'List of settings that configure your cluster regions.\n\n- For Global Clusters, each object in the array represents one zone where MongoDB Cloud deploys your clusters nodes.\n- For non-Global sharded clusters and replica sets, the single object represents where MongoDB Cloud deploys your clusters nodes.',
            ),
          ),
        ),
        rootCertType: v.pipe(
          v.optional(v.literal('ISRGROOTX1'), 'ISRGROOTX1'),
          v.description(
            'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
          ),
        ),
        srvAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Connection string that you can use to connect to the cluster. The `+srv` modifier forces the connection to use Transport Layer Security (TLS). The `mongoURI` parameter lists additional options.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        stateName: v.optional(
          v.pipe(
            v.picklist(['IDLE', 'CREATING', 'UPDATING', 'DELETING', 'REPAIRING']),
            v.description(
              'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
          ),
        ),
        versionReleaseSystem: v.pipe(
          v.optional(v.picklist(['LTS', 'CONTINUOUS']), 'LTS'),
          v.description(
            'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
          ),
        ),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameClusterViewDatabaseNameCollectionNameCollStatsMeasurements:
    t.procedure
      .input(
        v.object({
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          clusterView: v.picklist(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
          databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
          collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
          envelope: v.optional(v.boolean(), false),
          metrics: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
                    'READS_OPS',
                    'READS_LATENCY',
                    'AVERAGE_READS_LATENCY',
                    'READS_P50_VALUE',
                    'READS_P95_VALUE',
                    'READS_P99_VALUE',
                    'WRITES_OPS',
                    'WRITES_LATENCY',
                    'AVERAGE_WRITES_LATENCY',
                    'WRITES_P50_VALUE',
                    'WRITES_P95_VALUE',
                    'WRITES_P99_VALUE',
                    'COMMANDS_OPS',
                    'COMMANDS_LATENCY',
                    'AVERAGE_COMMANDS_LATENCY',
                    'COMMANDS_P50_VALUE',
                    'COMMANDS_P95_VALUE',
                    'COMMANDS_P99_VALUE',
                    'TOTAL_OPS',
                    'TOTAL_LATENCY',
                    'AVERAGE_TOTAL_OPS_LATENCY',
                    'TOTAL_OPS_P50_VALUE',
                    'TOTAL_OPS_P95_VALUE',
                    'TOTAL_OPS_P99_VALUE',
                  ]),
                  v.description('Metric requested for the given cluster'),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        }),
      )
      .output(MeasurementsCollStatsLatencyClusterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameClusterViewCollStatsNamespaces: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        clusterView: v.picklist(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
        envelope: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
      }),
    )
    .output(CollStatsRankedNamespacesViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAdaptiveSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
      }),
    )
    .output(AdaptiveSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameAdaptiveSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
        adaptiveSettingsOverrides: v.optional(AdaptiveSettingsOverridesSchema),
      }),
    )
    .output(AdaptiveSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInference: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(AutoEmbeddingInferenceScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInference: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        configured: v.optional(AutoEmbeddingInferenceScopeUpdateRequestConfiguredSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceOperations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceOperationsOperationId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          operationId: v.string(),
        }),
      )
      .output(OperationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceReset: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameAutoScalingConfiguration: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ClusterDescriptionAutoScalingModeConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupExports: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedApiAtlasDiskBackupExportJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameBackupExports: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        customData: v.optional(
          v.pipe(
            v.array(BackupLabelSchema),
            v.description(
              'Collection of key-value pairs that represent custom data to add to the metadata file that MongoDB Cloud uploads to the bucket when the export job finishes.',
            ),
          ),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the Export Bucket.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the Cloud Backup Snapshot to export.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
        ),
      }),
    )
    .output(DiskBackupExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupExportsExportId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        exportId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(DiskBackupExportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedCloudBackupRestoreJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        cancelled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether someone canceled this restore job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        components: v.optional(
          v.pipe(
            v.array(DiskBackupRestoreMemberSchema),
            v.description(
              'Information on the restore job for each replica set in the sharded cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deliveryType: v.pipe(
          v.picklist(['automated', 'download', 'pointInTime']),
          v.description('Human-readable label that categorizes the restore job to create.'),
        ),
        deliveryUrl: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  'One Uniform Resource Locator that points to the compressed snapshot files for manual download.',
                ),
              ),
            ),
            v.description(
              'One or more Uniform Resource Locators (URLs) that point to the compressed snapshot files for manual download. MongoDB Cloud returns this parameter when `"deliveryType" : "download"`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        desiredTimestamp: v.optional(ApiBSONTimestampViewSchema),
        expired: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether the restore job expired.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when the restore job expires. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        failed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether the restore job failed.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        finishedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when the restore job completed. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal character string that identifies the restore job.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        oplogInc: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'Oplog operation number from which you want to restore this snapshot. This number represents the second part of an Oplog timestamp. The resource returns this parameter when `"deliveryType" : "pointInTime"` and `oplogTs` exceeds `0`.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        oplogTs: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1199145600),
            ),
            v.description(
              'Date and time from which you want to restore this snapshot. This parameter expresses this timestamp in the number of seconds that have elapsed since the UNIX epoch. This number represents the first part of an Oplog timestamp. The resource returns this parameter when `"deliveryType" : "pointInTime"` and `oplogTs` exceeds `0`.',
            ),
          ),
        ),
        pointInTimeUTCSeconds: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1199145600),
            ),
            v.description(
              'Date and time from which MongoDB Cloud restored this snapshot. This parameter expresses this timestamp in the number of seconds that have elapsed since the UNIX epoch. The resource returns this parameter when `"deliveryType" : "pointInTime"` and `pointInTimeUTCSeconds` exceeds `0`.',
            ),
          ),
        ),
        privateDownloadDeliveryUrls: v.optional(
          v.pipe(
            v.array(ApiPrivateDownloadDeliveryUrlSchema),
            v.description(
              'One or more Uniform Resource Locators (URLs) that point to the compressed snapshot files for manual download and the corresponding private endpoint(s). MongoDB Cloud returns this parameter when `"deliveryType" : "download"` and the download can be performed privately.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        snapshotId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal character string that identifies the snapshot.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        targetClusterName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
            v.description(
              'Human-readable label that identifies the target cluster to which the restore job restores the snapshot. The resource returns this parameter when `"deliveryType":` `"automated"`. Required for `automated` and `pointInTime` restore types.',
            ),
          ),
        ),
        targetGroupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the target project for the specified `targetClusterName`. Required for `automated` and `pointInTime` restore types.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud took the snapshot associated with `snapshotId`. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DiskBackupSnapshotRestoreJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobsRestoreJobId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        restoreJobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(DiskBackupSnapshotRestoreJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobsRestoreJobId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        restoreJobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(DiskBackupSnapshotScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(DiskBackupSnapshotScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        autoExportEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether MongoDB Cloud automatically exports Cloud Backup Snapshots to the Export Bucket.',
            ),
          ),
        ),
        clusterId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the cluster with the Snapshot you want to return.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        copyPolicyItemsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether copy settings use `copyPolicyItems` instead of `frequencies`. When true, requests must supply `copyPolicyItems` and responses return `copyPolicyItems` only. When false or omitted, requests must supply `frequencies` and responses return `frequencies` only.',
            ),
          ),
        ),
        copySettings: v.optional(
          v.pipe(
            v.array(DiskBackupCopySettingSchema),
            v.description(
              'List that contains a document for each copy setting item in the desired backup policy.',
            ),
          ),
        ),
        deleteCopiedBackups: v.optional(
          v.pipe(
            v.array(DeleteCopiedBackupsSchema),
            v.description(
              'List that contains a document for each deleted copy setting whose backup copies you want to delete.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        deleteCopySnapshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to delete Snapshot copies that MongoDB Cloud took previously when their associated `copyPolicyItems` are removed from a `copySetting`. This option requires `copyPolicyItemsEnabled` to be true.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        deleteSnapshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to delete Snapshots that MongoDB Cloud took previously when deleting the associated backup policy.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        export: v.optional(AutoExportPolicyViewSchema),
        extraRetentionSettings: v.optional(
          v.pipe(
            v.array(ExtraRetentionSettingSchema),
            v.description(
              'List that contains a document for each extra retention setting item in the desired backup policy.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        nextSnapshot: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud takes the next Snapshot. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        policies: v.pipe(
          v.pipe(v.array(AdvancedDiskBackupSnapshotSchedulePolicySchema), v.maxLength(1)),
          v.description('Rules set for this backup schedule.'),
        ),
        referenceHourOfDay: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Hour of day in Coordinated Universal Time (UTC) that represents when MongoDB Cloud takes the Snapshot.',
            ),
          ),
        ),
        referenceMinuteOfHour: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Minute of the `referenceHourOfDay` that represents when MongoDB Cloud takes the Snapshot.',
            ),
          ),
        ),
        restoreWindowDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of previous days that you can restore back to with Continuous Cloud Backup accuracy. You must specify a positive, non-zero integer. This parameter applies to continuous Cloud Backups only.',
            ),
          ),
        ),
        updateCopySnapshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to apply the retention changes for updated copy policy items to Snapshot copies that MongoDB Cloud took previously.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        updateSnapshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to apply the retention changes in the updated backup policy to Snapshots that MongoDB Cloud took previously.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        useOrgAndGroupNamesInExportPrefix: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to use organization and project names instead of organization and project UUIDs in the path to the metadata files that MongoDB Cloud uploads to your Export Bucket.',
            ),
          ),
        ),
      }),
    )
    .output(DiskBackupSnapshotScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshots: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        pointInTimeUtcSeconds: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        oplogTs: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        oplogInc: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(PaginatedCloudBackupReplicaSetViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshots: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable phrase or sentence that explains the purpose of the snapshot. The resource returns this parameter when `"status" : "onDemand"`.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        retentionInDays: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'Number of days that MongoDB Cloud should retain the on-demand snapshot. Must be at least **1**.',
            ),
          ),
        ),
      }),
    )
    .output(DiskBackupSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(DiskBackupReplicaSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        retentionUnit: v.pipe(
          v.picklist(['DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
          v.description('Quantity of time in which MongoDB Cloud measures snapshot retention.'),
        ),
        retentionValue: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number that indicates the amount of days, weeks, months, or years that MongoDB Cloud retains the snapshot. For less frequent policy items, MongoDB Cloud requires that you specify a value greater than or equal to the value specified for more frequent policy items. If the hourly policy item specifies a retention of two days, specify two days or greater for the retention of the weekly policy item.',
          ),
          v.metadata({ examples: [5] }),
        ),
      }),
    )
    .output(DiskBackupReplicaSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabases: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(PaginatedApiAtlasDiskBackupDatabaseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseName:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          databaseName: v.string(),
        }),
      )
      .output(DiskBackupDatabaseResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseNameCollections:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          includeCount: v.optional(v.boolean(), true),
          itemsPerPage: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            100,
          ),
          pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          databaseName: v.string(),
        }),
      )
      .output(PaginatedApiAtlasDiskBackupCollectionViewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseNameCollectionsCollectionName:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          databaseName: v.string(),
          collectionName: v.string(),
        }),
      )
      .output(DiskBackupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusterSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(DiskBackupShardedClusterSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusterSnapshotId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusters: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedCloudBackupShardedClusterSnapshotViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupCheckpoints: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedApiAtlasCheckpointViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameBackupCheckpointsCheckpointId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        checkpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ApiAtlasCheckpointViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PinnedNamespacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespaces: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'Human-readable label that identifies the namespace on the specified host or cluster. The resource expresses this parameter value as `<database>.<collection>`.',
                  ),
                  v.metadata({ writeOnly: true }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of namespace strings (combination of database and collection) on the specified host or cluster.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(PinnedNamespacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespaces: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'Human-readable label that identifies the namespace on the specified host or cluster. The resource expresses this parameter value as `<database>.<collection>`.',
                  ),
                  v.metadata({ writeOnly: true }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of namespace strings (combination of database and collection) on the specified host or cluster.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(PinnedNamespacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsUnpin: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespaces: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'Human-readable label that identifies the namespace on the specified host or cluster. The resource expresses this parameter value as `<database>.<collection>`.',
                  ),
                  v.metadata({ writeOnly: true }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of namespace strings (combination of database and collection) on the specified host or cluster.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(PinnedNamespacesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedApiAtlasCollectionRestoreJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionSuffix: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional suffix applied to restored collection names.'),
          ),
        ),
        collections: v.optional(
          v.pipe(
            v.pipe(v.array(ApiAtlasRestoreCollectionNamespaceViewSchema), v.maxLength(100)),
            v.description('List of collections to restore (up to 100 items).'),
          ),
        ),
        databaseSuffix: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional suffix applied to restored database names.'),
          ),
        ),
        databases: v.optional(
          v.pipe(
            v.pipe(v.array(ApiAtlasRestoreDatabaseNamespaceViewSchema), v.maxLength(100)),
            v.description('List of databases to restore (up to 100 items).'),
          ),
        ),
        indexStrategy: v.pipe(
          v.picklist(['ALL', 'NONE', 'ALL_EXCEPT_TTL']),
          v.description('Strategy for restoring indexes (all, none, or all except TTL).'),
        ),
        oplogInc: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Oplog increment for point-in-time restore.'),
          ),
        ),
        oplogTs: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Oplog timestamp (seconds part) for point-in-time restore.'),
          ),
        ),
        pointInTimeUtcSeconds: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Point-in-time restore time in seconds since UNIX epoch.'),
          ),
        ),
        snapshotId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('ID of the snapshot to restore.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        targetClusterName: v.pipe(v.string(), v.description('Target cluster name.')),
        targetGroupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description('Unique 24-hexadecimal digit string that identifies the target group.'),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        writeStrategy: v.pipe(
          v.picklist(['CREATE_NEW', 'OVERWRITE_EXISTING']),
          v.description(
            'Strategy for writing data on the target (create as new or overwrite existing). With `OVERWRITE_EXISTING`, any writes to the affected databases or collections during the restore will be lost when the existing namespaces are dropped and replaced. To avoid data loss, stop writes to the affected namespaces before starting the restore.',
          ),
        ),
      }),
    )
    .output(ApiAtlasCollectionRestoreJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(ApiAtlasCollectionRestoreJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobIdCollections: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        state: v.optional(
          v.pipe(
            v.picklist([
              'NOT_STARTED',
              'IN_PROGRESS',
              'FINALIZING',
              'NOT_FOUND',
              'UNSUPPORTED',
              'SUCCESSFUL',
              'ROLLBACK',
              'NOT_RESTORED',
              'FAILED',
            ]),
            v.description('Current state of this collection within the restore job.'),
          ),
        ),
        sourceNamespace: v.optional(v.string()),
        targetNamespace: v.optional(v.string()),
      }),
    )
    .output(PaginatedApiAtlasCollectionRestoreCollectionStateViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobIdCollectionsSourceNamespace:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          sourceNamespace: v.string(),
        }),
      )
      .output(ApiAtlasCollectionRestoreCollectionStateResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexes: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies the collection that contains one or more Atlas Search indexes.',
          ),
        ),
        database: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies the database that contains the collection with one or more Atlas Search indexes.',
          ),
        ),
        indexID: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies this Atlas Search index.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies this index. Within each namespace, names of all indexes in the namespace must be unique.',
          ),
        ),
        numPartitions: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Number of index partitions. Allowed values are [1, 2, 4].'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['IN_PROGRESS', 'STEADY', 'FAILED', 'MIGRATING', 'STALE', 'PAUSED']),
            v.description(
              'Condition of the search index when you made this request.\n\n- `IN_PROGRESS`: Atlas is building or re-building the index after an edit.\n- `STEADY`: You can use this search index.\n- `FAILED`: Atlas could not build the index.\n- `MIGRATING`: Atlas is upgrading the underlying cluster tier and migrating indexes.\n- `PAUSED`: The cluster is paused.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        storedSource: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "Flag that indicates whether to store all fields (true) on Atlas Search. By default, Atlas doesn't store (false) the fields on Atlas Search.  Alternatively, you can specify an object that only contains the list of fields to store (include) or not store (exclude) on Atlas Search. Note that storing all fields (true) is not allowed for vector search indexes. To learn more, see documentation.",
            ),
            v.metadata({
              examples: [{ 'include | exclude': ['field1', 'field2'] }],
              externalDocs: {
                description: 'Stored Source Fields',
                url: 'https://dochub.mongodb.org/core/atlas-search-stored-source',
              },
            }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['search', 'vectorSearch']),
            v.description('Type of the index. Default type is search.'),
          ),
        ),
      }),
    )
    .output(ClusterSearchIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesDatabaseNameCollectionName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.array(ClusterSearchIndexSchema),
        v.description('List of Atlas Search indexes that MongoDB Cloud returns for this request.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(ClusterSearchIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        collectionName: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies the collection that contains one or more Atlas Search indexes.',
          ),
        ),
        database: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies the database that contains the collection with one or more Atlas Search indexes.',
          ),
        ),
        indexID: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies this Atlas Search index.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies this index. Within each namespace, names of all indexes in the namespace must be unique.',
          ),
        ),
        numPartitions: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Number of index partitions. Allowed values are [1, 2, 4].'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['IN_PROGRESS', 'STEADY', 'FAILED', 'MIGRATING', 'STALE', 'PAUSED']),
            v.description(
              'Condition of the search index when you made this request.\n\n- `IN_PROGRESS`: Atlas is building or re-building the index after an edit.\n- `STEADY`: You can use this search index.\n- `FAILED`: Atlas could not build the index.\n- `MIGRATING`: Atlas is upgrading the underlying cluster tier and migrating indexes.\n- `PAUSED`: The cluster is paused.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        storedSource: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "Flag that indicates whether to store all fields (true) on Atlas Search. By default, Atlas doesn't store (false) the fields on Atlas Search.  Alternatively, you can specify an object that only contains the list of fields to store (include) or not store (exclude) on Atlas Search. Note that storing all fields (true) is not allowed for vector search indexes. To learn more, see documentation.",
            ),
            v.metadata({
              examples: [{ 'include | exclude': ['field1', 'field2'] }],
              externalDocs: {
                description: 'Stored Source Fields',
                url: 'https://dochub.mongodb.org/core/atlas-search-stored-source',
              },
            }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['search', 'vectorSearch']),
            v.description('Type of the index. Default type is search.'),
          ),
        ),
      }),
    )
    .output(ClusterSearchIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWrites: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(GeoShardingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesCustomZoneMapping: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        customZoneMappings: v.pipe(
          v.array(ZoneMappingSchema),
          v.description(
            'List that contains comma-separated key value pairs to map zones to geographic regions. These pairs map an ISO 3166-1a2 location code, with an ISO 3166-2 subdivision code when possible, to the human-readable label for the desired custom zone. MongoDB Cloud maps the ISO 3166-1a2 code to the nearest geographical zone by default. Include this parameter to override the default mappings.\n\nThis parameter returns an empty object if no custom zones exist.',
          ),
        ),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesCustomZoneMapping: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesManagedNamespaces: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collection: v.pipe(
          v.string(),
          v.description(
            'Human-readable label of the collection to manage for this Global Cluster.',
          ),
        ),
        customShardKey: v.pipe(
          v.string(),
          v.description(
            'Database parameter used to divide the *collection* into shards. Global clusters require a compound shard key. This compound shard key combines the location parameter and the user-selected custom key.',
          ),
        ),
        db: v.pipe(
          v.string(),
          v.description('Human-readable label of the database to manage for this Global Cluster.'),
        ),
        isCustomShardKeyHashed: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether someone hashed the custom shard key for the specified collection. If you set this value to `false`, MongoDB Cloud uses ranged sharding.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Hashed Shard Keys',
              url: 'https://www.mongodb.com/docs/manual/reference/method/sh.shardCollection/#hashed-shard-keys',
            },
          }),
        ),
        isShardKeyUnique: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether someone [hashed](https://www.mongodb.com/docs/manual/reference/method/sh.shardCollection/#hashed-shard-keys) the custom shard key. If this parameter returns `false`, this cluster uses [ranged sharding](https://www.mongodb.com/docs/manual/core/ranged-sharding/).',
          ),
        ),
        numInitialChunks: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(8192n),
            ),
            v.description(
              'Minimum number of chunks to create initially when sharding an empty collection with a [hashed shard key](https://www.mongodb.com/docs/manual/core/hashed-sharding/).',
            ),
            v.metadata({
              externalDocs: {
                description: 'Global Cluster Sharding',
                url: 'https://www.mongodb.com/docs/atlas/shard-global-collection/',
              },
            }),
          ),
        ),
        presplitHashedZones: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether MongoDB Cloud should create and distribute initial chunks for an empty or non-existing collection. MongoDB Cloud distributes data based on the defined zones and zone ranges for the collection.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Hashed Shard Key',
              url: 'https://www.mongodb.com/docs/manual/core/hashed-sharding/',
            },
          }),
        ),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesManagedNamespaces: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        db: v.optional(v.string()),
        collection: v.optional(v.string()),
      }),
    )
    .output(GeoShardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameIndex: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collation: v.optional(CollationSchema),
        collection: v.pipe(
          v.string(),
          v.description(
            'Human-readable label of the collection for which MongoDB Cloud creates an index.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        db: v.pipe(
          v.string(),
          v.description(
            'Human-readable label of the database that holds the collection on which MongoDB Cloud creates an index.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        keys: v.pipe(
          v.array(
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description(
                    'Key-value pair that sets the parameter to index as the key and the type of index as its value. To create a [multi-key index](https://docs.mongodb.com/manual/core/index-multikey/), list each parameter in its own object within this array.',
                  ),
                  v.metadata({
                    externalDocs: {
                      description: 'Index Types',
                      url: 'https://docs.mongodb.com/manual/indexes/#index-types',
                    },
                    writeOnly: true,
                  }),
                ),
              ),
              v.description(
                'Key-value pair that sets the parameter to index as the key and the type of index as its value. To create a [multi-key index](https://docs.mongodb.com/manual/core/index-multikey/), list each parameter in its own object within this array.',
              ),
              v.metadata({
                externalDocs: {
                  description: 'Index Types',
                  url: 'https://docs.mongodb.com/manual/indexes/#index-types',
                },
                writeOnly: true,
              }),
            ),
          ),
          v.description(
            'List that contains one or more objects that describe the parameters that you want to index.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        options: v.optional(IndexOptionsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchives: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedOnlineArchiveViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchives: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        _id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the online archive.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        collName: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies the collection for which you created the online archive.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        collectionType: v.pipe(
          v.optional(v.picklist(['TIMESERIES', 'STANDARD']), 'STANDARD'),
          v.description(
            'Classification of MongoDB database collection that you want to return.\n\nIf you set this parameter to `TIMESERIES`, set `"criteria.type" : "date"` and `"criteria.dateFormat" : "ISODATE"`.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        criteria: CriteriaViewSchema,
        dataExpirationRule: v.optional(DataExpirationRuleViewSchema),
        dataProcessRegion: v.optional(CreateDataProcessRegionViewSchema),
        dataSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the dataset that Atlas generates for this online archive.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        dbName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description(
            'Human-readable label of the database that contains the collection that contains the online archive.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        partitionFields: v.optional(
          v.pipe(
            v.pipe(v.array(PartitionFieldViewSchema), v.minLength(1)),
            v.description(
              "List that contains document parameters to use to logically divide data within a collection. Partitions provide a coarse level of filtering of the underlying collection data. To divide your data, specify parameters that you frequently query. If you specified `criteria.type`: `DATE` in the Create One Online Archive endpoint, then you can specify up to three parameters by which to query. One of these parameters must be the `DATE` value, which is required in this case. If you specified `criteria.type`: `CUSTOM` in the Create One Online Archive endpoint, then you can specify up to two parameters by which to query. Queries that don't use `criteria.type`: `DATE` or `criteria.type`: `CUSTOM` parameters cause MongoDB to scan a full collection of all archived documents. This takes more time and increases your costs.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether this online archive exists in the paused state. A request to resume fails if the collection has another active online archive. To pause an active online archive or resume a paused online archive, you must include this parameter. To pause an active archive, set this to **true**. To resume a paused archive, set this to **false**.',
            ),
          ),
        ),
        schedule: v.optional(OnlineArchiveScheduleSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'ACTIVE', 'PAUSING', 'PAUSED', 'DELETED', 'ORPHANED']),
            v.description(
              "Phase of the process to create this online archive when you made this request.\n\n| State       | Indication |\n|-------------|------------|\n| `PENDING`   | MongoDB Cloud has queued documents for archive. Archiving hasn't started. |\n| `ARCHIVING` | MongoDB Cloud started archiving documents that meet the archival criteria. |\n| `IDLE`      | MongoDB Cloud waits to start the next archival job. |\n| `PAUSING`   | Someone chose to stop archiving. MongoDB Cloud finishes the running archival job then changes the state to `PAUSED` when that job completes. |\n| `PAUSED`    | MongoDB Cloud has stopped archiving. Archived documents can be queried. The specified archiving operation on the active cluster cannot archive additional documents. You can resume archiving for paused archives at any time. |\n| `ORPHANED`  | Someone has deleted the collection associated with an active or paused archive. MongoDB Cloud doesn't delete the archived data. You must manually delete the online archives associated with the deleted collection. |\n| `DELETED`   | Someone has deleted the archive was deleted. When someone deletes an online archive, MongoDB Cloud removes all associated archived documents from the cloud object storage. |",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(BackupOnlineArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        archiveId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(BackupOnlineArchiveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        archiveId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        archiveId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        _id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the online archive.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        collName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the collection for which you created the online archive.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        collectionType: v.pipe(
          v.optional(v.picklist(['TIMESERIES', 'STANDARD']), 'STANDARD'),
          v.description(
            'Classification of MongoDB database collection that you want to return.\n\nIf you set this parameter to `TIMESERIES`, set `"criteria.type" : "date"` and `"criteria.dateFormat" : "ISODATE"`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        criteria: v.optional(CriteriaViewSchema),
        dataExpirationRule: v.optional(DataExpirationRuleViewSchema),
        dataProcessRegion: v.optional(DataProcessRegionViewSchema),
        dataSetName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the dataset that Atlas generates for this online archive.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        dbName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label of the database that contains the collection that contains the online archive.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        partitionFields: v.optional(
          v.pipe(
            v.pipe(v.array(PartitionFieldViewSchema), v.minLength(1)),
            v.description(
              "List that contains document parameters to use to logically divide data within a collection. Partitions provide a coarse level of filtering of the underlying collection data. To divide your data, specify parameters that you frequently query. If you specified `criteria.type`: `DATE` in the Create One Online Archive endpoint, then you can specify up to three parameters by which to query. One of these parameters must be the `DATE` value, which is required in this case. If you specified `criteria.type`: `CUSTOM` in the Create One Online Archive endpoint, then you can specify up to two parameters by which to query. Queries that don't use `criteria.type`: `DATE` or `criteria.type`: `CUSTOM` parameters cause MongoDB to scan a full collection of all archived documents. This takes more time and increases your costs.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether this online archive exists in the paused state. A request to resume fails if the collection has another active online archive. To pause an active online archive or resume a paused online archive, you must include this parameter. To pause an active archive, set this to **true**. To resume a paused archive, set this to **false**.',
            ),
          ),
        ),
        schedule: v.optional(OnlineArchiveScheduleSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'ACTIVE', 'PAUSING', 'PAUSED', 'DELETED', 'ORPHANED']),
            v.description(
              "Phase of the process to create this online archive when you made this request.\n\n| State       | Indication |\n|-------------|------------|\n| `PENDING`   | MongoDB Cloud has queued documents for archive. Archiving hasn't started. |\n| `ARCHIVING` | MongoDB Cloud started archiving documents that meet the archival criteria. |\n| `IDLE`      | MongoDB Cloud waits to start the next archival job. |\n| `PAUSING`   | Someone chose to stop archiving. MongoDB Cloud finishes the running archival job then changes the state to `PAUSED` when that job completes. |\n| `PAUSED`    | MongoDB Cloud has stopped archiving. Archived documents can be queried. The specified archiving operation on the active cluster cannot archive additional documents. You can resume archiving for paused archives at any time. |\n| `ORPHANED`  | Someone has deleted the collection associated with an active or paused archive. MongoDB Cloud doesn't delete the archived data. You must manually delete the online archives associated with the deleted collection. |\n| `DELETED`   | Someone has deleted the archive was deleted. When someone deletes an online archive, MongoDB Cloud removes all associated archived documents from the cloud object storage. |",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(BackupOnlineArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesQueryLogsGz: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1199145600n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1199145600n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        archiveOnly: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ClusterOutageSimulationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud expires the outage simulation. This parameter expresses its value in the ISO 8601 timestamp format in UTC. If not provided, defaults to 3 days from the start date.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal character string that identifies the outage simulation.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        outageFilters: v.optional(
          v.pipe(
            v.pipe(v.array(AtlasClusterOutageSimulationOutageFilterSchema), v.minLength(1)),
            v.description('List of settings that specify the type of cluster outage simulation.'),
          ),
        ),
        startRequestDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud started the regional outage simulation. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'START_REQUESTED',
              'STARTING',
              'SIMULATING',
              'RECOVERY_REQUESTED',
              'RECOVERING',
              'COMPLETE',
            ]),
            v.description(
              'Phase of the outage simulation.\n\n| State       | Indication |\n|-------------|------------|\n| `START_REQUESTED`    | User has requested cluster outage simulation.|\n| `STARTING`           | MongoDB Cloud is starting cluster outage simulation.|\n| `SIMULATING`         | MongoDB Cloud is simulating cluster outage.|\n| `RECOVERY_REQUESTED` | User has requested recovery from the simulated outage.|\n| `RECOVERING`         | MongoDB Cloud is recovering the cluster from the simulated outage.|\n| `COMPLETE`           | MongoDB Cloud has completed the cluster outage simulation.|',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ClusterOutageSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ClusterOutageSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedOverloadProtectionSimulationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        durationSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Duration of the overload protection simulation in seconds.'),
        ),
      }),
    )
    .output(OverloadProtectionSimulationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulationsSimulationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        simulationId: v.string(),
      }),
    )
    .output(OverloadProtectionSimulationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulationsSimulationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        simulationId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorDropIndexSuggestions: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), true),
      }),
    )
    .output(EnvelopedDropIndexSuggestionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorSchemaAdvice: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), true),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(EnvelopedSchemaAdvisorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorSuggestedIndexes: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), true),
        processIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
            ),
          ),
        ),
        namespaces: v.optional(v.array(v.string())),
        since: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    )
    .output(EnvelopedPerformanceAdvisorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStrings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
        status: v.optional(v.picklist(['PENDING', 'AVAILABLE', 'FAILED'])),
        managementType: v.optional(v.picklist(['SELF_MANAGED', 'IMPORTED'])),
      }),
    )
    .output(PaginatedPrivateEndpointConnectionStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStrings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Human-readable label of at most 64 characters that identifies this private endpoint connection string. You can change this label without changing the connection string.',
          ),
          v.metadata({ examples: ['reporting-vpc'] }),
        ),
        optimizedModeEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether this private endpoint connection string uses the optimized load-balanced mode. This mode requires a sharded cluster and a private endpoint selection that satisfies the optimized connection string requirements.',
          ),
        ),
        privateEndpointIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(512)),
                v.description(
                  'Unique string of at most 512 characters that identifies one private endpoint. The format depends on the cloud provider: for Amazon Web Services, this value is a private endpoint ID; for Azure, this value is a resource ID; for Google Cloud, this value is either the forwarding rule name of a port mapped Private Service Connect endpoint or the endpoint group name of a legacy Private Service Connect endpoint group.',
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(50),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'Set of private endpoints that this connection string covers. MongoDB Cloud stores this set as a snapshot of your selection and never adds newly created private endpoints to it. The set accepts at most one private endpoint per cloud provider region, and can include private endpoints that the cluster does not use yet. Order is not significant and MongoDB Cloud rejects duplicate values.',
          ),
        ),
      }),
    )
    .output(PrivateEndpointConnectionStringResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.string(),
          connectionStringId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .output(PrivateEndpointConnectionStringResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.string(),
          connectionStringId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.string(),
          connectionStringId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
              v.description(
                'Human-readable label of at most 64 characters that identifies this private endpoint connection string. You can change this label without changing the connection string.',
              ),
              v.metadata({ examples: ['reporting-vpc'] }),
            ),
          ),
          privateEndpointIds: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(512)),
                    v.description(
                      'Unique string of at most 512 characters that identifies one private endpoint. The format depends on the cloud provider: for Amazon Web Services, this value is a private endpoint ID; for Azure, this value is a resource ID; for Google Cloud, this value is either the forwarding rule name of a port mapped Private Service Connect endpoint or the endpoint group name of a legacy Private Service Connect endpoint group.',
                    ),
                  ),
                ),
                v.minLength(1),
                v.maxLength(50),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description(
                'Set of private endpoints that this connection string covers. MongoDB Cloud replaces the stored snapshot with this set and never adds newly created private endpoints to it. The set accepts at most one private endpoint per cloud provider region, and can include private endpoints that the cluster does not use yet. Order is not significant and MongoDB Cloud rejects duplicate values.',
              ),
            ),
          ),
        }),
      )
      .output(PrivateEndpointConnectionStringResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameProcessArgs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ClusterDescriptionProcessArgsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameProcessArgs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        changeStreamOptionsPreAndPostImagesExpireAfterSeconds: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            -1,
          ),
          v.description('The minimum pre- and post-image retention time in seconds.'),
          v.metadata({
            externalDocs: {
              description:
                'This option corresponds to the ``changeStreamOptions.preAndPostImages.expireAfterSeconds`` cluster parameter. This setting controls the retention policy of change stream pre- and post-images. Pre- and post-images are the versions of a document before and after document modification, respectively. ``expireAfterSeconds`` controls how long MongoDB retains pre- and post-images. When set to -1 (off), MongoDB uses the default retention policy: pre- and post-images are retained until the corresponding change stream events are removed from the oplog. To set the minimum pre- and post-image retention time, specify an integer value greater than zero. Setting this too low could increase the risk of interrupting Realm sync or triggers processing. The default value is -1 (off).',
              url: 'https://www.mongodb.com/docs/upcoming/reference/cluster-parameters/changeStreamOptions/#mongodb-parameter-param.changeStreamOptions.preAndPostImages.expireAfterSeconds',
            },
          }),
        ),
        chunkMigrationConcurrency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of threads on the source shard and the receiving shard for chunk migration. The number of threads should not exceed the half the total number of CPU cores in the sharded cluster.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `chunkMigrationConcurrency` `mongod` configuration file option.',
                url: 'https://www.mongodb.com/docs/manual/reference/parameters/#mongodb-parameter-param.chunkMigrationConcurrency',
              },
            }),
          ),
        ),
        customOpensslCipherConfigTls12: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384',
                'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256',
              ]),
            ),
            v.description(
              'The custom OpenSSL cipher suite list for TLS 1.2. Requires `tlsCipherConfigMode` = `CUSTOM`; when `tlsCipherConfigMode` is omitted, supplying a non-empty list infers `CUSTOM`.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `opensslCipherConfig` `mongod` configuration file option.',
                url: 'https://www.mongodb.com/docs/manual/reference/parameters/#mongodb-parameter-param.opensslCipherConfig',
              },
            }),
          ),
        ),
        customOpensslCipherConfigTls13: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'TLS_AES_256_GCM_SHA384',
                  'TLS_CHACHA20_POLY1305_SHA256',
                  'TLS_AES_128_GCM_SHA256',
                  'TLS_AES_128_CCM_SHA256',
                ]),
              ),
              v.maxLength(4),
            ),
            v.description(
              'The custom OpenSSL cipher suite list for TLS 1.3. Requires `tlsCipherConfigMode` = `CUSTOM`; when `tlsCipherConfigMode` is omitted, supplying a non-empty list infers `CUSTOM`.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `opensslCipherSuiteConfig` `mongod` configuration file option.',
                url: 'https://www.mongodb.com/docs/manual/reference/parameters/#mongodb-parameter-param.opensslCipherSuiteConfig',
              },
            }),
          ),
        ),
        defaultMaxTimeMS: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Default time limit in milliseconds for individual read operations to complete.',
            ),
            v.metadata({
              externalDocs: {
                description: 'This option corresponds to the `defaultMaxTimeMS` cluster parameter.',
                url: 'https://www.mongodb.com/docs/upcoming/reference/cluster-parameters/defaultMaxTimeMS/',
              },
            }),
          ),
        ),
        defaultReadConcern: v.pipe(
          v.optional(v.picklist(['local', 'available']), 'available'),
          v.description(
            'Default level of acknowledgment requested from MongoDB for read operations set for this cluster.\n\nMongoDB 4.4 clusters default to `available`. MongoDB 5.0 and later clusters default to `local`.',
          ),
          v.metadata({
            externalDocs: {
              description: 'This option corresponds to the global default read concern.',
              url: 'https://docs.mongodb.com/manual/reference/read-concern/',
            },
          }),
        ),
        defaultWriteConcern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default level of acknowledgment requested from MongoDB for write operations when none is specified by the driver.',
            ),
            v.metadata({
              externalDocs: {
                description: 'This option corresponds to the the implicit default write concern.',
                url: 'https://docs.mongodb.com/manual/reference/write-concern/',
              },
            }),
          ),
        ),
        failIndexKeyTooLong: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Deprecated: This parameter has been removed as of [MongoDB 4.4](https://www.mongodb.com/docs/manual/reference/parameters/#mongodb-parameter-param.failIndexKeyTooLong). Flag that indicates whether you can insert or update documents where all indexed entries don't exceed 1024 bytes. If you set this to false, [mongod](https://docs.mongodb.com/upcoming/reference/program/mongod/#mongodb-binary-bin.mongod) writes documents that exceed this limit but doesn't index them.",
          ),
          v.metadata({
            deprecated: true,
            externalDocs: {
              description:
                'This option corresponds to the `failIndexKeyTooLong` `mongod` configuration file option.',
              url: 'https://docs.mongodb.com/upcoming/reference/parameters/#mongodb-parameter-param.failIndexKeyTooLong',
            },
          }),
        ),
        javascriptEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the cluster allows execution of operations that perform server-side executions of JavaScript. When using 8.0+, we recommend disabling server-side JavaScript and using operators of aggregation pipeline as more performant alternative.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to modifying the `security.javascriptEnabled` configuration file option for each `mongod` and `mongos` in the cluster.',
                url: 'https://docs.mongodb.com/upcoming/reference/configuration-options/#mongodb-setting-security.javascriptEnabled',
              },
            }),
          ),
        ),
        minimumEnabledTlsProtocol: v.optional(
          v.pipe(
            v.picklist(['TLS1_2', 'TLS1_3']),
            v.description(
              'Minimum Transport Layer Security (TLS) version that the cluster accepts for incoming connections.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `net.ssl.disabledProtocols` `mongod` configuration file option.',
                url: 'https://docs.mongodb.com/upcoming/reference/configuration-options/#mongodb-setting-net.ssl.disabledProtocols',
              },
            }),
          ),
        ),
        noTableScan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the cluster disables executing any query that requires a collection scan to return results.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `notablescan` `mongod` configuration file option.',
                url: 'https://docs.mongodb.com/upcoming/reference/parameters/#mongodb-parameter-param.notablescan',
              },
            }),
          ),
        ),
        oplogMinRetentionHours: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Minimum retention window for cluster's oplog expressed in hours. A value of null indicates that the cluster uses the default minimum oplog window that MongoDB Cloud calculates.",
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `storage.oplogMinRetentionHours` `mongod` configuration file option.',
                url: 'https://docs.mongodb.com/upcoming/reference/configuration-options/#mongodb-setting-storage.oplogMinRetentionHours',
              },
            }),
          ),
        ),
        oplogSizeMB: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              "Storage limit of cluster's oplog expressed in megabytes. A value of null indicates that the cluster uses the default oplog size that MongoDB Cloud calculates.",
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `replication.oplogSizeMB` `mongod` configuration file option.',
                url: 'https://docs.mongodb.com/upcoming/reference/configuration-options/#mongodb-setting-replication.oplogSizeMB',
              },
            }),
          ),
        ),
        queryStatsLogVerbosity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'May be set to 1 (disabled) or 3 (enabled). When set to 3, Atlas will include redacted and anonymized `$queryStats` output in MongoDB logs. `$queryStats` output does not contain literals or field values. Enabling this setting might impact the performance of your cluster.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `queryStats` component for the `logComponentVerbosity` server parameter.',
                url: 'https://www.mongodb.com/docs/manual/reference/parameters/#mongodb-parameter-param.logComponentVerbosity',
              },
            }),
          ),
        ),
        sampleRefreshIntervalBIConnector: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            0,
          ),
          v.description(
            'Interval in seconds at which the mongosqld process re-samples data to create its relational schema.',
          ),
          v.metadata({
            externalDocs: {
              description:
                'This option corresponds to the `sampleRefreshIntervalSecs` `mongosqld` option.',
              url: 'https://docs.mongodb.com/bi-connector/current/reference/mongosqld/#std-option-mongosqld.--schemaRefreshIntervalSecs',
            },
          }),
        ),
        sampleSizeBIConnector: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            v.description(
              'Number of documents per database to sample when gathering schema information.',
            ),
            v.metadata({
              externalDocs: {
                description: 'This option corresponds to the `sampleSize` `mongosqld` option.',
                url: 'https://docs.mongodb.com/bi-connector/current/reference/mongosqld/#std-option-mongosqld.--sampleSize',
              },
            }),
          ),
        ),
        tlsCipherConfigMode: v.optional(
          v.pipe(
            v.picklist(['CUSTOM', 'DEFAULT']),
            v.description(
              'The TLS cipher suite configuration mode. The default mode uses the default cipher suites. The custom mode allows you to specify custom cipher suites for both TLS 1.2 and TLS 1.3.',
            ),
          ),
        ),
        transactionLifetimeLimitSeconds: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'Lifetime, in seconds, of multi-document transactions. Atlas considers the transactions that exceed this limit as expired and so aborts them through a periodic clean-up process.',
            ),
            v.metadata({
              externalDocs: {
                description:
                  'This option corresponds to the `transactionLifetimeLimitSeconds` `mongod` configuration file option.',
                url: 'https://www.mongodb.com/docs/upcoming/reference/parameters/#mongodb-parameter-param.transactionLifetimeLimitSeconds',
              },
            }),
          ),
        ),
      }),
    )
    .output(ClusterDescriptionProcessArgsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameQuerySampling: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        namespace: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Human-readable label that identifies the namespace (`<database>.<collection>`) on which to sample queries.',
          ),
          v.metadata({ examples: ['sales.orders'] }),
        ),
      }),
    )
    .output(QuerySamplingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQuerySamplingNamespace: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespace: v.pipe(v.string(), v.metadata({ examples: ['sales.orders'] })),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(QuerySamplingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameQuerySamplingNamespace: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespace: v.pipe(v.string(), v.metadata({ examples: ['sales.orders'] })),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapeInsightsQueryShapeHashDetails: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        since: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        processIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
              ),
            ),
            v.maxLength(10),
          ),
        ),
        queryShapeHash: v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/)),
      }),
    )
    .output(QueryStatsDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapeInsightsSummaries: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        since: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        processIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
              ),
            ),
            v.maxLength(10),
          ),
        ),
        namespaces: v.optional(v.pipe(v.array(v.string()), v.maxLength(10))),
        commands: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'find',
                  'distinct',
                  'aggregate',
                  'count',
                  'insert',
                  'update',
                  'delete',
                ]),
              ),
              v.maxLength(7),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
            ),
          ),
        ),
        nSummaries: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          100n,
        ),
        series: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'TOTAL_EXECUTION_TIME',
                  'AVG_EXECUTION_TIME',
                  'EXECUTION_COUNT',
                  'KEYS_EXAMINED',
                  'DOCS_EXAMINED',
                  'DOCS_RETURNED',
                  'TOTAL_TIME_TO_RESPONSE',
                  'AVG_TIME_TO_RESPONSE',
                  'BYTES_READ',
                  'CPU_TIME',
                  'KEYS_EXAMINED_RETURNED',
                  'DOCS_EXAMINED_RETURNED',
                  'LAST_EXECUTION_TIME',
                  'P50_EXECUTION_TIME',
                  'P90_EXECUTION_TIME',
                  'P99_EXECUTION_TIME',
                  'DOCS_MATCHED',
                  'DOCS_MODIFIED',
                  'DOCS_UPSERTED',
                  'DOCS_DELETED',
                  'DOCS_INSERTED',
                  'KEYS_INSERTED',
                  'KEYS_DELETED',
                ]),
              ),
              v.maxLength(23),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
            ),
          ),
        ),
        queryShapeHashes: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/))), v.maxLength(10)),
            v.description(
              'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
            ),
          ),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(QueryStatsSummaryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapes: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        status: v.optional(v.literal('REJECTED'), 'REJECTED'),
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedQueryShapesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapesQueryShapeHash: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        queryShapeHash: v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/)),
      }),
    )
    .output(QueryShapeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapesQueryShapeHash: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        queryShapeHash: v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/)),
        status: v.pipe(
          v.picklist(['REJECTED', 'UNREJECTED']),
          v.description(
            'The rejection status of a query shape. Use REJECTED to prevent the query shape from executing on the cluster, or UNREJECTED to allow it to execute.',
          ),
        ),
      }),
    )
    .output(QueryShapeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameRestartPrimaries: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        batchId: v.optional(v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/))),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedRestoreJobViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        batchId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the batch to which this restore job belongs. This parameter exists only for a sharded cluster restore.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        checkpointId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the sharded cluster checkpoint. The checkpoint represents the point in time back to which you want to restore you data. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`. Use this parameter with sharded clusters only.\n\n- If you set `checkpointId`, you can\'t set `oplogInc`, `oplogTs`, `snapshotId`, or `pointInTimeUTCMillis`.\n- If you provide this parameter, this endpoint restores all data up to this checkpoint to the database you specify in the `delivery` object.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
          ),
        ),
        clusterId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the cluster with the snapshot you want to return. This parameter returns for restore clusters.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when someone requested this restore job. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        delivery: BackupRestoreJobDeliverySchema,
        deploymentJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the an imported deployment job. This parameter exists when restoring from an imported snapshot/cluster shot.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        encryptionEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether someone encrypted the data in the restored snapshot.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hashes: v.optional(
          v.pipe(
            v.array(RestoreJobFileHashSchema),
            v.description(
              'List that contains documents mapping each restore file to a hashed checksum. This parameter applies after you download the corresponding `delivery.url`. If `"methodName" : "HTTP"`, this list contains one object that represents the hash of the `.tar.gz` file.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the restore job.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        masterKeyUUID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Universally Unique Identifier (UUID) that identifies the Key Management Interoperability (KMIP) master key used to encrypt the snapshot data. This parameter applies only when `"encryptionEnabled" : "true"`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        oplogInc: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'Thirty-two-bit incrementing ordinal that represents operations within a given second. When paired with `oplogTs`, this represents the point in time to which MongoDB Cloud restores your data. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`.\n\n- If you set `oplogInc`, you must set `oplogTs`, and can\'t set `checkpointId`, `snapshotId`, or `pointInTimeUTCMillis`.\n- If you provide this parameter, this endpoint restores all data up to and including this Oplog timestamp to the database you specified in the `delivery` object.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        oplogTs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[1-9]\\d{3}-(?:(?:0[1-9]|1[0-2])-(?:0[1-9]|1\\d|2[0-8])|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)|(?:[1-9]\\d(?:0[48]|[2468][048]|[13579][26])|(?:[2468][048]|[13579][26])00)-02-29)T(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d{1,9})?(?:Z|[+-][01]\\d:[0-5]\\d)$/,
              ),
            ),
            v.description(
              'Date and time from which you want to restore this snapshot. This parameter expresses its value in ISO 8601 format in UTC. This represents the first part of an Oplog timestamp. When paired with `oplogInc`, they represent the last database operation to which you want to restore your data. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`. Run a query against `local.oplog.rs` on your replica set to find the desired timestamp.\n\n- If you set `oplogTs`, you must set `oplogInc`, and you can\'t set `checkpointId`, `snapshotId`, or `pointInTimeUTCMillis`.\n- If you provide this parameter, this endpoint restores all data up to and including this Oplog timestamp to the database you specified in the `delivery` object.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        pointInTimeUTCMillis: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1199145600000n),
            ),
            v.description(
              'Timestamp from which you want to restore this snapshot. This parameter expresses its value in the number of milliseconds elapsed since the UNIX epoch. This timestamp must fall within the last 24 hours of the current time. This parameter applies when `"delivery.methodName" : "AUTOMATED_RESTORE"`.\n\n- If you provide this parameter, this endpoint restores all data up to this point in time to the database you specified in the `delivery` object.\n- If you set `pointInTimeUTCMillis`, you can\'t set `oplogInc`, `oplogTs`, `snapshotId`, or `checkpointId`.',
            ),
            v.metadata({
              externalDocs: {
                description: 'UNIX Epoch',
                url: 'https://en.wikipedia.org/wiki/Unix_time',
              },
              writeOnly: true,
            }),
          ),
        ),
        snapshotId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              "Unique 24-hexadecimal digit string that identifies the snapshot to restore. If you set `snapshotId`, you can't set `oplogInc`, `oplogTs`, `pointInTimeUTCMillis`, or `checkpointId`.",
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        statusName: v.optional(
          v.pipe(
            v.picklist(['IN_PROGRESS', 'BROKEN', 'KILLED', 'FINISHED']),
            v.description(
              'Human-readable label that identifies the status of the downloadable file at the time of the request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        timestamp: v.optional(ApiBSONTimestampViewSchema),
      }),
    )
    .output(PaginatedRestoreJobViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobsJobId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(BackupRestoreJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ApiSearchDeploymentResponseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        autoScaling: v.optional(
          v.pipe(
            ApiSearchAutoScalingViewSchema,
            v.description(
              'Settings that let Atlas change the Search Node tier on its own. Bounds apply to the whole deployment, and Atlas scales each region and shard independently within them. Omit to keep autoscaling off.',
            ),
          ),
        ),
        defaultNodeCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(2),
                v.maxValue(32),
              ),
            ),
            v.description(
              'Default number of Search Nodes per region. Applied to a region without an explicit override.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        specs: v.pipe(
          v.pipe(v.array(ApiSearchDeploymentRequestSpecViewSchema), v.minLength(1)),
          v.description(
            'List of settings that configure the Search Nodes for your cluster. Provide one element per region when configuring asymmetric deployments; a single element applies to all regions.',
          ),
        ),
      }),
    )
    .output(ApiSearchDeploymentResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        autoScaling: v.optional(
          v.pipe(
            ApiSearchAutoScalingViewSchema,
            v.description(
              'Settings that let Atlas change the Search Node tier on its own. Bounds apply to the whole deployment, and Atlas scales each region and shard independently within them. Omit to keep autoscaling off.',
            ),
          ),
        ),
        defaultNodeCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(2),
                v.maxValue(32),
              ),
            ),
            v.description(
              'Default number of Search Nodes per region. Applied to a region without an explicit override.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        specs: v.pipe(
          v.pipe(v.array(ApiSearchDeploymentRequestSpecViewSchema), v.minLength(1)),
          v.description(
            'List of settings that configure the Search Nodes for your cluster. Provide one element per region when configuring asymmetric deployments; a single element applies to all regions.',
          ),
        ),
      }),
    )
    .output(ApiSearchDeploymentResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexes: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(
      v.pipe(
        v.array(SearchIndexResponseSchema),
        v.description('List of Atlas Search indexes that MongoDB Cloud returns for this request.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexes: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.pipe(
          v.string(),
          v.description('Label that identifies the collection to create an Atlas Search index in.'),
        ),
        database: v.pipe(
          v.string(),
          v.description(
            'Label that identifies the database that contains the collection to create an Atlas Search index in.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Label that identifies this index. Within each namespace, names of all indexes in the namespace must be unique.',
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['search', 'vectorSearch']),
            v.description('Type of the index. The default type is search.'),
          ),
        ),
      }),
    )
    .output(SearchIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.array(SearchIndexResponseSchema),
        v.description('List of Atlas Search indexes that MongoDB Cloud returns for this request.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          collectionName: v.string(),
          databaseName: v.string(),
          indexName: v.string(),
        }),
      )
      .output(SearchIndexResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          collectionName: v.string(),
          databaseName: v.string(),
          indexName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          collectionName: v.string(),
          databaseName: v.string(),
          indexName: v.string(),
          definition: v.pipe(
            v.union([TextSearchIndexDefinitionSchema, VectorSearchIndexDefinitionSchema]),
            v.description('The index definition to update the search index to.'),
          ),
        }),
      )
      .output(SearchIndexResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(SearchIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        definition: v.pipe(
          v.union([TextSearchIndexDefinitionSchema, VectorSearchIndexDefinitionSchema]),
          v.description('The index definition to update the search index to.'),
        ),
      }),
    )
    .output(SearchIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalyses: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedShardKeyAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalyses: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        includeKeyCharacteristics: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Flag that indicates whether to return the cardinality, frequency and monotonicity of the candidate shard key.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        includeReadWriteDistribution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether to return how reads and writes would be routed across shards under the candidate shard key. This requires query sampling to have collected operations for the namespace.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        namespace: v.pipe(
          v.string(),
          v.description(
            'Combination of the database and collection to analyze, written as `<database>.<collection>`.',
          ),
          v.metadata({ examples: ['sales.orders'] }),
        ),
        shardKey: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.description(
                      'Key-value pair that sets one shard key field as the key and how to index it as its value. Use `1` for an ascending range-based field and `hashed` for a hashed field. MongoDB rejects any other value.',
                    ),
                  ),
                ),
                v.description(
                  'Key-value pair that sets one shard key field as the key and how to index it as its value. Use `1` for an ascending range-based field and `hashed` for a hashed field. MongoDB rejects any other value.',
                ),
              ),
            ),
            v.maxLength(32),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'Candidate shard key, given as one object per shard key field in the order the fields form the key. Field order is significant: `[{"a": "1"}, {"b": "1"}]` and `[{"b": "1"}, {"a": "1"}]` are different shard keys. At most one field may be `hashed`.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesAnalysisId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        analysisId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(ShardKeyAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesOperations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedShardKeyAnalysisOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesOperationsOperationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        operationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(ShardKeyAnalysisOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetrics: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedShardMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsReplicaSetName: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        replicaSetName: v.string(),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(ShardMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsReplicaSetNameMeasurements: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        replicaSetName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/)),
          v.metadata({ examples: ['atlas-12vorz-shard-0'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'SYSTEM_CPU',
                  'SYSTEM_MEMORY',
                  'SYSTEM_NETWORK',
                  'DISK_IOPS',
                  'DISK_LATENCY',
                  'DISK_THROUGHPUT',
                  'DISK_SPACE',
                  'CONNECTIONS',
                  'OPCOUNTERS',
                  'QUEUES',
                  'REPLICATION_LAG',
                ]),
                v.description('One measurement to return.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        granularity: v.optional(
          v.pipe(
            v.picklist(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H']),
            v.metadata({ examples: ['PT1M'] }),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nodeType: v.optional(v.picklist(['ALL', 'PRIMARIES', 'SECONDARIES']), 'ALL'),
      }),
    )
    .output(ShardMeasurementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsListMeasurements: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'SYSTEM_CPU',
                  'SYSTEM_MEMORY',
                  'SYSTEM_NETWORK',
                  'DISK_IOPS',
                  'DISK_LATENCY',
                  'DISK_THROUGHPUT',
                  'DISK_SPACE',
                  'CONNECTIONS',
                  'OPCOUNTERS',
                  'QUEUES',
                  'REPLICATION_LAG',
                ]),
                v.description('One measurement to return.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        granularity: v.optional(
          v.pipe(
            v.picklist(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H']),
            v.metadata({ examples: ['PT1M'] }),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nodeType: v.optional(v.picklist(['ALL', 'PRIMARIES', 'SECONDARIES']), 'ALL'),
      }),
    )
    .output(ClusterShardMeasurementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardingInsights: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(ShardingInsightsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameShardingRecommendations: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(ShardingRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotSchedule: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ApiAtlasSnapshotScheduleViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotSchedule: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        clusterCheckpointIntervalMin: v.pipe(
          v.union([v.literal(15), v.literal(30), v.literal(60)]),
          v.description(
            'Quantity of time expressed in minutes between successive cluster checkpoints. This parameter applies only to sharded clusters. This number determines the granularity of continuous cloud backups for sharded clusters.',
          ),
        ),
        clusterId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the cluster with the snapshot you want to return.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        dailySnapshotRetentionDays: v.pipe(
          v.union([
            v.literal(0),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(15),
            v.literal(30),
            v.literal(60),
            v.literal(90),
            v.literal(120),
            v.literal(180),
            v.literal(360),
          ]),
          v.description(
            'Quantity of time to keep daily snapshots. MongoDB Cloud expresses this value in days. Set this value to `0` to disable daily snapshot retention.',
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        monthlySnapshotRetentionMonths: v.pipe(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(18),
            v.literal(24),
            v.literal(36),
          ]),
          v.description(
            'Number of months that MongoDB Cloud must keep monthly snapshots. Set this value to `0` to disable monthly snapshot retention.',
          ),
        ),
        pointInTimeWindowHours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of hours before the current time from which MongoDB Cloud can create a Continuous Cloud Backup snapshot.',
          ),
        ),
        snapshotIntervalHours: v.pipe(
          v.union([v.literal(6), v.literal(8), v.literal(12), v.literal(24)]),
          v.description('Number of hours that must elapse before taking another snapshot.'),
        ),
        snapshotRetentionDays: v.pipe(
          v.union([v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
          v.description('Number of days that MongoDB Cloud must keep recent snapshots.'),
        ),
        weeklySnapshotRetentionWeeks: v.pipe(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(12),
            v.literal(16),
            v.literal(20),
            v.literal(24),
            v.literal(52),
          ]),
          v.description(
            'Number of weeks that MongoDB Cloud must keep weekly snapshots. Set this value to `0` to disable weekly snapshot retention.',
          ),
        ),
      }),
    )
    .output(ApiAtlasSnapshotScheduleViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshots: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        completed: v.optional(v.picklist(['all', 'true', 'false']), 'true'),
      }),
    )
    .output(PaginatedSnapshotViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(BackupSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the cluster with the snapshots you want to return.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        complete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the snapshot exists. This flag returns `false` while MongoDB Cloud creates the snapshot.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created: v.optional(ApiBSONTimestampViewSchema),
        doNotDelete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether someone can delete this snapshot. You can\'t set `"doNotDelete" : true` and set a timestamp for **expires** in the same request.',
            ),
          ),
        ),
        expires: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud deletes the snapshot. If `"doNotDelete" : true`, MongoDB Cloud removes any value set for this parameter. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the snapshot.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        incremental: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag indicating if this is an incremental or a full snapshot.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastOplogAppliedTimestamp: v.optional(ApiBSONTimestampViewSchema),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        parts: v.optional(
          v.pipe(
            v.array(BackupSnapshotPartSchema),
            v.description(
              'Metadata that describes the complete snapshot.\n\n- For a replica set, this array contains a single document.\n- For a sharded cluster, this array contains one document for each shard plus one document for the config host.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(BackupSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameSqlInterface: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(SqlInterfaceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdClustersClusterNameSqlInterface: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
        status: v.pipe(
          v.picklist(['ON', 'OFF']),
          v.description(
            'Current or desired SQL Interface status for the cluster. The GET endpoint returns OFF when no status is configured.',
          ),
        ),
      }),
    )
    .output(SqlInterfaceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersClusterNameStatus: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ClusterStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameGrantMongoDBEmployeeAccess: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        expirationTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Expiration date for the employee access grant. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
          ),
        ),
        grantType: v.pipe(
          v.picklist([
            'CLUSTER_DATABASE_LOGS',
            'CLUSTER_INFRASTRUCTURE',
            'CLUSTER_INFRASTRUCTURE_AND_APP_SERVICES_SYNC_DATA',
          ]),
          v.description('Level of access to grant to MongoDB Employees.'),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNamePinFeatureCompatibilityVersion: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Expiration date of the fixed FCV. If not specified, the expiration date will default to 4 weeks from the date FCV was originally pinned. Note that this field cannot exceed 4 weeks from the pinned date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameRevokeMongoDBEmployeeAccess: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersClusterNameUnpinFeatureCompatibilityVersion: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersHostNameLogsLogNameGz: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        hostName: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
          ),
        ),
        logName: v.pipe(
          v.picklist(['mongodb', 'mongos', 'mongodb-audit-log', 'mongos-audit-log']),
          v.metadata({
            externalDocs: {
              description: 'Set up Database Auditing',
              url: 'https://docs.atlas.mongodb.com/database-auditing/',
            },
          }),
        ),
        endDate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600n),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600n),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdClustersProviderRegions: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providers: v.optional(v.array(v.string())),
        tier: v.optional(v.string()),
      }),
    )
    .output(PaginatedApiAtlasProviderRegionsViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersTenantUpgrade: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        acceptDataRisksAndForceReplicaSetReconfig: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Reconfiguring a Replica Set during a regional outage',
                url: 'https://dochub.mongodb.org/core/regional-outage-reconfigure-replica-set',
              },
            }),
          ),
        ),
        advancedConfiguration: v.optional(ApiAtlasClusterAdvancedConfigurationViewSchema),
        autoScaling: v.optional(ClusterAutoScalingSettingsSchema),
        backupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether the cluster can perform backups. If set to `true`, the cluster can perform backups. You must set this value to `true` for NVMe clusters. Backup uses Cloud Backups for dedicated clusters and Shared Cluster Backups for tenant clusters. If set to `false`, the cluster doesn't use MongoDB Cloud backups.",
            ),
          ),
        ),
        biConnector: v.optional(BiConnectorSchema),
        clusterType: v.optional(
          v.pipe(
            v.picklist(['REPLICASET', 'SHARDED', 'GEOSHARDED']),
            v.description('Configuration of nodes that comprise the cluster.'),
          ),
        ),
        configServerManagementMode: v.pipe(
          v.optional(v.picklist(['ATLAS_MANAGED', 'FIXED_TO_DEDICATED']), 'ATLAS_MANAGED'),
          v.description(
            "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
          ),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Sharded Cluster Config Servers',
              url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
            },
          }),
        ),
        configServerType: v.optional(
          v.pipe(
            v.picklist(['DEDICATED', 'EMBEDDED']),
            v.description("Describes a sharded cluster's config server type."),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Sharded Cluster Config Servers',
                url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
              },
              readOnly: true,
            }),
          ),
        ),
        connectionStrings: v.optional(ClusterConnectionStringsSchema),
        createDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. This field applies only to flex and shared clusters. You can set it only when you create the cluster, or when you upgrade a flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
            ),
          ),
        ),
        deleteAfterCreationHours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of hours after cluster creation that this cluster will be automatically deleted.\n\nThis field is used to derive `deleteAfterDate` relative to `createDate`.\n\nWhen set to null or zero on cluster creation, the cluster will not be automatically deleted.\n\nWhen set to a positive value on cluster creation, the cluster will be automatically deleted after the specified number of hours.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to null, then existing values are preserved for this & `deleteAfterDate`.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to zero, then `deleteAfterDate` is reset to null (disable auto deletion) regardless of previous configurations.\n\nWhen updating this field on an existing (non-deleted) cluster, and this is set to a positive value, then `createDate` + `deleteAfterCreationHours` must be later than now else the field update is ignored and existing values are preserved for this & `deleteAfterDate`.',
            ),
          ),
        ),
        deleteAfterDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date at which this cluster will be automatically deleted.\n\nThis parameter expresses its value in the ISO 8601 timestamp format in UTC and is derived based on the `createDate` + `deleteAfterCreationHours`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        diskSizeGB: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(10), v.maxValue(4096)),
            v.description(
              'Storage capacity of instance data volumes expressed in gigabytes. Increase this number to add capacity.\n\n This value is not configurable on M0/M2/M5 clusters.\n\n MongoDB Cloud requires this parameter if you set `replicationSpecs`.\n\n If you specify a disk size below the minimum (10 GB), this parameter defaults to the minimum disk size value. \n\n Storage charge calculations depend on whether you choose the default value or a custom value.\n\n The maximum value for disk storage cannot exceed 50 times the maximum RAM for the selected cluster. If you require more storage space, consider upgrading your cluster to a higher tier.',
            ),
          ),
        ),
        diskWarmingMode: v.pipe(
          v.optional(v.picklist(['FULLY_WARMED', 'VISIBLE_EARLIER']), 'FULLY_WARMED'),
          v.description('Disk warming mode selection.'),
          v.metadata({
            externalDocs: {
              description: 'Reduce Secondary Disk Warming Impact',
              url: 'https://docs.atlas.mongodb.com/reference/replica-set-tags/#reduce-secondary-disk-warming-impact',
            },
          }),
        ),
        effectiveDatabaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This field applies only to flex and shared clusters. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        encryptionAtRestProvider: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS', 'AZURE', 'GCP']),
            v.description(
              'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Encryption at Rest using Customer Key Management',
                url: 'https://www.mongodb.com/docs/atlas/security-kms-encryption/',
              },
            }),
          ),
        ),
        featureCompatibilityVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Feature compatibility version of the cluster.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        featureCompatibilityVersionExpirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Feature compatibility version expiration date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        globalClusterSelfManagedSharding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Creating a Global Cluster',
                url: 'https://dochub.mongodb.org/core/global-cluster-management',
              },
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the cluster.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(ComponentLabelSchema),
            v.description(
              "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
            ),
            v.metadata({
              deprecated: true,
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoDBEmployeeAccessGrant: v.optional(EmployeeAccessGrantViewSchema),
        mongoDBMajorVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MongoDB major version of the cluster.\n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLTSVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
            ),
            v.metadata({
              examples: ['5.0'],
              externalDocs: {
                description: 'Available MongoDB Versions in Atlas',
                url: 'https://www.mongodb.com/docs/atlas/reference/faq/database/#which-versions-of-mongodb-do-service-clusters-use-',
              },
            }),
          ),
        ),
        mongoDBVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/([\d]+\.[\d]+\.[\d]+)/)),
            v.description('Version of MongoDB that the cluster runs.'),
            v.metadata({ examples: ['5.0.25'] }),
          ),
        ),
        mongoURI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Base connection string that you can use to connect to the cluster. MongoDB Cloud displays the string only after the cluster starts, not while it builds the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoURIUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when someone last updated the connection string. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mongoURIWithOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Connection string that you can use to connect to the cluster including the `replicaSet`, `ssl`, and `authSource` query parameters with values appropriate for the cluster. You may need to add MongoDB database users. The response returns this parameter once the cluster can receive requests, not while it builds the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          v.description('Human-readable label that identifies the cluster.'),
        ),
        numShards: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            1,
          ),
          v.description(
            'Number of shards up to 50 to deploy for a sharded cluster. The resource returns `1` to indicate a replica set and values of `2` and higher to indicate a sharded cluster. The returned value equals the number of shards in the cluster.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Sharding',
              url: 'https://docs.mongodb.com/manual/sharding/',
            },
          }),
        ),
        paused: v.optional(
          v.pipe(v.boolean(), v.description('Flag that indicates whether the cluster is paused.')),
        ),
        pitEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether the cluster uses continuous cloud backups.'),
            v.metadata({
              externalDocs: {
                description: 'Continuous Cloud Backups',
                url: 'https://docs.atlas.mongodb.com/backup/cloud-backup/overview/',
              },
            }),
          ),
        ),
        providerBackupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether the M10 or higher cluster can perform Cloud Backups. If set to `true`, the cluster can perform backups. If this and `backupEnabled` are set to `false`, the cluster doesn't use MongoDB Cloud backups.",
            ),
          ),
        ),
        providerSettings: v.optional(ClusterProviderSettingsSchema),
        replicaSetScalingStrategy: v.pipe(
          v.optional(v.picklist(['SEQUENTIAL', 'WORKLOAD_TYPE', 'NODE_TYPE']), 'WORKLOAD_TYPE'),
          v.description(
            'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Modify the Replica Set Scaling Mode',
              url: 'https://dochub.mongodb.org/core/scale-nodes',
            },
          }),
        ),
        replicationFactor: v.pipe(
          v.optional(v.union([v.literal(3), v.literal(5), v.literal(7)]), 3),
          v.description(
            'Deprecated: Use `replicationSpecs` instead. Number of members that belong to the replica set. Each member retains a copy of your databases, providing high availability and data redundancy.',
          ),
          v.metadata({ deprecated: true }),
        ),
        replicationSpec: v.optional(
          v.pipe(
            v.record(v.string(), RegionSpecSchema),
            v.description('Physical location where MongoDB Cloud provisions cluster nodes.'),
          ),
        ),
        replicationSpecs: v.optional(
          v.pipe(
            v.array(LegacyReplicationSpecSchema),
            v.description(
              'List of settings that configure your cluster regions.\n\n- For Global Clusters, each object in the array represents one zone where MongoDB Cloud deploys your clusters nodes.\n- For non-Global sharded clusters and replica sets, the single object represents where MongoDB Cloud deploys your clusters nodes.',
            ),
          ),
        ),
        rootCertType: v.pipe(
          v.optional(v.literal('ISRGROOTX1'), 'ISRGROOTX1'),
          v.description(
            'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
          ),
        ),
        srvAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Connection string that you can use to connect to the cluster. The `+srv` modifier forces the connection to use Transport Layer Security (TLS). The `mongoURI` parameter lists additional options.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Connection string URI format.',
                url: 'https://docs.mongodb.com/manual/reference/connection-string/',
              },
              readOnly: true,
            }),
          ),
        ),
        stateName: v.optional(
          v.pipe(
            v.picklist(['IDLE', 'CREATING', 'UPDATING', 'DELETING', 'REPAIRING']),
            v.description(
              'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
          ),
        ),
        versionReleaseSystem: v.pipe(
          v.optional(v.picklist(['LTS', 'CONTINUOUS']), 'LTS'),
          v.description(
            'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
          ),
        ),
      }),
    )
    .output(LegacyAtlasClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdClustersTenantUpgradeToServerless: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        connectionStrings: v.optional(ServerlessInstanceDescriptionConnectionStringsSchema),
        createDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud created this serverless instance. MongoDB Cloud represents this timestamp in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the serverless instance.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoDBVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/([\d]+\.[\d]+\.[\d]+)/)),
            v.description('Version of MongoDB that the serverless instance runs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
            v.description('Human-readable label that identifies the serverless instance.'),
          ),
        ),
        providerSettings: ServerlessProviderSettingsSchema,
        serverlessBackupOptions: v.optional(ClusterServerlessBackupOptionsSchema),
        stateName: v.optional(
          v.pipe(
            v.picklist(['IDLE', 'CREATING', 'UPDATING', 'DELETING', 'REPAIRING']),
            v.description(
              'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the serverless instance.',
            ),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the serverless instance. If set to `true`, MongoDB Cloud won't delete the serverless instance. If set to `false`, MongoDB Cloud will delete the serverless instance.",
          ),
        ),
      }),
    )
    .output(ServerlessInstanceDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCollStatsMetrics: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
      }),
    )
    .output(CollStatsLatencyNamespaceMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdContainers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providerName: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
      }),
    )
    .output(PaginatedCloudProviderContainerViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdContainers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the network peering container.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        providerName: v.optional(
          v.pipe(
            v.picklist(['AWS', 'GCP', 'AZURE', 'TENANT', 'SERVERLESS']),
            v.description(
              'Cloud service provider that serves the requested network peering containers.',
            ),
          ),
        ),
        provisioned: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether MongoDB Cloud clusters exist in the specified network peering container.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CloudProviderContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdContainersContainerId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(CloudProviderContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdContainersContainerId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdContainersContainerId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the network peering container.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        providerName: v.optional(
          v.pipe(
            v.picklist(['AWS', 'GCP', 'AZURE', 'TENANT', 'SERVERLESS']),
            v.description(
              'Cloud service provider that serves the requested network peering containers.',
            ),
          ),
        ),
        provisioned: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether MongoDB Cloud clusters exist in the specified network peering container.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CloudProviderContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdContainersAll: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedCloudProviderContainerViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCustomDBRolesRoles: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(v.array(UserCustomDBRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdCustomDBRolesRoles: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        actions: v.optional(
          v.pipe(
            v.array(DatabasePrivilegeActionSchema),
            v.description('List of the individual privilege actions that the role grants.'),
          ),
        ),
        inheritedRoles: v.optional(
          v.pipe(
            v.pipe(
              v.array(DatabaseInheritedRoleSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('List of the built-in roles that this custom role inherits.'),
          ),
        ),
        roleName: v.pipe(
          v.string(),
          v.description(
            'Human-readable label that identifies the role for the request. This name must be unique for this custom role in this project.',
          ),
        ),
      }),
    )
    .output(UserCustomDBRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roleName: v.string(),
      }),
    )
    .output(UserCustomDBRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roleName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roleName: v.string(),
        actions: v.optional(
          v.pipe(
            v.array(DatabasePrivilegeActionSchema),
            v.description('List of the individual privilege actions that the role grants.'),
          ),
        ),
        inheritedRoles: v.optional(
          v.pipe(
            v.pipe(
              v.array(DatabaseInheritedRoleSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('List of the built-in roles that this custom role inherits.'),
          ),
        ),
      }),
    )
    .output(UserCustomDBRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederation: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        type: v.optional(v.picklist(['USER', 'ONLINE_ARCHIVE']), 'USER'),
      }),
    )
    .output(v.array(DataLakeTenantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdDataFederation: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        skipRoleValidation: v.optional(v.boolean(), false),
        cloudProviderConfig: v.optional(DataLakeCloudProviderConfigSchema),
        dataProcessRegion: v.optional(DataLakeDataProcessRegionSchema),
        hostnames: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Unique hostname assigned to the Federated Database Instance.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            v.description(
              'List that contains the hostnames assigned to the Federated Database Instance.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable label that identifies the Federated Database Instance.'),
          ),
        ),
        privateEndpointHostnames: v.optional(
          v.pipe(
            v.array(PrivateEndpointHostnameSchema),
            v.description('List that contains the sets of private endpoints and hostnames.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['UNVERIFIED', 'ACTIVE', 'DELETED']),
            v.description('Label that indicates the status of the Federated Database Instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        storage: v.optional(DataLakeStorageSchema),
      }),
    )
    .output(DataLakeTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    )
    .output(DataLakeTenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdDataFederationTenantName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        tenantName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdDataFederationTenantName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        skipRoleValidation: v.boolean(),
        cloudProviderConfig: v.optional(DataLakeCloudProviderConfigSchema),
        dataProcessRegion: v.optional(DataLakeDataProcessRegionSchema),
        hostnames: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Unique hostname assigned to the Federated Database Instance.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            v.description(
              'List that contains the hostnames assigned to the Federated Database Instance.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable label that identifies the Federated Database Instance.'),
          ),
        ),
        privateEndpointHostnames: v.optional(
          v.pipe(
            v.array(PrivateEndpointHostnameSchema),
            v.description('List that contains the sets of private endpoints and hostnames.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['UNVERIFIED', 'ACTIVE', 'DELETED']),
            v.description('Label that indicates the status of the Federated Database Instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        storage: v.optional(DataLakeStorageSchema),
      }),
    )
    .output(DataLakeTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantNameLimits: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    )
    .output(v.array(DataFederationTenantQueryLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        limitName: v.picklist([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    )
    .output(DataFederationTenantQueryLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        limitName: v.picklist([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        limitName: v.picklist([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
        currentUsage: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Amount that indicates the current usage of the limit.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultLimit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Default value of the limit.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastModifiedDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Only used for Data Federation limits. Timestamp that indicates when this usage limit was last modified. This field uses the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        maximumLimit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Maximum value of the limit.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable label that identifies the user-managed limit to modify.'),
          v.metadata({ readOnly: true }),
        ),
        overrunPolicy: v.optional(
          v.pipe(
            v.picklist(['BLOCK', 'BLOCK_AND_KILL']),
            v.description(
              'Only used for Data Federation limits. Action to take when the usage limit is exceeded. If limit span is set to QUERY, this is ignored because MongoDB Cloud stops the query when it exceeds the usage limit.',
            ),
          ),
        ),
        value: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Amount to set the limit to.'),
        ),
      }),
    )
    .output(DataFederationTenantQueryLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDataFederationTenantNameQueryLogsGz: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636466948] }),
          ),
        ),
        tenantName: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDatabaseUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiAtlasDatabaseUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdDatabaseUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        awsIAMType: v.pipe(
          v.optional(v.picklist(['NONE', 'USER', 'ROLE']), 'NONE'),
          v.description(
            "Human-readable label that indicates whether the new database user authenticates with the Amazon Web Services (AWS) Identity and Access Management (IAM) credentials associated with the user or the user's role.",
          ),
        ),
        databaseName: v.pipe(
          v.optional(v.picklist(['admin', '$external']), 'admin'),
          v.description(
            'The database against which the database user authenticates. Database users must provide both a username and authentication database to log into MongoDB. If the user authenticates with AWS IAM, x.509, LDAP, or OIDC Workload this value should be `$external`. If the user authenticates with SCRAM-SHA or OIDC Workforce, this value should be `admin`.',
          ),
        ),
        deleteAfterDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud deletes the user. This parameter expresses its value in the ISO 8601 timestamp format in UTC and can include the time zone designation. You must specify a future date that falls within one week of making the Application Programming Interface (API) request.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Description of this database user.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(ComponentLabelSchema),
            v.description(
              'List that contains the key-value pairs for tagging and categorizing the MongoDB database user. The labels that you define do not appear in the console.',
            ),
          ),
        ),
        ldapAuthType: v.pipe(
          v.optional(v.picklist(['NONE', 'GROUP', 'USER']), 'NONE'),
          v.description(
            'Part of the Lightweight Directory Access Protocol (LDAP) record that the database uses to authenticate this database user on the LDAP host.',
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        oidcAuthType: v.pipe(
          v.optional(v.picklist(['NONE', 'IDP_GROUP', 'USER']), 'NONE'),
          v.description(
            'Human-readable label that indicates whether the new database user or group authenticates with OIDC federated authentication. To create a federated authentication user, specify the value of USER in this field. To create a federated authentication group, specify the value of `IDP_GROUP` in this field.',
          ),
        ),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description(
              "Alphanumeric string that authenticates this database user against the database specified in `databaseName`. To authenticate with SCRAM-SHA, you must specify this parameter. This parameter doesn't appear in this response.",
            ),
            v.metadata({
              externalDocs: {
                description: 'SCRAM-SHA',
                url: 'https://docs.mongodb.com/manual/core/security-scram/',
              },
              writeOnly: true,
            }),
          ),
        ),
        roles: v.pipe(
          v.array(DatabaseUserRoleSchema),
          v.description(
            'List that provides the pairings of one role with one applicable database.',
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(UserScopeSchema),
            v.description(
              'List that contains clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces that this database user can access. If omitted, MongoDB Cloud grants the database user access to all the clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces in the project.',
            ),
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            "Human-readable label that represents the user that authenticates to MongoDB. The format of this label depends on the method of authentication:\n\n| Authentication Method | Parameter Needed | Parameter Value | username Format |\n|---|---|---|---|\n| AWS IAM | `awsIAMType` | `ROLE` | <abbr title=\"Amazon Resource Name\">ARN</abbr> |\n| AWS IAM | `awsIAMType` | `USER` | <abbr title=\"Amazon Resource Name\">ARN</abbr> |\n| x.509 | `x509Type` | `CUSTOMER` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| x.509 | `x509Type` | `MANAGED` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| LDAP | `ldapAuthType` | `USER` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| LDAP | `ldapAuthType` | `GROUP` | [RFC 2253](https://tools.ietf.org/html/2253) Distinguished Name |\n| OIDC Workforce or Workload | `oidcAuthType` | `IDP_GROUP` | Atlas OIDC IdP ID (found in federation settings), followed by a '/', followed by a group identifier from the IdP's configured `groupsClaim`. Use when the IdP's `authorizationType` is `GROUP`. The groups claim can be a custom claim, such as `roles`. |\n| OIDC Workforce or Workload | `oidcAuthType` | `USER` | Atlas OIDC IdP ID (found in federation settings), followed by a '/', followed by a user identifier from the IdP's configured `userClaim`. Use when the IdP's `authorizationType` is `USER`. |\n| SCRAM-SHA | `awsIAMType`, `x509Type`, `ldapAuthType`, `oidcAuthType` | `NONE` | Alphanumeric string |\n",
          ),
        ),
        x509Type: v.pipe(
          v.optional(v.picklist(['NONE', 'CUSTOMER', 'MANAGED']), 'NONE'),
          v.description(
            'X.509 method that MongoDB Cloud uses to authenticate the database user.\n\n- For application-managed X.509, specify `MANAGED`.\n- For self-managed X.509, specify `CUSTOMER`.\n\nUsers created with the `CUSTOMER` method require a Common Name (CN) in the **username** parameter. You must create externally authenticated users on the `$external` database.',
          ),
        ),
      }),
    )
    .output(CloudDatabaseUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        databaseName: v.string(),
        username: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
        ),
      }),
    )
    .output(CloudDatabaseUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        databaseName: v.string(),
        username: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        databaseName: v.string(),
        username: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
        ),
        awsIAMType: v.pipe(
          v.optional(v.picklist(['NONE', 'USER', 'ROLE']), 'NONE'),
          v.description(
            "Human-readable label that indicates whether the new database user authenticates with the Amazon Web Services (AWS) Identity and Access Management (IAM) credentials associated with the user or the user's role.",
          ),
        ),
        deleteAfterDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud deletes the user. This parameter expresses its value in the ISO 8601 timestamp format in UTC and can include the time zone designation. You must specify a future date that falls within one week of making the Application Programming Interface (API) request.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Description of this database user.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(ComponentLabelSchema),
            v.description(
              'List that contains the key-value pairs for tagging and categorizing the MongoDB database user. The labels that you define do not appear in the console.',
            ),
          ),
        ),
        ldapAuthType: v.pipe(
          v.optional(v.picklist(['NONE', 'GROUP', 'USER']), 'NONE'),
          v.description(
            'Part of the Lightweight Directory Access Protocol (LDAP) record that the database uses to authenticate this database user on the LDAP host.',
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        oidcAuthType: v.pipe(
          v.optional(v.picklist(['NONE', 'IDP_GROUP', 'USER']), 'NONE'),
          v.description(
            'Human-readable label that indicates whether the new database user or group authenticates with OIDC federated authentication. To create a federated authentication user, specify the value of USER in this field. To create a federated authentication group, specify the value of `IDP_GROUP` in this field.',
          ),
        ),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description(
              "Alphanumeric string that authenticates this database user against the database specified in `databaseName`. To authenticate with SCRAM-SHA, you must specify this parameter. This parameter doesn't appear in this response.",
            ),
            v.metadata({
              externalDocs: {
                description: 'SCRAM-SHA',
                url: 'https://docs.mongodb.com/manual/core/security-scram/',
              },
              writeOnly: true,
            }),
          ),
        ),
        roles: v.pipe(
          v.array(DatabaseUserRoleSchema),
          v.description(
            'List that provides the pairings of one role with one applicable database.',
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(UserScopeSchema),
            v.description(
              'List that contains clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces that this database user can access. If omitted, MongoDB Cloud grants the database user access to all the clusters, MongoDB Atlas Data Lakes, and MongoDB Atlas Streams Workspaces in the project.',
            ),
          ),
        ),
        x509Type: v.pipe(
          v.optional(v.picklist(['NONE', 'CUSTOMER', 'MANAGED']), 'NONE'),
          v.description(
            'X.509 method that MongoDB Cloud uses to authenticate the database user.\n\n- For application-managed X.509, specify `MANAGED`.\n- For self-managed X.509, specify `CUSTOMER`.\n\nUsers created with the `CUSTOMER` method require a Common Name (CN) in the **username** parameter. You must create externally authenticated users on the `$external` database.',
          ),
        ),
      }),
    )
    .output(CloudDatabaseUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDatabaseUsersUsernameCerts: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.string(),
      }),
    )
    .output(PaginatedUserCertViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdDatabaseUsersUsernameCerts: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.string(),
        _id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Unique 24-hexadecimal character string that identifies this certificate.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud created this certificate. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        monthsUntilExpiration: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(24),
            ),
            3,
          ),
          v.description('Number of months that the certificate remains valid until it expires.'),
          v.metadata({ writeOnly: true }),
        ),
        notAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when this certificate expires. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?<cn>CN=(?<name>[^,]*)),)?(?:(?<path>(?:(?:CN|OU)=[^,]+,?)+),)?(?<domain>(?:DC=[^,]+,?)+)$/,
              ),
            ),
            v.description(
              'Subject Alternative Name associated with this certificate. This parameter expresses its value as a distinguished name as defined in RFC 2253.',
            ),
            v.metadata({
              examples: ['CN=BindUser,CN=Users,DC=myldapserver,DC=mycompany,DC=com'],
              externalDocs: { description: 'RFC 2253', url: 'https://tools.ietf.org/html/2253' },
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.string(),
        v.description("PEM file that contains the user's X.509 certificate and private key."),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDbAccessHistoryClustersClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        authResult: v.optional(v.boolean()),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        end: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
            ),
          ),
        ),
        nLogs: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(20000),
          ),
          20000,
        ),
        start: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    )
    .output(MongoDBAccessLogsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdDbAccessHistoryProcessesHostname: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        authResult: v.optional(v.boolean()),
        end: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        hostname: v.string(),
        ipAddress: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
            ),
          ),
        ),
        nLogs: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(20000),
          ),
          20000,
        ),
        start: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    )
    .output(MongoDBAccessLogsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEncryptionAtRest: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(EncryptionAtRestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdEncryptionAtRest: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        awsKms: v.optional(AWSKMSConfigurationSchema),
        azureKeyVault: v.optional(AzureKeyVaultSchema),
        enabledForSearchNodes: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether Encryption at Rest for Dedicated Search Nodes is enabled in the specified project.',
            ),
          ),
        ),
        googleCloudKms: v.optional(GoogleCloudKMSSchema),
      }),
    )
    .output(EncryptionAtRestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpoints: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
      }),
    )
    .output(PaginatedApiAtlasEARPrivateEndpointViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpoints: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Error message for failures associated with the Encryption At Rest private endpoint.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the Private Endpoint Service.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        regionName: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist([
                  'US_CENTRAL',
                  'US_EAST',
                  'US_EAST_2',
                  'US_NORTH_CENTRAL',
                  'US_WEST',
                  'US_SOUTH_CENTRAL',
                  'EUROPE_NORTH',
                  'EUROPE_WEST',
                  'US_WEST_CENTRAL',
                  'US_WEST_2',
                  'US_WEST_3',
                  'CANADA_EAST',
                  'CANADA_CENTRAL',
                  'BRAZIL_SOUTH',
                  'BRAZIL_SOUTHEAST',
                  'AUSTRALIA_CENTRAL',
                  'AUSTRALIA_CENTRAL_2',
                  'AUSTRALIA_EAST',
                  'AUSTRALIA_SOUTH_EAST',
                  'GERMANY_WEST_CENTRAL',
                  'GERMANY_NORTH',
                  'SWEDEN_CENTRAL',
                  'SWEDEN_SOUTH',
                  'SWITZERLAND_NORTH',
                  'SWITZERLAND_WEST',
                  'UK_SOUTH',
                  'UK_WEST',
                  'NORWAY_EAST',
                  'NORWAY_WEST',
                  'INDIA_CENTRAL',
                  'INDIA_SOUTH',
                  'INDIA_WEST',
                  'CHINA_EAST',
                  'CHINA_NORTH',
                  'ASIA_EAST',
                  'JAPAN_EAST',
                  'JAPAN_WEST',
                  'ASIA_SOUTH_EAST',
                  'KOREA_CENTRAL',
                  'KOREA_SOUTH',
                  'FRANCE_CENTRAL',
                  'FRANCE_SOUTH',
                  'SOUTH_AFRICA_NORTH',
                  'SOUTH_AFRICA_WEST',
                  'UAE_CENTRAL',
                  'UAE_NORTH',
                  'QATAR_CENTRAL',
                  'POLAND_CENTRAL',
                  'ISRAEL_CENTRAL',
                  'ITALY_NORTH',
                  'SPAIN_CENTRAL',
                  'MEXICO_CENTRAL',
                  'NEW_ZEALAND_NORTH',
                  'US_GOV_VIRGINIA',
                  'US_GOV_ARIZONA',
                  'US_GOV_TEXAS',
                ]),
                v.description('Microsoft Azure Regions.'),
              ),
              v.pipe(
                v.picklist([
                  'US_GOV_WEST_1',
                  'US_GOV_EAST_1',
                  'US_EAST_1',
                  'US_EAST_2',
                  'US_WEST_1',
                  'US_WEST_2',
                  'CA_CENTRAL_1',
                  'EU_NORTH_1',
                  'EU_WEST_1',
                  'EU_WEST_2',
                  'EU_WEST_3',
                  'EU_CENTRAL_1',
                  'EU_CENTRAL_2',
                  'AP_EAST_1',
                  'AP_EAST_2',
                  'AP_NORTHEAST_1',
                  'AP_NORTHEAST_2',
                  'AP_NORTHEAST_3',
                  'AP_SOUTHEAST_1',
                  'AP_SOUTHEAST_2',
                  'AP_SOUTHEAST_3',
                  'AP_SOUTHEAST_4',
                  'AP_SOUTHEAST_5',
                  'AP_SOUTHEAST_6',
                  'AP_SOUTHEAST_7',
                  'AP_SOUTH_1',
                  'AP_SOUTH_2',
                  'SA_EAST_1',
                  'CN_NORTH_1',
                  'CN_NORTHWEST_1',
                  'ME_SOUTH_1',
                  'ME_CENTRAL_1',
                  'AF_SOUTH_1',
                  'EU_SOUTH_1',
                  'EU_SOUTH_2',
                  'IL_CENTRAL_1',
                  'CA_WEST_1',
                  'MX_CENTRAL_1',
                  'GLOBAL',
                ]),
                v.description(
                  'Physical location where MongoDB Cloud deploys your AWS-hosted MongoDB cluster nodes. The region you choose can affect network latency for clients accessing your databases. When MongoDB Cloud deploys a dedicated cluster, it checks if a VPC or VPC connection exists for that provider and region. If not, MongoDB Cloud creates them as part of the deployment. MongoDB Cloud assigns the VPC a CIDR block. To limit a new VPC peering connection to one CIDR block and region, create the connection first. Deploy the cluster after the connection starts.',
                ),
              ),
            ]),
            v.description(
              'Cloud provider region in which the Encryption At Rest private endpoint is located.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'INITIATING',
              'PENDING_ACCEPTANCE',
              'ACTIVE',
              'FAILED',
              'PENDING_RECREATION',
              'DELETING',
            ]),
            v.description('State of the Encryption At Rest private endpoint.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(EARPrivateEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(EARPrivateEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpointsEndpointId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEvents: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterNames: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/))),
        ),
        eventType: v.optional(v.array(EventTypeForNdsGroupSchema)),
        excludedEventType: v.optional(v.array(EventTypeForNdsGroupSchema)),
        includeRaw: v.optional(v.boolean(), false),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
      }),
    )
    .output(GroupPaginatedEventViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdEventsEventId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        includeRaw: v.optional(v.boolean(), false),
      }),
    )
    .output(EventViewForNdsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClusters: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedFlexClusters20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClusters: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        databaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Optional field that indicates whether your tenant cluster will be upgraded to Atlas INFINITE or CORE.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          v.description('Human-readable label that identifies the instance.'),
          v.metadata({ writeOnly: true }),
        ),
        providerSettings: FlexProviderSettingsCreate20241113Schema,
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the instance.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
          ),
        ),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersName: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdFlexClustersName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdFlexClustersName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        databaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Optional field that indicates whether your tenant cluster will be upgraded to Atlas INFINITE or CORE.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the instance.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
          ),
        ),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClustersNameBackupDownload: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the snapshot to download.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
        ),
      }),
    )
    .output(FlexBackupRestoreJob20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedApiAtlasFlexBackupRestoreJob20241113ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        deliveryType: v.optional(
          v.pipe(
            v.picklist(['RESTORE', 'DOWNLOAD']),
            v.description(
              'Means by which this resource returns the snapshot to the requesting MongoDB Cloud user.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when the download link no longer works. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the restore job.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        instanceName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
            v.description('Human-readable label that identifies the source instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the project from which the restore job originated.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        restoreFinishedDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud completed writing this snapshot. MongoDB Cloud changes the status of the restore job to `CLOSED`. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        restoreScheduledDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud will restore this snapshot. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        snapshotFinishedDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud completed writing this snapshot. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the snapshot to restore.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
        ),
        snapshotUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Internet address from which you can download the compressed snapshot files. The resource returns this parameter when  `"deliveryType" : "DOWNLOAD"`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'QUEUED', 'RUNNING', 'FAILED', 'COMPLETED']),
            v.description(
              'Phase of the restore workflow for this job at the time this resource made this request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetDeploymentItemName: v.pipe(
          v.pipe(v.string(), v.regex(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)),
          v.description(
            'Human-readable label that identifies the instance or cluster on the target project to which you want to restore the snapshot. You can restore the snapshot to another flex cluster or dedicated cluster tier.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        targetProjectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the project that contains the instance or cluster to which you want to restore the snapshot.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
          ),
        ),
      }),
    )
    .output(FlexBackupRestoreJob20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobsRestoreJobId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        restoreJobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(FlexBackupRestoreJob20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupSnapshots: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(PaginatedApiAtlasFlexBackupSnapshot20241113ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdFlexClustersNameBackupSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(FlexBackupSnapshot20241113Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdFlexClustersTenantUpgrade: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        acceptDataRisksAndForceReplicaSetReconfig: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If reconfiguration is necessary to regain a primary due to a regional outage, submit this field alongside your topology reconfiguration to request a new regional outage resistant topology. Forced reconfigurations during an outage of the majority of electable nodes carry a risk of data loss if replicated writes (even majority committed writes) have not been replicated to the new primary node. MongoDB Atlas docs contain more information. To proceed with an operation which carries that risk, set `acceptDataRisksAndForceReplicaSetReconfig` to the current date. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Reconfiguring a Replica Set during a regional outage',
                url: 'https://dochub.mongodb.org/core/regional-outage-reconfigure-replica-set',
              },
            }),
          ),
        ),
        adaptiveCapacity: v.optional(
          v.pipe(
            v.nullable(v.picklist(['ENABLED', 'DISABLED'])),
            v.description(
              "Governs adaptive capacity behavior of nodes in clusters on providers that support fallback hardware, including those providers' nodes in multi-cloud clusters. Adaptive capacity enables fallback hardware selection when the primary instance family is unavailable. ``ENABLED`` means the cluster explicitly opts in to adaptive capacity. ``DISABLED`` means the cluster explicitly opts out; the cluster receives capacity errors instead of being placed on fallback hardware. ``null`` means the field is unset; clusters use adaptive capacity by default on a provider that supports it.",
            ),
          ),
        ),
        advancedConfiguration: v.optional(ApiAtlasClusterAdvancedConfigurationViewSchema),
        backupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether Atlas backs up the cluster.\n\nOn Atlas Core clusters, dedicated clusters use [Cloud Backups](https://www.mongodb.com/docs/atlas/backup/cloud-backup/overview/) and Flex clusters use [Flex Cluster Backups](https://www.mongodb.com/docs/atlas/backup/cloud-backup/flex-cluster-backup/). Default value is `false`. For clusters that use local [NVMe SSDs](https://www.mongodb.com/docs/atlas/manage-clusters/#nvme-storage) for storage, you can't disable backup, so you must set `backupEnabled` to `true`.\n\nOn Atlas Infinite clusters, the `backupEnabled` flag controls Additional Backup Retention, not whether backups run. To retain snapshots beyond the 24-hour window, set `backupEnabled` to `true`. For Atlas Infinite clusters, continuous cloud backups are enabled by default, always run, and include a 24-hour window in which you can restore to any point in time. Atlas then applies your snapshot retention policies. To keep only the included window under an Atlas-managed retention policy that you can't edit, set `backupEnabled` to `false`. A cluster covered by a Data Protection policy has this flag set to `true` regardless of the requested value. Default value is `true`.",
            ),
            v.metadata({
              externalDocs: {
                description: 'Cloud Backups',
                url: 'https://www.mongodb.com/docs/atlas/backup/cloud-backup/overview/',
              },
            }),
          ),
        ),
        biConnector: v.optional(BiConnectorSchema),
        clusterType: v.optional(
          v.pipe(
            v.picklist(['REPLICASET', 'SHARDED', 'GEOSHARDED']),
            v.description('Configuration of nodes that comprise the cluster.'),
          ),
        ),
        configServerManagementMode: v.pipe(
          v.optional(v.picklist(['ATLAS_MANAGED', 'FIXED_TO_DEDICATED']), 'ATLAS_MANAGED'),
          v.description(
            "Config Server Management Mode for creating or updating a sharded cluster. When configured as `ATLAS_MANAGED`, Atlas may automatically switch the cluster's config server type for optimal performance and savings. When configured as `FIXED_TO_DEDICATED`, the cluster will always use a dedicated config server.",
          ),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Sharded Cluster Config Servers',
              url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
            },
          }),
        ),
        configServerType: v.optional(
          v.pipe(
            v.picklist(['DEDICATED', 'EMBEDDED']),
            v.description("Describes a sharded cluster's config server type."),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Sharded Cluster Config Servers',
                url: 'https://dochub.mongodb.org/docs/manual/core/sharded-cluster-config-servers',
              },
              readOnly: true,
            }),
          ),
        ),
        connectionStrings: v.optional(ClusterConnectionStringsSchema),
        createDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when MongoDB Cloud created this cluster. This parameter expresses its value in ISO 8601 format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Optional field that indicates whether your cluster will be Atlas INFINITE or CORE. You can set it only when you create the cluster, or when you upgrade a Free or Flex cluster to a dedicated cluster. This value is immutable once the dedicated cluster exists; attempting to change it on an update request returns an error.',
            ),
          ),
        ),
        diskWarmingMode: v.pipe(
          v.optional(v.picklist(['FULLY_WARMED', 'VISIBLE_EARLIER']), 'FULLY_WARMED'),
          v.description('Disk warming mode selection.'),
          v.metadata({
            externalDocs: {
              description: 'Reduce Secondary Disk Warming Impact',
              url: 'https://docs.atlas.mongodb.com/reference/replica-set-tags/#reduce-secondary-disk-warming-impact',
            },
          }),
        ),
        effectiveDatabaseEdition: v.optional(
          v.pipe(
            v.picklist(['CORE', 'INFINITE']),
            v.description(
              'Available in Public Preview: Field that represents whether your cluster is Atlas INFINITE or CORE. This is read-only and always returned in the response. It reflects the actual cluster state. This value matches `databaseEdition` if it was set, otherwise it reflects the default database edition assigned to the cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        effectiveReplicationSpecs: v.optional(
          v.pipe(
            v.array(ReplicationSpec20240805Schema),
            v.description(
              'List of settings that represent the actual cluster state. This is read-only and always returned in the response. It reflects the current cluster configuration, which may differ from `replicationSpecs` due to system-managed changes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        encryptionAtRestProvider: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS', 'AZURE', 'GCP']),
            v.description(
              'Cloud service provider that manages your customer keys to provide an additional layer of encryption at rest for the cluster. To enable customer key management for encryption at rest, the cluster `replicationSpecs[n].regionConfigs[m].{type}Specs.instanceSize` setting must be `M10` or higher and `"backupEnabled" : false` or omitted entirely.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Encryption at Rest using Customer Key Management',
                url: 'https://www.mongodb.com/docs/atlas/security-kms-encryption/',
              },
            }),
          ),
        ),
        featureCompatibilityVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Feature compatibility version of the cluster. This will always appear regardless of whether FCV is pinned.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        featureCompatibilityVersionExpirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Feature compatibility version expiration date. Will only appear if FCV is pinned. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        globalClusterSelfManagedSharding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to configure the Sharding Management Mode when creating a new Global Cluster.\n\nWhen set to false, the management mode is set to Atlas-Managed Sharding. This mode fully manages the sharding of your Global Cluster and is built to provide a seamless deployment experience.\n\nWhen set to true, the management mode is set to Self-Managed Sharding. This mode leaves the management of shards in your hands and is built to provide an advanced and flexible deployment experience.\n\nThis setting cannot be changed once the cluster is deployed.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Creating a Global Cluster',
                url: 'https://dochub.mongodb.org/core/global-cluster-management',
              },
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the cluster.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        internalClusterRole: v.optional(
          v.pipe(
            v.picklist(['NONE', 'SYSTEM_CLUSTER', 'INTERNAL_SHADOW_CLUSTER']),
            v.description(
              "Internal classification of the cluster's role. Possible values: `NONE` (regular user cluster), `SYSTEM_CLUSTER` (system cluster for backup), `INTERNAL_SHADOW_CLUSTER` (internal use shadow cluster for testing).",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(ComponentLabelSchema),
            v.description(
              "Deprecated: Cluster labels will be removed in a future release. We strongly recommend that you use Resource Tags instead.\n\nCollection of key-value pairs between 1 to 255 characters in length that tag and categorize the cluster. The MongoDB Cloud console doesn't display your labels.",
            ),
            v.metadata({
              deprecated: true,
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        mongoDBEmployeeAccessGrant: v.optional(EmployeeAccessGrantViewSchema),
        mongoDBMajorVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MongoDB major version of the cluster. Set to the binary major version. \n\nOn creation: Choose from the available versions of MongoDB, or leave unspecified for the current recommended default in the MongoDB Cloud platform. The recommended version is a recent Long Term Support version. The default is not guaranteed to be the most recently released version throughout the entire release cycle. For versions available in a specific project, see the linked documentation or use the API endpoint for [project LTS versions endpoint](#tag/Projects/operation/getProjectLtsVersions).\n\n On update: Increase version only by 1 major version at a time. If the cluster is pinned to a MongoDB feature compatibility version exactly one major version below the current MongoDB version, the MongoDB version can be downgraded to the previous major version.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Available MongoDB Versions in Atlas',
                url: 'https://www.mongodb.com/docs/atlas/reference/faq/database/#which-versions-of-mongodb-do-service-clusters-use-',
              },
            }),
          ),
        ),
        mongoDBVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/([\d]+\.[\d]+\.[\d]+)/)),
            v.description('Version of MongoDB that the cluster runs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          v.description('Human-readable label that identifies the cluster.'),
        ),
        paused: v.optional(
          v.pipe(v.boolean(), v.description('Flag that indicates whether the cluster is paused.')),
        ),
        pitEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the cluster uses continuous cloud backups.\n\nFor Atlas Infinite clusters, continuous cloud backups always run. Omit this field or set it to `true`. Setting it to `false` returns an invalid attribute error.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Continuous Cloud Backups',
                url: 'https://www.mongodb.com/docs/atlas/backup/cloud-backup/overview/',
              },
            }),
          ),
        ),
        redactClientLogData: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable or disable log redaction.\n\nThis setting configures the ``mongod`` or ``mongos`` to redact any document field contents from a message accompanying a given log event before logging. This prevents the program from writing potentially sensitive data stored on the database to the diagnostic log. Metadata such as error or operation codes, line numbers, and source file names are still visible in the logs.\n\nUse ``redactClientLogData`` in conjunction with Encryption at Rest and TLS/SSL (Transport Encryption) to assist compliance with regulatory requirements.\n\n*Note*: changing this setting on a cluster will trigger a rolling restart as soon as the cluster is updated.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Log Redaction',
                url: 'https://www.mongodb.com/docs/manual/administration/monitoring/#log-redaction',
              },
            }),
          ),
        ),
        replicaSetScalingStrategy: v.pipe(
          v.optional(v.picklist(['SEQUENTIAL', 'WORKLOAD_TYPE', 'NODE_TYPE']), 'WORKLOAD_TYPE'),
          v.description(
            'Set this field to configure the replica set scaling mode for your cluster.\n\nBy default, Atlas scales under `WORKLOAD_TYPE`. This mode allows Atlas to scale your analytics nodes in parallel to your operational nodes.\n\nWhen configured as `SEQUENTIAL`, Atlas scales all nodes sequentially. This mode is intended for steady-state workloads and applications performing latency-sensitive secondary reads.\n\nWhen configured as `NODE_TYPE`, Atlas scales your electable nodes in parallel with your read-only and analytics nodes. This mode is intended for large, dynamic workloads requiring frequent and timely cluster tier scaling. This is the fastest scaling strategy, but it might impact latency of workloads when performing extensive secondary reads.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Modify the Replica Set Scaling Mode',
              url: 'https://dochub.mongodb.org/core/scale-nodes',
            },
          }),
        ),
        replicationSpecs: v.optional(
          v.pipe(
            v.array(ReplicationSpec20240805Schema),
            v.description(
              'List of settings that configure your cluster regions. This array has one object per shard representing node configurations in each shard. For replica sets there is only one object representing node configurations.',
            ),
          ),
        ),
        retainBackups: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Flag that indicates whether the cluster retains backups.'),
        ),
        rootCertType: v.pipe(
          v.optional(v.literal('ISRGROOTX1'), 'ISRGROOTX1'),
          v.description(
            'Root Certificate Authority that MongoDB Atlas cluster uses. MongoDB Cloud supports Internet Security Research Group.',
          ),
        ),
        searchAutoMigration: v.optional(SearchAutoMigrationSchema),
        stateName: v.optional(
          v.pipe(
            v.picklist(['IDLE', 'CREATING', 'UPDATING', 'DELETING', 'REPAIRING']),
            v.description(
              'Human-readable label that indicates any current activity being taken on this cluster by the Atlas control plane. With the exception of CREATING and DELETING states, clusters should always be available and have a Primary node even when in states indicating ongoing activity.\n\n - `IDLE`: Atlas is making no changes to this cluster and all changes requested via the UI or API can be assumed to have been applied.\n - `CREATING`: A cluster being provisioned for the very first time returns state CREATING until it is ready for connections. Ensure IP Access List and DB Users are configured before attempting to connect.\n - `UPDATING`: A change requested via the UI, API, AutoScaling, or other scheduled activity is taking place.\n - `DELETING`: The cluster is in the process of deletion and will soon be deleted.\n - `REPAIRING`: One or more nodes in the cluster are being returned to service by the Atlas control plane. Other nodes should continue to provide service as normal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(ResourceTagSchema),
            v.description(
              'List that contains key-value pairs between 1 to 255 characters in length for tagging and categorizing the cluster.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Resource Tags',
                url: 'https://dochub.mongodb.org/core/add-cluster-tag-atlas',
              },
            }),
          ),
        ),
        terminationProtectionEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Flag that indicates whether termination protection is enabled on the cluster. If set to `true`, MongoDB Cloud won't delete the cluster. If set to `false`, MongoDB Cloud will delete the cluster.",
          ),
        ),
        useAwsTimeBasedSnapshotCopyForFastInitialSync: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether AWS time-based snapshot copies will be used instead of slower standard snapshot copies during fast Atlas cross-region initial syncs. This flag is only relevant for clusters containing AWS nodes.',
          ),
        ),
        versionReleaseSystem: v.pipe(
          v.optional(v.picklist(['LTS', 'CONTINUOUS']), 'LTS'),
          v.description(
            'Method by which the cluster maintains the MongoDB versions. If value is `CONTINUOUS`, you must not specify `mongoDBMajorVersion`.',
          ),
        ),
      }),
    )
    .output(FlexClusterDescription20241113Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetrics: t.procedure
    .input(
      v.object({
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
      }),
    )
    .output(CloudSearchMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsIndexesDatabaseNameCollectionNameIndexNameMeasurements:
    t.procedure
      .input(
        v.object({
          processId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
            ),
            v.metadata({ examples: ['my.host.name.com:27017'] }),
          ),
          indexName: v.pipe(v.string(), v.metadata({ examples: ['myindex'] })),
          databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
          collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
          period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
          start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          envelope: v.optional(v.boolean(), false),
          metrics: v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'INDEX_SIZE_ON_DISK',
                  'NUMBER_OF_DELETES',
                  'NUMBER_OF_ERROR_QUERIES',
                  'NUMBER_OF_GETMORE_COMMANDS',
                  'NUMBER_OF_INDEX_FIELDS',
                  'NUMBER_OF_INSERTS',
                  'NUMBER_OF_SUCCESS_QUERIES',
                  'NUMBER_OF_UPDATES',
                  'REPLICATION_LAG',
                  'TOTAL_NUMBER_OF_QUERIES',
                ]),
              ),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
            ),
          ),
        }),
      )
      .output(MeasurementsIndexesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsIndexesDatabaseNameCollectionNameMeasurements:
    t.procedure
      .input(
        v.object({
          processId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
            ),
            v.metadata({ examples: ['my.host.name.com:27017'] }),
          ),
          databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
          collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
          period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
          start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          envelope: v.optional(v.boolean(), false),
          metrics: v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'INDEX_SIZE_ON_DISK',
                  'NUMBER_OF_DELETES',
                  'NUMBER_OF_ERROR_QUERIES',
                  'NUMBER_OF_GETMORE_COMMANDS',
                  'NUMBER_OF_INDEX_FIELDS',
                  'NUMBER_OF_INSERTS',
                  'NUMBER_OF_SUCCESS_QUERIES',
                  'NUMBER_OF_UPDATES',
                  'REPLICATION_LAG',
                  'TOTAL_NUMBER_OF_QUERIES',
                ]),
              ),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
            ),
          ),
        }),
      )
      .output(MeasurementsIndexesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsMeasurements: t.procedure
    .input(
      v.object({
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        envelope: v.optional(v.boolean(), false),
        metrics: v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'FTS_DISK_USAGE',
                'FTS_PROCESS_CPU_KERNEL',
                'FTS_PROCESS_CPU_USER',
                'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                'FTS_PROCESS_NORMALIZED_CPU_USER',
                'FTS_PROCESS_RESIDENT_MEMORY',
                'FTS_PROCESS_SHARED_MEMORY',
                'FTS_PROCESS_VIRTUAL_MEMORY',
                'JVM_CURRENT_MEMORY',
                'JVM_MAX_MEMORY',
                'PAGE_FAULTS',
              ]),
            ),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
          ),
        ),
      }),
    )
    .output(MeasurementsNonIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedIntegrationViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
      }),
    )
    .output(ThirdPartyIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      v.object({
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.optional(v.pipe(v.nullable(v.string()), v.description('Integration id.'))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'PAGER_DUTY',
              'SLACK',
              'DATADOG',
              'NEW_RELIC',
              'OPS_GENIE',
              'VICTOR_OPS',
              'WEBHOOK',
              'HIP_CHAT',
              'PROMETHEUS',
              'MICROSOFT_TEAMS',
            ]),
            v.description('Integration type.'),
          ),
        ),
      }),
    )
    .output(PaginatedIntegrationViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      v.object({
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.optional(v.pipe(v.nullable(v.string()), v.description('Integration id.'))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'PAGER_DUTY',
              'SLACK',
              'DATADOG',
              'NEW_RELIC',
              'OPS_GENIE',
              'VICTOR_OPS',
              'WEBHOOK',
              'HIP_CHAT',
              'PROMETHEUS',
              'MICROSOFT_TEAMS',
            ]),
            v.description('Integration type.'),
          ),
        ),
      }),
    )
    .output(PaginatedIntegrationViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdIntegrationsIntegrationType: t.procedure
    .input(
      v.object({
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdInvites: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
      }),
    )
    .output(v.array(GroupInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdInvites: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('One or more project level roles to assign to the MongoDB Cloud user.'),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Cloud User Roles',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'Email address of the MongoDB Cloud user invited to the specified project.',
            ),
          ),
        ),
      }),
    )
    .output(GroupInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdInvites: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('One or more project level roles to assign to the MongoDB Cloud user.'),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Cloud User Roles',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'Email address of the MongoDB Cloud user invited to the specified project.',
            ),
          ),
        ),
      }),
    )
    .output(GroupInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdInvitesInvitationId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(GroupInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdInvitesInvitationId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdInvitesInvitationId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('One or more project-level roles to assign to the MongoDB Cloud user.'),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Cloud User Roles',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
      }),
    )
    .output(GroupInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdIpAddresses: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(GroupIPAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLimits: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(v.array(DataFederationLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLimitsLimitName: t.procedure
    .input(
      v.object({
        limitName: v.picklist([
          'atlas.project.security.databaseAccess.users',
          'atlas.project.deployment.clusters',
          'atlas.project.deployment.serverlessMTMs',
          'atlas.project.security.databaseAccess.customRoles',
          'atlas.project.security.networkAccess.entries',
          'atlas.project.security.networkAccess.crossRegionEntries',
          'atlas.project.deployment.nodesPerPrivateLinkRegion',
          'dataFederation.bytesProcessed.query',
          'dataFederation.bytesProcessed.daily',
          'dataFederation.bytesProcessed.weekly',
          'dataFederation.bytesProcessed.monthly',
          'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
          'atlas.project.deployment.privateServiceConnectionsSubnetMask',
        ]),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(DataFederationLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdLimitsLimitName: t.procedure
    .input(
      v.object({
        limitName: v.picklist([
          'atlas.project.security.databaseAccess.users',
          'atlas.project.deployment.clusters',
          'atlas.project.deployment.serverlessMTMs',
          'atlas.project.security.databaseAccess.customRoles',
          'atlas.project.security.networkAccess.entries',
          'atlas.project.security.networkAccess.crossRegionEntries',
          'atlas.project.deployment.nodesPerPrivateLinkRegion',
          'dataFederation.bytesProcessed.query',
          'dataFederation.bytesProcessed.daily',
          'dataFederation.bytesProcessed.weekly',
          'dataFederation.bytesProcessed.monthly',
          'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
          'atlas.project.deployment.privateServiceConnectionsSubnetMask',
        ]),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdLimitsLimitName: t.procedure
    .input(
      v.object({
        limitName: v.picklist([
          'atlas.project.security.databaseAccess.users',
          'atlas.project.deployment.clusters',
          'atlas.project.deployment.serverlessMTMs',
          'atlas.project.security.databaseAccess.customRoles',
          'atlas.project.security.networkAccess.entries',
          'atlas.project.security.networkAccess.crossRegionEntries',
          'atlas.project.deployment.nodesPerPrivateLinkRegion',
          'dataFederation.bytesProcessed.query',
          'dataFederation.bytesProcessed.daily',
          'dataFederation.bytesProcessed.weekly',
          'dataFederation.bytesProcessed.monthly',
          'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
          'atlas.project.deployment.privateServiceConnectionsSubnetMask',
        ]),
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        currentUsage: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Amount that indicates the current usage of the limit.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultLimit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Default value of the limit.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        maximumLimit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Maximum value of the limit.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable label that identifies the user-managed limit to modify.'),
          v.metadata({ readOnly: true }),
        ),
        value: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Amount to set the limit to.'),
        ),
      }),
    )
    .output(DataFederationLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdLiveMigrations: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        _id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the migration request.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        destination: DestinationSchema,
        dropEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Flag that indicates whether the migration process drops all collections from the destination cluster before the migration starts.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        migrationHosts: v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['vm001.example.com'] }))),
            v.length(1),
          ),
          v.description('List of migration hosts used for this migration.'),
        ),
        sharding: v.optional(ShardingRequestSchema),
        source: SourceSchema,
      }),
    )
    .output(LiveMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLiveMigrationsLiveMigrationId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        liveMigrationId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(LiveMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdLiveMigrationsLiveMigrationIdCutover: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        liveMigrationId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdLiveMigrationsValidate: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        _id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the migration request.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        destination: DestinationSchema,
        dropEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Flag that indicates whether the migration process drops all collections from the destination cluster before the migration starts.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        migrationHosts: v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['vm001.example.com'] }))),
            v.length(1),
          ),
          v.description('List of migration hosts used for this migration.'),
        ),
        sharding: v.optional(ShardingRequestSchema),
        source: SourceSchema,
      }),
    )
    .output(LiveImportValidationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLiveMigrationsValidateValidationId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        validationId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
        envelope: v.optional(v.boolean(), false),
      }),
    )
    .output(LiveImportValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLogIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        integrationType: v.optional(v.string()),
      }),
    )
    .output(PaginatedLogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdLogIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        logTypes: v.pipe(
          v.pipe(
            v.array(v.picklist(['MONGOD', 'MONGOS', 'MONGOD_AUDIT', 'MONGOS_AUDIT', 'EVENTS'])),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Array of log types exported by this integration.'),
          v.metadata({ examples: [['MONGOD', 'MONGOS']] }),
        ),
        type: v.pipe(
          v.picklist([
            'S3_LOG_EXPORT',
            'DATADOG_LOG_EXPORT',
            'GCS_LOG_EXPORT',
            'OTEL_LOG_EXPORT',
            'SPLUNK_LOG_EXPORT',
            'AZURE_LOG_EXPORT',
          ]),
          v.description(
            'Type of log integration. Identifies which service will receive the exported logs. This value cannot be modified after the integration is created.',
          ),
        ),
      }),
    )
    .output(LogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdLogIntegrationsId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.string(),
      }),
    )
    .output(LogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdLogIntegrationsId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.string(),
        logTypes: v.pipe(
          v.pipe(
            v.array(v.picklist(['MONGOD', 'MONGOS', 'MONGOD_AUDIT', 'MONGOS_AUDIT', 'EVENTS'])),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Array of log types exported by this integration.'),
          v.metadata({ examples: [['MONGOD', 'MONGOS']] }),
        ),
        type: v.pipe(
          v.picklist([
            'S3_LOG_EXPORT',
            'DATADOG_LOG_EXPORT',
            'GCS_LOG_EXPORT',
            'OTEL_LOG_EXPORT',
            'SPLUNK_LOG_EXPORT',
            'AZURE_LOG_EXPORT',
          ]),
          v.description(
            'Type of log integration. Identifies which service will receive the exported logs. This value cannot be modified after the integration is created.',
          ),
        ),
      }),
    )
    .output(LogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdLogIntegrationsId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMaintenanceWindow: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(GroupMaintenanceWindowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMaintenanceWindow: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdMaintenanceWindow: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        autoDeferOnceEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether MongoDB Cloud should defer all maintenance windows for one week after you enable them. This setting controls the same underlying auto-deferral feature as the `/maintenanceWindow/autoDefer` endpoint. Use either this field (to set a specific value) or that endpoint (to toggle the current value). For most use cases, this field in the PATCH request is preferred because it allows setting an explicit value rather than toggling.',
            ),
          ),
        ),
        dayOfWeek: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(7),
            ),
            v.description(
              "One-based integer that represents the day of the week, in the project's configured time zone (see `timeZoneId`), that the maintenance window starts.\n\n- `1`: Sunday.\n- `2`: Monday.\n- `3`: Tuesday.\n- `4`: Wednesday.\n- `5`: Thursday.\n- `6`: Friday.\n- `7`: Saturday.",
            ),
          ),
        ),
        effectiveWaveAssignment: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(3),
            ),
            v.description(
              "Maintenance wave that Atlas uses when scheduling maintenance for this project. This read-only value can differ from `waveAssignment` in two scenarios: (1) when the organization's `effectiveWaveAssignmentMode` is `ENV_TAG_MAPPING`, the effective wave is derived from environment tags regardless of any explicit assignment; (2) when cross-organization maintenance sequencing is active and this project's organization is a linked non-paying organization, the effective wave reflects the paying organization's mode.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hourOfDay: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(23),
            ),
            v.description(
              "Zero-based integer that represents the hour of the day, in the project's configured time zone (see `timeZoneId`), that the maintenance window starts according to a 24-hour clock. Use `0` for midnight and `12` for noon. If you haven't changed your project's time zone, this defaults to UTC.",
            ),
          ),
        ),
        numberOfDeferrals: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of times the current maintenance event for this project has been deferred.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        protectedHours: v.optional(ProtectedHoursSchema),
        startASAP: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether MongoDB Cloud starts the maintenance window immediately upon receiving this request. To start the maintenance window immediately for your project, MongoDB Cloud must have maintenance scheduled and you must set a maintenance window. This flag resets to `false` after MongoDB Cloud completes maintenance.',
            ),
          ),
        ),
        timeZoneId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the current time zone of the maintenance window. This can only be updated via the Project Settings UI.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        waveAssignment: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(3),
              ),
            ),
            v.description(
              "Maintenance wave explicitly assigned to this project. Always returned in GET responses when a value has been set, regardless of the organization's `effectiveWaveAssignmentMode`. When the mode is `ENV_TAG_MAPPING`, this stored assignment is preserved but not used for scheduling — the effective wave is derived from environment tags instead. Not editable when the mode is `ENV_TAG_MAPPING`. Switching back to `MANUAL` restores this value as the effective wave. Must be between 1 and 3, inclusive. Pass `null` to clear an explicit assignment.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMaintenanceWindowAutoDefer: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMaintenanceWindowDefer: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdManagedSlowMs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdManagedSlowMsDisable: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdManagedSlowMsEnable: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(PaginatedGroupMcpConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMcpConfigs: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        ipAccessList: v.optional(
          v.pipe(
            v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200)),
            v.description(
              'List of IP access list entries that define allowed source addresses for this MCP configuration.',
            ),
          ),
        ),
        mcpConfigName: v.pipe(
          v.pipe(v.string(), v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u), v.maxCodePoints(64)),
          v.description('Human-readable name that identifies this MCP configuration.'),
        ),
        roles: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description('List of project roles to assign to this MCP configuration.'),
          v.metadata({
            externalDocs: {
              description: 'Project-level Roles for Service Accounts',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
      }),
    )
    .output(GroupMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    )
    .output(GroupMcpConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
        cascading: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId: t.procedure
    .input(
      v.object({
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
        ipAccessList: v.optional(
          v.pipe(
            v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200)),
            v.description(
              'List of IP access list entries that define allowed source addresses for this MCP configuration. If provided, replaces the existing IP access list.',
            ),
          ),
        ),
        mcpConfigName: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
            ),
            v.description('Updated human-readable name for this MCP configuration.'),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              'List of project roles associated with this MCP configuration. If provided, replaces the existing list of roles.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Project-level Roles for Service Accounts',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
      }),
    )
    .output(GroupMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
      }),
    )
    .output(PaginatedMcpConfigSecretViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretExpiresAfterHours: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.gtValue(0),
          ),
          v.description(
            "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
          ),
          v.metadata({ examples: [8] }),
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMetricIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        integrationType: v.optional(v.string()),
        providerType: v.optional(v.string()),
      }),
    )
    .output(PaginatedMetricIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMetricIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        aggregationTemporality: v.pipe(
          v.picklist(['DELTA', 'CUMULATIVE']),
          v.description('The temporality to send to the metric integration.'),
        ),
        authType: v.pipe(
          v.picklist(['HEADER', 'OAUTH2']),
          v.description(
            'Authentication method the integration uses when exporting metrics to the endpoint. `HEADER` authenticates with the static HTTP headers provided in the `headers` field, which must be set when this value is used. `OAUTH2` acquires a bearer token from an OAuth 2.0 token endpoint using the `oauth` field.',
          ),
        ),
        endpoint: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('OpenTelemetry collector endpoint URL. Must use HTTPS.'),
          v.metadata({ examples: ['https://otel-collector.example.com:4318/v1/metrics'] }),
        ),
        headers: v.optional(
          v.pipe(
            v.pipe(v.array(HeaderSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              'HTTP headers for authentication and configuration. Total size limit 2KB. Required when `authType` is `HEADER`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        integrationType: v.pipe(
          v.literal('OTEL'),
          v.description(
            'Type of metric integration. Identifies which protocol will be used for the integration. This value cannot be modified after the integration is created.',
          ),
        ),
        metricSelection: v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'ATLAS_STREAM_PROCESSING',
                'MONGODB_METRICS',
                'HARDWARE_METRICS',
                'DB_STATS',
                'QUERY_SHAPE_INSIGHTS',
                'SEARCH_METRICS',
                'SHARDING_METRICS',
              ]),
            ),
            v.minLength(1),
            v.maxLength(30),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'Array of metric categories to export. Determines which types of metrics are sent to the integration.',
          ),
        ),
        oauth: v.optional(OAuthConfigRequestSchema),
        providerType: v.pipe(
          v.picklist(['CUSTOM', 'DATADOG', 'DYNATRACE', 'NEW_RELIC']),
          v.description(
            'The provider type for the metric integration. Identifies the third-party service provider.',
          ),
        ),
      }),
    )
    .output(MetricIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        metricIntegrationId: v.string(),
      }),
    )
    .output(MetricIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        metricIntegrationId: v.string(),
        aggregationTemporality: v.pipe(
          v.picklist(['DELTA', 'CUMULATIVE']),
          v.description('The temporality to send to the metric integration.'),
        ),
        authType: v.pipe(
          v.picklist(['HEADER', 'OAUTH2']),
          v.description(
            'Authentication method the integration uses when exporting metrics to the endpoint. `HEADER` authenticates with the static HTTP headers provided in the `headers` field, which must be set when this value is used. `OAUTH2` acquires a bearer token from an OAuth 2.0 token endpoint using the `oauth` field.',
          ),
        ),
        endpoint: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('OpenTelemetry collector endpoint URL. Must use HTTPS.'),
          v.metadata({ examples: ['https://otel-collector.example.com:4318/v1/metrics'] }),
        ),
        headers: v.optional(
          v.pipe(
            v.pipe(v.array(HeaderSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              'HTTP headers for authentication and configuration. Total size limit 2KB. Required when `authType` is `HEADER`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        integrationType: v.pipe(
          v.literal('OTEL'),
          v.description(
            'Type of metric integration. Identifies which protocol will be used for the integration. This value cannot be modified after the integration is created.',
          ),
        ),
        metricSelection: v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'ATLAS_STREAM_PROCESSING',
                'MONGODB_METRICS',
                'HARDWARE_METRICS',
                'DB_STATS',
                'QUERY_SHAPE_INSIGHTS',
                'SEARCH_METRICS',
                'SHARDING_METRICS',
              ]),
            ),
            v.minLength(1),
            v.maxLength(30),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'Array of metric categories to export. Determines which types of metrics are sent to the integration.',
          ),
        ),
        oauth: v.optional(OAuthConfigRequestSchema),
        providerType: v.pipe(
          v.picklist(['CUSTOM', 'DATADOG', 'DYNATRACE', 'NEW_RELIC']),
          v.description(
            'The provider type for the metric integration. Identifies the third-party service provider.',
          ),
        ),
      }),
    )
    .output(MetricIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        metricIntegrationId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMongoDBVersions: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP', 'TENANT'])),
        instanceSize: v.optional(v.pipe(v.string(), v.metadata({ examples: ['M10'] }))),
        defaultStatus: v.optional(v.literal('DEFAULT')),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            100n,
          ),
          v.metadata({ examples: [100] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(PaginatedAvailableVersionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMongosTopologies: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedMongosTopologyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMongosTopologies: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the sharded cluster this topology belongs to.',
            ),
          ),
        ),
        instanceSize: v.optional(
          v.pipe(
            v.string(),
            v.description('Instance size of the dedicated mongos hosts (for example, `M30`).'),
          ),
        ),
        regionPlacements: v.optional(
          v.pipe(
            v.array(MongosRegionPlacementSchema),
            v.description('Per-region placement of the dedicated mongos hosts.'),
          ),
        ),
      }),
    )
    .output(MongosTopologyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdMongosTopologiesClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
      }),
    )
    .output(MongosTopologyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdMongosTopologiesClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdMongosTopologiesClusterName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterName: v.string(),
        instanceSize: v.optional(
          v.pipe(
            v.string(),
            v.description('Instance size of the dedicated mongos hosts (for example, `M30`).'),
          ),
        ),
        regionPlacements: v.optional(
          v.pipe(
            v.array(MongosRegionPlacementSchema),
            v.description('Per-region placement of the dedicated mongos hosts.'),
          ),
        ),
      }),
    )
    .output(MongosTopologyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPeers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providerName: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
      }),
    )
    .output(PaginatedContainerPeerViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPeers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud network container that contains the specified network peering connection.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the network peering connection.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        providerName: v.optional(
          v.pipe(
            v.picklist(['AWS', 'AZURE', 'GCP']),
            v.description(
              'Cloud service provider that serves the requested network peering connection.',
            ),
          ),
        ),
      }),
    )
    .output(BaseNetworkPeeringConnectionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPeersPeerId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        peerId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(BaseNetworkPeeringConnectionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdPeersPeerId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        peerId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(RequestAcceptedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPeersPeerId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        peerId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud network container that contains the specified network peering connection.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the network peering connection.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        providerName: v.optional(
          v.pipe(
            v.picklist(['AWS', 'AZURE', 'GCP']),
            v.description(
              'Cloud service provider that serves the requested network peering connection.',
            ),
          ),
        ),
      }),
    )
    .output(BaseNetworkPeeringConnectionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointService: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
      }),
    )
    .output(v.array(EndpointServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
          endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .output(EndpointServiceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
          endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpoint:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
          endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .output(PrivateLinkEndpointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpointEndpointId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
          endpointId: v.pipe(
            v.string(),
            v.regex(
              /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
            ),
          ),
          endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .output(PrivateLinkEndpointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpointEndpointId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
          endpointId: v.pipe(
            v.string(),
            v.regex(
              /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
            ),
          ),
          endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdPrivateEndpointEndpointService: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        portMappingEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether this endpoint service uses PSC port-mapping. This is only applicable for GCP Private Endpoint Services.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        providerName: v.pipe(
          v.picklist(['AWS', 'AZURE', 'GCP']),
          v.description(
            'Human-readable label that identifies the cloud service provider for which you want to create the private endpoint service.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        region: v.pipe(
          v.string(),
          v.description(
            'Cloud provider region in which you want to create the private endpoint service. Regions accepted as values differ for [Amazon Web Services](https://docs.atlas.mongodb.com/reference/amazon-aws/), [Google Cloud Platform](https://docs.atlas.mongodb.com/reference/google-gcp/), and [Microsoft Azure](https://docs.atlas.mongodb.com/reference/microsoft-azure/).',
          ),
          v.metadata({ writeOnly: true }),
        ),
        supportedRemoteRegions: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.pipe(v.string(), v.description('AWS region name'))),
                v.maxLength(35),
              ),
            ),
            v.description(
              'List of regions that the endpoint service supports. Native cross region support is implemented for AWS only.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(EndpointServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPrivateEndpointEndpointServiceEndpointServiceId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        cloudProvider: v.pipe(
          v.literal('AWS'),
          v.description(
            'Human-readable label that identifies the cloud service provider for the private endpoint service which you want to update.',
          ),
        ),
        supportedRemoteRegions: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.pipe(v.string(), v.description('AWS region name'))),
                v.maxLength(35),
              ),
            ),
            v.description(
              'List of regions that the endpoint service supports. Native cross region support is implemented for AWS only.',
            ),
          ),
        ),
      }),
    )
    .output(EndpointServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointRegionalMode: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(ProjectSettingItemViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPrivateEndpointRegionalMode: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            "Flag that indicates whether someone enabled the regionalized private endpoint setting for the specified project.\n\n- Set this value to `true` to enable regionalized private endpoints. This allows you to create more than one private endpoint in a cloud provider region. You need to enable this setting to connect to multi-region and global MongoDB Cloud sharded clusters. Enabling regionalized private endpoints introduces the following limitations:\n  - Your applications must use the new connection strings for existing multi-region and global sharded clusters. This might cause downtime.\n  - Your MongoDB Cloud project can't contain replica sets nor can you create new replica sets in this project.\n\n  - You can't disable this setting if you have:\n    - more than one private endpoint in more than one region\n    - more than one private endpoint in one region and one private endpoint in one or more regions.\n\n- Set this value to `false` to disable regionalized private endpoints.",
          ),
        ),
      }),
    )
    .output(ProjectSettingItemViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpoint: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(v.array(ServerlessTenantEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpoint: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('Human-readable comment associated with the private endpoint.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(ServerlessTenantEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .output(ServerlessTenantEndpointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          comment: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(80)),
              v.description('Human-readable comment associated with the private endpoint.'),
              v.metadata({ writeOnly: true }),
            ),
          ),
          providerName: v.pipe(
            v.picklist(['AWS', 'AZURE']),
            v.description(
              'Human-readable label that identifies the cloud provider of the tenant endpoint.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        }),
      )
      .output(ServerlessTenantEndpointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdPrivateIpMode: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PrivateIPModeViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPrivateIpMode: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Flag that indicates whether someone enabled **Connect via Peering Only** mode for the specified project.',
          ),
        ),
      }),
    )
    .output(PrivateIPModeViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIds: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedPrivateNetworkEndpointIdEntryViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIds: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        azureLinkId: v.optional(
          v.pipe(
            v.string(),
            v.description('Link ID that identifies the Azure private endpoint connection.'),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable string to associate with this private endpoint.'),
          ),
        ),
        customerEndpointDNSName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Human-readable label to identify customer's VPC endpoint DNS name. If defined, you must also specify a value for `region`.",
            ),
          ),
        ),
        customerEndpointIPAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
              ),
            ),
            v.description('IP address used to connect to the Azure private endpoint.'),
          ),
        ),
        endpointId: v.pipe(
          v.string(),
          v.description(
            'Unique string that identifies the private endpoint. For AWS, this is a 22-character alphanumeric string in the format `vpce-<17 hex characters>`. For Azure, this is the full resource ID in the format `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{endpointName}`.',
          ),
          v.metadata({
            externalDocs: {
              description:
                'Configure Private Endpoints for Federated Database Instances and Online Archives.',
              url: 'https://www.mongodb.com/docs/atlas/data-federation/tutorial/config-private-endpoint/',
            },
          }),
        ),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Error message describing a failure approving the private endpoint request.',
            ),
          ),
        ),
        provider: v.pipe(
          v.optional(v.picklist(['AWS', 'AZURE']), 'AWS'),
          v.description(
            'Human-readable label that identifies the cloud service provider. Atlas Data Lake supports Amazon Web Services and Azure.',
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Human-readable label to identify the region of customer's VPC endpoint. If defined, you must also specify a value for `customerEndpointDNSName`.",
            ),
            v.metadata({ examples: ['US_EAST_1'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'OK', 'FAILED', 'DELETING']),
            v.description('Status of the private endpoint connection request.'),
          ),
        ),
        type: v.pipe(
          v.optional(v.literal('DATA_LAKE'), 'DATA_LAKE'),
          v.description(
            'Human-readable label that identifies the resource type associated with this private endpoint.',
          ),
        ),
      }),
    )
    .output(PaginatedPrivateNetworkEndpointIdEntryViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIdsEndpointId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        endpointId: v.pipe(v.string(), v.regex(/^vpce-[0-9a-f]{17}$/)),
      }),
    )
    .output(PrivateNetworkEndpointIdEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIdsEndpointId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        endpointId: v.pipe(v.string(), v.regex(/^vpce-[0-9a-f]{17}$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcesses: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedHostViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    )
    .output(ApiHostViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabaseNameCollectionNameCollStatsMeasurements:
    t.procedure
      .input(
        v.object({
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          processId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
            ),
            v.metadata({ examples: ['my.host.name.com:27017'] }),
          ),
          databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
          collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
          envelope: v.optional(v.boolean(), false),
          metrics: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
                    'READS_OPS',
                    'READS_LATENCY',
                    'AVERAGE_READS_LATENCY',
                    'READS_P50_VALUE',
                    'READS_P95_VALUE',
                    'READS_P99_VALUE',
                    'WRITES_OPS',
                    'WRITES_LATENCY',
                    'AVERAGE_WRITES_LATENCY',
                    'WRITES_P50_VALUE',
                    'WRITES_P95_VALUE',
                    'WRITES_P99_VALUE',
                    'COMMANDS_OPS',
                    'COMMANDS_LATENCY',
                    'AVERAGE_COMMANDS_LATENCY',
                    'COMMANDS_P50_VALUE',
                    'COMMANDS_P95_VALUE',
                    'COMMANDS_P99_VALUE',
                    'TOTAL_OPS',
                    'TOTAL_LATENCY',
                    'AVERAGE_TOTAL_OPS_LATENCY',
                    'TOTAL_OPS_P50_VALUE',
                    'TOTAL_OPS_P95_VALUE',
                    'TOTAL_OPS_P99_VALUE',
                  ]),
                  v.description('Metric requested for the given process'),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        }),
      )
      .output(MeasurementsCollStatsLatencyHostSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdCollStatsNamespaces: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
      }),
    )
    .output(CollStatsRankedNamespacesViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabases: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    )
    .output(PaginatedDatabaseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabasesDatabaseName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        databaseName: v.string(),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    )
    .output(MesurementsDatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabasesDatabaseNameMeasurements: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        databaseName: v.string(),
        m: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'DATABASE_AVERAGE_OBJECT_SIZE',
                  'DATABASE_COLLECTION_COUNT',
                  'DATABASE_DATA_SIZE',
                  'DATABASE_STORAGE_SIZE',
                  'DATABASE_INDEX_SIZE',
                  'DATABASE_INDEX_COUNT',
                  'DATABASE_EXTENT_COUNT',
                  'DATABASE_OBJECT_COUNT',
                  'DATABASE_VIEW_COUNT',
                ]),
                v.description('One measurement requested for this MongoDB process.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ApiMeasurementsGeneralViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDisks: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    )
    .output(PaginatedDiskPartitionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDisksPartitionName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        partitionName: v.string(),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    )
    .output(MeasurementDiskPartitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdDisksPartitionNameMeasurements: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'DISK_PARTITION_IOPS_READ',
                  'MAX_DISK_PARTITION_IOPS_READ',
                  'DISK_PARTITION_IOPS_WRITE',
                  'MAX_DISK_PARTITION_IOPS_WRITE',
                  'DISK_PARTITION_IOPS_TOTAL',
                  'MAX_DISK_PARTITION_IOPS_TOTAL',
                  'DISK_PARTITION_LATENCY_READ',
                  'MAX_DISK_PARTITION_LATENCY_READ',
                  'DISK_PARTITION_LATENCY_WRITE',
                  'MAX_DISK_PARTITION_LATENCY_WRITE',
                  'DISK_PARTITION_SPACE_FREE',
                  'MAX_DISK_PARTITION_SPACE_FREE',
                  'DISK_PARTITION_SPACE_USED',
                  'MAX_DISK_PARTITION_SPACE_USED',
                  'DISK_PARTITION_SPACE_PERCENT_FREE',
                  'MAX_DISK_PARTITION_SPACE_PERCENT_FREE',
                  'DISK_PARTITION_SPACE_PERCENT_USED',
                  'MAX_DISK_PARTITION_SPACE_PERCENT_USED',
                  'DISK_PARTITION_THROUGHPUT_READ',
                  'DISK_PARTITION_THROUGHPUT_WRITE',
                  'DISK_QUEUE_DEPTH',
                ]),
                v.description('One measurement requested for this MongoDB process.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partitionName: v.string(),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ApiMeasurementsGeneralViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdMeasurements: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'ASSERT_MSG',
                  'ASSERT_REGULAR',
                  'ASSERT_USER',
                  'ASSERT_WARNING',
                  'BACKGROUND_FLUSH_AVG',
                  'CACHE_BYTES_READ_INTO',
                  'CACHE_BYTES_WRITTEN_FROM',
                  'CACHE_DIRTY_BYTES',
                  'CACHE_USED_BYTES',
                  'CACHE_FILL_RATIO',
                  'DIRTY_FILL_RATIO',
                  'COMPUTED_MEMORY',
                  'CONNECTIONS',
                  'CURSORS_TOTAL_OPEN',
                  'CURSORS_TOTAL_TIMED_OUT',
                  'DB_DATA_SIZE_TOTAL',
                  'DB_STORAGE_TOTAL',
                  'DOCUMENT_METRICS_DELETED',
                  'DOCUMENT_METRICS_INSERTED',
                  'DOCUMENT_METRICS_RETURNED',
                  'DOCUMENT_METRICS_UPDATED',
                  'EXTRA_INFO_PAGE_FAULTS',
                  'FTS_DISK_UTILIZATION',
                  'FTS_MEMORY_MAPPED',
                  'FTS_MEMORY_RESIDENT',
                  'FTS_MEMORY_VIRTUAL',
                  'FTS_PROCESS_CPU_KERNEL',
                  'FTS_PROCESS_CPU_USER',
                  'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                  'FTS_PROCESS_NORMALIZED_CPU_USER',
                  'GLOBAL_ACCESSES_NOT_IN_MEMORY',
                  'GLOBAL_LOCK_CURRENT_QUEUE_READERS',
                  'GLOBAL_LOCK_CURRENT_QUEUE_TOTAL',
                  'GLOBAL_LOCK_CURRENT_QUEUE_WRITERS',
                  'GLOBAL_PAGE_FAULT_EXCEPTIONS_THROWN',
                  'INDEX_COUNTERS_BTREE_ACCESSES',
                  'INDEX_COUNTERS_BTREE_HITS',
                  'INDEX_COUNTERS_BTREE_MISS_RATIO',
                  'INDEX_COUNTERS_BTREE_MISSES',
                  'JOURNALING_COMMITS_IN_WRITE_LOCK',
                  'JOURNALING_MB',
                  'JOURNALING_WRITE_DATA_FILES_MB',
                  'MAX_PROCESS_CPU_CHILDREN_KERNEL',
                  'MAX_PROCESS_CPU_CHILDREN_USER',
                  'MAX_PROCESS_CPU_KERNEL',
                  'MAX_PROCESS_CPU_USER',
                  'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                  'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                  'MAX_PROCESS_NORMALIZED_CPU_KERNEL',
                  'MAX_PROCESS_NORMALIZED_CPU_USER',
                  'MAX_SWAP_USAGE_FREE',
                  'MAX_SWAP_USAGE_USED',
                  'MAX_SYSTEM_CPU_GUEST',
                  'MAX_SYSTEM_CPU_IOWAIT',
                  'MAX_SYSTEM_CPU_IRQ',
                  'MAX_SYSTEM_CPU_KERNEL',
                  'MAX_SYSTEM_CPU_SOFTIRQ',
                  'MAX_SYSTEM_CPU_STEAL',
                  'MAX_SYSTEM_CPU_USER',
                  'MAX_SYSTEM_MEMORY_AVAILABLE',
                  'MAX_SYSTEM_MEMORY_FREE',
                  'MAX_SYSTEM_MEMORY_USED',
                  'MAX_SYSTEM_NETWORK_IN',
                  'MAX_SYSTEM_NETWORK_OUT',
                  'MAX_SYSTEM_NORMALIZED_CPU_GUEST',
                  'MAX_SYSTEM_NORMALIZED_CPU_IOWAIT',
                  'MAX_SYSTEM_NORMALIZED_CPU_IRQ',
                  'MAX_SYSTEM_NORMALIZED_CPU_KERNEL',
                  'MAX_SYSTEM_NORMALIZED_CPU_NICE',
                  'MAX_SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                  'MAX_SYSTEM_NORMALIZED_CPU_STEAL',
                  'MAX_SYSTEM_NORMALIZED_CPU_USER',
                  'MEMORY_MAPPED',
                  'MEMORY_RESIDENT',
                  'MEMORY_VIRTUAL',
                  'NETWORK_BYTES_IN',
                  'NETWORK_BYTES_OUT',
                  'NETWORK_NUM_REQUESTS',
                  'OP_EXECUTION_TIME_COMMANDS',
                  'OP_EXECUTION_TIME_READS',
                  'OP_EXECUTION_TIME_WRITES',
                  'OPCOUNTER_CMD',
                  'OPCOUNTER_DELETE',
                  'OPCOUNTER_TTL_DELETED',
                  'OPCOUNTER_GETMORE',
                  'OPCOUNTER_INSERT',
                  'OPCOUNTER_QUERY',
                  'OPCOUNTER_REPL_CMD',
                  'OPCOUNTER_REPL_DELETE',
                  'OPCOUNTER_REPL_INSERT',
                  'OPCOUNTER_REPL_UPDATE',
                  'OPCOUNTER_UPDATE',
                  'OPERATIONS_SCAN_AND_ORDER',
                  'OPERATIONS_QUERIES_KILLED',
                  'OPLOG_MASTER_LAG_TIME_DIFF',
                  'OPLOG_MASTER_TIME',
                  'OPLOG_RATE_GB_PER_HOUR',
                  'OPLOG_SLAVE_LAG_MASTER_TIME',
                  'OPLOG_REPLICATION_LAG_TIME',
                  'PROCESS_CPU_CHILDREN_KERNEL',
                  'PROCESS_CPU_CHILDREN_USER',
                  'PROCESS_CPU_KERNEL',
                  'PROCESS_CPU_USER',
                  'PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                  'PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                  'PROCESS_NORMALIZED_CPU_KERNEL',
                  'PROCESS_NORMALIZED_CPU_USER',
                  'QUERY_EXECUTOR_SCANNED',
                  'QUERY_EXECUTOR_SCANNED_OBJECTS',
                  'QUERY_TARGETING_SCANNED_OBJECTS_PER_RETURNED',
                  'QUERY_TARGETING_SCANNED_PER_RETURNED',
                  'RESTARTS_IN_LAST_HOUR',
                  'SWAP_USAGE_FREE',
                  'SWAP_USAGE_USED',
                  'SYSTEM_CPU_GUEST',
                  'SYSTEM_CPU_IOWAIT',
                  'SYSTEM_CPU_IRQ',
                  'SYSTEM_CPU_KERNEL',
                  'SYSTEM_CPU_NICE',
                  'SYSTEM_CPU_SOFTIRQ',
                  'SYSTEM_CPU_STEAL',
                  'SYSTEM_CPU_USER',
                  'SYSTEM_MEMORY_AVAILABLE',
                  'SYSTEM_MEMORY_FREE',
                  'SYSTEM_MEMORY_USED',
                  'SYSTEM_NETWORK_IN',
                  'SYSTEM_NETWORK_OUT',
                  'SYSTEM_NORMALIZED_CPU_GUEST',
                  'SYSTEM_NORMALIZED_CPU_IOWAIT',
                  'SYSTEM_NORMALIZED_CPU_IRQ',
                  'SYSTEM_NORMALIZED_CPU_KERNEL',
                  'SYSTEM_NORMALIZED_CPU_NICE',
                  'SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                  'SYSTEM_NORMALIZED_CPU_STEAL',
                  'SYSTEM_NORMALIZED_CPU_USER',
                  'TICKETS_AVAILABLE_READS',
                  'TICKETS_AVAILABLE_WRITE',
                  'OPERATION_THROTTLING_REJECTED_OPERATIONS',
                  'QUERY_SPILL_TO_DISK_DURING_SORT',
                  'STORAGE_READ_IOPS',
                  'STORAGE_WRITE_IOPS',
                  'STORAGE_READ_LATENCY',
                  'STORAGE_WRITE_LATENCY',
                  'STORAGE_BYTES_READ',
                  'STORAGE_BYTES_WRITTEN',
                  'STORAGE_THROUGHPUT_UTILIZATION',
                  'STORAGE_SPACE_USED',
                  'STORAGE_SPACE_FREE',
                  'STORAGE_SPACE_PERCENT_FREE',
                  'STORAGE_SPACE_PERCENT_USED',
                  'CATALOG_ACTIVE_COLLECTIONS_AND_INDEXES',
                  'QUERY_SPILL_FILE_SPILLED_SIZE',
                  'AVG_MAJORITY_WRITE_CONCERN_WRITE_TIME',
                  'TRANSACTIONS_CURRENT_ACTIVE',
                  'TRANSACTIONS_CURRENT_INACTIVE',
                  'TRANSACTIONS_CURRENT_OPEN',
                  'TRANSACTIONS_ABORTED',
                  'TRANSACTIONS_COMMITTED',
                  'TRANSACTIONS_STARTED',
                  'CACHE_PRESSURE_PERCENTAGE',
                  'INGRESS_QUEUE_WAIT_TIME',
                  'CONNECTION_RATE_LIMITING_OFFERED_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_SUCCESSFUL_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_REJECTED_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_INTERRUPTED_IN_QUEUE',
                  'CONNECTION_RATE_LIMITING_AVERAGE_TIME_QUEUED',
                  'OPERATION_RATE_LIMITING_OFFERED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_SUCCESSFUL_OPERATIONS',
                  'OPERATION_RATE_LIMITING_REJECTED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_QUEUED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_CURRENT_QUEUE_DEPTH',
                  'OPERATION_RATE_LIMITING_QUEUE_TIME_AVG',
                ]),
                v.description('One measurement requested for this MongoDB process.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ApiMeasurementsGeneralViewAtlasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorNamespaces: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        duration: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        processId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ),
        since: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    )
    .output(NamespacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorSlowQueryLogs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        duration: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        namespaces: v.optional(v.array(v.string())),
        nLogs: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(20000n),
          ),
          20000n,
        ),
        processId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ),
        since: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        includeMetrics: v.optional(v.boolean(), false),
        includeReplicaState: v.optional(v.boolean(), false),
        includeOpType: v.optional(v.boolean(), false),
      }),
    )
    .output(PerformanceAdvisorSlowQueryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorSuggestedIndexes: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        duration: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        namespaces: v.optional(v.array(v.string())),
        nExamples: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          5n,
        ),
        nIndexes: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        processId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ),
        since: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    )
    .output(PerformanceAdvisorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PushBasedLogExportProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        bucketName: v.pipe(
          v.string(),
          v.description('The name of the bucket to which the agent will send the logs to.'),
        ),
        iamRoleId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description('ID of the AWS IAM role that will be used to write to the S3 bucket.'),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        prefixPath: v.pipe(
          v.string(),
          v.description(
            'S3 directory in which vector will write to in order to store the logs. An empty string denotes the root directory.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdPushBasedLogExport: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        bucketName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the bucket to which the agent will send the logs to.'),
          ),
        ),
        createDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time that this feature was enabled on. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        iamRoleId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('ID of the AWS IAM role that will be used to write to the S3 bucket.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        prefixPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'S3 directory in which vector will write to in order to store the logs. An empty string denotes the root directory.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'UNCONFIGURED',
              'INITIATING',
              'BUCKET_VERIFIED',
              'BUCKET_VERIFICATION_FAILED',
              'ASSUME_ROLE_FAILED',
              'ACTIVE',
            ]),
            v.description(
              'Describes whether or not the feature is enabled and what status it is in.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdSampleDatasetLoadName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(SampleDatasetStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdSampleDatasetLoadSampleDatasetId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        sampleDatasetId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(SampleDatasetStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdSandboxSandboxConfigIdGenerateClusterDescription: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    )
    .output(ClusterDescription20240805Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServerless: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedServerlessInstanceDescriptionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServerlessClusterNamePerformanceAdvisorAutoIndexing: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServerlessClusterNamePerformanceAdvisorAutoIndexing: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        enable: v.boolean(),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServerlessName: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    )
    .output(ServerlessInstanceDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServiceAccounts: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        includeSystemManaged: v.optional(v.boolean(), false),
      }),
    )
    .output(PaginatedGroupServiceAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccounts: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        description: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
            v.minCodePoints(1),
            v.maxCodePoints(250),
          ),
          v.description('Human readable description for the Service Account.'),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description(
            'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
          ),
        ),
        roles: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description('A list of project-level roles for the Service Account.'),
          v.metadata({
            externalDocs: {
              description: 'Project-level Roles for Service Accounts',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
        secretExpiresAfterHours: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.gtValue(0),
              ),
            ),
            v.description(
              "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings. Required unless `withoutInitialSecret` is true.",
            ),
            v.metadata({ examples: [8] }),
          ),
        ),
        withoutInitialSecret: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, creates the Service Account without generating an initial secret. `secretExpiresAfterHours` must not be set when this is true. Defaults to false, which preserves existing behavior: a secret is generated and returned in the response. Use the `CreateGroupServiceAccountSecret` endpoint to add a secret later.',
          ),
        ),
      }),
    )
    .output(GroupServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServiceAccountsClientId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(GroupServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdServiceAccountsClientId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdServiceAccountsClientId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
                v.minCodePoints(1),
                v.maxCodePoints(250),
              ),
            ),
            v.description('Human readable description for the Service Account.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
            ),
            v.description(
              'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of Project roles associated with the Service Account.'),
            v.metadata({
              externalDocs: {
                description: 'Project-level Roles for Service Accounts',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
      }),
    )
    .output(GroupServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        body: v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200)),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessListIpAddress: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccountsClientIdSecrets: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        secretExpiresAfterHours: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.gtValue(0),
          ),
          v.description(
            "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
          ),
          v.metadata({ examples: [8] }),
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdServiceAccountsClientIdSecretsSecretId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        secretId: v.string(),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdServiceAccountsClientIdInvite: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roles: v.pipe(
          v.pipe(
            v.array(v.string()),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'The Project permissions for the Service Account in the specified Project.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Project-level Roles for Service Accounts',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
      }),
    )
    .output(GroupServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(GroupSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        isAtlasHomePageAiAssistantEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the MongoDB Assistant on the Atlas Home Page is enabled for the specified project.',
            ),
          ),
        ),
        isClusterAiAssistantEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether the AI Cluster Assistant is enabled for the specified project.',
            ),
          ),
        ),
        isCollectDatabaseSpecificsStatisticsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to collect database-specific metrics for the specified project.',
            ),
          ),
        ),
        isDataExplorerEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable the Data Explorer for the specified project.',
            ),
          ),
        ),
        isDataExplorerGenAIFeaturesEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable the use of generative AI features which make requests to 3rd party services in Data Explorer for the specified project.',
            ),
          ),
        ),
        isDataExplorerGenAISampleDocumentPassingEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that indicates whether to enable the passing of sample field values with the use of generative AI features in the Data Explorer for the specified project.',
          ),
        ),
        isDataValidationEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether data validation is enabled for all clusters in the specified project.',
            ),
          ),
        ),
        isExtendedStorageSizesEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable extended storage sizes for the specified project.',
            ),
          ),
        ),
        isNativeRerankingEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable Native Reranking with Voyage AI models in the Aggregation Pipeline for the specified project.',
            ),
          ),
        ),
        isPerformanceAdvisorEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable the Performance Advisor and Profiler for the specified project.',
            ),
          ),
        ),
        isRealtimePerformancePanelEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable the Real Time Performance Panel for the specified project.',
            ),
          ),
        ),
        isSchemaAdvisorEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to enable the Schema Advisor for the specified project.',
            ),
          ),
        ),
      }),
    )
    .output(GroupSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinks: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiStandbyLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStandbyLinks: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean()),
        activeClusterUniqueId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the active cluster in the standby link.',
          ),
          v.metadata({ examples: ['507f191e810c19729de860ea'] }),
        ),
        standbyClusterUniqueId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the standby cluster in the standby link.',
          ),
          v.metadata({ examples: ['507f191e810c19729de860eb'] }),
        ),
      }),
    )
    .output(ApiStandbyLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean()),
      }),
    )
    .output(ApiStandbyLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailovers: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiStandbyLinkFailoverResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailovers: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean()),
        type: v.pipe(
          v.picklist(['UNPLANNED', 'PLANNED_REVERSE', 'PLANNED']),
          v.description('Type of failover operation to perform.'),
        ),
      }),
    )
    .output(ApiStandbyLinkFailoverResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailoversFailoverId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        failoverId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean()),
      }),
    )
    .output(ApiStandbyLinkFailoverResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdInspectFailoverReadiness: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        envelope: v.optional(v.boolean()),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(ApiStandbyLinkFailoverReadinessResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreams: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiStreamsTenantViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreams: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        _id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal character string that identifies the project.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        connections: v.optional(
          v.pipe(
            v.array(StreamsConnectionSchema),
            v.description('List of connections configured in the stream workspace.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataProcessRegion: v.optional(StreamsDataProcessRegionSchema),
        failoverRegions: v.optional(
          v.pipe(
            v.pipe(v.array(StreamsDataProcessRegionSchema), v.maxLength(2)),
            v.description('List of failover regions configured for the stream workspace.'),
          ),
        ),
        hostnames: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Unique hostname assigned to the stream workspace.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            v.description('List that contains the hostnames assigned to the stream workspace.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Label that identifies the stream workspace.')),
        ),
        sampleConnections: v.optional(StreamsSampleConnectionsSchema),
        streamConfig: v.optional(StreamConfigSchema),
      }),
    )
    .output(StreamsTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        includeConnections: v.optional(v.boolean()),
      }),
    )
    .output(StreamsTenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        cloudProvider: v.optional(
          v.pipe(
            v.picklist(['AWS', 'GCP', 'AZURE', 'TENANT', 'SERVERLESS']),
            v.description('Human-readable label that identifies the cloud provider.'),
          ),
        ),
        failoverRegions: v.optional(
          v.pipe(
            v.pipe(v.array(StreamsDataProcessRegionSchema), v.maxLength(2)),
            v.description('Failover regions for the stream workspace.'),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        processorStatus: v.optional(StreamsProcessorStatusSchema),
        region: v.optional(BaseStreamsRegionSchema),
        streamConfig: v.optional(StreamConfigSchema),
      }),
    )
    .output(StreamsTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameAuditLogs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636466948] }),
          ),
        ),
        spName: v.optional(v.string()),
        tenantName: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnections: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        tenantName: v.string(),
      }),
    )
    .output(PaginatedApiStreamsConnectionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameConnections: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Connection error message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the connection.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the stream connection. For the Sample type, this is the name of the sample source.',
            ),
          ),
        ),
        region: v.optional(v.pipe(v.string(), v.description('Connection region.'))),
        state: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'READY', 'DELETING', 'FAILED']),
            v.description('Connection state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'Kafka',
              'Cluster',
              'Sample',
              'Https',
              'AzureBlobStorage',
              'AWSLambda',
              'AWSKinesisDataStreams',
              'SchemaRegistry',
              'GCPPubSub',
              'DataCatalog',
            ]),
            v.description('Connection type.'),
          ),
        ),
      }),
    )
    .output(StreamsConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    )
    .output(StreamsConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Connection error message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the connection.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable label that identifies the stream connection. For the Sample type, this is the name of the sample source.',
            ),
          ),
        ),
        region: v.optional(v.pipe(v.string(), v.description('Connection region.'))),
        state: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'READY', 'DELETING', 'FAILED']),
            v.description('Connection state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'Kafka',
              'Cluster',
              'Sample',
              'Https',
              'AzureBlobStorage',
              'AWSLambda',
              'AWSKinesisDataStreams',
              'SchemaRegistry',
              'GCPPubSub',
              'DataCatalog',
            ]),
            v.description('Connection type.'),
          ),
        ),
      }),
    )
    .output(StreamsConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnections:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          itemsPerPage: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            100,
          ),
          pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          tenantName: v.string(),
          connectionName: v.string(),
        }),
      )
      .output(PaginatedApiStreamsFailoverConnectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnections:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          tenantName: v.string(),
          connectionName: v.string(),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('Unique identifier of the connection.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.array(LinkSchema),
              v.description(
                'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
              ),
              v.metadata({
                externalDocs: {
                  description: 'Web Linking Specification (RFC 5988)',
                  url: 'https://datatracker.ietf.org/doc/html/rfc5988',
                },
                readOnly: true,
              }),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('Human-readable label that identifies the stream connection.'),
            ),
          ),
          region: v.optional(v.pipe(v.string(), v.description('Connection region.'))),
          state: v.optional(
            v.pipe(
              v.picklist(['PENDING', 'READY', 'DELETING', 'FAILED']),
              v.description('Connection state.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          type: v.optional(
            v.pipe(v.picklist(['Kafka', 'Cluster']), v.description('Connection type.')),
          ),
        }),
      )
      .output(StreamsFailoverConnectionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          tenantName: v.string(),
          connectionName: v.string(),
          failoverConnectionId: v.string(),
        }),
      )
      .output(StreamsFailoverConnectionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          tenantName: v.string(),
          connectionName: v.string(),
          failoverConnectionId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId:
    t.procedure
      .input(
        v.object({
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          groupId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
          tenantName: v.string(),
          connectionName: v.string(),
          failoverConnectionId: v.string(),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('Unique identifier of the connection.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.array(LinkSchema),
              v.description(
                'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
              ),
              v.metadata({
                externalDocs: {
                  description: 'Web Linking Specification (RFC 5988)',
                  url: 'https://datatracker.ietf.org/doc/html/rfc5988',
                },
                readOnly: true,
              }),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('Human-readable label that identifies the stream connection.'),
            ),
          ),
          region: v.optional(v.pipe(v.string(), v.description('Connection region.'))),
          state: v.optional(
            v.pipe(
              v.picklist(['PENDING', 'READY', 'DELETING', 'FAILED']),
              v.description('Connection state.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          type: v.optional(
            v.pipe(v.picklist(['Kafka', 'Cluster']), v.description('Connection type.')),
          ),
        }),
      )
      .output(StreamsFailoverConnectionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessor: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        failoverEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that enables or disables failover for the stream processor.'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Human-readable name of the stream processor.')),
        options: v.optional(StreamsOptionsSchema),
        pipeline: v.pipe(
          v.pipe(v.array(DocumentSchema), v.minLength(1)),
          v.description('Stream aggregation pipeline you want to apply to your streaming data.'),
          v.metadata({
            externalDocs: {
              description: 'Supported Aggregation Pipeline Stages',
              url: 'https://www.mongodb.com/docs/atlas/atlas-stream-processing/stream-aggregation/#std-label-stream-aggregation',
            },
          }),
        ),
        tier: v.optional(
          v.pipe(
            v.picklist(['SP50', 'SP30', 'SP10', 'SP5', 'SP2']),
            v.description('Baseline processing tier requested by the user.'),
          ),
        ),
      }),
    )
    .output(StreamsProcessorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    )
    .output(StreamsProcessorWithStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
        failoverEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that enables or disables failover for the stream processor.'),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('New name for the stream processor.'))),
        options: v.optional(StreamsModifyStreamProcessorOptionsSchema),
        pipeline: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description('New pipeline for the stream processor.'),
            v.metadata({
              externalDocs: {
                description: 'Supported Aggregation Pipeline Stages',
                url: 'https://www.mongodb.com/docs/atlas/atlas-stream-processing/stream-aggregation/#std-label-stream-aggregation',
              },
            }),
          ),
        ),
        tier: v.optional(
          v.pipe(
            v.picklist(['SP50', 'SP30', 'SP10', 'SP5', 'SP2']),
            v.description('Baseline processing tier requested by the user.'),
          ),
        ),
      }),
    )
    .output(StreamsProcessorWithStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStart: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStartWith: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
        autoscaling: v.optional(StreamsAutoscalingSchema),
        failover: v.optional(StreamsStartProcessorFailoverSchema),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        resumeFromCheckpoint: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true or not specified, the stream processor resumes from its last checkpoint. When false, the stream processor starts fresh.',
            ),
          ),
        ),
        startAtOperationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The operation time after which the change stream source should begin reporting. This parameter expresses its value in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        tier: v.optional(
          v.pipe(
            v.picklist(['SP50', 'SP30', 'SP10', 'SP5', 'SP2']),
            v.description('Baseline processing tier requested by the user.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStop: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameProcessors: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        includeCount: v.optional(v.boolean(), true),
        tenantName: v.string(),
      }),
    )
    .output(PaginatedApiStreamsStreamProcessorWithStatsViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsTenantNameDownloadOperationalLogs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636466948] }),
          ),
        ),
        spName: v.optional(v.string()),
        tenantName: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsAccountDetails: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        cloudProvider: v.string(),
        regionName: v.string(),
      }),
    )
    .output(AccountDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsActiveVpcPeeringConnections: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiStreamsVPCPeeringConnectionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnections: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiStreamsPrivateLinkViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnections: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        _id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('The ID of the Private Link connection.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        arn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^arn:aws:kafka/)),
            v.description('Amazon Resource Name (ARN). Required for AWS Provider and MSK vendor.'),
          ),
        ),
        authenticationScheme: v.optional(
          v.pipe(
            v.picklist(['TLS', 'SASL_SCRAM', 'IAM']),
            v.description(
              'Authentication mechanism to use with this private networking connection.',
            ),
          ),
        ),
        azureResourceIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Azure Resource IDs of each availability zone for the Azure Confluent cluster.',
            ),
          ),
        ),
        dnsDomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain hostname. Required for the following provider and vendor combinations:\n- AWS provider with CONFLUENT vendor.\n- AZURE provider with EVENTHUB or CONFLUENT vendor.',
            ),
          ),
        ),
        dnsSubDomain: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Sub-Domain name of Confluent cluster. These are typically your availability zones. Required for AWS Provider and CONFLUENT vendor, if your AWS CONFLUENT cluster doesn't use subdomains, you must set this to the empty array [].",
            ),
          ),
        ),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Error message if the state is FAILED.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        gcpConnectionIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.maxLength(3),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('List of GCP Private Service Connect connection IDs.'),
          ),
        ),
        gcpServiceAttachmentUris: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.maxLength(3),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Service Attachment URIs of each availability zone for the GCP Confluent cluster.',
            ),
          ),
        ),
        interfaceEndpointId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Interface endpoint ID that is created from the service endpoint ID provided.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        interfaceEndpointName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Interface endpoint name that is created from the service endpoint ID provided.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        provider: v.pipe(
          v.string(),
          v.description(
            "Cloud provider where the private endpoint's target resource is deployed. Valid values are AWS, AZURE, and GCP.",
          ),
        ),
        providerAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description('Account ID from the cloud provider.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The region of the Provider’s cluster. See [AWS](https://www.mongodb.com/docs/atlas/reference/amazon-aws/#stream-processing-workspaces), [AZURE](https://www.mongodb.com/docs/atlas/reference/microsoft-azure/#stream-processing-workspaces), and [GCP](https://www.mongodb.com/docs/atlas/reference/google-gcp/#stream-processing-workspaces) supported regions.',
            ),
          ),
        ),
        serviceEndpointId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For AZURE EVENTHUB, this is the [namespace endpoint ID](https://learn.microsoft.com/en-us/rest/api/eventhub/namespaces/get). For AWS CONFLUENT cluster, this is the [VPC Endpoint service name](https://docs.confluent.io/cloud/current/networking/private-links/aws-privatelink.html).',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description('State the connection is in.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        vendor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Vendor that manages the cloud service. The list of supported vendor values is:\n- AWS\n-- `MSK` for AWS MSK Kafka clusters\n-- `CONFLUENT` for Confluent Kafka clusters on AWS\n-- `KINESIS` for AWS Kinesis Data Streams\n-- `S3` for AWS S3\n-- `LAMBDA` for AWS Lambda\n\n- Azure\n-- `EVENTHUB` for Azure EventHub.\n-- `CONFLUENT` for Confluent Kafka clusters on Azure\n-- `AZURE_BLOB_STORAGE` for Azure Blob Storage\n\n- GCP\n-- `CONFLUENT` for Confluent Kafka clusters on GCP\n-- `PUBSUB` for Google Cloud Pub/Sub\n\n**NOTE** Omitting the vendor field will default to using the GENERIC vendor.',
            ),
          ),
        ),
      }),
    )
    .output(StreamsPrivateLinkConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        connectionId: v.string(),
      }),
    )
    .output(StreamsPrivateLinkConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        connectionId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        connectionId: v.string(),
        dnsDomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain hostname for the AWS Confluent Serverless Private Link connection. Allowed only when no domain is currently set, or when the connection is in `IDLE` state.',
            ),
          ),
        ),
      }),
    )
    .output(StreamsPrivateLinkConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnections: t.procedure
    .input(
      v.object({
        requesterAccountId: v.string(),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiStreamsVPCPeeringConnectionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsIdAccept: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        requesterAccountId: v.optional(
          v.pipe(v.string(), v.description('The AWS requester account ID.')),
        ),
        requesterVpcId: v.optional(v.pipe(v.string(), v.description('The AWS requester VPC ID.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsIdReject: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsWithSampleConnections: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        body: TenantWithSampleConnectionsSchema,
      }),
    )
    .output(StreamsTenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpoints: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedStreamsWorkspacePrivateEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpoints: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        customerDnsName: v.pipe(
          v.string(),
          v.description('DNS name of your VPC endpoint.'),
          v.metadata({ examples: ['vpce-0abc123def4567890-abc123.us-east-1.vpce.amazonaws.com'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique identifier of your VPC endpoint.'),
          v.metadata({ examples: ['vpce-0abc123def4567890'] }),
        ),
        region: v.pipe(
          v.string(),
          v.description('Human-readable label identifying the region of your VPC endpoint.'),
          v.metadata({ examples: ['US_EAST_1'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpointsEndpointId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        endpointId: v.pipe(
          v.pipe(v.string(), v.regex(/^vpce-[a-z0-9]{17}$/)),
          v.metadata({ examples: ['vpce-0abc123def4567890'] }),
        ),
      }),
    )
    .output(StreamsWorkspacePrivateEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpointsEndpointId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        endpointId: v.pipe(
          v.pipe(v.string(), v.regex(/^vpce-[a-z0-9]{17}$/)),
          v.metadata({ examples: ['vpce-0abc123def4567890'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdTeams: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(PaginatedTeamRoleViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdTeams: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        body: v.array(TeamRoleSchema),
      }),
    )
    .output(PaginatedTeamRoleViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdTeamsTeamId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(TeamRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdTeamsTeamId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdTeamsTeamId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        roleNames: v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('One or more project-level roles to assign to the team.'),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Cloud User Roles',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
      }),
    )
    .output(PaginatedTeamRoleViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUserSecurity: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(UserSecuritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2GroupsGroupIdUserSecurity: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        customerX509: v.optional(DBUserTLSX509SettingsSchema),
        ldap: v.optional(LDAPSecuritySettingsSchema),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .output(UserSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdUserSecurityCustomerX509: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    )
    .output(UserSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdUserSecurityLdapUserToDNMapping: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(UserSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUserSecurityLdapVerify: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        authzQueryTemplate: v.pipe(
          v.optional(v.string(), '{USER}?memberOf?base'),
          v.description(
            'Lightweight Directory Access Protocol (LDAP) query template that MongoDB Cloud applies to create an LDAP query to return the LDAP groups associated with the authenticated MongoDB user. MongoDB Cloud uses this parameter only for user authorization.\n\nUse the `{USER}` placeholder in the Uniform Resource Locator (URL) to substitute the authenticated username. The query relates to the host specified with the hostname. Format this query per [RFC 4515](https://datatracker.ietf.org/doc/html/rfc4515) and [RFC 4516](https://datatracker.ietf.org/doc/html/rfc4516).',
          ),
          v.metadata({ examples: ['{USER}?memberOf?base'], writeOnly: true }),
        ),
        bindPassword: v.pipe(
          v.string(),
          v.description('Password that MongoDB Cloud uses to authenticate the `bindUsername`.'),
          v.metadata({ writeOnly: true }),
        ),
        bindUsername: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?<cn>CN=(?<name>[^,]*)),)?(?:(?<path>(?:(?:CN|OU)=[^,]+,?)+),)?(?<domain>(?:DC=[^,]+,?)+)$/,
            ),
          ),
          v.description(
            'Full Distinguished Name (DN) of the Lightweight Directory Access Protocol (LDAP) user that MongoDB Cloud uses to connect to the LDAP host. LDAP distinguished names must be formatted according to RFC 2253.',
          ),
          v.metadata({
            examples: ['CN=BindUser,CN=Users,DC=myldapserver,DC=mycompany,DC=com'],
            externalDocs: { description: 'RFC 2253', url: 'https://tools.ietf.org/html/2253' },
          }),
        ),
        caCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Certificate Authority (CA) certificate that MongoDB Cloud uses to verify the identity of the Lightweight Directory Access Protocol (LDAP) host. MongoDB Cloud allows self-signed certificates. To delete an assigned value, pass an empty string: `"caCertificate": ""`.',
            ),
          ),
        ),
        hostname: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
            ),
          ),
          v.description(
            'Human-readable label that identifies the hostname or Internet Protocol (IP) address of the Lightweight Directory Access Protocol (LDAP) host. This host must have access to the internet or have a Virtual Private Cloud (VPC) peering connection to your cluster.',
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        port: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            636,
          ),
          v.description(
            'IANA port to which the Lightweight Directory Access Protocol (LDAP) host listens for client connections.',
          ),
        ),
      }),
    )
    .output(LDAPVerifyConnectivityJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUserSecurityLdapVerifyRequestId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        requestId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(LDAPVerifyConnectivityJobRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        flattenTeams: v.optional(v.boolean(), false),
        includeOrgUsers: v.optional(v.boolean(), false),
        orgMembershipStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] }))),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
      }),
    )
    .output(PaginatedAppUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roles: v.pipe(
          v.pipe(
            v.array(v.string()),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('One or more project-level roles to assign the MongoDB Cloud user.'),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Cloud User Roles',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
            writeOnly: true,
          }),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address that represents the username of the MongoDB Cloud user.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsGroupIdUsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2GroupsGroupIdUsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2GroupsGroupIdUsersUserIdRoles: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        groupRoles: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('One or more project-level roles to assign to the MongoDB Cloud user.'),
            v.metadata({
              externalDocs: {
                description: 'MongoDB Atlas User Roles',
                url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
              },
            }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .output(UpdateGroupRolesForUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUsersUserIdAddRole: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        groupRole: v.pipe(
          v.string(),
          v.description('Project-level role to assign to or remove from the MongoDB Cloud user.'),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Cloud User Roles',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdUsersUserIdRemoveRole: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        groupRole: v.pipe(
          v.string(),
          v.description('Project-level role to assign to or remove from the MongoDB Cloud user.'),
          v.metadata({
            externalDocs: {
              description: 'MongoDB Cloud User Roles',
              url: 'https://www.mongodb.com/docs/atlas/reference/user-roles/',
            },
          }),
        ),
      }),
    )
    .output(GroupUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2GroupsGroupIdMigrate: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        destinationOrgId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the organization to move the specified project to.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        destinationOrgPrivateApiKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique string that identifies the private part of the API Key used to verify access to the destination organization. This parameter is required only when you authenticate with Programmatic API Keys.',
            ),
            v.metadata({
              examples: ['55c3bbb6-b4bb-0be1-e66d20841f3e'],
              externalDocs: {
                description: 'Grant Programmatic Access to Atlas',
                url: 'https://dochub.mongodb.org/core/atlas-create-prog-api-key',
              },
            }),
          ),
        ),
        destinationOrgPublicApiKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description(
              'Unique string that identifies the public part of the API Key used to verify access to the destination organization. This parameter is required only when you authenticate with Programmatic API Keys.',
            ),
            v.metadata({
              examples: ['zmmrboas'],
              externalDocs: {
                description: 'Grant Programmatic Access to Atlas',
                url: 'https://dochub.mongodb.org/core/atlas-create-prog-api-key',
              },
            }),
          ),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2GroupsByNameGroupName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2Orgs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(PaginatedOrganizationViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2Orgs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiKey: v.optional(CreateAtlasOrganizationApiKeySchema),
        federationSettingsId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the federation to link the newly created organization to. If specified, the proposed Organization Owner of the new organization must have the Organization Owner role in an organization associated with the federation.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)),
          v.description('Human-readable label that identifies the organization.'),
        ),
        orgOwnerId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user that you want to assign the Organization Owner role. This user must be a member of the same organization as the calling API key. If you provide `federationSettingsId`,  this user must instead have the Organization Owner role on an organization in the specified federation. This parameter is required only when you authenticate with Programmatic API Keys.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        serviceAccount: v.optional(OrgServiceAccountRequestSchema),
        skipDefaultAlertsSettings: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Disables automatic alert creation. When set to true, no organization level alerts will be created automatically.',
          ),
        ),
      }),
    )
    .output(CreateOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(AtlasOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies the organization.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        isDeleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag that indicates whether this organization has been deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\p{L}\p{N}\-_.(),:&@+']{1,64}$/u)),
          v.description('Human-readable label that identifies the organization.'),
        ),
        skipDefaultAlertsSettings: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Disables automatic alert creation. When set to true, no organization level alerts will be created automatically.',
          ),
        ),
      }),
    )
    .output(AtlasOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdActivityFeed: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventType: v.optional(
          v.pipe(
            v.pipe(v.array(EventTypeForOrgSchema), v.maxLength(20)),
            v.description('List of event types to filter the activity feed.'),
            v.metadata({
              externalDocs: {
                description: 'Event Types',
                url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
              },
            }),
          ),
        ),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
      }),
    )
    .output(ActivityFeedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits:
    t.procedure
      .input(
        v.object({
          orgId: v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
          ),
          envelope: v.optional(v.boolean(), false),
          pretty: v.pipe(
            v.optional(v.boolean(), false),
            v.metadata({
              externalDocs: {
                description: 'Prettyprint',
                url: 'https://en.wikipedia.org/wiki/Prettyprint',
              },
            }),
          ),
          cloud: v.literal('ANY'),
          geography: v.literal('ANY'),
          modelGroupName: v.string(),
        }),
      )
      .output(AiModelRateLimitResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAtlasV2OrgsOrgIdAiModelApiKeys: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAtlasAiModelApiKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAiModelApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiKeyId: v.string(),
      }),
    )
    .output(AiModelApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAiModelApiRateLimits: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedAtlasAiModelRateLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeys: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiApiUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdApiKeys: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        desc: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'Purpose or explanation provided when someone created this organization API key.',
          ),
        ),
        roles: v.pipe(
          v.pipe(
            v.array(
              v.nullable(
                v.picklist([
                  'ORG_OWNER',
                  'ORG_MEMBER',
                  'ORG_GROUP_CREATOR',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_READ_ONLY',
                ]),
              ),
            ),
            v.minLength(1),
          ),
          v.description(
            'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this organization.',
          ),
        ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeysApiUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdApiKeysApiUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdApiKeysApiUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        desc: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description(
              'Purpose or explanation provided when someone creates this organization API key.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(
              v.nullable(
                v.picklist([
                  'ORG_OWNER',
                  'ORG_MEMBER',
                  'ORG_GROUP_CREATOR',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_READ_ONLY',
                ]),
              ),
            ),
            v.description(
              'List of roles to grant this API key. If you provide this list, provide a minimum of one role and ensure each role applies to this organization.',
            ),
          ),
        ),
      }),
    )
    .output(ApiKeyUserDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(PaginatedApiUserAccessListResponseViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        body: v.array(UserAccessListRequestSchema),
      }),
    )
    .output(PaginatedApiUserAccessListResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessListIpAddress: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(UserAccessListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessListIpAddress: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdAssociatedInvoices: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        month: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(12n),
          ),
        ),
        year: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(2000n),
          ),
        ),
        includeLinkedOrgs: v.optional(v.boolean()),
      }),
    )
    .output(OrgAssociatedInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdBillingCostExplorerUsage: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        clusters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
                v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
              ),
            ),
            v.description('The list of clusters to be included in the Cost Explorer Query.'),
          ),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The exclusive ending date for the Cost Explorer query. The date must be the start of a month.',
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.picklist(['organizations', 'projects', 'clusters', 'services']),
            v.description(
              'The dimension to group the returned usage results by. At least one filter value needs to be provided for a dimension to be used.',
            ),
          ),
        ),
        includePartialMatches: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag to control whether usage that matches the filter criteria, but does not have values for all filter criteria is included in response. Default is false, which excludes the partially matching data.',
            ),
          ),
        ),
        organizations: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
                v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
              ),
            ),
            v.description('The list of organizations to be included in the Cost Explorer Query.'),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
                v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
              ),
            ),
            v.description('The list of projects to be included in the Cost Explorer Query.'),
          ),
        ),
        services: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The list of SKU services to be included in the Cost Explorer Query.'),
          ),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The inclusive starting date for the Cost Explorer query. The date must be the start of a month.',
          ),
        ),
      }),
    )
    .output(CostExplorerFilterResponseViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdBillingCostExplorerUsageToken: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        token: v.pipe(
          v.pipe(v.string(), v.codePoints(64)),
          v.metadata({
            examples: ['4ABBE973862346D40F3AE859D4BE96E0F895764EB14EAB039E7B82F9D638C05C'],
          }),
        ),
      }),
    )
    .output(CostExplorerQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdDelegationSettings: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(OrgDelegationSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdDelegationSettings: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        delegatedMcpAccess: v.optional(
          v.pipe(
            v.nullable(v.picklist(['DISALLOWED', 'READ_ONLY', 'READ_WRITE'])),
            v.description(
              'Policy that controls how MCP (Model Context Protocol) delegated access is permitted within this organization. Possible values are `DISALLOWED`, `READ_ONLY`, and `READ_WRITE`. Defaults to `DISALLOWED`.',
            ),
          ),
        ),
        delegatedPartnerAccess: v.optional(
          v.pipe(
            v.nullable(v.picklist(['DISALLOWED', 'READ_WRITE'])),
            v.description(
              'Policy that controls whether partner delegated access is permitted within this organization. Possible values are `DISALLOWED` and `READ_WRITE`. Defaults to `DISALLOWED`.',
            ),
          ),
        ),
        idleRefreshTokenLifetime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(31536000n),
              ),
            ),
            v.description(
              'Maximum number of seconds a refresh token may be idle before it expires. Omit to leave unchanged; set to null to reset to the system default. Must be between 1 and 31536000 (1 year) when provided.',
            ),
          ),
        ),
        maximumRefreshTokenLifetime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(31536000n),
              ),
            ),
            v.description(
              'Maximum lifetime of a refresh token in seconds, regardless of activity. Omit to leave unchanged; set to null to reset to the system default. Must be between 1 and 31536000 (1 year) when provided.',
            ),
          ),
        ),
      }),
    )
    .output(OrgDelegationSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdEvents: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventType: v.optional(v.array(EventTypeForOrgSchema)),
        includeRaw: v.optional(v.boolean(), false),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
      }),
    )
    .output(OrgPaginatedEventViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdEventsEventId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        includeRaw: v.optional(v.boolean(), false),
      }),
    )
    .output(EventViewForOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdFederationSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(OrgFederationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdGroups: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(PaginatedAtlasGroupViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvites: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
      }),
    )
    .output(v.array(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdInvites: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupRoleAssignments: v.optional(
          v.pipe(
            v.array(OrganizationInvitationGroupRoleAssignmentsRequestSchema),
            v.description(
              'List of projects that the user will be added to when they accept their invitation to the organization.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'ORG_OWNER',
                  'ORG_MEMBER',
                  'ORG_GROUP_CREATOR',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_READ_ONLY',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'One or more organization level roles to assign to the MongoDB Cloud user.',
            ),
          ),
        ),
        teamIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Unique 24-hexadecimal digit string that identifies the team.'),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of teams to which you want to invite the desired MongoDB Cloud user.',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address that belongs to the desired MongoDB Cloud user.'),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdInvites: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        groupRoleAssignments: v.optional(
          v.pipe(
            v.array(OrganizationInvitationGroupRoleAssignmentsRequestSchema),
            v.description(
              'List of projects that the user will be added to when they accept their invitation to the organization.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'ORG_OWNER',
                  'ORG_MEMBER',
                  'ORG_GROUP_CREATOR',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_READ_ONLY',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'One or more organization level roles to assign to the MongoDB Cloud user.',
            ),
          ),
        ),
        teamIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Unique 24-hexadecimal digit string that identifies the team.'),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of teams to which you want to invite the desired MongoDB Cloud user.',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address that belongs to the desired MongoDB Cloud user.'),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvitesInvitationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(OrganizationInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdInvitesInvitationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        invitationId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdInvitesInvitationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        groupRoleAssignments: v.optional(
          v.pipe(
            v.array(OrganizationInvitationGroupRoleAssignmentsRequestSchema),
            v.description(
              'List of projects that the user will be added to when they accept their invitation to the organization.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'ORG_OWNER',
                  'ORG_MEMBER',
                  'ORG_GROUP_CREATOR',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_READ_ONLY',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'One or more organization level roles to assign to the MongoDB Cloud user.',
            ),
          ),
        ),
        teamIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Unique 24-hexadecimal digit string that identifies the team.'),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of teams to which you want to invite the desired MongoDB Cloud user.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoices: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        viewLinkedInvoices: v.optional(v.boolean(), true),
        statusNames: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'PENDING',
                'CLOSED',
                'FORGIVEN',
                'FAILED',
                'PAID',
                'FREE',
                'PREPAID',
                'INVOICED',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01'] }),
          ),
        ),
        sortBy: v.optional(v.picklist(['START_DATE', 'END_DATE']), 'END_DATE'),
        orderBy: v.optional(v.picklist(['desc', 'asc']), 'desc'),
      }),
    )
    .output(PaginatedApiInvoiceMetadataViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        invoiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(BillingInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdCsv: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        invoiceId: v.pipe(v.string(), v.regex(/[0-9a-f]+/)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdLineItemsSearch: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        filters: v.optional(UsageDetailsFilterRequestSchema),
        sortField: v.optional(
          v.pipe(
            v.picklist(['USAGE_DATES', 'BILL_DATES', 'TOTAL_PRICE_CENTS']),
            v.description(
              'Specify the field used to specify how to sort query results. Default to bill date.',
            ),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.picklist(['ASCENDING', 'DESCENDING']),
            v.description(
              'Specify the sort order (ascending / descending) used to specify how to sort query results. Defaults to descending.',
            ),
          ),
        ),
      }),
    )
    .output(PaginatedPublicApiUsageDetailsLineItemViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReports: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedInvoiceReportViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReports: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
        formatSpecVersion: v.optional(
          v.pipe(v.string(), v.description('Version of the report format specification.')),
        ),
        reportFormat: v.pipe(v.literal('CSV'), v.description('Format of the report.')),
        reportType: v.pipe(v.literal('FOCUS'), v.description('Type of report to generate.')),
      }),
    )
    .output(InvoiceReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReportsReportId: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
        reportId: v.string(),
      }),
    )
    .output(InvoiceReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdInvoicesInvoiceIdGenerateAndDownloadReport: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
        reportFormat: v.optional(v.pipe(v.literal('CSV'), v.description('Format of the report.'))),
        reportType: v.optional(
          v.pipe(v.literal('FOCUS'), v.description('Type of report to generate.')),
        ),
        version: v.optional(
          v.pipe(v.string(), v.description('Version of the report format specification.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdInvoicesPending: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiInvoiceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdLiveMigrationsAvailableProjects: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(v.array(LiveImportAvailableProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdLiveMigrationsLinkTokens: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        accessListIps: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('One IP address access list entry associated with the API key.'),
              ),
            ),
            v.description('IP address access list entries associated with the API key.'),
          ),
        ),
      }),
    )
    .output(TargetOrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdLiveMigrationsLinkTokens: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdLogIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedOrgLogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdLogIntegrations: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        logTypes: v.pipe(
          v.pipe(
            v.array(v.literal('EVENTS')),
            v.maxLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Array of log types exported by this integration.'),
          v.metadata({ examples: [['EVENTS']] }),
        ),
        type: v.pipe(
          v.literal('OTEL_LOG_EXPORT'),
          v.description(
            'Type of log integration. Identifies which service will receive the exported events. This value cannot be modified after the integration is created.',
          ),
        ),
      }),
    )
    .output(OrgLogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        logIntegrationId: v.string(),
      }),
    )
    .output(OrgLogIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        logIntegrationId: v.string(),
        logTypes: v.pipe(
          v.pipe(
            v.array(v.literal('EVENTS')),
            v.maxLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Array of log types exported by this integration.'),
          v.metadata({ examples: [['EVENTS']] }),
        ),
        type: v.pipe(
          v.literal('OTEL_LOG_EXPORT'),
          v.description(
            'Type of log integration. Identifies which service will receive the exported events. This value cannot be modified after the integration is created.',
          ),
        ),
      }),
    )
    .output(OrgLogIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        logIntegrationId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMaintenanceSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(OrganizationMaintenanceSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdMaintenanceSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        waveAssignmentMode: v.optional(
          v.pipe(
            v.picklist(['MANUAL', 'ENV_TAG_MAPPING']),
            v.description(
              "Mode configured for this organization that determines how maintenance waves are assigned to projects. Possible values are `MANUAL` and `ENV_TAG_MAPPING`. Defaults to `MANUAL` when unset. Set the organization to `ENV_TAG_MAPPING` mode to have Atlas derive the maintenance wave from each project's environment tag. The tag key must be `environment`. The tag value determines the wave: `development` or `test` maps to Wave 1, `staging` maps to Wave 2, and `production` maps to Wave 3. Only this field can be updated; Atlas derives read-only `effectiveWaveAssignmentMode` on GET responses and uses that value for scheduling when it differs from `waveAssignmentMode`. Omit this field to leave the current value unchanged. Specify null to reset to the default value (`MANUAL`).",
            ),
          ),
        ),
      }),
    )
    .output(OrganizationMaintenanceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdMaintenanceSettingsReset: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(OrganizationMaintenanceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigs: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    )
    .output(PaginatedOrgMcpConfigViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdMcpConfigs: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        ipAccessList: v.optional(
          v.pipe(
            v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200)),
            v.description(
              'List of IP access list entries that define allowed source addresses for this MCP configuration.',
            ),
          ),
        ),
        mcpConfigName: v.pipe(
          v.pipe(v.string(), v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u), v.maxCodePoints(64)),
          v.description('Human-readable name that identifies this MCP configuration.'),
        ),
        roles: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'ORG_MEMBER',
                  'ORG_READ_ONLY',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_GROUP_CREATOR',
                  'ORG_OWNER',
                ]),
                v.description('Organization roles available for Service Accounts.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description('List of organization roles to assign to this MCP configuration.'),
        ),
      }),
    )
    .output(OrgMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    )
    .output(OrgMcpConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
        cascading: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId: t.procedure
    .input(
      v.object({
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
        ipAccessList: v.optional(
          v.pipe(
            v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200)),
            v.description(
              'List of IP access list entries that define allowed source addresses for this MCP configuration. If provided, replaces the existing IP access list.',
            ),
          ),
        ),
        mcpConfigName: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
            ),
            v.description('Updated human-readable name for this MCP configuration.'),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.nullable(
                    v.picklist([
                      'ORG_MEMBER',
                      'ORG_READ_ONLY',
                      'ORG_BILLING_ADMIN',
                      'ORG_BILLING_READ_ONLY',
                      'ORG_STREAM_PROCESSING_ADMIN',
                      'ORG_GROUP_CREATOR',
                      'ORG_OWNER',
                    ]),
                  ),
                  v.description('Organization roles available for Service Accounts.'),
                ),
              ),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description(
              'List of organization roles associated with this MCP configuration. If provided, replaces the existing list of roles.',
            ),
          ),
        ),
      }),
    )
    .output(OrgMcpConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
      }),
    )
    .output(PaginatedMcpConfigSecretViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecrets: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretExpiresAfterHours: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.gtValue(0),
          ),
          v.description(
            "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
          ),
          v.metadata({ examples: [8] }),
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecretsSecretId: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdNonCompliantResources: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    )
    .output(v.array(ApiAtlasNonCompliantResourceViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdResourcePolicies: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    )
    .output(v.array(ApiAtlasResourcePolicyViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdResourcePolicies: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Description of the atlas resource policy.'),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable label that describes the atlas resource policy.'),
        ),
        policies: v.pipe(
          v.array(ApiAtlasPolicyCreateViewSchema),
          v.description('List of policies that make up the atlas resource policy.'),
        ),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        resourcePolicyId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        resourcePolicyId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        resourcePolicyId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Description of the atlas resource policy.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Human-readable label that describes the atlas resource policy.'),
          ),
        ),
        policies: v.optional(
          v.pipe(
            v.array(ApiAtlasPolicyCreateViewSchema),
            v.description('List of policies that make up the atlas resource policy.'),
          ),
        ),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdResourcePoliciesValidate: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Description of the atlas resource policy.'),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable label that describes the atlas resource policy.'),
        ),
        policies: v.pipe(
          v.array(ApiAtlasPolicyCreateViewSchema),
          v.description('List of policies that make up the atlas resource policy.'),
        ),
      }),
    )
    .output(ApiAtlasResourcePolicyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdSandboxConfig: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(PaginatedSandboxConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdSandboxConfig: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clusterTemplate: v.optional(SandboxClusterTemplateViewSchema),
        enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether sandbox mode is enabled for the organization.'),
          ),
        ),
      }),
    )
    .output(SandboxConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    )
    .output(SandboxConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
        clusterTemplate: v.optional(SandboxClusterTemplateViewSchema),
        enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether sandbox mode is enabled for the organization.'),
          ),
        ),
      }),
    )
    .output(SandboxConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccounts: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        includeSystemManaged: v.optional(v.boolean(), false),
      }),
    )
    .output(PaginatedOrgServiceAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdServiceAccounts: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        description: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
            v.minCodePoints(1),
            v.maxCodePoints(250),
          ),
          v.description('Human readable description for the Service Account.'),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description(
            'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
          ),
        ),
        roles: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'ORG_MEMBER',
                  'ORG_READ_ONLY',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_GROUP_CREATOR',
                  'ORG_OWNER',
                ]),
                v.description('Organization roles available for Service Accounts.'),
              ),
            ),
            v.minLength(1),
          ),
          v.description('A list of organization-level roles for the Service Account.'),
        ),
        secretExpiresAfterHours: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.gtValue(0),
              ),
            ),
            v.description(
              "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings. Required unless `withoutInitialSecret` is true.",
            ),
            v.metadata({ examples: [8] }),
          ),
        ),
        withoutInitialSecret: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, creates the Service Account without generating an initial secret. `secretExpiresAfterHours` must not be set when this is true. Defaults to false, which preserves existing behavior: a secret is generated and returned in the response. Use the `CreateOrgServiceAccountSecret` endpoint to add a secret later.',
          ),
        ),
      }),
    )
    .output(OrgServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccountsClientId: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(OrgServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdServiceAccountsClientId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdServiceAccountsClientId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
                v.minCodePoints(1),
                v.maxCodePoints(250),
              ),
            ),
            v.description('Human readable description for the Service Account.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[\p{L}\p{N}\-_.,' ]*$/u),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
            ),
            v.description(
              'Human-readable name for the Service Account. The name is modifiable and does not have to be unique.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'ORG_MEMBER',
                  'ORG_READ_ONLY',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_GROUP_CREATOR',
                  'ORG_OWNER',
                ]),
                v.description('Organization roles available for Service Accounts.'),
              ),
            ),
            v.description('A list of organization-level roles for the Service Account.'),
          ),
        ),
      }),
    )
    .output(OrgServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessList: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        body: v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200)),
      }),
    )
    .output(PaginatedServiceAccountIPAccessEntryViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessListIpAddress: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdServiceAccountsClientIdGroups: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
      }),
    )
    .output(PaginatedServiceAccountGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdServiceAccountsClientIdSecrets: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        secretExpiresAfterHours: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.gtValue(0),
          ),
          v.description(
            "The expiration time of the new Service Account secret, provided in hours. The minimum and maximum allowed expiration times are subject to change and are controlled by the organization's settings.",
          ),
          v.metadata({ examples: [8] }),
        ),
      }),
    )
    .output(ServiceAccountSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdServiceAccountsClientIdSecretsSecretId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        secretId: v.string(),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(OrganizationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdSettings: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        apiAccessListRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to require API operations to originate from an IP Address added to the API access list for the specified organization.',
            ),
          ),
        ),
        customSessionTimeouts: v.optional(CustomSessionTimeoutsSchema),
        genAIFeaturesEnabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Flag that indicates whether this organization has access to generative AI features. This setting only applies to Atlas Commercial and is enabled by default. Once this setting is turned on, Project Owners may be able to enable or disable individual AI features at the project level.',
          ),
          v.metadata({
            externalDocs: {
              description: 'Generative AI FAQs',
              url: 'https://www.mongodb.com/docs/generative-ai-faq/',
            },
          }),
        ),
        maxServiceAccountSecretValidityInHours: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(8),
              v.maxValue(8760),
            ),
            v.description(
              'Number that represents the maximum period before expiry in hours for new Atlas Admin API Service Account secrets within the specified organization.',
            ),
          ),
        ),
        multiFactorAuthRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to require users to set up Multi-Factor Authentication (MFA) before accessing the specified organization. To learn more, see: https://www.mongodb.com/docs/atlas/security-multi-factor-authentication/.',
            ),
          ),
        ),
        operationsContact: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'String that specifies a distribution list email address for the specified organization to receive proactive notifications about its infrastructure. The operations contact is used for notifications only and is not authorized to make decisions or approvals. Passing an explicit null clears the existing operations contact (if any). An empty string is invalid and is rejected with a validation error. Addresses are trimmed and converted to lowercase before validation; each normalized address must contain at most 254 characters.',
            ),
          ),
        ),
        restrictEmployeeAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag that indicates whether to block MongoDB Support from accessing Atlas infrastructure and cluster logs for any deployment in the specified organization without explicit permission. Once this setting is turned on, you can grant MongoDB Support a 24-hour bypass access to the Atlas deployment to resolve support issues. To learn more, see: https://www.mongodb.com/docs/atlas/security-restrict-support-access/.',
            ),
          ),
        ),
        securityContact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String that specifies a single email address for the specified organization to receive security-related notifications. Specifying a security contact does not grant them authorization or access to Atlas for security decisions or approvals. An empty string is valid and clears the existing security contact (if any). Addresses are trimmed and converted to lowercase before validation; each normalized address must contain at most 254 characters.',
            ),
          ),
        ),
        streamsCrossGroupEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Flag that indicates whether a group's Atlas Stream Processing workspaces in this organization can create connections to other group's clusters in the same organization.",
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeams: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        includeCount: v.optional(v.boolean(), true),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedTeamViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeams: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description('Unique 24-hexadecimal digit string that identifies this team.'),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.pipe(v.string(), v.description('Human-readable label that identifies the team.')),
        usernames: v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('List that contains the MongoDB Cloud users in this team.'),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeamsTeamId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdTeamsTeamId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdTeamsTeamId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable label that identifies the team.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(TeamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeamsTeamIdUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        username: v.optional(v.pipe(v.string(), v.email())),
        orgMembershipStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] }))),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
        userId: v.optional(v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/))),
      }),
    )
    .output(PaginatedAppUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeamsTeamIdUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        body: v.array(AddUserToTeamSchema),
      }),
    )
    .output(PaginatedApiAppUserViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdTeamsTeamIdUsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeamsTeamIdAddUser: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdTeamsTeamIdRemoveUser: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], writeOnly: true }),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdTeamsByNameTeamName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        teamName: v.string(),
      }),
    )
    .output(TeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        username: v.optional(v.pipe(v.string(), v.email())),
        orgMembershipStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] }))),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
      }),
    )
    .output(PaginatedAppUserViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdUsers: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        roles: OrgUserRolesRequestSchema,
        teamIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of unique 24-hexadecimal digit strings that identifies the teams to which this MongoDB Cloud user belongs.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address that represents the username of the MongoDB Cloud user.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2OrgsOrgIdUsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAtlasV2OrgsOrgIdUsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAtlasV2OrgsOrgIdUsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        roles: v.optional(OrgUserRolesRequestSchema),
        teamIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
                  v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of unique 24-hexadecimal digit strings that identifies the teams to assign the MongoDB Cloud user.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAtlasV2OrgsOrgIdUsersUserIdRoles: t.procedure
    .input(
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        orgRoles: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'ORG_OWNER',
                  'ORG_MEMBER',
                  'ORG_GROUP_CREATOR',
                  'ORG_BILLING_ADMIN',
                  'ORG_BILLING_READ_ONLY',
                  'ORG_STREAM_PROCESSING_ADMIN',
                  'ORG_READ_ONLY',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'One or more organization level roles to assign to the MongoDB Cloud user.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateOrgRolesForUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdUsersUserIdAddRole: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        orgRole: v.pipe(
          v.picklist([
            'ORG_OWNER',
            'ORG_GROUP_CREATOR',
            'ORG_BILLING_ADMIN',
            'ORG_BILLING_READ_ONLY',
            'ORG_STREAM_PROCESSING_ADMIN',
            'ORG_READ_ONLY',
            'ORG_MEMBER',
          ]),
          v.description('Organization-level role.'),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2OrgsOrgIdUsersUserIdRemoveRole: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        orgRole: v.pipe(
          v.picklist([
            'ORG_OWNER',
            'ORG_GROUP_CREATOR',
            'ORG_BILLING_ADMIN',
            'ORG_BILLING_READ_ONLY',
            'ORG_STREAM_PROCESSING_ADMIN',
            'ORG_READ_ONLY',
            'ORG_MEMBER',
          ]),
          v.description('Organization-level role.'),
        ),
      }),
    )
    .output(OrgUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2RateLimits: t.procedure
    .input(
      v.object({
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        groupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
              ),
            ),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Rate Limits Inspection'] }))),
        endpointPath: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/api/atlas/v2/clusters'] })),
        ),
      }),
    )
    .output(PaginatedRateLimitEndpointSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2RateLimitsEndpointSetId: t.procedure
    .input(
      v.object({
        endpointSetId: v.pipe(v.string(), v.metadata({ examples: ['rateLimitsInspection_group'] })),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(v.boolean(), false),
        groupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
              ),
            ),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
        ),
      }),
    )
    .output(RateLimitEndpointSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2SkuServices: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiSkuServiceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2Skus: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        includeCount: v.optional(v.boolean(), true),
        itemsPerPage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          100,
        ),
        pageNum: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(PaginatedApiSKUViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2SkusSkuId: t.procedure
    .input(
      v.object({
        skuId: v.string(),
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    )
    .output(SkuResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UnauthControlPlaneIPAddresses: t.procedure
    .input(v.object({ envelope: v.optional(v.boolean(), false) }))
    .output(ControlPlaneIPAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UnauthEphemeralClustersClusterId: t.procedure
    .input(v.object({ clusterId: v.string() }))
    .output(EphemeralClusterStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2UnauthEphemeralClustersCreate: t.procedure
    .input(CreateEphemeralClusterRequestSchema)
    .output(EphemeralClusterCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAtlasV2Users: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        country: v.pipe(
          v.pipe(v.string(), v.regex(/^([A-Z]{2})$/)),
          v.description(
            "Two alphabet characters that identifies MongoDB Cloud user's geographic location. This parameter uses the ISO 3166-1a2 code format.",
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when the current account is created. This value is in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        emailAddress: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Deprecated: Email address that belongs to the MongoDB Cloud user.'),
          v.metadata({ deprecated: true, readOnly: true }),
        ),
        firstName: v.pipe(
          v.string(),
          v.description('First or given name that belongs to the MongoDB Cloud user.'),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.description(
              'Unique 24-hexadecimal digit string that identifies the MongoDB Cloud user.',
            ),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
          ),
        ),
        lastAuth: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time when the current account last authenticated. This value is in the ISO 8601 timestamp format in UTC.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastName: v.pipe(
          v.string(),
          v.description(
            'Last name, family name, or surname that belongs to the MongoDB Cloud user.',
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(LinkSchema),
            v.description(
              'List of one or more Uniform Resource Locators (URLs) that point to API sub-resources, related API resources, or both. RFC 5988 outlines these relationships.',
            ),
            v.metadata({
              externalDocs: {
                description: 'Web Linking Specification (RFC 5988)',
                url: 'https://datatracker.ietf.org/doc/html/rfc5988',
              },
              readOnly: true,
            }),
          ),
        ),
        mobileNumber: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(?:(?:\\+?1\\s*(?:[.-]\\s*)?)?(?:(\\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\\s*)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\\s*(?:[.-]\\s*)?)([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\\s*(?:[.-]\\s*)?([0-9]{4})$/,
            ),
          ),
          v.description('Mobile phone number that belongs to the MongoDB Cloud user.'),
        ),
        password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(8)),
          v.description(
            'Password applied with the username to log in to MongoDB Cloud. MongoDB Cloud does not return this parameter except in response to creating a new MongoDB Cloud user. Only the MongoDB Cloud user can update their password after it has been set from the MongoDB Cloud console.',
          ),
        ),
        roles: v.pipe(
          v.array(CloudAccessRoleAssignmentSchema),
          v.description(
            "List of objects that display the MongoDB Cloud user's roles and the corresponding organization or project to which that role applies. A role can apply to one organization or one project but not both.",
          ),
        ),
        teamIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
                  v.description(
                    'Unique 24-hexadecimal digit string that identifies the team to which this MongoDB Cloud user belongs.',
                  ),
                  v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'List of unique 24-hexadecimal digit strings that identifies the teams to which this MongoDB Cloud user belongs.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address that represents the username of the MongoDB Cloud user.'),
        ),
      }),
    )
    .output(CloudAppUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UsersUserId: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    )
    .output(CloudAppUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAtlasV2UsersByNameUserName: t.procedure
    .input(
      v.object({
        envelope: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        userName: v.pipe(
          v.string(),
          v.regex(
            /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
          ),
        ),
      }),
    )
    .output(CloudAppUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
