import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  ActivateSSOConfigRequestBodySchema,
  ActorCatalogWithUpdatedAtSchema,
  ActorDefinitionFinishRequestSchema,
  ActorDefinitionIdWithScopeSchema,
  ActorDefinitionRequestBodySchema,
  ActorDefinitionSpecSchema,
  ActorDefinitionVersionReadSchema,
  ActorListCursorPaginatedRequestBodySchema,
  ActorTypeSchema,
  AirbyteCatalogSchema,
  AirbyteReleaseCreateRequestBodySchema,
  AirbyteReleaseReadSchema,
  ApplicationCreateSchema,
  ApplicationIdRequestBodySchema,
  ApplicationReadListSchema,
  ApplicationReadSchema,
  ApplicationTokenRequestSchema,
  AssistV1ProcessRequestBodySchema,
  AssistV1ProcessSchema,
  AttemptInfoReadSchema,
  AttemptNumberSchema,
  AttemptStatsSchema,
  AuditLogListRequestBodySchema,
  AuditLogReadListSchema,
  BillingBackfillUsageRequestSchema,
  BillingEventSchema,
  BillingNotificationSettingsReadSchema,
  BillingNotificationSettingsUpdateRequestBodySchema,
  BooleanReadSchema,
  BuilderProjectForDefinitionRequestBodySchema,
  BuilderProjectForDefinitionResponseSchema,
  BuilderProjectOauthConsentRequestSchema,
  CancelSubscriptionReadSchema,
  CatalogDiffSchema,
  CheckConnectionReadSchema,
  CheckContributionReadSchema,
  CheckContributionRequestBodySchema,
  CheckDataWorkerCapacityReadSchema,
  CheckOperationReadSchema,
  CompleteConnectorBuilderProjectOauthRequestSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionAndJobIdRequestBodySchema,
  ConnectionAutoPropagateResultSchema,
  ConnectionAutoPropagateSchemaChangeSchema,
  ConnectionContextReadSchema,
  ConnectionCreateSchema,
  ConnectionDataHistoryRequestBodySchema,
  ConnectionEventIdRequestBodySchema,
  ConnectionEventListMinimalSchema,
  ConnectionEventListSchema,
  ConnectionEventWithDetailsSchema,
  ConnectionEventsBackfillRequestBodySchema,
  ConnectionEventsListMinimalRequestBodySchema,
  ConnectionEventsRequestBodySchema,
  ConnectionIdRequestBodySchema,
  ConnectionIdSchema,
  ConnectionJobRequestBodySchema,
  ConnectionLastJobPerStreamReadSchema,
  ConnectionLastJobPerStreamRequestBodySchema,
  ConnectionReadListSchema,
  ConnectionReadSchema,
  ConnectionSearchSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateSchema,
  ConnectionStateTypeSchema,
  ConnectionStatusesReadSchema,
  ConnectionStatusesRequestBodySchema,
  ConnectionStreamHistoryReadSchema,
  ConnectionStreamHistoryRequestBodySchema,
  ConnectionStreamRefreshRequestBodySchema,
  ConnectionStreamRequestBodySchema,
  ConnectionSyncProgressReadSchema,
  ConnectionUpdateSchema,
  ConnectionUpdateWithReasonSchema,
  ConnectionUptimeHistoryReadSchema,
  ConnectionUptimeHistoryRequestBodySchema,
  ConnectorBuilderCapabilitiesSchema,
  ConnectorBuilderProjectForkRequestBodySchema,
  ConnectorBuilderProjectFullResolveRequestBodySchema,
  ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  ConnectorBuilderProjectReadListSchema,
  ConnectorBuilderProjectReadSchema,
  ConnectorBuilderProjectResolveRequestBodySchema,
  ConnectorBuilderProjectStreamReadRequestBodySchema,
  ConnectorBuilderProjectStreamReadSchema,
  ConnectorBuilderProjectTestingValuesSchema,
  ConnectorBuilderProjectTestingValuesUpdateSchema,
  ConnectorBuilderProjectWithWorkspaceIdSchema,
  ConnectorBuilderPublishRequestBodySchema,
  ConnectorBuilderResolvedManifestSchema,
  ConnectorDocumentationReadSchema,
  ConnectorDocumentationRequestBodySchema,
  ConnectorRolloutActorSyncInfoResponseSchema,
  ConnectorRolloutFinalizeRequestBodySchema,
  ConnectorRolloutFinalizeResponseSchema,
  ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  ConnectorRolloutListRequestBodySchema,
  ConnectorRolloutListResponseSchema,
  ConnectorRolloutManualFinalizeRequestBodySchema,
  ConnectorRolloutManualFinalizeResponseSchema,
  ConnectorRolloutManualRolloutRequestBodySchema,
  ConnectorRolloutManualRolloutResponseSchema,
  ConnectorRolloutManualStartRequestBodySchema,
  ConnectorRolloutReadRequestBodySchema,
  ConnectorRolloutReadResponseSchema,
  ConnectorRolloutRequestBodySchema,
  ConnectorRolloutResponseSchema,
  ConnectorRolloutStartRequestBodySchema,
  ConnectorRolloutStartResponseSchema,
  ConnectorRolloutUpdateStateRequestBodySchema,
  CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
  CreateSSOConfigRequestBodySchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  CustomerPortalReadSchema,
  CustomerPortalRequestBodySchema,
  DataWorkerAddCapacityRequestBodySchema,
  DataWorkerAllocationGetRequestBodySchema,
  DataWorkerAllocationListRequestBodySchema,
  DataWorkerAllocationListResponseSchema,
  DataWorkerAllocationReadSchema,
  DataWorkerReallocateRequestBodySchema,
  DataWorkerRemoveCapacityRequestBodySchema,
  DataplaneCreateRequestBodySchema,
  DataplaneCreateResponseSchema,
  DataplaneDeleteRequestBodySchema,
  DataplaneGroupCreateRequestBodySchema,
  DataplaneGroupDeleteRequestBodySchema,
  DataplaneGroupListRequestBodySchema,
  DataplaneGroupListResponseSchema,
  DataplaneGroupReadSchema,
  DataplaneGroupUpdateRequestBodySchema,
  DataplaneHealthListResponseSchema,
  DataplaneHeartbeatRequestBodySchema,
  DataplaneHeartbeatResponseSchema,
  DataplaneInitRequestBodySchema,
  DataplaneInitResponseSchema,
  DataplaneListRequestBodySchema,
  DataplaneListResponseSchema,
  DataplaneReadSchema,
  DataplaneSecretStoragesRequestBodySchema,
  DataplaneSecretStoragesResponseSchema,
  DataplaneTokenRequestBodySchema,
  DataplaneUpdateRequestBodySchema,
  DeclarativeManifestBaseImageReadSchema,
  DeclarativeManifestRequestBodySchema,
  DeclarativeManifestsReadListSchema,
  DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
  DeleteSSOConfigRequestBodySchema,
  DeploymentMetadataReadSchema,
  DestinationCatalogSchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationDiscoverReadSchema,
  DestinationDiscoverSchemaRequestBodySchema,
  DestinationDiscoverSchemaWriteRequestBodySchema,
  DestinationExecuteParamsSchema,
  DestinationExecuteResponseSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationReadListSchema,
  DestinationReadSchema,
  DestinationSearchSchema,
  DestinationUpdateSchema,
  DiagnosticReportRequestBodySchema,
  DiscoverCatalogResultSchema,
  DomainVerificationCreateRequestBodySchema,
  DomainVerificationIdRequestBodySchema,
  DomainVerificationListResponseSchema,
  DomainVerificationResponseSchema,
  EmbeddedSourceOauthConsentRequestSchema,
  EnableScimRequestBodySchema,
  EnterpriseConnectorStubsReadListSchema,
  ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
  FailureReasonSchema,
  FusionConnectionBackfillResponseSchema,
  FusionConnectionEnablementReadSchema,
  FusionConnectionEnablementStateSchema,
  FusionDestinationEnablementReadSchema,
  FusionDestinationEnablementStateSchema,
  FusionEnablementResolveRequestSchema,
  FusionEnablementResolveResponseSchema,
  FusionSearchResponseSchema,
  FusionSearchStatusResponseSchema,
  FusionSearchStreamSelectorSchema,
  FusionSourceEnablementReadSchema,
  FusionSourceEnablementStateSchema,
  FusionUsageReadSchema,
  GenerateContributionRequestBodySchema,
  GenerateContributionResponseSchema,
  GetActorDefinitionVersionDefaultRequestBodySchema,
  GetAttemptStatsRequestBodySchema,
  GetEntitlementsByOrganizationIdRequestBodySchema,
  GetEntitlementsByOrganizationIdResponseSchema,
  GetSSOConfigRequestBodySchema,
  GroupCreateSchema,
  GroupIdRequestBodySchema,
  GroupMemberReadListSchema,
  GroupMemberReadSchema,
  GroupMemberRequestBodySchema,
  GroupPermissionCreateSchema,
  GroupPermissionIdRequestBodySchema,
  GroupPermissionReadListSchema,
  GroupPermissionReadSchema,
  GroupReadListSchema,
  GroupReadSchema,
  GroupUpdateSchema,
  HealthCheckReadSchema,
  InstanceConfigurationResponseSchema,
  InstanceConfigurationSetupRequestBodySchema,
  InternalOperationResultSchema,
  InviteCodeRequestBodySchema,
  JobCreateSchema,
  JobDebugInfoReadSchema,
  JobExplainReadSchema,
  JobIdRequestBodySchema,
  JobIdSchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListForWorkspacesRequestBodySchema,
  JobListRequestBodySchema,
  JobLogsSchema,
  JobOptionalReadSchema,
  JobReadListSchema,
  JobReadResponseSchema,
  JobRetryStateRequestBodySchema,
  ListAllEntitlementPlansResponseSchema,
  ListConnectionsForWorkspacesRequestBodySchema,
  ListDeclarativeManifestsRequestBodySchema,
  ListInvoicesReadSchema,
  ListOrganizationSummariesRequestBodySchema,
  ListOrganizationSummariesResponseSchema,
  ListOrganizationsByUserRequestBodySchema,
  ListResourcesForWorkspacesRequestBodySchema,
  ListWorkspacesByUserRequestBodySchema,
  ListWorkspacesInOrganizationRequestBodySchema,
  MigrateSecretStorageRequestBodySchema,
  NotificationReadSchema,
  NotificationSchema,
  NotificationWebhookConfigValidationRequestBodySchema,
  OAuthConsentReadSchema,
  OperationCreateSchema,
  OperationIdRequestBodySchema,
  OperationReadListSchema,
  OperationReadSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  OrganizationAgenticStatusUpdateRequestBodySchema,
  OrganizationCreateRequestBodySchema,
  OrganizationDataWorkerUsageReadSchema,
  OrganizationDataWorkerUsageRequestBodySchema,
  OrganizationIdRequestBodySchema,
  OrganizationIdSchema,
  OrganizationInfoReadSchema,
  OrganizationIsEntitledRequestBodySchema,
  OrganizationIsEntitledResponseSchema,
  OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
  OrganizationOnboardingStatusReadSchema,
  OrganizationOnboardingStatusUpdateRequestBodySchema,
  OrganizationPaymentConfigReadSchema,
  OrganizationPaymentConfigUpdateRequestBodySchema,
  OrganizationReadListSchema,
  OrganizationReadSchema,
  OrganizationSemanticSearchEnablementReadSchema,
  OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  OrganizationSubscriptionInfoReadSchema,
  OrganizationTrialStatusReadSchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationUsageReadSchema,
  OrganizationUsageRequestBodySchema,
  OrganizationUserReadListSchema,
  PartialDestinationUpdateSchema,
  PartialSourceUpdateSchema,
  PaymentInformationReadSchema,
  PermissionCheckReadSchema,
  PermissionCheckRequestSchema,
  PermissionCreateSchema,
  PermissionDeleteUserFromWorkspaceRequestBodySchema,
  PermissionIdRequestBodySchema,
  PermissionReadListSchema,
  PermissionReadSchema,
  PermissionUpdateSchema,
  PermissionsCheckMultipleWorkspacesRequestSchema,
  PersistCancelJobRequestBodySchema,
  PostprocessDiscoveredCatalogRequestBodySchema,
  PostprocessDiscoveredCatalogResultSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateLinkCreateRequestBodySchema,
  PrivateLinkIdRequestBodySchema,
  PrivateLinkInternalIdRequestBodySchema,
  PrivateLinkListByStatusRequestBodySchema,
  PrivateLinkListRequestBodySchema,
  PrivateLinkReadListSchema,
  PrivateLinkReadSchema,
  PrivateLinkUpdateRequestBodySchema,
  PrivateSourceDefinitionReadListSchema,
  PrivateSourceDefinitionReadSchema,
  ResolveActorDefinitionVersionRequestBodySchema,
  ResolveActorDefinitionVersionResponseSchema,
  RetryStateReadSchema,
  RevokeSourceOauthTokensRequestSchema,
  SSOConfigReadSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SaveStreamAttemptMetadataRequestBodySchema,
  SchemaChangeSchema,
  ScimConfigResponseSchema,
  ScopeIdSchema,
  ScopeTypeSchema,
  ScopedConfigurationContextRequestBodySchema,
  ScopedConfigurationContextResponseSchema,
  ScopedConfigurationCreateRequestBodySchema,
  ScopedConfigurationCreateResponseSchema,
  ScopedConfigurationDeleteRequestBodySchema,
  ScopedConfigurationDeleteResponseSchema,
  ScopedConfigurationListRequestBodySchema,
  ScopedConfigurationListResponseSchema,
  ScopedConfigurationReadRequestBodySchema,
  ScopedConfigurationReadResponseSchema,
  ScopedConfigurationUpdateRequestBodySchema,
  ScopedConfigurationUpdateResponseSchema,
  ScopedResourceRequirementsSchema,
  SecretPersistenceConfigGetRequestBodySchema,
  SecretPersistenceConfigSchema,
  SecretStorageCreateRequestBodySchema,
  SecretStorageIdRequestBodySchema,
  SecretStorageListRequestBodySchema,
  SecretStorageReadListSchema,
  SecretStorageReadSchema,
  ServiceAccountTokenRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SignalInputSchema,
  SkillDocsResponseSchema,
  SlugRequestBodySchema,
  SourceAutoPropagateChangeSchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionIdBodySchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceExecuteParamsSchema,
  SourceExecuteResponseSchema,
  SourceIdRequestBodySchema,
  SourceIdWithSecretCoordinatesRequestBodySchema,
  SourceOAuthScopesReadSchema,
  SourceOAuthScopesRequestSchema,
  SourceOauthConsentRequestSchema,
  SourceReadListSchema,
  SourceReadSchema,
  SourceReadWithMetadataSchema,
  SourceSearchSchema,
  SourceUpdateSchema,
  StreamStatusCreateRequestBodySchema,
  StreamStatusListRequestBodySchema,
  StreamStatusReadListSchema,
  StreamStatusReadSchema,
  StreamStatusUpdateRequestBodySchema,
  SyncInputSchema,
  SyncJobInputReadSchema,
  TagCreateRequestBodySchema,
  TagDeleteRequestBodySchema,
  TagListRequestBodySchema,
  TagSchema,
  TagUpdateRequestBodySchema,
  UpdateActiveManifestRequestBodySchema,
  UpdateOrganizationEntitlementPlanRequestBodySchema,
  UpdateOrganizationEntitlementPlanResponseSchema,
  UpdateSSOCredentialsRequestBodySchema,
  UserAuthIdRequestBodySchema,
  UserEmailRequestBodySchema,
  UserGetOrCreateByAuthIdResponseSchema,
  UserIdRequestBodySchema,
  UserInvitationAdminReadSchema,
  UserInvitationCancelRequestBodySchema,
  UserInvitationCreateRequestBodySchema,
  UserInvitationCreateResponseSchema,
  UserInvitationListRequestBodySchema,
  UserInvitationReadSchema,
  UserReadSchema,
  UserUpdateSchema,
  UserWithPermissionInfoReadListSchema,
  ValidateSSOTokenRequestBodySchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionStatusCountsSchema,
  WebBackendConnectionUpdateSchema,
  WebBackendCronExpressionDescriptionSchema,
  WebBackendDescribeCronExpressionRequestBodySchema,
  WebBackendValidateMappersRequestBodySchema,
  WebBackendValidateMappersResponseSchema,
  WebBackendWorkspaceStateResultSchema,
  WebBackendWorkspaceStateSchema,
  WebappConfigResponseSchema,
  WorkspaceCreateSchema,
  WorkspaceCreateWithIdSchema,
  WorkspaceDataWorkerAvailabilityReadSchema,
  WorkspaceDataWorkerAvailabilityRequestBodySchema,
  WorkspaceGetDbtJobsRequestSchema,
  WorkspaceGetDbtJobsResponseSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdActorDefinitionRequestBodySchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceIdSchema,
  WorkspaceReadListSchema,
  WorkspaceReadSchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateOrganizationSchema,
  WorkspaceUpdateSchema,
  WorkspaceUsageReadSchema,
  WorkspaceUsageRequestBodySchema,
  WorkspaceUserAccessInfoReadListSchema,
} from '../components'

export const postV1SourcesSourceIdSearch = os
  .route({
    method: 'POST',
    path: '/v1/sources/{sourceId}/search',
    tags: ['fusion_search'],
    summary: 'Search indexed source records (Cloud only)',
    successDescription: 'Search hits and per-index outcomes, including partial failures',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: v.picklist(['keyword', 'semantic', 'hybrid']),
      prompt: v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1), v.maxCodePoints(2048)),
      limit: v.optional(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
      ),
      max_context_chars: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768))),
      ),
      min_similarity: v.optional(
        v.optional(v.nullable(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))), 0.25),
      ),
      max_similarity_diff: v.optional(
        v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))), 0.15),
      ),
      lookback_s: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(316224000))),
      ),
      streams: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.array(FusionSearchStreamSelectorSchema), v.maxLength(64))),
          v.description('Null or omission searches all eligible streams; empty searches none.'),
        ),
      ),
      destination_id: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(FusionSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsDestinationIdSearch = os
  .route({
    method: 'POST',
    path: '/v1/destinations/{destinationId}/search',
    tags: ['fusion_search'],
    summary: 'Search indexed destination records (Cloud only)',
    successDescription: 'Search hits and per-index outcomes, including partial failures',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: v.picklist(['keyword', 'semantic', 'hybrid']),
      prompt: v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1), v.maxCodePoints(2048)),
      limit: v.optional(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
      ),
      max_context_chars: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768))),
      ),
      min_similarity: v.optional(
        v.optional(v.nullable(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))), 0.25),
      ),
      max_similarity_diff: v.optional(
        v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))), 0.15),
      ),
      lookback_s: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(316224000))),
      ),
      streams: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.array(FusionSearchStreamSelectorSchema), v.maxLength(64))),
          v.description('Null or omission searches all eligible streams; empty searches none.'),
        ),
      ),
      destination_id: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(FusionSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesSourceIdSearchStatus = os
  .route({
    method: 'GET',
    path: '/v1/sources/{sourceId}/search-status',
    tags: ['fusion_search'],
    summary: 'Get source search indexing status (Cloud only)',
    successDescription: 'Backfill and index status for each indexed stream',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionSearchStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DestinationsDestinationIdSearchStatus = os
  .route({
    method: 'GET',
    path: '/v1/destinations/{destinationId}/search-status',
    tags: ['fusion_search'],
    summary: 'Get destination search indexing status (Cloud only)',
    successDescription: 'Backfill and index status for each indexed stream',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionSearchStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesSourceIdEnablement = os
  .route({
    method: 'GET',
    path: '/v1/sources/{sourceId}/enablement',
    tags: ['fusion_source_enablement'],
    summary: 'Get source enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionSourceEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesSourceIdEnablement = os
  .route({
    method: 'POST',
    path: '/v1/sources/{sourceId}/enablement',
    tags: ['fusion_source_enablement'],
    summary: 'Create source enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enable_agent_access: v.boolean(),
      enable_indexing: v.boolean(),
    }),
  )
  .output(FusionSourceEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SourcesSourceIdEnablement = os
  .route({
    method: 'PUT',
    path: '/v1/sources/{sourceId}/enablement',
    tags: ['fusion_source_enablement'],
    summary: 'Update source enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enable_agent_access: v.boolean(),
      enable_indexing: v.boolean(),
      expectedState: FusionSourceEnablementStateSchema,
    }),
  )
  .output(FusionSourceEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SourcesSourceIdEnablement = os
  .route({
    method: 'DELETE',
    path: '/v1/sources/{sourceId}/enablement',
    tags: ['fusion_source_enablement'],
    summary: 'Delete source enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing requires enable_agent_access. Sources cannot configure enable_backfill or backfill start timestamp. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionSourceEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DestinationsDestinationIdEnablement = os
  .route({
    method: 'GET',
    path: '/v1/destinations/{destinationId}/enablement',
    tags: ['fusion_destination_enablement'],
    summary: 'Get destination enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionDestinationEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsDestinationIdEnablement = os
  .route({
    method: 'POST',
    path: '/v1/destinations/{destinationId}/enablement',
    tags: ['fusion_destination_enablement'],
    summary: 'Create destination enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enable_agent_access: v.boolean(),
      enable_indexing: v.boolean(),
      enable_backfill: v.boolean(),
      backfill_start_time: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
          ),
        ),
      ),
    }),
  )
  .output(FusionDestinationEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1DestinationsDestinationIdEnablement = os
  .route({
    method: 'PUT',
    path: '/v1/destinations/{destinationId}/enablement',
    tags: ['fusion_destination_enablement'],
    summary: 'Update destination enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enable_agent_access: v.boolean(),
      enable_indexing: v.boolean(),
      enable_backfill: v.boolean(),
      backfill_start_time: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
          ),
        ),
      ),
      expectedState: FusionDestinationEnablementStateSchema,
    }),
  )
  .output(FusionDestinationEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1DestinationsDestinationIdEnablement = os
  .route({
    method: 'DELETE',
    path: '/v1/destinations/{destinationId}/enablement',
    tags: ['fusion_destination_enablement'],
    summary: 'Delete destination enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags with null backfill start timestamp or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags and nullable backfill start timestamp, returning 409 on stale state. Omitted or null backfill start timestamp clears the configured value. DELETE clears all flags and backfill start timestamp without deleting the actor. Search indexing and enable_backfill independently require enable_agent_access. Enabling flags or changing backfill start timestamp while enable_backfill is enabled requires an Airbyte-managed region; disabling flags remains possible after region moves.',
    successDescription: 'Canonical actor enablements',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionDestinationEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectionsConnectionIdEnablement = os
  .route({
    method: 'GET',
    path: '/v1/connections/{connectionId}/enablement',
    tags: ['fusion_connection_enablement'],
    summary: 'Get connection enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
    successDescription: 'Canonical connection enablements',
  })
  .input(
    v.object({
      connectionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionConnectionEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsConnectionIdEnablement = os
  .route({
    method: 'POST',
    path: '/v1/connections/{connectionId}/enablement',
    tags: ['fusion_connection_enablement'],
    summary: 'Create connection enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
    successDescription: 'Canonical connection enablements',
  })
  .input(
    v.object({
      connectionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enable_indexing: v.boolean(),
    }),
  )
  .output(FusionConnectionEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConnectionsConnectionIdEnablement = os
  .route({
    method: 'PUT',
    path: '/v1/connections/{connectionId}/enablement',
    tags: ['fusion_connection_enablement'],
    summary: 'Update connection enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
    successDescription: 'Canonical connection enablements',
  })
  .input(
    v.object({
      connectionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enable_indexing: v.boolean(),
      expectedState: FusionConnectionEnablementStateSchema,
    }),
  )
  .output(FusionConnectionEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectionsConnectionIdEnablement = os
  .route({
    method: 'DELETE',
    path: '/v1/connections/{connectionId}/enablement',
    tags: ['fusion_connection_enablement'],
    summary: 'Delete connection enablements (Cloud only)',
    description:
      'Internal Config API only. POST initializes all-false flags or retries identical state, otherwise returns 409. PUT requires the last-read expectedState and atomically compares all flags, returning 409 on stale state. DELETE clears all flags without deleting the connection.',
    successDescription: 'Canonical connection enablements',
  })
  .input(
    v.object({
      connectionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionConnectionEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsResolveEnablementForSync = os
  .route({
    method: 'POST',
    path: '/v1/connections/resolve_enablement_for_sync',
    tags: ['fusion_enablement_resolver'],
    summary: 'Resolve trusted destination runtime settings for an assigned sync (Cloud only)',
    description:
      'Requires a dataplane service account assigned to the persisted workload. All identity assertions and the actual connector image are verified against platform metadata. No secret values are returned. Rollout is disabled by default.',
    successDescription: 'Trusted destination settings, or an explicit disabled result',
  })
  .input(FusionEnablementResolveRequestSchema)
  .output(FusionEnablementResolveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsConnectionIdBackfill = os
  .route({
    method: 'POST',
    path: '/v1/connections/{connectionId}/backfill',
    tags: ['fusion_connection_backfill'],
    summary: 'Request a Fusion backfill for a connection (Cloud only)',
    description:
      "Forwards to Agents, which queues one backfill run per named stream, or one all-streams run when streams is omitted, and reports each stream's outcome. A stream whose current run is still queued or running keeps it and comes back as running, so retrying is safe. Requires the connection to be enabled for Fusion indexing.",
    successDescription: 'Per-stream backfill outcomes',
  })
  .input(
    v.object({
      connectionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      streams: v.optional(
        v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          v.description(
            "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
          ),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
          ),
        ),
      ),
    }),
  )
  .output(FusionConnectionBackfillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesCreate = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/create',
    tags: ['workspace'],
    summary: 'Creates a workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceCreateSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesCreateIfNotExist = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/create_if_not_exist',
    tags: ['workspace', 'internal'],
    summary:
      'Creates a workspace with an explicit workspace ID. This should be use in acceptance tests only.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceCreateWithIdSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesDelete = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/delete',
    tags: ['workspace'],
    summary: 'Deletes a workspace',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(WorkspaceIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesListPaginated = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/list_paginated',
    tags: ['workspace'],
    summary:
      'List workspaces by given workspace IDs registered in the current Airbyte deployment. This function also supports pagination.',
    successDescription: 'Successful operation',
  })
  .input(ListResourcesForWorkspacesRequestBodySchema)
  .output(WorkspaceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesListByOrganizationId = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/list_by_organization_id',
    tags: ['workspace'],
    summary:
      'List workspaces under the given org id. This function also supports searching by keyword and pagination.',
    successDescription: 'Successfully retrieved workspaces under the given org id.',
  })
  .input(ListWorkspacesInOrganizationRequestBodySchema)
  .output(WorkspaceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesListByUserId = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/list_by_user_id',
    tags: ['workspace'],
    summary:
      'List workspaces by a given user id. The function also supports searching by keyword and pagination.',
    successDescription: 'Successfully retrieved workspaces by given user id.',
  })
  .input(ListWorkspacesByUserRequestBodySchema)
  .output(WorkspaceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetAvailableDbtJobs = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_available_dbt_jobs',
    tags: ['workspace'],
    summary:
      'Calls the dbt Cloud `List Accounts` and `List jobs` APIs to get the list of available jobs for the dbt auth token associated with the requested workspace config.',
    successDescription: 'Successfully retrieved available dbt Cloud jobs',
  })
  .input(WorkspaceGetDbtJobsRequestSchema)
  .output(WorkspaceGetDbtJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGet = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get',
    tags: ['workspace'],
    summary: 'Find workspace by ID',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetBySlug = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_by_slug',
    tags: ['workspace'],
    summary: 'Find workspace by slug',
    successDescription: 'Successful operation',
  })
  .input(SlugRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetByConnectionId = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_by_connection_id',
    tags: ['workspace'],
    summary: 'Find workspace by connection id',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetByConnectionIdWithTombstone = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_by_connection_id_with_tombstone',
    tags: ['workspace'],
    summary: 'Find workspace by connection id including the tombstone ones',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetOrganizationInfo = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_organization_info',
    tags: ['workspace'],
    summary:
      "Retrieve a workspace's basic organization info that is accessible for all workspace members, regardless of organization membership.",
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(OrganizationInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesUpdate = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/update',
    tags: ['workspace'],
    summary: 'Update workspace state',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceUpdateSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesUpdateName = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/update_name',
    tags: ['workspace'],
    summary: 'Update workspace name',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceUpdateNameSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesUpdateOrganization = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/update_organization',
    tags: ['workspace'],
    summary: 'Update workspace organization',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceUpdateOrganizationSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetUsage = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_usage',
    tags: ['workspace', 'cloud-only'],
    summary: 'Get usage for a workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceUsageRequestBodySchema)
  .output(WorkspaceUsageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetDataWorkerAvailability = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_data_worker_availability',
    tags: ['workspace', 'cloud-only'],
    summary: 'Get Data Worker availability for a workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceDataWorkerAvailabilityRequestBodySchema)
  .output(WorkspaceDataWorkerAvailabilityReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesTagFeedbackStatusAsDone = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/tag_feedback_status_as_done',
    tags: ['workspace'],
    summary: 'Update workspace feedback state',
    successStatus: 204,
    successDescription: 'The feedback state has been properly updated',
  })
  .input(WorkspaceGiveFeedbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsTry = os
  .route({
    method: 'POST',
    path: '/v1/notifications/try',
    tags: ['notifications'],
    summary: 'Try sending a notifications; to be deprecated',
    successDescription: 'Successful operation',
  })
  .input(NotificationSchema)
  .output(NotificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsTryWebhook = os
  .route({
    method: 'POST',
    path: '/v1/notifications/try_webhook',
    tags: ['notifications'],
    summary: 'Try sending a notifications to webhook',
    successDescription: 'Successful operation',
  })
  .input(NotificationWebhookConfigValidationRequestBodySchema)
  .output(NotificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/update',
    tags: ['source_definition'],
    summary: 'Update a sourceDefinition',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionUpdateSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsList = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list',
    tags: ['source_definition'],
    summary: 'List all the sourceDefinitions the current Airbyte deployment is configured to use',
    successDescription: 'Successful operation',
  })
  .output(SourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListLatest = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_latest',
    tags: ['source_definition'],
    summary: 'List the latest sourceDefinitions Airbyte supports',
    description: 'Guaranteed to retrieve the latest information on supported sources.',
    successDescription: 'Successful operation',
  })
  .output(SourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGet = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/get',
    tags: ['source_definition'],
    summary: 'Get source',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdRequestBodySchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/delete',
    tags: ['source_definition'],
    summary: 'Delete a source definition',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(SourceDefinitionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListPrivate = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_private',
    tags: ['source_definition'],
    summary:
      "List all private, non-custom sourceDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(PrivateSourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_for_workspace',
    tags: ['source_definition'],
    summary: 'List all the sourceDefinitions the given workspace is configured to use',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdActorDefinitionRequestBodySchema)
  .output(SourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListEnterpriseSourceStubs = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_enterprise_source_stubs',
    tags: ['source_definition'],
    summary: 'List all enterprise source connector stubs from a specified GCS bucket.',
    successDescription: 'Successful operation',
  })
  .output(EnterpriseConnectorStubsReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListEnterpriseStubsForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_enterprise_stubs_for_workspace',
    tags: ['source_definition'],
    summary: 'List all enterprise source connector stubs for a specified workspace.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(EnterpriseConnectorStubsReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsCreateCustom = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/create_custom',
    tags: ['source_definition'],
    summary: 'Creates a custom sourceDefinition for the given workspace or organization',
    successDescription: 'Successful operation',
  })
  .input(CustomSourceDefinitionCreateSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGetForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/get_for_workspace',
    tags: ['source_definition'],
    summary: 'Get a sourceDefinition that is configured for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdWithWorkspaceIdSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGetForScope = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/get_for_scope',
    tags: ['source_definition'],
    summary: 'Get a sourceDefinition that is configured for the given workspace or organization',
    successDescription: 'Successful operation',
  })
  .input(ActorDefinitionIdWithScopeSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGrantDefinition = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/grant_definition',
    tags: ['source_definition'],
    summary: 'grant a private, non-custom sourceDefinition to a given workspace or organization',
    successDescription: 'Successful operation',
  })
  .input(ActorDefinitionIdWithScopeSchema)
  .output(PrivateSourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsRevokeDefinition = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/revoke_definition',
    tags: ['source_definition'],
    summary:
      'revoke a grant to a private, non-custom sourceDefinition from a given workspace or organization',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(ActorDefinitionIdWithScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionVersionsGetForSource = os
  .route({
    method: 'POST',
    path: '/v1/actor_definition_versions/get_for_source',
    tags: ['actor_definition_version'],
    summary: 'Get actor definition version for a source.',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(ActorDefinitionVersionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionSpecificationsGet = os
  .route({
    method: 'POST',
    path: '/v1/source_definition_specifications/get',
    tags: ['source_definition_specification'],
    summary: 'Get specification for a SourceDefinition.',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdWithWorkspaceIdSchema)
  .output(SourceDefinitionSpecificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionSpecificationsGetForSource = os
  .route({
    method: 'POST',
    path: '/v1/source_definition_specifications/get_for_source',
    tags: ['source_definition_specification'],
    summary: 'Get specification for a source.',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(SourceDefinitionSpecificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionVersionsResolve = os
  .route({
    method: 'POST',
    path: '/v1/actor_definition_versions/resolve',
    tags: ['actor_definition_version'],
    summary: 'Resolve an actor definition version by version tag.',
    successDescription: 'Successful operation',
  })
  .input(ResolveActorDefinitionVersionRequestBodySchema)
  .output(ResolveActorDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionVersionsGetDefault = os
  .route({
    method: 'POST',
    path: '/v1/actor_definition_versions/get_default',
    tags: ['actor_definition_version'],
    summary: 'Get the default actor definition version for the actor.',
    successDescription: 'Successful operation',
  })
  .input(GetActorDefinitionVersionDefaultRequestBodySchema)
  .output(ActorDefinitionVersionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/actor_definitions/create',
    tags: ['actor_definition', 'internal'],
    summary:
      'Creates an actor definition (source or destination) for the given workspace or organization',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      workspaceId: v.optional(WorkspaceIdSchema),
      scopeId: v.optional(ScopeIdSchema),
      scopeType: v.optional(ScopeTypeSchema),
      actorType: ActorTypeSchema,
      actorDefinition: ActorDefinitionSpecSchema,
    }),
  )
  .output(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description('Unique identifier for the async actor definition creation request'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/actor_definitions/update',
    tags: ['actor_definition', 'internal'],
    summary: 'Updates an actor definition (source or destination)',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      actorDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the actor definition to update'),
      ),
      actorType: ActorTypeSchema,
      name: v.optional(
        v.pipe(v.string(), v.description('Optional name update (mainly for custom connectors)')),
      ),
      dockerImageTag: v.pipe(v.string(), v.description('The new docker image tag to update to')),
      resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
      workspaceId: WorkspaceIdSchema,
    }),
  )
  .output(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description('Unique identifier for the async actor definition update request'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionsFinish = os
  .route({
    method: 'POST',
    path: '/v1/actor_definitions/finish',
    tags: ['actor_definition', 'internal'],
    summary: 'Finishes processing an actor definition create or update operation',
    successDescription: 'Successful operation',
  })
  .input(ActorDefinitionFinishRequestSchema)
  .output(
    v.partial(
      v.object({
        actorDefinitionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the actor definition (returned for create operations, null for updates)',
          ),
        ),
        failureReason: FailureReasonSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionsResult = os
  .route({
    method: 'POST',
    path: '/v1/actor_definitions/result',
    tags: ['actor_definition', 'internal'],
    summary: 'Get the result of an actor definition create or update operation',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description('The request ID returned from the create or update operation'),
      ),
    }),
  )
  .output(
    v.object({
      status: v.pipe(
        v.picklist(['pending', 'running', 'succeeded', 'failed']),
        v.description('The status of the operation'),
      ),
      actorDefinitionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the actor definition (only present when status is succeeded and operation was create)',
          ),
        ),
      ),
      failureReason: v.optional(FailureReasonSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeclarativeSourceDefinitionsCreateManifest = os
  .route({
    method: 'POST',
    path: '/v1/declarative_source_definitions/create_manifest',
    tags: ['declarative_source_definitions'],
    summary: 'Create a declarative manifest to be used by the specified source definition',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(DeclarativeSourceDefinitionCreateManifestRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeclarativeSourceDefinitionsUpdateActiveManifest = os
  .route({
    method: 'POST',
    path: '/v1/declarative_source_definitions/update_active_manifest',
    tags: ['declarative_source_definitions'],
    summary: 'Update the declarative manifest version for a source',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(UpdateActiveManifestRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeclarativeSourceDefinitionsListManifests = os
  .route({
    method: 'POST',
    path: '/v1/declarative_source_definitions/list_manifests',
    tags: ['declarative_source_definitions'],
    summary: 'List all available declarative manifest versions of a declarative source definition',
    successDescription: 'Successful operation',
  })
  .input(ListDeclarativeManifestsRequestBodySchema)
  .output(DeclarativeManifestsReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsCreate = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/create',
    tags: ['connector_builder_project'],
    summary: 'Create new connector builder project',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectWithWorkspaceIdSchema)
  .output(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsPublish = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/publish',
    tags: ['connector_builder_project'],
    summary: 'Publish a connector to the workspace',
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderPublishRequestBodySchema)
  .output(SourceDefinitionIdBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsGetBaseImage = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/get_base_image',
    tags: ['connector_builder_project'],
    summary: 'Get the base image for the declarative manifest',
    successDescription: 'Successful operation',
  })
  .input(DeclarativeManifestRequestBodySchema)
  .output(DeclarativeManifestBaseImageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/update',
    tags: ['connector_builder_project'],
    summary: 'Update connector builder project',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(ExistingConnectorBuilderProjectWithWorkspaceIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsDelete = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/delete',
    tags: ['connector_builder_project'],
    summary: 'Deletes connector builder project',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsList = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/list',
    tags: ['connector_builder_project'],
    summary: 'List connector builder projects for workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(ConnectorBuilderProjectReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsGetWithManifest = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/get_with_manifest',
    tags: ['connector_builder_project'],
    summary: 'Get a connector builder project with draft manifest',
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
  .output(ConnectorBuilderProjectReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsGetForDefinitionId = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/get_for_definition_id',
    tags: ['connector_builder_project'],
    summary: 'Get a connector builder project by source definition ID',
    successDescription: 'Successful operation',
  })
  .input(BuilderProjectForDefinitionRequestBodySchema)
  .output(BuilderProjectForDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsUpdateTestingValues = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/update_testing_values',
    tags: ['connector_builder_project'],
    summary: 'Submit a set of testing values to persist for a connector builder project',
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectTestingValuesUpdateSchema)
  .output(ConnectorBuilderProjectTestingValuesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsReadStream = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/read_stream',
    tags: ['connector_builder_project'],
    summary:
      'Reads the target stream of the connector builder project using the persisted testing values',
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectStreamReadRequestBodySchema)
  .output(ConnectorBuilderProjectStreamReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsFullResolve = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/full_resolve',
    tags: ['connector_builder_project'],
    summary:
      'Given a JSON manifest, returns a JSON manifest with all dynamic streams and all of the $refs and $parameters resolved and flattened',
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectFullResolveRequestBodySchema)
  .output(ConnectorBuilderResolvedManifestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsResolve = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/resolve',
    tags: ['connector_builder_project'],
    summary:
      'Given a JSON manifest, returns a JSON manifest with all of the $refs and $parameters resolved and flattened',
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectResolveRequestBodySchema)
  .output(ConnectorBuilderResolvedManifestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsCapabilities = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/capabilities',
    tags: ['connector_builder_project'],
    summary: 'Get connector builder capabilities',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(ConnectorBuilderCapabilitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsFork = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/fork',
    tags: ['connector_builder_project'],
    summary: 'Creates a new builder project that is a fork of an existing source definition',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(ConnectorBuilderProjectForkRequestBodySchema)
  .output(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsContributeCheck = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/contribute/check',
    tags: ['connector_builder_project'],
    summary: 'Checks if a connector being contributed already exists',
    successDescription: 'Successful operation',
  })
  .input(CheckContributionRequestBodySchema)
  .output(CheckContributionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsContributeGenerate = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/contribute/generate',
    tags: ['connector_builder_project'],
    summary: 'Generates a connector module and pushes it to Github as a PR',
    successDescription: 'Successful operation',
  })
  .input(GenerateContributionRequestBodySchema)
  .output(GenerateContributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderAssistProcess = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_assist/process',
    tags: ['connector_builder_assist'],
    summary: 'Assist server access point',
    successDescription: 'Successful operation',
  })
  .input(AssistV1ProcessRequestBodySchema)
  .output(AssistV1ProcessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderAssistWarm = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_assist/warm',
    tags: ['connector_builder_assist'],
    summary: 'Assist server warming access point',
    successDescription: 'Successful operation',
  })
  .input(AssistV1ProcessRequestBodySchema)
  .output(AssistV1ProcessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorDocumentationGet = os
  .route({
    method: 'POST',
    path: '/v1/connector_documentation/get',
    tags: ['connector_documentation'],
    summary: 'Get the documentation for a connector',
    successDescription: 'Successful operation',
  })
  .input(ConnectorDocumentationRequestBodySchema)
  .output(ConnectorDocumentationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesCreate = os
  .route({
    method: 'POST',
    path: '/v1/sources/create',
    tags: ['source'],
    summary: 'Create a source',
    successDescription: 'Successful operation',
  })
  .input(SourceCreateSchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesUpdate = os
  .route({
    method: 'POST',
    path: '/v1/sources/update',
    tags: ['source'],
    summary: 'Update a source',
    successDescription: 'Successful operation',
  })
  .input(SourceUpdateSchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesPartialUpdate = os
  .route({
    method: 'POST',
    path: '/v1/sources/partial_update',
    tags: ['source'],
    summary: 'Partially update a source',
    successDescription: 'Successful operation',
  })
  .input(PartialSourceUpdateSchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesUpgradeVersion = os
  .route({
    method: 'POST',
    path: '/v1/sources/upgrade_version',
    tags: ['source'],
    summary: 'Upgrade a source to the latest version',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesList = os
  .route({
    method: 'POST',
    path: '/v1/sources/list',
    tags: ['source'],
    summary: 'List sources for workspace',
    description: 'List sources for workspace. Does not return deleted sources.',
    successDescription: 'Successful operation',
  })
  .input(ActorListCursorPaginatedRequestBodySchema)
  .output(SourceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesListPaginated = os
  .route({
    method: 'POST',
    path: '/v1/sources/list_paginated',
    tags: ['source'],
    summary: 'List sources for workspace',
    description: 'List sources for workspace. Does not return deleted sources. Paginated.',
    successDescription: 'Successful operation',
  })
  .input(ListResourcesForWorkspacesRequestBodySchema)
  .output(SourceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesGet = os
  .route({
    method: 'POST',
    path: '/v1/sources/get',
    tags: ['source'],
    summary: 'Get source',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesGetWithMetadata = os
  .route({
    method: 'POST',
    path: '/v1/sources/get_with_metadata',
    tags: ['source'],
    summary: 'Get source with metadata',
    successDescription: 'Successful operation',
  })
  .input(SourceIdWithSecretCoordinatesRequestBodySchema)
  .output(SourceReadWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesMostRecentSourceActorCatalog = os
  .route({
    method: 'POST',
    path: '/v1/sources/most_recent_source_actor_catalog',
    tags: ['source'],
    summary: 'Get most recent ActorCatalog for source',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(ActorCatalogWithUpdatedAtSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesSearch = os
  .route({
    method: 'POST',
    path: '/v1/sources/search',
    tags: ['source'],
    summary: 'Search sources',
    successDescription: 'Successful operation',
  })
  .input(SourceSearchSchema)
  .output(SourceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesDelete = os
  .route({
    method: 'POST',
    path: '/v1/sources/delete',
    tags: ['source'],
    summary: 'Delete a source',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(SourceIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkspacesWorkspaceIdSkillsDocs = os
  .route({
    method: 'GET',
    path: '/v1/workspaces/{workspaceId}/skills/docs',
    tags: ['workspace'],
    summary: 'Read connector skill documentation',
    description:
      'Cloud-only connector documentation. Requires workspace reader access and enabled agent access.',
    successDescription: 'Connector skill documentation.',
  })
  .input(
    v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.string(),
      section: v.optional(v.string()),
    }),
  )
  .output(SkillDocsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsDestinationIdExecute = os
  .route({
    method: 'POST',
    path: '/v1/destinations/{destinationId}/execute',
    tags: ['destination_execution'],
    summary: 'Execute a read-only destination SQL query',
    description:
      'Cloud-only sql_select execution for an enabled destination. Requires workspace reader access.',
    successDescription: 'Query data and optional metadata.',
  })
  .input(
    v.object({
      destinationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      entity: v.pipe(v.string(), v.minCodePoints(1)),
      action: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Read-only destination action, such as sql_select.'),
      ),
      params: v.optional(DestinationExecuteParamsSchema),
      select_fields: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Dot-path field allowlist. Takes precedence over exclude_fields.'),
        ),
      ),
      exclude_fields: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Dot-path fields to omit when select_fields is not provided.'),
        ),
      ),
      skip_truncation: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Disable truncation of long text fields in query results.'),
        ),
      ),
      intent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
          v.description('Caller-provided purpose recorded with execution auditing.'),
        ),
      ),
    }),
  )
  .output(DestinationExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesSourceIdExecute = os
  .route({
    method: 'POST',
    path: '/v1/sources/{sourceId}/execute',
    tags: ['source_execution'],
    summary: 'Execute a read-only source action',
    description:
      'Executes a supported JSON-only direct read for an explicitly enabled Cloud source. Available entities, actions and parameters depend on the source connector. Describe, writes, downloads, streaming and Context Store operations are not supported. Controlled Cloud-only availability; this operation is unavailable (503) until the execution backend is configured. This route is not exposed in non-Cloud deployments. Requires reader access to the source workspace. An organization administrator must enable the Context layer for the organization and workspace, and the source must be enabled for agent access. Semantic-search indexing is not required. Requests are limited to 64 KiB and responses to 1 MiB. Production activation is coordinated separately.',
    successDescription: 'The source action returned JSON data and optional connector metadata.',
  })
  .input(
    v.object({
      sourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      entity: v.pipe(v.string(), v.minCodePoints(1)),
      action: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Direct read action, such as get, list or api_search, when supported by the connector.',
        ),
      ),
      params: v.optional(SourceExecuteParamsSchema),
      select_fields: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Dot-path field allowlist. Takes precedence over exclude_fields.'),
        ),
      ),
      exclude_fields: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Dot-path fields to omit when select_fields is not provided.'),
        ),
      ),
      skip_truncation: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Disable truncation of long text fields in list and api_search responses.'),
        ),
      ),
      intent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
          v.description('Caller-provided purpose recorded with execution auditing.'),
        ),
      ),
    }),
  )
  .output(SourceExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/sources/check_connection',
    tags: ['source'],
    summary: 'Check connection to the source',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesCheckConnectionForUpdate = os
  .route({
    method: 'POST',
    path: '/v1/sources/check_connection_for_update',
    tags: ['source'],
    summary: 'Check connection for a proposed update to a source',
    successDescription: 'Successful operation',
  })
  .input(SourceUpdateSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesDiscoverSchema = os
  .route({
    method: 'POST',
    path: '/v1/sources/discover_schema',
    tags: ['source'],
    summary: 'Discover the schema catalog of the source',
    successDescription: 'Successful operation',
  })
  .input(SourceDiscoverSchemaRequestBodySchema)
  .output(SourceDiscoverSchemaReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesApplySchemaChanges = os
  .route({
    method: 'POST',
    path: '/v1/sources/apply_schema_changes',
    tags: ['source'],
    summary:
      'Auto propagate the change on a catalog to a catalog saved in the DB. It will fetch all the connections linked to a source id and apply the provided diff to their catalog.',
    successStatus: 204,
    successDescription: 'The schema was properly auto propagate',
  })
  .input(SourceAutoPropagateChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesWriteDiscoverCatalogResult = os
  .route({
    method: 'POST',
    path: '/v1/sources/write_discover_catalog_result',
    tags: ['source', 'internal'],
    summary:
      'Should only be called from job pods, to write result from discover activity back to DB.',
    successDescription: 'Successful Operation',
  })
  .input(SourceDiscoverSchemaWriteRequestBodySchema)
  .output(DiscoverCatalogResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsWriteDiscoverCatalogResult = os
  .route({
    method: 'POST',
    path: '/v1/destinations/write_discover_catalog_result',
    tags: ['destination', 'internal'],
    summary:
      'Should only be called from job pods, to write result from destination discover activity back to DB.',
    successDescription: 'Successful Operation',
  })
  .input(DestinationDiscoverSchemaWriteRequestBodySchema)
  .output(DiscoverCatalogResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/update',
    tags: ['destination_definition'],
    summary: 'Update destinationDefinition',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionUpdateSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsList = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list',
    tags: ['destination_definition'],
    summary:
      'List all the destinationDefinitions the current Airbyte deployment is configured to use',
    successDescription: 'Successful operation',
  })
  .output(DestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListLatest = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_latest',
    tags: ['destination_definition'],
    summary: 'List the latest destinationDefinitions Airbyte supports',
    description: 'Guaranteed to retrieve the latest information on supported destinations.',
    successDescription: 'Successful operation',
  })
  .output(DestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGet = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/get',
    tags: ['destination_definition'],
    summary: 'Get destinationDefinition',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdRequestBodySchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/delete',
    tags: ['destination_definition'],
    summary: 'Delete a destination definition',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(DestinationDefinitionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListPrivate = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_private',
    tags: ['destination_definition'],
    summary:
      "List all private, non-custom destinationDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(PrivateDestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_for_workspace',
    tags: ['destination_definition'],
    summary: 'List all the destinationDefinitions the given workspace is configured to use',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdActorDefinitionRequestBodySchema)
  .output(DestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListEnterpriseStubsForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_enterprise_stubs_for_workspace',
    tags: ['destination_definition'],
    summary: 'List all enterprise destination connector stubs for a specified workspace.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(EnterpriseConnectorStubsReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsCreateCustom = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/create_custom',
    tags: ['destination_definition'],
    summary: 'Creates a custom destinationDefinition for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(CustomDestinationDefinitionCreateSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGetForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/get_for_workspace',
    tags: ['destination_definition'],
    summary: 'Get a destinationDefinition that is configured for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdWithWorkspaceIdSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGetForScope = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/get_for_scope',
    tags: ['destination_definition'],
    summary: 'Get a destinationDefinition that is configured for the given scope',
    successDescription: 'Successful operation',
  })
  .input(ActorDefinitionIdWithScopeSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGrantDefinition = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/grant_definition',
    tags: ['destination_definition'],
    summary:
      'grant a private, non-custom destinationDefinition to a given workspace or organization',
    successDescription: 'Successful operation',
  })
  .input(ActorDefinitionIdWithScopeSchema)
  .output(PrivateDestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsRevokeDefinition = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/revoke_definition',
    tags: ['destination_definition'],
    summary:
      'revoke a grant to a private, non-custom destinationDefinition from a given workspace or organization',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(ActorDefinitionIdWithScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ActorDefinitionVersionsGetForDestination = os
  .route({
    method: 'POST',
    path: '/v1/actor_definition_versions/get_for_destination',
    tags: ['actor_definition_version'],
    summary: 'Get actor definition version for a destination.',
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .output(ActorDefinitionVersionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionSpecificationsGet = os
  .route({
    method: 'POST',
    path: '/v1/destination_definition_specifications/get',
    tags: ['destination_definition_specification'],
    summary: 'Get specification for a destinationDefinition',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdWithWorkspaceIdSchema)
  .output(DestinationDefinitionSpecificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionSpecificationsGetForDestination = os
  .route({
    method: 'POST',
    path: '/v1/destination_definition_specifications/get_for_destination',
    tags: ['destination_definition_specification'],
    summary: 'Get specification for a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .output(DestinationDefinitionSpecificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/create',
    tags: ['destination'],
    summary: 'Create a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationCreateSchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/update',
    tags: ['destination'],
    summary: 'Update a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationUpdateSchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsPartialUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/partial_update',
    tags: ['destination'],
    summary: 'Update a destination partially',
    successDescription: 'Successful operation',
  })
  .input(PartialDestinationUpdateSchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsUpgradeVersion = os
  .route({
    method: 'POST',
    path: '/v1/destinations/upgrade_version',
    tags: ['destination'],
    summary: 'Upgrade a destination to the latest version',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsList = os
  .route({
    method: 'POST',
    path: '/v1/destinations/list',
    tags: ['destination'],
    summary: 'List configured destinations for a workspace',
    successDescription: 'Successful operation',
  })
  .input(ActorListCursorPaginatedRequestBodySchema)
  .output(DestinationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsListPaginated = os
  .route({
    method: 'POST',
    path: '/v1/destinations/list_paginated',
    tags: ['destination'],
    summary: 'List configured destinations for a workspace. Pginated',
    successDescription: 'Successful operation',
  })
  .input(ListResourcesForWorkspacesRequestBodySchema)
  .output(DestinationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsGet = os
  .route({
    method: 'POST',
    path: '/v1/destinations/get',
    tags: ['destination'],
    summary: 'Get configured destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsDiscoverSchema = os
  .route({
    method: 'POST',
    path: '/v1/destinations/discover_schema',
    tags: ['destination'],
    summary: 'Discover the catalog for a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationDiscoverSchemaRequestBodySchema)
  .output(DestinationDiscoverReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsGetCatalogForConnection = os
  .route({
    method: 'POST',
    path: '/v1/destinations/get_catalog_for_connection',
    tags: ['destination'],
    summary: 'Get the destination catalog for a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(DestinationDiscoverReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsSearch = os
  .route({
    method: 'POST',
    path: '/v1/destinations/search',
    tags: ['destination'],
    summary: 'Search destinations',
    successDescription: 'Successful operation',
  })
  .input(DestinationSearchSchema)
  .output(DestinationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/destinations/check_connection',
    tags: ['destination'],
    summary: 'Check connection to the destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsCheckConnectionForUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/check_connection_for_update',
    tags: ['destination'],
    summary: 'Check connection for a proposed update to a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationUpdateSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/destinations/delete',
    tags: ['destination'],
    summary: 'Delete the destination',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(DestinationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/connections/create',
    tags: ['connection'],
    summary: 'Create a connection between a source and a destination',
    successDescription: 'Successful operation',
  })
  .input(ConnectionCreateSchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/connections/update',
    tags: ['connection'],
    summary: 'Update a connection',
    description:
      "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
    successDescription: 'Successful operation',
  })
  .input(ConnectionUpdateSchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsUpdateWithReason = os
  .route({
    method: 'POST',
    path: '/v1/connections/update_with_reason',
    tags: ['connection'],
    summary: 'Update a connection with reason',
    successDescription: 'Successful operation',
  })
  .input(ConnectionUpdateWithReasonSchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsList = os
  .route({
    method: 'POST',
    path: '/v1/connections/list',
    tags: ['connection'],
    summary: 'Returns all connections for a workspace.',
    description: 'List connections for workspace. Does not return deleted connections.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsListPaginated = os
  .route({
    method: 'POST',
    path: '/v1/connections/list_paginated',
    tags: ['connection'],
    summary: 'Returns all connections for a workspace. Paginated.',
    description: 'List connections for workspace. Does not return deleted connections. Paginated.',
    successDescription: 'Successful operation',
  })
  .input(ListConnectionsForWorkspacesRequestBodySchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsListAll = os
  .route({
    method: 'POST',
    path: '/v1/connections/list_all',
    tags: ['connection'],
    summary: 'Returns all connections for a workspace, including deleted connections.',
    description: 'List connections for workspace, including deleted connections.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsStatus = os
  .route({
    method: 'POST',
    path: '/v1/connections/status',
    tags: ['connection'],
    summary: 'Get the status of multiple connections',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStatusesRequestBodySchema)
  .output(ConnectionStatusesReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsSyncProgress = os
  .route({
    method: 'POST',
    path: '/v1/connections/sync_progress',
    tags: ['connection'],
    summary: 'Get progress information of the current sync of a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionSyncProgressReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsHistoryUptime = os
  .route({
    method: 'POST',
    path: '/v1/connections/history/uptime',
    tags: ['connection'],
    summary: 'Get the uptime history of a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionUptimeHistoryRequestBodySchema)
  .output(ConnectionUptimeHistoryReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsHistoryData = os
  .route({
    method: 'POST',
    path: '/v1/connections/history/data',
    tags: ['connection'],
    summary: 'Get the data history of a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionDataHistoryRequestBodySchema)
  .output(ConnectionUptimeHistoryReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsStreamHistory = os
  .route({
    method: 'POST',
    path: '/v1/connections/stream_history',
    tags: ['connection'],
    summary: 'Get the history of a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStreamHistoryRequestBodySchema)
  .output(ConnectionStreamHistoryReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsEventsGet = os
  .route({
    method: 'POST',
    path: '/v1/connections/events/get',
    tags: ['connection'],
    summary: 'Get a single event (including details) in a connection by given event ID',
    successDescription: 'Successful operation',
  })
  .input(ConnectionEventIdRequestBodySchema)
  .output(ConnectionEventWithDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsEventsList = os
  .route({
    method: 'POST',
    path: '/v1/connections/events/list',
    tags: ['connection'],
    summary: 'List most recent events in a connection (optional filters may apply)',
    successDescription: 'Successful operation',
  })
  .input(ConnectionEventsRequestBodySchema)
  .output(ConnectionEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsEventsListMinimal = os
  .route({
    method: 'POST',
    path: '/v1/connections/events/list_minimal',
    tags: ['connection'],
    summary: 'List all events in a given time span in a minimal representation',
    successDescription: 'Successful operation',
  })
  .input(ConnectionEventsListMinimalRequestBodySchema)
  .output(ConnectionEventListMinimalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsEventsBackfill = os
  .route({
    method: 'POST',
    path: '/v1/connections/events/backfill',
    tags: ['connection'],
    summary: 'Backfill events for a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionEventsBackfillRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsEventsListForJob = os
  .route({
    method: 'POST',
    path: '/v1/connections/events/list_for_job',
    tags: ['connection'],
    summary: 'List all connection events for a given job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(ConnectionEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsLastJobPerStream = os
  .route({
    method: 'POST',
    path: '/v1/connections/last_job_per_stream',
    tags: ['connection'],
    summary: 'Get a summary of the last completed job for each indicated stream in the connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionLastJobPerStreamRequestBodySchema)
  .output(ConnectionLastJobPerStreamReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsGet = os
  .route({
    method: 'POST',
    path: '/v1/connections/get',
    tags: ['connection'],
    summary: 'Get a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsGetForJob = os
  .route({
    method: 'POST',
    path: '/v1/connections/getForJob',
    tags: ['connection'],
    summary: 'Get a connection for a given jobId',
    successDescription: 'Successful operation',
  })
  .input(ConnectionAndJobIdRequestBodySchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsListByActorDefinition = os
  .route({
    method: 'POST',
    path: '/v1/connections/list_by_actor_definition',
    tags: ['connection'],
    summary: 'List all connections that use the provided actor definition',
    successDescription: 'Successful operation',
  })
  .input(ActorDefinitionRequestBodySchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsApplySchemaChanges = os
  .route({
    method: 'POST',
    path: '/v1/connections/apply_schema_changes',
    tags: ['connection'],
    summary:
      'Auto propagate the change on a catalog to a catalog saved in the DB for the given connection.',
    successStatus: 204,
    successDescription: 'The schema was properly auto propagated',
  })
  .input(ConnectionAutoPropagateSchemaChangeSchema)
  .output(ConnectionAutoPropagateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsPostprocessDiscoveredCatalog = os
  .route({
    method: 'POST',
    path: '/v1/connections/postprocess_discovered_catalog',
    tags: ['connection'],
    summary:
      'Generate the diff between stored catalog for the connection and catalog provided and postprocess as necessary',
    successDescription: 'Successful operation',
  })
  .input(PostprocessDiscoveredCatalogRequestBodySchema)
  .output(PostprocessDiscoveredCatalogResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsGetContext = os
  .route({
    method: 'POST',
    path: '/v1/connections/get_context',
    tags: ['connection'],
    summary: 'Retrieves the domain ids for all objects related to a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionContextReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StateGet = os
  .route({
    method: 'POST',
    path: '/v1/state/get',
    tags: ['state'],
    summary: 'Fetch the current state for a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StateCreateOrUpdate = os
  .route({
    method: 'POST',
    path: '/v1/state/create_or_update',
    tags: ['state', 'internal'],
    summary: 'Create or update the state for a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStateCreateOrUpdateSchema)
  .output(ConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StateCreateOrUpdateSafe = os
  .route({
    method: 'POST',
    path: '/v1/state/create_or_update_safe',
    tags: ['state'],
    summary:
      'Create or update the state for a connection. Throws error if a sync is currently running when this is called.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStateCreateOrUpdateSchema)
  .output(ConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsSearch = os
  .route({
    method: 'POST',
    path: '/v1/connections/search',
    tags: ['connection'],
    summary: 'Search connections',
    successDescription: 'Successful operation',
  })
  .input(ConnectionSearchSchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/connections/delete',
    tags: ['connection'],
    summary: 'Delete a connection',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(ConnectionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsSync = os
  .route({
    method: 'POST',
    path: '/v1/connections/sync',
    tags: ['connection'],
    summary: 'Trigger a manual sync of the connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsReset = os
  .route({
    method: 'POST',
    path: '/v1/connections/reset',
    tags: ['connection'],
    summary:
      'Reset the data for the connection. Deletes data generated by the connection in the destination. Resets any cursors back to initial state.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsClear = os
  .route({
    method: 'POST',
    path: '/v1/connections/clear',
    tags: ['connection'],
    summary:
      'Clear the data for the connection. Deletes data generated by the connection in the destination. Clear any cursors back to initial state.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsAutoDisable = os
  .route({
    method: 'POST',
    path: '/v1/connections/auto_disable',
    tags: ['connection', 'internal'],
    summary:
      'Sets connection to inactive if it has met any of the auto-disable conditions (i.e. it hits the max number of consecutive job failures or if it hits the max number of days with only failed jobs). Additionally, notifications will be sent if a connection is disabled or warned if it has reached halfway to disable limits. This endpoint is only able to inactivate connections with more than one non-cancelled job.\n',
    successDescription: 'Successful Operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsClearStream = os
  .route({
    method: 'POST',
    path: '/v1/connections/clear/stream',
    tags: ['connection'],
    summary:
      'Clear the data for a specific stream in the connection. Deletes data generated by the stream in the destination. Clear any cursors back to initial state.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStreamRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsResetStream = os
  .route({
    method: 'POST',
    path: '/v1/connections/reset/stream',
    tags: ['connection'],
    summary:
      'Reset the data for a specific stream in the connection. Deletes data generated by the stream in the destination. Resets any cursors back to initial state.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStreamRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsRefresh = os
  .route({
    method: 'POST',
    path: '/v1/connections/refresh',
    tags: ['connection'],
    summary:
      'refresh the data for specific streams in the connection. If no stream is specify or the list of stream is empy, all the streams will be refreshed. Resets any cursors back to initial state.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStreamRefreshRequestBodySchema)
  .output(JobReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsCheck = os
  .route({
    method: 'POST',
    path: '/v1/operations/check',
    tags: ['operation'],
    summary: 'Check if an operation to be created is valid',
    successDescription: 'Successful operation',
  })
  .input(OperatorConfigurationSchema)
  .output(CheckOperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/operations/create',
    tags: ['operation'],
    summary: 'Create an operation to be applied as part of a connection pipeline',
    successDescription: 'Successful operation',
  })
  .input(OperationCreateSchema)
  .output(OperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/operations/update',
    tags: ['operation'],
    summary: 'Update an operation',
    successDescription: 'Successful operation',
  })
  .input(OperationUpdateSchema)
  .output(OperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsList = os
  .route({
    method: 'POST',
    path: '/v1/operations/list',
    tags: ['operation'],
    summary: 'Returns all operations for a connection.',
    description: 'List operations for connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(OperationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsGet = os
  .route({
    method: 'POST',
    path: '/v1/operations/get',
    tags: ['operation'],
    summary: 'Returns an operation',
    successDescription: 'Successful operation',
  })
  .input(OperationIdRequestBodySchema)
  .output(OperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/operations/delete',
    tags: ['operation'],
    summary: 'Delete an operation',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(OperationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulerSourcesCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/scheduler/sources/check_connection',
    tags: ['scheduler'],
    summary: 'Run check connection for a given source configuration',
    successDescription: 'Successful operation',
  })
  .input(SourceCoreConfigSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulerSourcesDiscoverSchema = os
  .route({
    method: 'POST',
    path: '/v1/scheduler/sources/discover_schema',
    tags: ['scheduler'],
    summary: 'Run discover schema for a saved source using its configuration',
    description:
      'The sourceId must identify a saved source because the discovery result is written back for that source.',
    successDescription: 'Successful operation',
  })
  .input(SourceCoreConfigSchema)
  .output(SourceDiscoverSchemaReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulerDestinationsCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/scheduler/destinations/check_connection',
    tags: ['scheduler'],
    summary: 'Run check connection for a given destination configuration',
    successDescription: 'Successful operation',
  })
  .input(DestinationCoreConfigSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsOauthParamsCreate = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/oauth_params/create',
    tags: ['source_oauth'],
    summary:
      "Sets instancewide variables to be used for the oauth flow when creating this source. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
    successDescription: 'Successful',
  })
  .input(SetInstancewideSourceOauthParamsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsGetConsentUrl = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/get_consent_url',
    tags: ['source_oauth'],
    summary:
      'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to.',
    successDescription: 'Successful operation',
  })
  .input(SourceOauthConsentRequestSchema)
  .output(OAuthConsentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsGetEmbeddedConsentUrl = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/get_embedded_consent_url',
    tags: ['source_oauth'],
    summary:
      'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to. This endpoint is specific for the embedded widget, and does not allow configuring the oAuthInputConfiguration for security purposes.',
    successDescription: 'Successful operation',
  })
  .input(EmbeddedSourceOauthConsentRequestSchema)
  .output(OAuthConsentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsGetOauthConsentUrl = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/get_oauth_consent_url',
    tags: ['connector_builder_project'],
    summary:
      'Given a connector builder project ID, return the URL to the consent screen where to redirect the user to.',
    successDescription: 'Successful operation',
  })
  .input(BuilderProjectOauthConsentRequestSchema)
  .output(OAuthConsentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsCompleteOauth = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/complete_oauth',
    tags: ['source_oauth'],
    summary: 'Given a source def ID generate an access/refresh token etc.',
    successDescription: 'Successful operation',
  })
  .input(CompleteSourceOauthRequestSchema)
  .output(CompleteOAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorBuilderProjectsCompleteOauth = os
  .route({
    method: 'POST',
    path: '/v1/connector_builder_projects/complete_oauth',
    tags: ['connector_builder_project'],
    summary: 'Given a builder project Id generate an access/refresh token etc.',
    successDescription: 'Successful operation',
  })
  .input(CompleteConnectorBuilderProjectOauthRequestSchema)
  .output(CompleteOAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsRevoke = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/revoke',
    tags: ['source_oauth'],
    summary: 'Given a source definition ID and workspace ID revoke access/refresh token etc.',
    successDescription: 'Successful operation',
  })
  .input(RevokeSourceOauthTokensRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsGetScopes = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/get_scopes',
    tags: ['source_oauth'],
    summary: 'Given a source connector definition ID, return the default OAuth scopes.',
    successDescription: 'Successful operation',
  })
  .input(SourceOAuthScopesRequestSchema)
  .output(SourceOAuthScopesReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationOauthsGetConsentUrl = os
  .route({
    method: 'POST',
    path: '/v1/destination_oauths/get_consent_url',
    tags: ['destination_oauth'],
    summary:
      'Given a destination connector definition ID, return the URL to the consent screen where to redirect the user to.',
    successDescription: 'Successful operation',
  })
  .input(DestinationOauthConsentRequestSchema)
  .output(OAuthConsentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationOauthsCompleteOauth = os
  .route({
    method: 'POST',
    path: '/v1/destination_oauths/complete_oauth',
    tags: ['destination_oauth'],
    summary: 'Given a destination def ID generate an access/refresh token etc.',
    successDescription: 'Successful operation',
  })
  .input(CompleteDestinationOAuthRequestSchema)
  .output(CompleteOAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationOauthsOauthParamsCreate = os
  .route({
    method: 'POST',
    path: '/v1/destination_oauths/oauth_params/create',
    tags: ['destination_oauth'],
    summary:
      "Sets instancewide variables to be used for the oauth flow when creating this destination. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
    successDescription: 'Successful',
  })
  .input(SetInstancewideDestinationOauthParamsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendCheckUpdates = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/check_updates',
    tags: ['web_backend'],
    summary: 'Returns a summary of source and destination definitions that could be updated.',
    successDescription: 'Successful operation',
  })
  .output(WebBackendCheckUpdatesReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendMappersValidate = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/mappers/validate',
    tags: ['web_backend'],
    summary: "Validates a draft set of mappers against a connection's configured streams",
    successDescription: 'Successful operation',
  })
  .input(WebBackendValidateMappersRequestBodySchema)
  .output(WebBackendValidateMappersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsList = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/list',
    tags: ['web_backend'],
    summary: 'Returns all non-deleted connections for a workspace.',
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionListRequestBodySchema)
  .output(WebBackendConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsStatusCounts = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/status_counts',
    tags: ['web_backend'],
    summary: 'Returns aggregated connection status counts for a workspace.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(WebBackendConnectionStatusCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsGet = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/get',
    tags: ['web_backend'],
    summary: 'Get a connection',
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionRequestBodySchema)
  .output(WebBackendConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/create',
    tags: ['web_backend'],
    summary: 'Create a connection',
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionCreateSchema)
  .output(WebBackendConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/update',
    tags: ['web_backend'],
    summary: 'Update a connection',
    description:
      "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nAny operations that lack an ID will be created. Then, the newly created operationId will be applied to the\nconnection along with the rest of the operationIds in the request body.\nApply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionUpdateSchema)
  .output(WebBackendConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendDescribeCronExpression = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/describe_cron_expression',
    tags: ['web_backend'],
    summary: 'Returns a human-readable description of a CronTrigger expression',
    description:
      'Pass a Quartz CronTrigger expression to be validated and turned into a human-readable description.',
    successDescription: 'Successful operation',
  })
  .input(WebBackendDescribeCronExpressionRequestBodySchema)
  .output(WebBackendCronExpressionDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendStateGetType = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/state/get_type',
    tags: ['web_backend'],
    summary: 'Fetch the current state type for a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionStateTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendWorkspaceState = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/workspace/state',
    tags: ['web_backend'],
    summary: 'Returns the current state of a workspace',
    successDescription: 'Successful operation',
  })
  .input(WebBackendWorkspaceStateSchema)
  .output(WebBackendWorkspaceStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebBackendConfig = os
  .route({
    method: 'GET',
    path: '/v1/web_backend/config',
    tags: ['web_backend'],
    summary: 'Fetch webapp configuration',
    successDescription: 'Successfully returned webapp configuration.',
  })
  .output(WebappConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsCreate = os
  .route({
    method: 'POST',
    path: '/v1/jobs/create',
    tags: ['jobs', 'internal'],
    summary:
      'Creates a new job for a given connection. If the connection already has a non-terminal job, that job is returned and no new job is created.',
    successDescription: 'Successful operation',
  })
  .input(JobCreateSchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsJobSuccessWithAttemptNumber = os
  .route({
    method: 'POST',
    path: '/v1/jobs/job_success_with_attempt_number',
    tags: ['jobs', 'attempt', 'internal'],
    summary: 'For worker to mark an attempt as successful.',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      jobId: JobIdSchema,
      attemptNumber: AttemptNumberSchema,
      connectionId: ConnectionIdSchema,
      standardSyncOutput: v.optional(
        v.pipe(
          v.object({}),
          v.description('Absent when the attempt produced no output; the attempt still succeeds.'),
        ),
      ),
    }),
  )
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsList = os
  .route({
    method: 'POST',
    path: '/v1/jobs/list',
    tags: ['jobs'],
    summary:
      'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
    successDescription: 'Successful operation',
  })
  .input(JobListRequestBodySchema)
  .output(JobReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsListForWorkspaces = os
  .route({
    method: 'POST',
    path: '/v1/jobs/list_for_workspaces',
    tags: ['jobs'],
    summary:
      'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
    successDescription: 'Successful operation',
  })
  .input(JobListForWorkspacesRequestBodySchema)
  .output(JobReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGet = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get',
    tags: ['jobs'],
    summary: 'Get information about a job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetLastReplicationJob = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_last_replication_job',
    tags: ['jobs'],
    summary: 'Get the latest job not including the cancel jobs.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobOptionalReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetLastReplicationJobWithCancel = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_last_replication_job_with_cancel',
    tags: ['jobs', 'internal'],
    summary:
      "Get the latest job including the cancel jobs. This is used for scheduling in order to make sure that we don't immediately start a new job after a cancel.",
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobOptionalReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetWithoutLogs = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_without_logs',
    tags: ['jobs'],
    summary: 'Get information about a job excluding logs',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetLight = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_light',
    tags: ['jobs'],
    summary: 'Get information about a job excluding attempt info and logs',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoLightReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsCancel = os
  .route({
    method: 'POST',
    path: '/v1/jobs/cancel',
    tags: ['jobs'],
    summary: 'Cancels a job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetDebugInfo = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_debug_info',
    tags: ['jobs'],
    summary: 'Gets all information needed to debug this job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobDebugInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetInput = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_input',
    tags: ['jobs', 'internal'],
    summary: 'Get the job input in order to be able to start a synchronization.',
    successDescription: 'Successful operation',
  })
  .input(SyncInputSchema)
  .output(SyncJobInputReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsFailNonTerminal = os
  .route({
    method: 'POST',
    path: '/v1/jobs/fail_non_terminal',
    tags: ['jobs', 'internal'],
    summary: 'Fails all non-terminal jobs for a connection',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsReportJobStart = os
  .route({
    method: 'POST',
    path: '/v1/jobs/reportJobStart',
    tags: ['jobs', 'internal'],
    summary: 'For worker to report when a job starts.',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }))
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsSetJobQueued = os
  .route({
    method: 'POST',
    path: '/v1/jobs/setJobQueued',
    tags: ['jobs', 'internal'],
    summary: 'Set a job status to QUEUED when waiting for Data Worker capacity.',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ jobId: JobIdSchema }))
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsCancelQueuedJob = os
  .route({
    method: 'POST',
    path: '/v1/jobs/cancelQueuedJob',
    tags: ['jobs', 'internal'],
    summary: 'Cancel a job that is still queued while waiting for capacity.',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ jobId: JobIdSchema }))
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsCheckDataWorkerCapacity = os
  .route({
    method: 'POST',
    path: '/v1/jobs/checkDataWorkerCapacity',
    tags: ['jobs', 'internal'],
    summary: 'Check and reserve Data Worker capacity for a queued job.',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      jobId: JobIdSchema,
      connectionId: ConnectionIdSchema,
      organizationId: OrganizationIdSchema,
    }),
  )
  .output(CheckDataWorkerCapacityReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetWebhookConfig = os
  .route({
    method: 'POST',
    path: '/v1/jobs/getWebhookConfig',
    tags: ['jobs', 'internal'],
    summary: 'Get a webhook config for a job.',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      jobId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ value: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsJobFailure = os
  .route({
    method: 'POST',
    path: '/v1/jobs/job_failure',
    tags: ['jobs', 'internal'],
    summary: 'Marks a job as failed',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      jobId: JobIdSchema,
      attemptNumber: AttemptNumberSchema,
      connectionId: ConnectionIdSchema,
      reason: v.pipe(v.string(), v.description('Reason of the failure')),
    }),
  )
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsDeleteStreamResetRecords = os
  .route({
    method: 'POST',
    path: '/v1/jobs/delete_stream_reset_records',
    tags: ['jobs', 'internal'],
    summary: 'Deletes all stream reset records for the specified job',
    successStatus: 204,
    successDescription: 'Successfully delete stream reset records for job',
  })
  .input(v.object({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsExplain = os
  .route({
    method: 'POST',
    path: '/v1/jobs/explain',
    tags: ['jobs', 'internal'],
    summary: 'Returns a LLM generated description of the result of a given job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobExplainReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsEvaluateOutlier = os
  .route({
    method: 'POST',
    path: '/v1/jobs/evaluate_outlier',
    tags: ['jobs', 'internal'],
    summary: 'evaluate if a job is an outlier',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsFinalize = os
  .route({
    method: 'POST',
    path: '/v1/jobs/finalize',
    tags: ['jobs', 'internal'],
    summary: 'finalizes a job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersGet = os
  .route({
    method: 'POST',
    path: '/v1/users/get',
    tags: ['user'],
    summary: 'Find Airbyte user by internal user ID',
    successDescription: 'Successful operation',
  })
  .input(UserIdRequestBodySchema)
  .output(UserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersGetByAuthId = os
  .route({
    method: 'POST',
    path: '/v1/users/get_by_auth_id',
    tags: ['user'],
    summary: 'Find Airbyte user by auth id',
    successDescription: 'Successful operation',
  })
  .input(UserAuthIdRequestBodySchema)
  .output(UserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersGetByEmail = os
  .route({
    method: 'POST',
    path: '/v1/users/get_by_email',
    tags: ['user'],
    summary: 'Find Airbyte user by email',
    successDescription: 'Successful operation',
  })
  .input(UserEmailRequestBodySchema)
  .output(UserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersGetOrCreateByAuthId = os
  .route({
    method: 'POST',
    path: '/v1/users/get_or_create_by_auth_id',
    tags: ['user'],
    summary: 'Find Airbyte user by auth id. If not existed, will create a user.',
    successDescription: 'Successful operation',
  })
  .input(UserAuthIdRequestBodySchema)
  .output(UserGetOrCreateByAuthIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersUpdate = os
  .route({
    method: 'POST',
    path: '/v1/users/update',
    tags: ['user'],
    summary: 'Update user state',
    successDescription: 'Successful operation',
  })
  .input(UserUpdateSchema)
  .output(UserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersDelete = os
  .route({
    method: 'POST',
    path: '/v1/users/delete',
    tags: ['user'],
    summary: 'Deletes a user',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(UserIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersListAccessInfoByWorkspaceId = os
  .route({
    method: 'POST',
    path: '/v1/users/list_access_info_by_workspace_id',
    tags: ['user'],
    summary: 'List user access info for a particular workspace.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(WorkspaceUserAccessInfoReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersListByOrganizationId = os
  .route({
    method: 'POST',
    path: '/v1/users/list_by_organization_id',
    tags: ['user'],
    summary: 'List all users with permissions of the given org',
    successDescription: 'Successfully retrieved users under the given org id.',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(OrganizationUserReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersListInstanceAdmin = os
  .route({
    method: 'POST',
    path: '/v1/users/list_instance_admin',
    tags: ['user'],
    summary:
      'List all users with instance admin permissions. Only instance admin has permission to call this.',
    successDescription: 'List all instance admin users.',
  })
  .output(UserWithPermissionInfoReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/permissions/create',
    tags: ['permission'],
    summary: 'Creates a permission resource',
    successDescription: 'Successful operation',
  })
  .input(PermissionCreateSchema)
  .output(PermissionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsGet = os
  .route({
    method: 'POST',
    path: '/v1/permissions/get',
    tags: ['permission'],
    summary: 'Find a permission by ID',
    successDescription: 'Successful operation',
  })
  .input(PermissionIdRequestBodySchema)
  .output(PermissionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsCheck = os
  .route({
    method: 'POST',
    path: '/v1/permissions/check',
    tags: ['permission'],
    summary: 'Check permissions for user',
    successDescription: 'Successful operation',
  })
  .input(PermissionCheckRequestSchema)
  .output(PermissionCheckReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsCheckMultipleWorkspaces = os
  .route({
    method: 'POST',
    path: '/v1/permissions/check_multiple_workspaces',
    tags: ['permission'],
    summary: 'Check permissions for user across workspaces',
    successDescription: 'Successful operation',
  })
  .input(PermissionsCheckMultipleWorkspacesRequestSchema)
  .output(PermissionCheckReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/permissions/update',
    tags: ['permission'],
    summary: 'Updates a permission resource',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(PermissionUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretsPersistenceConfigGet = os
  .route({
    method: 'POST',
    path: '/v1/secrets_persistence_config/get',
    tags: ['secrets_persistence_config'],
    summary: 'Get secrets persistence config',
    successDescription: 'Successful operation',
  })
  .input(SecretPersistenceConfigGetRequestBodySchema)
  .output(SecretPersistenceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretsPersistenceConfigCreateOrUpdate = os
  .route({
    method: 'POST',
    path: '/v1/secrets_persistence_config/create_or_update',
    tags: ['secrets_persistence_config'],
    summary: 'Create or update secrets persistence config',
    successDescription: 'Successful operation',
  })
  .input(CreateOrUpdateSecretsPersistenceConfigRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretStorageCreate = os
  .route({
    method: 'POST',
    path: '/v1/secret_storage/create',
    tags: ['secret_storage'],
    summary: 'Create secret storage',
    successDescription: 'Successful operation',
  })
  .input(SecretStorageCreateRequestBodySchema)
  .output(SecretStorageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretStorageList = os
  .route({
    method: 'POST',
    path: '/v1/secret_storage/list',
    tags: ['secret_storage'],
    summary: 'List all secret storages for a given scope',
    successDescription: 'Successful operation',
  })
  .input(SecretStorageListRequestBodySchema)
  .output(SecretStorageReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretStorageDelete = os
  .route({
    method: 'POST',
    path: '/v1/secret_storage/delete',
    tags: ['secret_storage'],
    summary: 'Delete secret storage by its id',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(SecretStorageIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretStorageGet = os
  .route({
    method: 'POST',
    path: '/v1/secret_storage/get',
    tags: ['secret_storage'],
    summary: 'Get secret storage by its id',
    successDescription: 'Successful operation',
  })
  .input(SecretStorageIdRequestBodySchema)
  .output(SecretStorageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SecretStorageMigrate = os
  .route({
    method: 'POST',
    path: '/v1/secret_storage/migrate',
    tags: ['secret_storage'],
    summary: 'Migrate from one secret storage to another',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(MigrateSecretStorageRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/permissions/delete',
    tags: ['permission'],
    summary: 'Deletes a permission resource',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(PermissionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsDeleteUserFromWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/permissions/delete_user_from_workspace',
    tags: ['permission'],
    summary: 'Deletes all workspace-level permissions for a particular user and workspace',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(PermissionDeleteUserFromWorkspaceRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PermissionsListByUser = os
  .route({
    method: 'POST',
    path: '/v1/permissions/list_by_user',
    tags: ['permission'],
    summary: 'List permissions a user has access to',
    successDescription: 'Successful operation',
  })
  .input(UserIdRequestBodySchema)
  .output(PermissionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Health = os
  .route({
    method: 'GET',
    path: '/v1/health',
    tags: ['health'],
    summary: 'Health Check',
    successDescription: 'Successful operation',
  })
  .output(HealthCheckReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Openapi = os
  .route({
    method: 'GET',
    path: '/v1/openapi',
    tags: ['openapi'],
    summary: 'Returns the openapi specification',
    successDescription: 'Returns the openapi specification file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptCreateNewAttemptNumber = os
  .route({
    method: 'POST',
    path: '/v1/attempt/create_new_attempt_number',
    tags: ['attempt', 'internal'],
    summary: 'For worker to create a new attempt number.',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ jobId: JobIdSchema }))
  .output(v.object({ attemptNumber: AttemptNumberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptSaveStreamMetadata = os
  .route({
    method: 'POST',
    path: '/v1/attempt/save_stream_metadata',
    tags: ['attempt', 'internal'],
    summary: 'Save stream level attempt information',
    successDescription: 'Successful Operation',
  })
  .input(SaveStreamAttemptMetadataRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptSaveStats = os
  .route({
    method: 'POST',
    path: '/v1/attempt/save_stats',
    tags: ['attempt', 'internal'],
    summary: 'For worker to set sync stats of a running attempt.',
    successDescription: 'Successful Operation',
  })
  .input(SaveStatsRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptSaveSyncConfig = os
  .route({
    method: 'POST',
    path: '/v1/attempt/save_sync_config',
    tags: ['attempt', 'internal'],
    summary: 'For worker to save the AttemptSyncConfig for an attempt.',
    successDescription: 'Successful Operation',
  })
  .input(SaveAttemptSyncConfigRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptFail = os
  .route({
    method: 'POST',
    path: '/v1/attempt/fail',
    tags: ['attempt', 'internal'],
    summary: 'Fails an attempt with a failure summary and if provided a sync output.',
    successStatus: 204,
    successDescription: 'Successfully failed attempt',
  })
  .input(
    v.object({
      jobId: JobIdSchema,
      attemptNumber: AttemptNumberSchema,
      failureSummary: v.optional(
        v.pipe(v.object({}), v.description('Attempt failure summary serialized as a raw object')),
      ),
      standardSyncOutput: v.optional(
        v.pipe(v.object({}), v.description('Sync output serialized as a raw object')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptGetCombinedStats = os
  .route({
    method: 'POST',
    path: '/v1/attempt/get_combined_stats',
    tags: ['attempt', 'internal'],
    summary: 'For retrieving combined stats for a single attempt',
    successDescription: 'Successful Operation',
  })
  .input(GetAttemptStatsRequestBodySchema)
  .output(AttemptStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptGetForJob = os
  .route({
    method: 'POST',
    path: '/v1/attempt/get_for_job',
    tags: ['attempt', 'internal'],
    summary: 'Retrieves an attempt with logs for a job and attempt number.',
    successDescription: 'Successful Operation',
  })
  .input(GetAttemptStatsRequestBodySchema)
  .output(AttemptInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StreamStatusesList = os
  .route({
    method: 'POST',
    path: '/v1/stream_statuses/list',
    tags: ['stream_statuses', 'streams'],
    summary: 'Gets a list of stream statuses filtered by parameters (with AND semantics).',
    successDescription: 'Successfully queried stream statuses.',
  })
  .input(StreamStatusListRequestBodySchema)
  .output(StreamStatusReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StreamStatusesLatestPerRunState = os
  .route({
    method: 'POST',
    path: '/v1/stream_statuses/latest_per_run_state',
    tags: ['stream_statuses', 'streams'],
    summary:
      'Gets a list of the latest stream status for each stream and run state for a connection.',
    successDescription: 'Successfully queried stream statuses.',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(StreamStatusReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StreamStatusesCreate = os
  .route({
    method: 'POST',
    path: '/v1/stream_statuses/create',
    tags: ['stream_statuses', 'streams'],
    summary: 'Creates a stream status.',
    successStatus: 201,
    successDescription: 'Successfully created stream status.',
  })
  .input(StreamStatusCreateRequestBodySchema)
  .output(StreamStatusReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StreamStatusesUpdate = os
  .route({
    method: 'POST',
    path: '/v1/stream_statuses/update',
    tags: ['stream_statuses', 'streams'],
    summary: 'Updates a stream status.',
    successDescription: 'Successfully updated stream status.',
  })
  .input(StreamStatusUpdateRequestBodySchema)
  .output(StreamStatusReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InstanceConfiguration = os
  .route({
    method: 'GET',
    path: '/v1/instance_configuration',
    tags: ['instance_configuration'],
    summary: 'Get instance configuration',
    successDescription: 'Successfully returned instance configuration.',
  })
  .output(InstanceConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InstanceConfigurationSetup = os
  .route({
    method: 'POST',
    path: '/v1/instance_configuration/setup',
    tags: ['instance_configuration'],
    summary: 'Setup an instance with user and organization information.',
    successDescription: 'Successfully setup instance.',
  })
  .input(InstanceConfigurationSetupRequestBodySchema)
  .output(InstanceConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsRetryStatesCreateOrUpdate = os
  .route({
    method: 'POST',
    path: '/v1/jobs/retry_states/create_or_update',
    tags: ['job_retry_states'],
    summary: 'Creates or updates a retry state for a job.',
    successStatus: 204,
    successDescription: 'Successfully put retry state.',
  })
  .input(JobRetryStateRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsRetryStatesGet = os
  .route({
    method: 'POST',
    path: '/v1/jobs/retry_states/get',
    tags: ['job_retry_states'],
    summary: 'Gets a retry state.',
    successDescription: 'Successfully retrieved retry state for a job.',
  })
  .input(JobIdRequestBodySchema)
  .output(RetryStateReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsDidPreviousJobSucceed = os
  .route({
    method: 'POST',
    path: '/v1/jobs/did_previous_job_succeed',
    tags: ['jobs', 'internal'],
    summary: 'Returns whether the job preceding the specified job succeeded',
    successDescription: 'Successful Operation',
  })
  .input(ConnectionJobRequestBodySchema)
  .output(BooleanReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsPersistCancellation = os
  .route({
    method: 'POST',
    path: '/v1/jobs/persist_cancellation',
    tags: ['jobs', 'internal'],
    summary:
      'Persists the cancellation of a job and kicks off any post processing (e.g notifications).',
    successStatus: 204,
    successDescription: 'Successfully persisted the job cancellation.',
  })
  .input(PersistCancelJobRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingCustomerPortal = os
  .route({
    method: 'POST',
    path: '/v1/billing/customer_portal',
    tags: ['billing', 'cloud-only'],
    summary: 'Get a link to the customer portal',
    successDescription: 'Successfully got customer portal session',
  })
  .input(CustomerPortalRequestBodySchema)
  .output(CustomerPortalReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingBackfillUsage = os
  .route({
    method: 'POST',
    path: '/v1/billing/backfill_usage',
    tags: ['billing', 'cloud-only'],
    summary: 'Backfill usage',
    successDescription: 'Successfully backfilled data',
  })
  .input(BillingBackfillUsageRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingHandleWebhook = os
  .route({
    method: 'POST',
    path: '/v1/billing/handle_webhook',
    tags: ['billing', 'cloud-only'],
    summary:
      'Handle an external billing event (ie a webhook from an external payment provider service)',
    successDescription: 'Successful operation',
  })
  .input(BillingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingListInvoices = os
  .route({
    method: 'POST',
    path: '/v1/billing/list_invoices',
    tags: ['billing', 'cloud-only'],
    summary: 'Get a list of past invoices of the customer',
    successDescription: 'Successfully retrieved list of invoices',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(ListInvoicesReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPaymentInformation = os
  .route({
    method: 'POST',
    path: '/v1/billing/payment_information',
    tags: ['billing', 'cloud-only'],
    summary: 'Get a summary of payment information for a specific organization',
    successDescription: "Successfully got organization's payment information",
  })
  .input(OrganizationIdRequestBodySchema)
  .output(PaymentInformationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptionInfo = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscription_info',
    tags: ['billing', 'cloud-only'],
    summary: "Get the current information about the organization's subscription",
    successDescription: 'Successfully got organization subscription info',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(OrganizationSubscriptionInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingTrialStatus = os
  .route({
    method: 'POST',
    path: '/v1/billing/trial_status',
    tags: ['billing', 'cloud-only'],
    summary: 'Get the current trial status of an organization',
    successDescription: 'Successfully retrieved the trial status',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(OrganizationTrialStatusReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingCancelSubscription = os
  .route({
    method: 'POST',
    path: '/v1/billing/cancel_subscription',
    tags: ['billing', 'cloud-only'],
    summary: 'Schedule canceling the subscription of an organization',
    successDescription: 'Successfully scheduled cancelation of the subscription',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(CancelSubscriptionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingUnscheduleCancelSubscription = os
  .route({
    method: 'POST',
    path: '/v1/billing/unschedule_cancel_subscription',
    tags: ['billing', 'cloud-only'],
    summary: 'Unschedule a scheduled cancelation of the subscription of an organization',
    successStatus: 204,
    successDescription: 'Successfully unscheduled cancelation of the subscription',
  })
  .input(OrganizationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingUnschedulePlanChange = os
  .route({
    method: 'POST',
    path: '/v1/billing/unschedule_plan_change',
    tags: ['billing', 'cloud-only'],
    summary: 'Unschedule a scheduled plan change of the subscription of an organization',
    successStatus: 204,
    successDescription: 'Successfully unscheduled the plan change of the subscription',
  })
  .input(OrganizationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingDisableDelinquentWorkspaces = os
  .route({
    method: 'POST',
    path: '/v1/billing/disable_delinquent_workspaces',
    tags: ['billing', 'cloud-only'],
    summary: 'Disable connections in workspaces that are delinquent in payment',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingNotificationSettingsGet = os
  .route({
    method: 'POST',
    path: '/v1/billing/notification_settings/get',
    tags: ['billing_notification_settings', 'billing', 'cloud-only'],
    summary: 'Get the billing notification settings for an organization',
    successDescription: 'Successful operation',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(BillingNotificationSettingsReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingNotificationSettingsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/billing/notification_settings/update',
    tags: ['billing_notification_settings', 'billing', 'cloud-only'],
    summary: 'Create or update the billing notification settings for an organization',
    successDescription: 'Successful operation',
  })
  .input(BillingNotificationSettingsUpdateRequestBodySchema)
  .output(BillingNotificationSettingsReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationPaymentConfigOrganizationId = os
  .route({
    method: 'GET',
    path: '/v1/organization_payment_config/{organizationId}',
    tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
    summary: 'Get an organization payment config',
    successDescription: 'Successfully retrieved the organization payment config',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OrganizationPaymentConfigReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationPaymentConfig = os
  .route({
    method: 'POST',
    path: '/v1/organization_payment_config',
    tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
    summary: 'Create or update an organization payment config',
    successDescription: 'Updated the organization payment config',
  })
  .input(OrganizationPaymentConfigUpdateRequestBodySchema)
  .output(OrganizationPaymentConfigReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationPaymentConfigOrganizationIdEndGracePeriod = os
  .route({
    method: 'POST',
    path: '/v1/organization_payment_config/{organizationId}/end_grace_period',
    tags: ['organization_payment_config', 'billing', 'cloud-only', 'admin-api'],
    summary: 'End a grace period for an organization',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsGet = os
  .route({
    method: 'POST',
    path: '/v1/organizations/get',
    tags: ['organization'],
    summary: 'Get an organization info',
    successDescription: 'Successfully retrieved organization info.',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(OrganizationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsGetSemanticSearchEnablement = os
  .route({
    method: 'POST',
    path: '/v1/organizations/get_semantic_search_enablement',
    tags: ['organization_semantic_search', 'cloud-only'],
    summary: 'Get organization semantic search enablement',
    description:
      'Read the saved semantic search setting. Requires access to the organization or one of its workspaces.',
    successDescription: 'The saved semantic search setting, including false when disabled.',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(OrganizationSemanticSearchEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsUpdateSemanticSearchEnablement = os
  .route({
    method: 'POST',
    path: '/v1/organizations/update_semantic_search_enablement',
    tags: ['organization_semantic_search', 'cloud-only'],
    summary: 'Update organization semantic search enablement',
    description:
      'Organization admins only. Stores the setting without accepting terms, enforcing search access, or deleting indexes.',
    successDescription: 'The updated semantic search setting.',
  })
  .input(OrganizationSemanticSearchEnablementUpdateRequestBodySchema)
  .output(OrganizationSemanticSearchEnablementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOnboardingUpdate = os
  .route({
    method: 'POST',
    path: '/v1/organizations/onboarding/update',
    tags: ['organization', 'cloud-only'],
    summary: 'Update the onboarding status of an organization',
    description: 'Requires the organization editor role.',
    successDescription: 'The updated onboarding status.',
  })
  .input(OrganizationOnboardingStatusUpdateRequestBodySchema)
  .output(OrganizationOnboardingStatusReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOnboardingSendMobileHandoffEmail = os
  .route({
    method: 'POST',
    path: '/v1/organizations/onboarding/send_mobile_handoff_email',
    tags: ['organization', 'cloud-only'],
    summary: 'Email the current user a link to continue onboarding on a computer',
    description: 'Requires the organization editor role. Sends on every call.',
    successStatus: 204,
    successDescription: 'The email was accepted by the email provider.',
  })
  .input(OrganizationOnboardingMobileHandoffEmailRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/organizations/create',
    tags: ['organization'],
    summary: 'Create an organization',
    successStatus: 201,
    successDescription: 'Successfully created organization.',
  })
  .input(OrganizationCreateRequestBodySchema)
  .output(OrganizationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/organizations/update',
    tags: ['organization'],
    summary: 'Update an organization info',
    successDescription: 'Successfully updated organization info.',
  })
  .input(OrganizationUpdateRequestBodySchema)
  .output(OrganizationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsAgenticStatus = os
  .route({
    method: 'POST',
    path: '/v1/organizations/agentic_status',
    tags: ['organization', 'cloud-only', 'admin-api'],
    summary: 'Set whether an organization is agentic',
    successDescription: 'Successfully updated organization agentic status.',
  })
  .input(OrganizationAgenticStatusUpdateRequestBodySchema)
  .output(OrganizationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/organizations/delete',
    tags: ['organization'],
    summary: 'Delete an organization',
    successStatus: 204,
    successDescription: 'Successfully deleted organization.',
  })
  .input(OrganizationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsListByUserId = os
  .route({
    method: 'POST',
    path: '/v1/organizations/list_by_user_id',
    tags: ['organization'],
    summary:
      'List organizations by a given user id. The function also supports searching by keyword and pagination.',
    successDescription: 'Successfully retrieved organizations by given user id.',
  })
  .input(ListOrganizationsByUserRequestBodySchema)
  .output(OrganizationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsGetUsage = os
  .route({
    method: 'POST',
    path: '/v1/organizations/get_usage',
    tags: ['organization', 'cloud-only'],
    summary: 'Get usage for an organization',
    successDescription: 'Successful operation',
  })
  .input(OrganizationUsageRequestBodySchema)
  .output(OrganizationUsageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsGetDataWorkerUsage = os
  .route({
    method: 'POST',
    path: '/v1/organizations/get_data_worker_usage',
    tags: ['organization'],
    summary: 'Get data worker usage for an organization',
    successDescription: 'Successful operation',
  })
  .input(OrganizationDataWorkerUsageRequestBodySchema)
  .output(OrganizationDataWorkerUsageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsListSummaries = os
  .route({
    method: 'POST',
    path: '/v1/organizations/list_summaries',
    tags: ['organization'],
    summary:
      'Retrieve a paginated list of organizations with an optional filter, containing a summary of various org data',
    successDescription: 'Successful operation',
  })
  .input(ListOrganizationSummariesRequestBodySchema)
  .output(ListOrganizationSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsGetOrganizationInfo = os
  .route({
    method: 'POST',
    path: '/v1/organizations/get_organization_info',
    tags: ['organization'],
    summary:
      "Retrieve an organization's basic organization info that is accessible for all organization members.",
    successDescription: 'Successful operation',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(OrganizationInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsList = os
  .route({
    method: 'POST',
    path: '/v1/groups/list',
    tags: ['group'],
    summary: 'List groups in an organization',
    successDescription: 'Successfully retrieved groups.',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(GroupReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsGet = os
  .route({
    method: 'POST',
    path: '/v1/groups/get',
    tags: ['group'],
    summary: 'Get a group',
    successDescription: 'Successfully retrieved group.',
  })
  .input(GroupIdRequestBodySchema)
  .output(GroupReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsCreate = os
  .route({
    method: 'POST',
    path: '/v1/groups/create',
    tags: ['group'],
    summary: 'Create a group',
    successDescription: 'Successfully created group.',
  })
  .input(GroupCreateSchema)
  .output(GroupReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/groups/update',
    tags: ['group'],
    summary: 'Update a group',
    description:
      'Replaces the mutable fields of the group. Send the whole object: an omitted description is treated as an explicit null and clears the stored description.',
    successDescription: 'Successfully updated group.',
  })
  .input(GroupUpdateSchema)
  .output(GroupReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsDelete = os
  .route({
    method: 'POST',
    path: '/v1/groups/delete',
    tags: ['group'],
    summary: 'Delete a group',
    successStatus: 204,
    successDescription: 'Successfully deleted group.',
  })
  .input(GroupIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsListMembers = os
  .route({
    method: 'POST',
    path: '/v1/groups/list_members',
    tags: ['group'],
    summary: 'List group members',
    successDescription: 'Successfully retrieved group members.',
  })
  .input(GroupIdRequestBodySchema)
  .output(GroupMemberReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsAddMember = os
  .route({
    method: 'POST',
    path: '/v1/groups/add_member',
    tags: ['group'],
    summary: 'Add a member to a group',
    successDescription: 'Successfully added group member.',
  })
  .input(GroupMemberRequestBodySchema)
  .output(GroupMemberReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupsRemoveMember = os
  .route({
    method: 'POST',
    path: '/v1/groups/remove_member',
    tags: ['group'],
    summary: 'Remove a member from a group',
    successStatus: 204,
    successDescription: 'Successfully removed group member.',
  })
  .input(GroupMemberRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupPermissionsList = os
  .route({
    method: 'POST',
    path: '/v1/group_permissions/list',
    tags: ['group_permission'],
    summary: 'List group permissions',
    successDescription: 'Successfully retrieved group permissions.',
  })
  .input(GroupIdRequestBodySchema)
  .output(GroupPermissionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupPermissionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/group_permissions/create',
    tags: ['group_permission'],
    summary: 'Create a group permission',
    successDescription: 'Successfully created group permission.',
  })
  .input(GroupPermissionCreateSchema)
  .output(GroupPermissionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GroupPermissionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/group_permissions/delete',
    tags: ['group_permission'],
    summary: 'Delete a group permission',
    successStatus: 204,
    successDescription: 'Successfully deleted group permission.',
  })
  .input(GroupPermissionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DomainVerificationsListPending = os
  .route({
    method: 'POST',
    path: '/v1/domain_verifications/list_pending',
    tags: ['domain_verifications', 'internal'],
    summary: 'Get all pending domain verifications',
    description: 'Internal endpoint to fetch all pending domain verifications for cron processing.',
    successDescription: 'List of pending domain verifications.',
  })
  .output(DomainVerificationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DomainVerificationsCheck = os
  .route({
    method: 'POST',
    path: '/v1/domain_verifications/check',
    tags: ['domain_verifications', 'internal'],
    summary: 'Check domain verification',
    description: 'Perform DNS lookup and update verification status.',
    successDescription: 'Domain verification check completed.',
  })
  .input(DomainVerificationIdRequestBodySchema)
  .output(DomainVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeploymentMetadata = os
  .route({
    method: 'POST',
    path: '/v1/deployment/metadata',
    tags: ['deployment_metadata'],
    summary: 'Provides the Airbyte deployment metadata.',
    successDescription: 'The Airbyte deployment metadata.',
  })
  .output(DeploymentMetadataReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationsList = os
  .route({
    method: 'POST',
    path: '/v1/applications/list',
    tags: ['applications'],
    summary: 'Returns all Applications for a User.',
    description: 'List Applications for a User.',
    successDescription: 'Successful operation',
  })
  .output(ApplicationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/applications/delete',
    tags: ['applications'],
    summary: 'Deletes an Application.',
    description: 'Deletes an Application.',
    successDescription: 'Successful operation',
  })
  .input(ApplicationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/applications/create',
    tags: ['applications'],
    summary: 'Creates a new Application.',
    description: 'Creates a new Application.',
    successDescription: 'Successful operation',
  })
  .input(ApplicationCreateSchema)
  .output(ApplicationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationsToken = os
  .route({
    method: 'POST',
    path: '/v1/applications/token',
    tags: ['applications'],
    summary: 'Grant an Access Token for an Application.',
    description:
      'Takes the client_id and client_secret for an application and returns an Access Token.',
    successDescription: 'Successful operation',
  })
  .input(ApplicationTokenRequestSchema)
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScopedConfigurationList = os
  .route({
    method: 'POST',
    path: '/v1/scoped_configuration/list',
    tags: ['scoped_configuration'],
    summary: 'Get all scoped configurations with a given key',
    successDescription: 'An array of scoped configurations',
  })
  .input(ScopedConfigurationListRequestBodySchema)
  .output(ScopedConfigurationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScopedConfigurationGetContext = os
  .route({
    method: 'POST',
    path: '/v1/scoped_configuration/get_context',
    tags: ['scoped_configuration'],
    summary: 'Get related configurations for a given scope',
    successDescription: 'An array of scoped configurations',
  })
  .input(ScopedConfigurationContextRequestBodySchema)
  .output(ScopedConfigurationContextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScopedConfigurationCreate = os
  .route({
    method: 'POST',
    path: '/v1/scoped_configuration/create',
    tags: ['scoped_configuration'],
    summary: 'Create a new scoped configuration',
    successDescription: 'Newly created scoped configuration',
  })
  .input(ScopedConfigurationCreateRequestBodySchema)
  .output(ScopedConfigurationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScopedConfigurationGet = os
  .route({
    method: 'POST',
    path: '/v1/scoped_configuration/get',
    tags: ['scoped_configuration'],
    summary: 'Get a scoped configuration by ID',
    successDescription: 'A Scoped configuration',
  })
  .input(ScopedConfigurationReadRequestBodySchema)
  .output(ScopedConfigurationReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScopedConfigurationUpdate = os
  .route({
    method: 'POST',
    path: '/v1/scoped_configuration/update',
    tags: ['scoped_configuration'],
    summary: 'Update a scoped configuration by ID',
    successDescription: 'Updated scoped configuration object',
  })
  .input(ScopedConfigurationUpdateRequestBodySchema)
  .output(ScopedConfigurationUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScopedConfigurationDelete = os
  .route({
    method: 'POST',
    path: '/v1/scoped_configuration/delete',
    tags: ['scoped_configuration'],
    summary: 'Delete a scoped configuration by ID',
    successDescription: 'Deleted scoped configuration object',
  })
  .input(ScopedConfigurationDeleteRequestBodySchema)
  .output(ScopedConfigurationDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutList = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/list',
    tags: ['connector_rollout'],
    summary:
      'Get all connector rollouts matching the provided actor definition ID & docker image version',
    successDescription: 'An array of connector rollouts',
  })
  .input(ConnectorRolloutListRequestBodySchema)
  .output(ConnectorRolloutListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutListByActorDefinitionId = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/list_by_actor_definition_id',
    tags: ['connector_rollout'],
    summary: 'Get all connector rollouts matching the provided actor definition ID',
    successDescription: 'An array of connector rollouts',
  })
  .input(ConnectorRolloutListByActorDefinitionIdRequestBodySchema)
  .output(ConnectorRolloutListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutListAll = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/list_all',
    tags: ['connector_rollout'],
    summary: 'Get all connector rollouts',
    successDescription: 'An array of connector rollouts',
  })
  .output(ConnectorRolloutListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutGet = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/get',
    tags: ['connector_rollout'],
    summary: 'Get a connector rollout by actor definition ID and version',
    successDescription: 'A connector rollout',
  })
  .input(ConnectorRolloutReadRequestBodySchema)
  .output(ConnectorRolloutReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutGetActorSyncInfo = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/get_actor_sync_info',
    tags: ['connector_rollout'],
    summary:
      'Get a list of actors pinned to a release candidate, and information about their syncs',
    successDescription:
      'A list of actors pinned to the release candidate, and information about their syncs',
  })
  .input(ConnectorRolloutGetActorSyncInfoRequestBodySchema)
  .output(ConnectorRolloutActorSyncInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutStart = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/start',
    tags: ['connector_rollout'],
    summary:
      'Start a connector rollout by ID. This will update the state of the rollout from INITIALIZED to WORKFLOW_STARTED, and add the Temporal run ID of the workflow to the rollout entry.',
    successDescription: 'Started connector rollout object',
  })
  .input(ConnectorRolloutStartRequestBodySchema)
  .output(ConnectorRolloutStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutRollout = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/rollout',
    tags: ['connector_rollout'],
    summary:
      'Roll out a release candidate. This will pin the actors to the release candidate version ID.',
    successDescription: 'Updated connector rollout object',
  })
  .input(ConnectorRolloutRequestBodySchema)
  .output(ConnectorRolloutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutUpdateState = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/update_state',
    tags: ['connector_rollout'],
    summary: 'Update rollout state',
    successDescription: 'Updated connector rollout object',
  })
  .input(ConnectorRolloutUpdateStateRequestBodySchema)
  .output(ConnectorRolloutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutFinalize = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/finalize',
    tags: ['connector_rollout'],
    summary:
      'Finalize a connector rollout by ID. This will unpin all actors that have been pinned to the release candidate version.',
    successDescription: 'Finalized connector rollout object',
  })
  .input(ConnectorRolloutFinalizeRequestBodySchema)
  .output(ConnectorRolloutFinalizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutManualStart = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/manual_start',
    tags: ['connector_rollout'],
    summary:
      'Manually start a connector rollout workflow. This will update the state of the rollout from INITIALIZED to WORKFLOW_STARTED, and add the Temporal run ID of the workflow to the rollout entry.',
    successDescription: 'Updated connector rollout object',
  })
  .input(ConnectorRolloutManualStartRequestBodySchema)
  .output(ConnectorRolloutStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutManualRollout = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/manual_rollout',
    tags: ['connector_rollout'],
    summary:
      'Manually roll out a release candidate. This will pin the actors to the release candidate version ID.',
    successDescription: 'Updated connector rollout object',
  })
  .input(ConnectorRolloutManualRolloutRequestBodySchema)
  .output(ConnectorRolloutManualRolloutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutManualFinalize = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/manual_finalize',
    tags: ['connector_rollout'],
    summary:
      'Manually finalize a connector rollout by ID. This will unpin all actors that have been pinned to the release candidate version.',
    successDescription: 'Finalized connector rollout object',
  })
  .input(ConnectorRolloutManualFinalizeRequestBodySchema)
  .output(ConnectorRolloutManualFinalizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorRolloutManualPause = os
  .route({
    method: 'POST',
    path: '/v1/connector_rollout/manual_pause',
    tags: ['connector_rollout'],
    summary: 'Update rollout state to paused',
    successDescription: 'Updated connector rollout object',
  })
  .input(ConnectorRolloutUpdateStateRequestBodySchema)
  .output(ConnectorRolloutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EntitlementsIsEntitled = os
  .route({
    method: 'POST',
    path: '/v1/entitlements/is_entitled',
    tags: ['entitlements'],
    summary: 'Determine whether the organization is entitled to the specified resource',
    successDescription: 'Whether the organization is entitled to the specified resource',
  })
  .input(OrganizationIsEntitledRequestBodySchema)
  .output(OrganizationIsEntitledResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EntitlementsGetEntitlements = os
  .route({
    method: 'POST',
    path: '/v1/entitlements/get_entitlements',
    tags: ['entitlements'],
    summary: 'Gets a list of entitlements for the organization',
    successDescription: 'A list of entitlements for the organization',
  })
  .input(GetEntitlementsByOrganizationIdRequestBodySchema)
  .output(GetEntitlementsByOrganizationIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EntitlementsListPlans = os
  .route({
    method: 'POST',
    path: '/v1/entitlements/list_plans',
    tags: ['entitlements'],
    summary: 'List of all available entitlement plans',
    successDescription: 'A list of all available entitlement plans',
  })
  .output(ListAllEntitlementPlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EntitlementsUpdatePlan = os
  .route({
    method: 'POST',
    path: '/v1/entitlements/update_plan',
    tags: ['entitlements'],
    summary: "Update an organization's entitlement plan",
    successDescription: 'Organization plan updated successfully',
  })
  .input(UpdateOrganizationEntitlementPlanRequestBodySchema)
  .output(UpdateOrganizationEntitlementPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/user_invitations/create',
    tags: ['user_invitation'],
    summary: 'Create a user invitation',
    successStatus: 201,
    successDescription: 'Successfully processed user invitation create request.',
  })
  .input(UserInvitationCreateRequestBodySchema)
  .output(UserInvitationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserInvitationsByCodeInviteCode = os
  .route({
    method: 'GET',
    path: '/v1/user_invitations/by_code/{inviteCode}',
    tags: ['user_invitation'],
    summary: 'Get a user invitation by its unique code (not primary key ID)',
    successDescription: 'Successfully retrieved user invitation.',
  })
  .input(v.object({ inviteCode: v.string() }))
  .output(UserInvitationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitationsListPending = os
  .route({
    method: 'POST',
    path: '/v1/user_invitations/list_pending',
    tags: ['user_invitation'],
    summary: 'List pending invitations',
    successDescription:
      'A list of pending user invitations, or an empty list if no invitations are found.',
  })
  .input(UserInvitationListRequestBodySchema)
  .output(v.array(UserInvitationAdminReadSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitationsAccept = os
  .route({
    method: 'POST',
    path: '/v1/user_invitations/accept',
    tags: ['user_invitation'],
    summary: 'Accept a user invitation',
    successStatus: 201,
    successDescription: 'Successfully accepted user invitation.',
  })
  .input(InviteCodeRequestBodySchema)
  .output(UserInvitationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitationsDecline = os
  .route({
    method: 'POST',
    path: '/v1/user_invitations/decline',
    tags: ['user_invitation'],
    summary: 'Decline a user invitation',
    successStatus: 201,
    successDescription: 'Successfully declined user invitation.',
  })
  .input(InviteCodeRequestBodySchema)
  .output(UserInvitationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitationsCancel = os
  .route({
    method: 'POST',
    path: '/v1/user_invitations/cancel',
    tags: ['user_invitation'],
    summary: 'Cancel a user invitation',
    successStatus: 201,
    successDescription: 'Successfully cancelled user invitation.',
  })
  .input(UserInvitationCancelRequestBodySchema)
  .output(UserInvitationAdminReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsList = os
  .route({
    method: 'POST',
    path: '/v1/tags/list',
    tags: ['tag'],
    summary: 'List tags in a workspace',
    successDescription: 'Successfully retrieved list of tags.',
  })
  .input(TagListRequestBodySchema)
  .output(v.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/tags/update',
    tags: ['tag'],
    summary: 'Update a tag',
    successDescription: 'Successfully updated tag.',
  })
  .input(TagUpdateRequestBodySchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsDelete = os
  .route({
    method: 'POST',
    path: '/v1/tags/delete',
    tags: ['tag'],
    summary: 'Delete a tag',
    successDescription: 'Successfully deleted tag.',
  })
  .input(TagDeleteRequestBodySchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsCreate = os
  .route({
    method: 'POST',
    path: '/v1/tags/create',
    tags: ['tag'],
    summary: 'Create a tag',
    successDescription: 'Successfully created tag.',
  })
  .input(TagCreateRequestBodySchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DiagnosticToolGenerateReport = os
  .route({
    method: 'POST',
    path: '/v1/diagnostic_tool/generate_report',
    tags: ['diagnostic_tool'],
    summary: 'Generate a diagnostic report',
    successDescription: 'Successfully generated diagnostic report',
  })
  .input(DiagnosticReportRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Signal = os
  .route({
    method: 'POST',
    path: '/v1/signal',
    tags: ['signal'],
    summary: 'Signal that an operation is terminal',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(SignalInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CatalogsDiff = os
  .route({
    method: 'POST',
    path: '/v1/catalogs/diff',
    tags: ['catalog'],
    summary: 'Compute the diff between two catalogs',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      current_catalog_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the current catalog'),
      ),
      new_catalog_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the new catalog'),
      ),
      connection_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
          ),
        ),
      ),
      persist_changes: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
        ),
      ),
    }),
  )
  .output(
    v.object({
      catalog_diff: CatalogDiffSchema,
      schema_change: SchemaChangeSchema,
      merged_catalog: v.optional(
        v.pipe(
          AirbyteCatalogSchema,
          v.description(
            "The new catalog merged with the connection's configuration. Only included when connection_id is provided in the request.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRunCheck = os
  .route({
    method: 'POST',
    path: '/v1/commands/run/check',
    tags: ['command', 'internal'],
    summary: 'Run a Check command for a Connector',
    description:
      'Expected input is an id and either an actor_id to run a check for an existing actor or an actor_definition_id, a workspace_id and a config to validate a config for a given actor definition.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
      workspace_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      actor_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      actor_definition_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      config: v.optional(v.object({})),
      job_id: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      attempt_number: v.optional(AttemptNumberSchema),
      priority: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    }),
  )
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRunDiscover = os
  .route({
    method: 'POST',
    path: '/v1/commands/run/discover',
    tags: ['command', 'internal'],
    summary: 'Run a Discover command for a Connector',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
      actor_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      jobId: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      attemptNumber: v.optional(v.pipe(AttemptNumberSchema, v.description('internal usage'))),
      priority: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    }),
  )
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRunConnect = os
  .route({
    method: 'POST',
    path: '/v1/commands/run/connect',
    tags: ['command'],
    summary: 'Run a Connect command for a host and port',
    description:
      "Tests whether a TCP connection can be opened from the workspace's data plane to the given host and port.\n",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
      workspace_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      host: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)),
      port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
    }),
  )
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRunReplicate = os
  .route({
    method: 'POST',
    path: '/v1/commands/run/replicate',
    tags: ['command', 'internal'],
    summary: 'Run a Replicate command for a Connection',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
      connection_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      job_id: v.pipe(v.string(), v.description('internal usage')),
      attempt_number: v.pipe(AttemptNumberSchema, v.description('internal usage')),
      applied_catalog_diff: v.optional(v.pipe(CatalogDiffSchema, v.description('internal usage'))),
      signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    }),
  )
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsRunSpec = os
  .route({
    method: 'POST',
    path: '/v1/commands/run/spec',
    tags: ['command', 'internal'],
    summary: 'Run a Spec command for a Connector',
    description:
      'Expected input is an id and either a docker_image and docker_image_tag to run spec for a custom connector or an actor_definition_id and docker_image_tag to run spec for a registered actor definition.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
      workspace_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      docker_image: v.optional(
        v.pipe(v.string(), v.description('the docker image (without tag) for a custom connector')),
      ),
      docker_image_tag: v.pipe(v.string(), v.description('the docker image tag')),
      actor_definition_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('the actor definition id for a registered connector'),
        ),
      ),
      signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    }),
  )
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsOutputCheck = os
  .route({
    method: 'POST',
    path: '/v1/commands/output/check',
    tags: ['command'],
    summary: 'Get the status of a check command',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) }))
  .output(
    v.object({
      id: v.string(),
      status: v.optional(v.picklist(['succeeded', 'failed'])),
      connectorConfigurationUpdated: v.optional(v.boolean()),
      message: v.optional(v.string()),
      failureReason: v.optional(FailureReasonSchema),
      logs: v.optional(JobLogsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsOutputConnect = os
  .route({
    method: 'POST',
    path: '/v1/commands/output/connect',
    tags: ['command'],
    summary: 'Get the result of a connect command',
    description: 'Responds with a conflict problem while the command is still running.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      id: v.string(),
      reachable: v.boolean(),
      error_code: v.picklist(['none', 'dns_failed', 'connection_refused', 'timeout', 'unknown']),
      message: v.string(),
      resolved_addresses: v.array(v.string()),
      connect_latency_ms: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      failure_reason: v.optional(
        v.pipe(
          FailureReasonSchema,
          v.description(
            'Only set when the command failed for platform reasons rather than producing a probe result.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsOutputDiscover = os
  .route({
    method: 'POST',
    path: '/v1/commands/output/discover',
    tags: ['command'],
    summary: 'Get the status of a discover command',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) }))
  .output(
    v.object({
      id: v.string(),
      status: v.optional(v.picklist(['succeeded', 'failed'])),
      catalog: v.optional(AirbyteCatalogSchema),
      catalogId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      destinationCatalog: v.optional(DestinationCatalogSchema),
      catalogDiff: v.optional(CatalogDiffSchema),
      failureReason: v.optional(FailureReasonSchema),
      logs: v.optional(JobLogsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsOutputReplicate = os
  .route({
    method: 'POST',
    path: '/v1/commands/output/replicate',
    tags: ['command'],
    summary: 'Get the status of a replicate command',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      id: v.string(),
      attempt_summary: v.optional(v.object({})),
      failures: v.optional(v.array(FailureReasonSchema)),
      catalog: v.optional(AirbyteCatalogSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsOutputSpec = os
  .route({
    method: 'POST',
    path: '/v1/commands/output/spec',
    tags: ['command'],
    summary: 'Get the output of a spec command',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) }))
  .output(
    v.object({
      id: v.string(),
      status: v.optional(v.picklist(['succeeded', 'failed'])),
      spec: v.optional(v.object({})),
      failureReason: v.optional(FailureReasonSchema),
      logs: v.optional(JobLogsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsStatus = os
  .route({
    method: 'POST',
    path: '/v1/commands/status',
    tags: ['command'],
    summary: 'Get the status of command',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      id: v.string(),
      status: v.optional(v.picklist(['pending', 'running', 'completed', 'cancelled'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsGet = os
  .route({
    method: 'POST',
    path: '/v1/commands/get',
    tags: ['command', 'internal'],
    summary: 'Get the a command record',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      id: v.string(),
      workload_id: v.string(),
      command_type: v.string(),
      command_input: v.string(),
      workspace_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CommandsCancel = os
  .route({
    method: 'POST',
    path: '/v1/commands/cancel',
    tags: ['command'],
    summary: 'Get the status of command',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkloadOutputWrite = os
  .route({
    method: 'POST',
    path: '/v1/workload_output/write',
    tags: ['workload_output'],
    summary: 'Write the output of a workload',
    successStatus: 204,
    successDescription: 'Successfully wrote output',
  })
  .input(v.object({ workloadId: v.string(), output: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplaneGroupCreate = os
  .route({
    method: 'POST',
    path: '/v1/dataplane_group/create',
    tags: ['dataplane_group'],
    summary: 'Create a dataplane group',
    successDescription: 'Successfully created dataplane group',
  })
  .input(DataplaneGroupCreateRequestBodySchema)
  .output(DataplaneGroupReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplaneGroupUpdate = os
  .route({
    method: 'POST',
    path: '/v1/dataplane_group/update',
    tags: ['dataplane_group'],
    summary: 'Update a dataplane group',
    successDescription: 'Successfully updated dataplane group',
  })
  .input(DataplaneGroupUpdateRequestBodySchema)
  .output(DataplaneGroupReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplaneGroupDelete = os
  .route({
    method: 'POST',
    path: '/v1/dataplane_group/delete',
    tags: ['dataplane_group'],
    summary: 'Delete a dataplane group',
    successDescription: 'Successfully deleted dataplane group',
  })
  .input(DataplaneGroupDeleteRequestBodySchema)
  .output(DataplaneGroupReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplaneGroupList = os
  .route({
    method: 'POST',
    path: '/v1/dataplane_group/list',
    tags: ['dataplane_group'],
    summary: 'List dataplane groups for the organization',
    successDescription: 'List of dataplane groups for the organization',
  })
  .input(DataplaneGroupListRequestBodySchema)
  .output(DataplaneGroupListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataWorkerAllocationList = os
  .route({
    method: 'POST',
    path: '/v1/data_worker_allocation/list',
    tags: ['data_worker_allocation'],
    summary: 'List the Data Worker capacity an organization holds in each region',
    successDescription: "The organization's capacity per region, and the total across them",
  })
  .input(DataWorkerAllocationListRequestBodySchema)
  .output(DataWorkerAllocationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataWorkerAllocationGet = os
  .route({
    method: 'POST',
    path: '/v1/data_worker_allocation/get',
    tags: ['data_worker_allocation'],
    summary: 'Get the Data Worker capacity an organization holds in one region',
    successDescription: "The organization's capacity in the requested region",
  })
  .input(DataWorkerAllocationGetRequestBodySchema)
  .output(DataWorkerAllocationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataWorkerAllocationReallocate = os
  .route({
    method: 'POST',
    path: '/v1/data_worker_allocation/reallocate',
    tags: ['data_worker_allocation'],
    summary: "Reallocate Data Worker capacity from one of an organization's regions to another",
    successDescription: "The organization's capacity per region after the move",
  })
  .input(DataWorkerReallocateRequestBodySchema)
  .output(DataWorkerAllocationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataWorkerAllocationAddCapacity = os
  .route({
    method: 'POST',
    path: '/v1/data_worker_allocation/add_capacity',
    tags: ['data_worker_allocation'],
    summary:
      'Grant an organization additional Data Worker capacity in a region, or the default region if none is given',
    successDescription: "The organization's capacity per region after the grant",
  })
  .input(DataWorkerAddCapacityRequestBodySchema)
  .output(DataWorkerAllocationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataWorkerAllocationRemoveCapacity = os
  .route({
    method: 'POST',
    path: '/v1/data_worker_allocation/remove_capacity',
    tags: ['data_worker_allocation'],
    summary: "Take Data Worker capacity away from one of an organization's regions",
    successDescription: "The organization's capacity per region after the removal",
  })
  .input(DataWorkerRemoveCapacityRequestBodySchema)
  .output(DataWorkerAllocationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesCreate = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/create',
    tags: ['dataplane'],
    summary: 'Create a dataplane',
    successDescription: 'Successfully created dataplane',
  })
  .input(DataplaneCreateRequestBodySchema)
  .output(DataplaneCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesUpdate = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/update',
    tags: ['dataplane'],
    summary: 'Update a dataplane',
    successDescription: 'Successfully updated dataplane',
  })
  .input(DataplaneUpdateRequestBodySchema)
  .output(DataplaneReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesDelete = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/delete',
    tags: ['dataplane'],
    summary: 'Delete a dataplane',
    successDescription: 'Successfully deleted dataplane',
  })
  .input(DataplaneDeleteRequestBodySchema)
  .output(DataplaneReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesList = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/list',
    tags: ['dataplane'],
    summary: 'List dataplanes for the dataplane group',
    successDescription: 'List of dataplanes for the dataplane group',
  })
  .input(DataplaneListRequestBodySchema)
  .output(DataplaneListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesToken = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/token',
    tags: ['dataplane'],
    summary: 'Get a token for dataplane requests',
    successDescription: 'Successfully retrieved dataplane token',
  })
  .input(DataplaneTokenRequestBodySchema)
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesHeartbeat = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/heartbeat',
    tags: ['dataplane'],
    summary: 'For a dataplane to signal it is still alive',
    successDescription: 'Successfully retrieved dataplane heartbeat information',
  })
  .input(DataplaneHeartbeatRequestBodySchema)
  .output(DataplaneHeartbeatResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesSecretStoragesList = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/secret_storages/list',
    tags: ['dataplane'],
    summary: 'For a dataplane to get the secret storages its workloads use',
    successDescription:
      "The distinct secret storages used by the workspaces in the dataplane's region",
  })
  .input(DataplaneSecretStoragesRequestBodySchema)
  .output(DataplaneSecretStoragesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesHealth = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/health',
    tags: ['dataplanes'],
    summary: 'Get health status for dataplanes',
    successDescription: 'Successfully retrieved dataplane health statuses',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(DataplaneHealthListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataplanesInitialize = os
  .route({
    method: 'POST',
    path: '/v1/dataplanes/initialize',
    tags: ['dataplane'],
    summary:
      'Returns information needed for dataplane startup and initialization (groups, queues, AuthN identify, etc.)',
    successDescription: 'Successfully retrieved dataplane initialization information',
  })
  .input(DataplaneInitRequestBodySchema)
  .output(DataplaneInitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SsoConfigGet = os
  .route({
    method: 'POST',
    path: '/v1/sso_config/get',
    tags: ['sso_config'],
    summary: 'Retrieve the sso config for an organization',
    successDescription: 'SSO config retrieved successfully',
  })
  .input(GetSSOConfigRequestBodySchema)
  .output(SSOConfigReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SsoConfigCreate = os
  .route({
    method: 'POST',
    path: '/v1/sso_config/create',
    tags: ['sso_config'],
    summary: 'Onboard a cloud customer to SSO',
    successStatus: 204,
    successDescription: 'Org successfully onboarded to sso',
  })
  .input(CreateSSOConfigRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SsoConfigDelete = os
  .route({
    method: 'POST',
    path: '/v1/sso_config/delete',
    tags: ['sso_config'],
    summary: 'Remove an SSO config',
    successStatus: 204,
    successDescription: 'SSO config successfully deleted',
  })
  .input(DeleteSSOConfigRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SsoConfigUpdateCredentials = os
  .route({
    method: 'POST',
    path: '/v1/sso_config/update_credentials',
    tags: ['sso_config'],
    summary: 'Update a client id and client secret for an SSO IDP',
    successStatus: 204,
    successDescription: 'SSO credentials successfully updates',
  })
  .input(UpdateSSOCredentialsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SsoConfigActivate = os
  .route({
    method: 'POST',
    path: '/v1/sso_config/activate',
    tags: ['sso_config'],
    summary: 'Activate a draft SSO config',
    successStatus: 204,
    successDescription: 'SSO config successfully activated',
  })
  .input(ActivateSSOConfigRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SsoConfigValidateToken = os
  .route({
    method: 'POST',
    path: '/v1/sso_config/validate_token',
    tags: ['sso_config'],
    summary: "Validate an access token against an organization's SSO realm",
    successStatus: 204,
    successDescription: 'Token is valid',
  })
  .input(ValidateSSOTokenRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScimConfigGet = os
  .route({
    method: 'POST',
    path: '/v1/scim_config/get',
    tags: ['scim_config'],
    summary: 'Retrieve the SCIM configuration for an organization',
    successDescription: 'SCIM configuration retrieved successfully',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(ScimConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScimConfigEnable = os
  .route({
    method: 'POST',
    path: '/v1/scim_config/enable',
    tags: ['scim_config'],
    summary: 'Enable SCIM for an organization',
    description:
      'The bearer token is returned only for the initial enable. Clients must not automatically retry this operation.',
    successDescription: 'SCIM enabled or already enabled with the requested provider',
  })
  .input(EnableScimRequestBodySchema)
  .output(ScimConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScimConfigRotateToken = os
  .route({
    method: 'POST',
    path: '/v1/scim_config/rotate_token',
    tags: ['scim_config'],
    summary: 'Rotate the SCIM bearer token for an organization',
    description:
      'The previous token is invalidated and the replacement token is returned only once. Clients must not automatically retry this operation.',
    successDescription: 'SCIM bearer token rotated successfully',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(ScimConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScimConfigDisable = os
  .route({
    method: 'POST',
    path: '/v1/scim_config/disable',
    tags: ['scim_config'],
    summary: 'Disable SCIM for an organization',
    successStatus: 204,
    successDescription: 'SCIM disabled or already absent or disabled',
  })
  .input(OrganizationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuditLogsList = os
  .route({
    method: 'POST',
    path: '/v1/audit_logs/list',
    tags: ['audit_logs'],
    summary: 'List audit log entries for an organization',
    description:
      "Returns audit log entries for the caller's organization, newest first. Requires the organization admin role and the feature-audit-logging entitlement. The organizationId in the request body must match the organization resolved from the authenticated request context; only that organization's entries are ever returned.",
    successDescription: 'Audit log entries retrieved successfully',
  })
  .input(AuditLogListRequestBodySchema)
  .output(AuditLogReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServiceAccountsToken = os
  .route({
    method: 'POST',
    path: '/v1/service_accounts/token',
    tags: ['service_accounts'],
    summary: 'Get an access token for a service account.',
    successDescription: 'Successfully retrieved access token',
  })
  .input(ServiceAccountTokenRequestBodySchema)
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DomainVerificationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/domain_verifications/create',
    tags: ['domain_verifications'],
    summary: 'Create a new domain verification request for given org',
    successDescription: 'Successfully created domain verification',
  })
  .input(DomainVerificationCreateRequestBodySchema)
  .output(DomainVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DomainVerificationsList = os
  .route({
    method: 'POST',
    path: '/v1/domain_verifications/list',
    tags: ['domain_verifications'],
    summary: 'List all domain verifications for an organization',
    successDescription: 'Successfully retrieved domain verifications for given org',
  })
  .input(OrganizationIdRequestBodySchema)
  .output(DomainVerificationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DomainVerificationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/domain_verifications/delete',
    tags: ['domain_verifications'],
    summary: 'Delete a domain verification',
    successStatus: 204,
    successDescription: 'Domain verification successfully deleted',
  })
  .input(DomainVerificationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DomainVerificationsReset = os
  .route({
    method: 'POST',
    path: '/v1/domain_verifications/reset',
    tags: ['domain_verifications'],
    summary: 'Reset a failed or expired domain verification',
    successDescription: 'Domain verification reset successfully',
  })
  .input(DomainVerificationIdRequestBodySchema)
  .output(DomainVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AirbyteReleasesCreate = os
  .route({
    method: 'POST',
    path: '/v1/airbyte_releases/create',
    tags: ['airbyte_releases', 'cloud-only'],
    summary: 'Create a published Airbyte release',
    description:
      'Instance admin endpoint called after both Helm charts publish. Only Airbyte Cloud stores releases; other editions return 501. Each version is created once and never changes. Creating the same version and source commit again is safe to retry and returns the stored release with its original publication time; a different source commit for a stored version is a conflict.',
    successDescription: 'The stored release.',
  })
  .input(AirbyteReleaseCreateRequestBodySchema)
  .output(AirbyteReleaseReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrivateLinkCreate = os
  .route({
    method: 'POST',
    path: '/v1/private_link/create',
    tags: ['private_link', 'cloud-only'],
    summary: 'Create a private link for a workspace',
    successDescription: 'Successful operation',
  })
  .input(PrivateLinkCreateRequestBodySchema)
  .output(PrivateLinkReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrivateLinkList = os
  .route({
    method: 'POST',
    path: '/v1/private_link/list',
    tags: ['private_link', 'cloud-only'],
    summary: 'List private links for a workspace',
    successDescription: 'Successful operation',
  })
  .input(PrivateLinkListRequestBodySchema)
  .output(PrivateLinkReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrivateLinkDelete = os
  .route({
    method: 'POST',
    path: '/v1/private_link/delete',
    tags: ['private_link', 'cloud-only'],
    summary: 'Delete a private link',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(PrivateLinkIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrivateLinkGet = os
  .route({
    method: 'POST',
    path: '/v1/private_link/get',
    tags: ['private_link', 'cloud-only', 'internal'],
    summary: 'Get a private link by id (internal — admin only)',
    successDescription: 'Successful operation',
  })
  .input(PrivateLinkInternalIdRequestBodySchema)
  .output(PrivateLinkReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrivateLinkUpdate = os
  .route({
    method: 'POST',
    path: '/v1/private_link/update',
    tags: ['private_link', 'cloud-only', 'internal'],
    summary: 'Partially update a private link (internal — admin only)',
    successDescription: 'Successful operation',
  })
  .input(PrivateLinkUpdateRequestBodySchema)
  .output(PrivateLinkReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PrivateLinkListByStatus = os
  .route({
    method: 'POST',
    path: '/v1/private_link/list_by_status',
    tags: ['private_link', 'cloud-only', 'internal'],
    summary: 'List private links by status (internal — admin only)',
    successDescription: 'Successful operation',
  })
  .input(PrivateLinkListByStatusRequestBodySchema)
  .output(PrivateLinkReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdToolCallsUsage = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/tool_calls/usage',
    tags: ['fusion_usage', 'cloud-only'],
    summary: 'Get organization Fusion tool-call usage',
    description:
      'Read UTC calendar day and month enforcement counters. Requires organization membership or access to a workspace in the organization.',
    successDescription: 'Current usage and resolved allowances',
  })
  .input(
    v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FusionUsageReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
