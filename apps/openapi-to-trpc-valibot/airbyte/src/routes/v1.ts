import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  postV1SourcesSourceIdSearch: t.procedure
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        max_context_chars: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768))),
        ),
        min_similarity: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))),
          0.25,
        ),
        max_similarity_diff: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))),
          0.15,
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDestinationIdSearch: t.procedure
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        max_context_chars: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768))),
        ),
        min_similarity: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))),
          0.25,
        ),
        max_similarity_diff: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))),
          0.15,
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceIdSearchStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DestinationsDestinationIdSearchStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceIdEnablement: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SourcesSourceIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSourceIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SourcesSourceIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DestinationsDestinationIdEnablement: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DestinationsDestinationIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDestinationIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DestinationsDestinationIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectionsConnectionIdEnablement: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectionsConnectionIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsConnectionIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsConnectionIdEnablement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsResolveEnablementForSync: t.procedure
    .input(FusionEnablementResolveRequestSchema)
    .output(FusionEnablementResolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsConnectionIdBackfill: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesCreate: t.procedure
    .input(WorkspaceCreateSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesCreateIfNotExist: t.procedure
    .input(WorkspaceCreateWithIdSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesDelete: t.procedure.input(WorkspaceIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1WorkspacesListPaginated: t.procedure
    .input(ListResourcesForWorkspacesRequestBodySchema)
    .output(WorkspaceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesListByOrganizationId: t.procedure
    .input(ListWorkspacesInOrganizationRequestBodySchema)
    .output(WorkspaceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesListByUserId: t.procedure
    .input(ListWorkspacesByUserRequestBodySchema)
    .output(WorkspaceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetAvailableDbtJobs: t.procedure
    .input(WorkspaceGetDbtJobsRequestSchema)
    .output(WorkspaceGetDbtJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGet: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetBySlug: t.procedure
    .input(SlugRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetByConnectionId: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetByConnectionIdWithTombstone: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetOrganizationInfo: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(OrganizationInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdate: t.procedure
    .input(WorkspaceUpdateSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdateName: t.procedure
    .input(WorkspaceUpdateNameSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdateOrganization: t.procedure
    .input(WorkspaceUpdateOrganizationSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetUsage: t.procedure
    .input(WorkspaceUsageRequestBodySchema)
    .output(WorkspaceUsageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetDataWorkerAvailability: t.procedure
    .input(WorkspaceDataWorkerAvailabilityRequestBodySchema)
    .output(WorkspaceDataWorkerAvailabilityReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesTagFeedbackStatusAsDone: t.procedure
    .input(WorkspaceGiveFeedbackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsTry: t.procedure
    .input(NotificationSchema)
    .output(NotificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsTryWebhook: t.procedure
    .input(NotificationWebhookConfigValidationRequestBodySchema)
    .output(NotificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsUpdate: t.procedure
    .input(SourceDefinitionUpdateSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsList: t.procedure.output(SourceDefinitionReadListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourceDefinitionsListLatest: t.procedure
    .output(SourceDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGet: t.procedure
    .input(SourceDefinitionIdRequestBodySchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsDelete: t.procedure
    .input(SourceDefinitionIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListPrivate: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(PrivateSourceDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListForWorkspace: t.procedure
    .input(WorkspaceIdActorDefinitionRequestBodySchema)
    .output(SourceDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListEnterpriseSourceStubs: t.procedure
    .output(EnterpriseConnectorStubsReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListEnterpriseStubsForWorkspace: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(EnterpriseConnectorStubsReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsCreateCustom: t.procedure
    .input(CustomSourceDefinitionCreateSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGetForWorkspace: t.procedure
    .input(SourceDefinitionIdWithWorkspaceIdSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGetForScope: t.procedure
    .input(ActorDefinitionIdWithScopeSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGrantDefinition: t.procedure
    .input(ActorDefinitionIdWithScopeSchema)
    .output(PrivateSourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsRevokeDefinition: t.procedure
    .input(ActorDefinitionIdWithScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsGetForSource: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(ActorDefinitionVersionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionSpecificationsGet: t.procedure
    .input(SourceDefinitionIdWithWorkspaceIdSchema)
    .output(SourceDefinitionSpecificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionSpecificationsGetForSource: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(SourceDefinitionSpecificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsResolve: t.procedure
    .input(ResolveActorDefinitionVersionRequestBodySchema)
    .output(ResolveActorDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsGetDefault: t.procedure
    .input(GetActorDefinitionVersionDefaultRequestBodySchema)
    .output(ActorDefinitionVersionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsCreate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsUpdate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsFinish: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionsResult: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeclarativeSourceDefinitionsCreateManifest: t.procedure
    .input(DeclarativeSourceDefinitionCreateManifestRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeclarativeSourceDefinitionsUpdateActiveManifest: t.procedure
    .input(UpdateActiveManifestRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeclarativeSourceDefinitionsListManifests: t.procedure
    .input(ListDeclarativeManifestsRequestBodySchema)
    .output(DeclarativeManifestsReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsCreate: t.procedure
    .input(ConnectorBuilderProjectWithWorkspaceIdSchema)
    .output(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsPublish: t.procedure
    .input(ConnectorBuilderPublishRequestBodySchema)
    .output(SourceDefinitionIdBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetBaseImage: t.procedure
    .input(DeclarativeManifestRequestBodySchema)
    .output(DeclarativeManifestBaseImageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsUpdate: t.procedure
    .input(ExistingConnectorBuilderProjectWithWorkspaceIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsDelete: t.procedure
    .input(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsList: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(ConnectorBuilderProjectReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetWithManifest: t.procedure
    .input(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
    .output(ConnectorBuilderProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetForDefinitionId: t.procedure
    .input(BuilderProjectForDefinitionRequestBodySchema)
    .output(BuilderProjectForDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsUpdateTestingValues: t.procedure
    .input(ConnectorBuilderProjectTestingValuesUpdateSchema)
    .output(ConnectorBuilderProjectTestingValuesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsReadStream: t.procedure
    .input(ConnectorBuilderProjectStreamReadRequestBodySchema)
    .output(ConnectorBuilderProjectStreamReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsFullResolve: t.procedure
    .input(ConnectorBuilderProjectFullResolveRequestBodySchema)
    .output(ConnectorBuilderResolvedManifestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsResolve: t.procedure
    .input(ConnectorBuilderProjectResolveRequestBodySchema)
    .output(ConnectorBuilderResolvedManifestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsCapabilities: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(ConnectorBuilderCapabilitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsFork: t.procedure
    .input(ConnectorBuilderProjectForkRequestBodySchema)
    .output(ConnectorBuilderProjectIdWithWorkspaceIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsContributeCheck: t.procedure
    .input(CheckContributionRequestBodySchema)
    .output(CheckContributionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsContributeGenerate: t.procedure
    .input(GenerateContributionRequestBodySchema)
    .output(GenerateContributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderAssistProcess: t.procedure
    .input(AssistV1ProcessRequestBodySchema)
    .output(AssistV1ProcessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderAssistWarm: t.procedure
    .input(AssistV1ProcessRequestBodySchema)
    .output(AssistV1ProcessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorDocumentationGet: t.procedure
    .input(ConnectorDocumentationRequestBodySchema)
    .output(ConnectorDocumentationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCreate: t.procedure
    .input(SourceCreateSchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesUpdate: t.procedure
    .input(SourceUpdateSchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesPartialUpdate: t.procedure
    .input(PartialSourceUpdateSchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesUpgradeVersion: t.procedure.input(SourceIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourcesList: t.procedure
    .input(ActorListCursorPaginatedRequestBodySchema)
    .output(SourceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesListPaginated: t.procedure
    .input(ListResourcesForWorkspacesRequestBodySchema)
    .output(SourceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesGet: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesGetWithMetadata: t.procedure
    .input(SourceIdWithSecretCoordinatesRequestBodySchema)
    .output(SourceReadWithMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesMostRecentSourceActorCatalog: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(ActorCatalogWithUpdatedAtSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSearch: t.procedure
    .input(SourceSearchSchema)
    .output(SourceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDelete: t.procedure.input(SourceIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WorkspacesWorkspaceIdSkillsDocs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDestinationIdExecute: t.procedure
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
        skip_truncation: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Disable truncation of long text fields in query results.'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSourceIdExecute: t.procedure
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
        skip_truncation: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Disable truncation of long text fields in list and api_search responses.'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnection: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnectionForUpdate: t.procedure
    .input(SourceUpdateSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDiscoverSchema: t.procedure
    .input(SourceDiscoverSchemaRequestBodySchema)
    .output(SourceDiscoverSchemaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesApplySchemaChanges: t.procedure
    .input(SourceAutoPropagateChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesWriteDiscoverCatalogResult: t.procedure
    .input(SourceDiscoverSchemaWriteRequestBodySchema)
    .output(DiscoverCatalogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsWriteDiscoverCatalogResult: t.procedure
    .input(DestinationDiscoverSchemaWriteRequestBodySchema)
    .output(DiscoverCatalogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsUpdate: t.procedure
    .input(DestinationDefinitionUpdateSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsList: t.procedure
    .output(DestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListLatest: t.procedure
    .output(DestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGet: t.procedure
    .input(DestinationDefinitionIdRequestBodySchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsDelete: t.procedure
    .input(DestinationDefinitionIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListPrivate: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(PrivateDestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListForWorkspace: t.procedure
    .input(WorkspaceIdActorDefinitionRequestBodySchema)
    .output(DestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListEnterpriseStubsForWorkspace: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(EnterpriseConnectorStubsReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsCreateCustom: t.procedure
    .input(CustomDestinationDefinitionCreateSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGetForWorkspace: t.procedure
    .input(DestinationDefinitionIdWithWorkspaceIdSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGetForScope: t.procedure
    .input(ActorDefinitionIdWithScopeSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGrantDefinition: t.procedure
    .input(ActorDefinitionIdWithScopeSchema)
    .output(PrivateDestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsRevokeDefinition: t.procedure
    .input(ActorDefinitionIdWithScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActorDefinitionVersionsGetForDestination: t.procedure
    .input(DestinationIdRequestBodySchema)
    .output(ActorDefinitionVersionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionSpecificationsGet: t.procedure
    .input(DestinationDefinitionIdWithWorkspaceIdSchema)
    .output(DestinationDefinitionSpecificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionSpecificationsGetForDestination: t.procedure
    .input(DestinationIdRequestBodySchema)
    .output(DestinationDefinitionSpecificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCreate: t.procedure
    .input(DestinationCreateSchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsUpdate: t.procedure
    .input(DestinationUpdateSchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsPartialUpdate: t.procedure
    .input(PartialDestinationUpdateSchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsUpgradeVersion: t.procedure
    .input(DestinationIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsList: t.procedure
    .input(ActorListCursorPaginatedRequestBodySchema)
    .output(DestinationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsListPaginated: t.procedure
    .input(ListResourcesForWorkspacesRequestBodySchema)
    .output(DestinationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsGet: t.procedure
    .input(DestinationIdRequestBodySchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDiscoverSchema: t.procedure
    .input(DestinationDiscoverSchemaRequestBodySchema)
    .output(DestinationDiscoverReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsGetCatalogForConnection: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(DestinationDiscoverReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsSearch: t.procedure
    .input(DestinationSearchSchema)
    .output(DestinationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnection: t.procedure
    .input(DestinationIdRequestBodySchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnectionForUpdate: t.procedure
    .input(DestinationUpdateSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDelete: t.procedure.input(DestinationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConnectionsCreate: t.procedure
    .input(ConnectionCreateSchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsUpdate: t.procedure
    .input(ConnectionUpdateSchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsUpdateWithReason: t.procedure
    .input(ConnectionUpdateWithReasonSchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsList: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListPaginated: t.procedure
    .input(ListConnectionsForWorkspacesRequestBodySchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListAll: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsStatus: t.procedure
    .input(ConnectionStatusesRequestBodySchema)
    .output(ConnectionStatusesReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSyncProgress: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionSyncProgressReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsHistoryUptime: t.procedure
    .input(ConnectionUptimeHistoryRequestBodySchema)
    .output(ConnectionUptimeHistoryReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsHistoryData: t.procedure
    .input(ConnectionDataHistoryRequestBodySchema)
    .output(ConnectionUptimeHistoryReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsStreamHistory: t.procedure
    .input(ConnectionStreamHistoryRequestBodySchema)
    .output(ConnectionStreamHistoryReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsGet: t.procedure
    .input(ConnectionEventIdRequestBodySchema)
    .output(ConnectionEventWithDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsList: t.procedure
    .input(ConnectionEventsRequestBodySchema)
    .output(ConnectionEventListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsListMinimal: t.procedure
    .input(ConnectionEventsListMinimalRequestBodySchema)
    .output(ConnectionEventListMinimalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsBackfill: t.procedure
    .input(ConnectionEventsBackfillRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsEventsListForJob: t.procedure
    .input(JobIdRequestBodySchema)
    .output(ConnectionEventListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsLastJobPerStream: t.procedure
    .input(ConnectionLastJobPerStreamRequestBodySchema)
    .output(ConnectionLastJobPerStreamReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGet: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGetForJob: t.procedure
    .input(ConnectionAndJobIdRequestBodySchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListByActorDefinition: t.procedure
    .input(ActorDefinitionRequestBodySchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsApplySchemaChanges: t.procedure
    .input(ConnectionAutoPropagateSchemaChangeSchema)
    .output(ConnectionAutoPropagateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsPostprocessDiscoveredCatalog: t.procedure
    .input(PostprocessDiscoveredCatalogRequestBodySchema)
    .output(PostprocessDiscoveredCatalogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGetContext: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionContextReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateGet: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateCreateOrUpdate: t.procedure
    .input(ConnectionStateCreateOrUpdateSchema)
    .output(ConnectionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateCreateOrUpdateSafe: t.procedure
    .input(ConnectionStateCreateOrUpdateSchema)
    .output(ConnectionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSearch: t.procedure
    .input(ConnectionSearchSchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsDelete: t.procedure.input(ConnectionIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConnectionsSync: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsReset: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsClear: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsAutoDisable: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsClearStream: t.procedure
    .input(ConnectionStreamRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsResetStream: t.procedure
    .input(ConnectionStreamRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsRefresh: t.procedure
    .input(ConnectionStreamRefreshRequestBodySchema)
    .output(JobReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsCheck: t.procedure
    .input(OperatorConfigurationSchema)
    .output(CheckOperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsCreate: t.procedure
    .input(OperationCreateSchema)
    .output(OperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsUpdate: t.procedure
    .input(OperationUpdateSchema)
    .output(OperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsList: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(OperationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsGet: t.procedure
    .input(OperationIdRequestBodySchema)
    .output(OperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsDelete: t.procedure.input(OperationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SchedulerSourcesCheckConnection: t.procedure
    .input(SourceCoreConfigSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesDiscoverSchema: t.procedure
    .input(SourceCoreConfigSchema)
    .output(SourceDiscoverSchemaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerDestinationsCheckConnection: t.procedure
    .input(DestinationCoreConfigSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsOauthParamsCreate: t.procedure
    .input(SetInstancewideSourceOauthParamsRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetConsentUrl: t.procedure
    .input(SourceOauthConsentRequestSchema)
    .output(OAuthConsentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetEmbeddedConsentUrl: t.procedure
    .input(EmbeddedSourceOauthConsentRequestSchema)
    .output(OAuthConsentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsGetOauthConsentUrl: t.procedure
    .input(BuilderProjectOauthConsentRequestSchema)
    .output(OAuthConsentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsCompleteOauth: t.procedure
    .input(CompleteSourceOauthRequestSchema)
    .output(CompleteOAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorBuilderProjectsCompleteOauth: t.procedure
    .input(CompleteConnectorBuilderProjectOauthRequestSchema)
    .output(CompleteOAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsRevoke: t.procedure.input(RevokeSourceOauthTokensRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourceOauthsGetScopes: t.procedure
    .input(SourceOAuthScopesRequestSchema)
    .output(SourceOAuthScopesReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsGetConsentUrl: t.procedure
    .input(DestinationOauthConsentRequestSchema)
    .output(OAuthConsentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsCompleteOauth: t.procedure
    .input(CompleteDestinationOAuthRequestSchema)
    .output(CompleteOAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsOauthParamsCreate: t.procedure
    .input(SetInstancewideDestinationOauthParamsRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendCheckUpdates: t.procedure
    .output(WebBackendCheckUpdatesReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendMappersValidate: t.procedure
    .input(WebBackendValidateMappersRequestBodySchema)
    .output(WebBackendValidateMappersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsList: t.procedure
    .input(WebBackendConnectionListRequestBodySchema)
    .output(WebBackendConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsStatusCounts: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(WebBackendConnectionStatusCountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsGet: t.procedure
    .input(WebBackendConnectionRequestBodySchema)
    .output(WebBackendConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsCreate: t.procedure
    .input(WebBackendConnectionCreateSchema)
    .output(WebBackendConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsUpdate: t.procedure
    .input(WebBackendConnectionUpdateSchema)
    .output(WebBackendConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendDescribeCronExpression: t.procedure
    .input(WebBackendDescribeCronExpressionRequestBodySchema)
    .output(WebBackendCronExpressionDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendStateGetType: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionStateTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendWorkspaceState: t.procedure
    .input(WebBackendWorkspaceStateSchema)
    .output(WebBackendWorkspaceStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebBackendConfig: t.procedure.output(WebappConfigResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JobsCreate: t.procedure
    .input(JobCreateSchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsJobSuccessWithAttemptNumber: t.procedure
    .input(
      v.object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        connectionId: ConnectionIdSchema,
        standardSyncOutput: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Absent when the attempt produced no output; the attempt still succeeds.',
            ),
          ),
        ),
      }),
    )
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsList: t.procedure
    .input(JobListRequestBodySchema)
    .output(JobReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsListForWorkspaces: t.procedure
    .input(JobListForWorkspacesRequestBodySchema)
    .output(JobReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGet: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLastReplicationJob: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobOptionalReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLastReplicationJobWithCancel: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobOptionalReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetWithoutLogs: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLight: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoLightReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCancel: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetDebugInfo: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobDebugInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetInput: t.procedure
    .input(SyncInputSchema)
    .output(SyncJobInputReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsFailNonTerminal: t.procedure.input(ConnectionIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JobsReportJobStart: t.procedure
    .input(v.object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }))
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsSetJobQueued: t.procedure
    .input(v.object({ jobId: JobIdSchema }))
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCancelQueuedJob: t.procedure
    .input(v.object({ jobId: JobIdSchema }))
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsCheckDataWorkerCapacity: t.procedure
    .input(
      v.object({
        jobId: JobIdSchema,
        connectionId: ConnectionIdSchema,
        organizationId: OrganizationIdSchema,
      }),
    )
    .output(CheckDataWorkerCapacityReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetWebhookConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsJobFailure: t.procedure
    .input(
      v.object({
        jobId: JobIdSchema,
        attemptNumber: AttemptNumberSchema,
        connectionId: ConnectionIdSchema,
        reason: v.pipe(v.string(), v.description('Reason of the failure')),
      }),
    )
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsDeleteStreamResetRecords: t.procedure
    .input(v.object({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsExplain: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobExplainReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsEvaluateOutlier: t.procedure
    .input(JobIdRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsFinalize: t.procedure
    .input(JobIdRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGet: t.procedure
    .input(UserIdRequestBodySchema)
    .output(UserReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGetByAuthId: t.procedure
    .input(UserAuthIdRequestBodySchema)
    .output(UserReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGetByEmail: t.procedure
    .input(UserEmailRequestBodySchema)
    .output(UserReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersGetOrCreateByAuthId: t.procedure
    .input(UserAuthIdRequestBodySchema)
    .output(UserGetOrCreateByAuthIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUpdate: t.procedure
    .input(UserUpdateSchema)
    .output(UserReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersDelete: t.procedure.input(UserIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1UsersListAccessInfoByWorkspaceId: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(WorkspaceUserAccessInfoReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersListByOrganizationId: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(OrganizationUserReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersListInstanceAdmin: t.procedure
    .output(UserWithPermissionInfoReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsCreate: t.procedure
    .input(PermissionCreateSchema)
    .output(PermissionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsGet: t.procedure
    .input(PermissionIdRequestBodySchema)
    .output(PermissionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsCheck: t.procedure
    .input(PermissionCheckRequestSchema)
    .output(PermissionCheckReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsCheckMultipleWorkspaces: t.procedure
    .input(PermissionsCheckMultipleWorkspacesRequestSchema)
    .output(PermissionCheckReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsUpdate: t.procedure.input(PermissionUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SecretsPersistenceConfigGet: t.procedure
    .input(SecretPersistenceConfigGetRequestBodySchema)
    .output(SecretPersistenceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretsPersistenceConfigCreateOrUpdate: t.procedure
    .input(CreateOrUpdateSecretsPersistenceConfigRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageCreate: t.procedure
    .input(SecretStorageCreateRequestBodySchema)
    .output(SecretStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageList: t.procedure
    .input(SecretStorageListRequestBodySchema)
    .output(SecretStorageReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageDelete: t.procedure.input(SecretStorageIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SecretStorageGet: t.procedure
    .input(SecretStorageIdRequestBodySchema)
    .output(SecretStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SecretStorageMigrate: t.procedure
    .input(MigrateSecretStorageRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsDelete: t.procedure.input(PermissionIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PermissionsDeleteUserFromWorkspace: t.procedure
    .input(PermissionDeleteUserFromWorkspaceRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PermissionsListByUser: t.procedure
    .input(UserIdRequestBodySchema)
    .output(PermissionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Health: t.procedure.output(HealthCheckReadSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Openapi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AttemptCreateNewAttemptNumber: t.procedure
    .input(v.object({ jobId: JobIdSchema }))
    .output(v.object({ attemptNumber: AttemptNumberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveStreamMetadata: t.procedure
    .input(SaveStreamAttemptMetadataRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveStats: t.procedure
    .input(SaveStatsRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveSyncConfig: t.procedure
    .input(SaveAttemptSyncConfigRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptFail: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptGetCombinedStats: t.procedure
    .input(GetAttemptStatsRequestBodySchema)
    .output(AttemptStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptGetForJob: t.procedure
    .input(GetAttemptStatsRequestBodySchema)
    .output(AttemptInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesList: t.procedure
    .input(StreamStatusListRequestBodySchema)
    .output(StreamStatusReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesLatestPerRunState: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(StreamStatusReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesCreate: t.procedure
    .input(StreamStatusCreateRequestBodySchema)
    .output(StreamStatusReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamStatusesUpdate: t.procedure
    .input(StreamStatusUpdateRequestBodySchema)
    .output(StreamStatusReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstanceConfiguration: t.procedure.output(InstanceConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1InstanceConfigurationSetup: t.procedure
    .input(InstanceConfigurationSetupRequestBodySchema)
    .output(InstanceConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsRetryStatesCreateOrUpdate: t.procedure
    .input(JobRetryStateRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsRetryStatesGet: t.procedure
    .input(JobIdRequestBodySchema)
    .output(RetryStateReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsDidPreviousJobSucceed: t.procedure
    .input(ConnectionJobRequestBodySchema)
    .output(BooleanReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsPersistCancellation: t.procedure
    .input(PersistCancelJobRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingCustomerPortal: t.procedure
    .input(CustomerPortalRequestBodySchema)
    .output(CustomerPortalReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingBackfillUsage: t.procedure.input(BillingBackfillUsageRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingHandleWebhook: t.procedure.input(BillingEventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingListInvoices: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(ListInvoicesReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPaymentInformation: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(PaymentInformationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingSubscriptionInfo: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(OrganizationSubscriptionInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingTrialStatus: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(OrganizationTrialStatusReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingCancelSubscription: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(CancelSubscriptionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingUnscheduleCancelSubscription: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingUnschedulePlanChange: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingDisableDelinquentWorkspaces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1BillingNotificationSettingsGet: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(BillingNotificationSettingsReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingNotificationSettingsUpdate: t.procedure
    .input(BillingNotificationSettingsUpdateRequestBodySchema)
    .output(BillingNotificationSettingsReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationPaymentConfigOrganizationId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationPaymentConfig: t.procedure
    .input(OrganizationPaymentConfigUpdateRequestBodySchema)
    .output(OrganizationPaymentConfigReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationPaymentConfigOrganizationIdEndGracePeriod: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGet: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetSemanticSearchEnablement: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(OrganizationSemanticSearchEnablementReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsUpdateSemanticSearchEnablement: t.procedure
    .input(OrganizationSemanticSearchEnablementUpdateRequestBodySchema)
    .output(OrganizationSemanticSearchEnablementReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOnboardingUpdate: t.procedure
    .input(OrganizationOnboardingStatusUpdateRequestBodySchema)
    .output(OrganizationOnboardingStatusReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOnboardingSendMobileHandoffEmail: t.procedure
    .input(OrganizationOnboardingMobileHandoffEmailRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsCreate: t.procedure
    .input(OrganizationCreateRequestBodySchema)
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsUpdate: t.procedure
    .input(OrganizationUpdateRequestBodySchema)
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsAgenticStatus: t.procedure
    .input(OrganizationAgenticStatusUpdateRequestBodySchema)
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsDelete: t.procedure.input(OrganizationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OrganizationsListByUserId: t.procedure
    .input(ListOrganizationsByUserRequestBodySchema)
    .output(OrganizationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetUsage: t.procedure
    .input(OrganizationUsageRequestBodySchema)
    .output(OrganizationUsageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetDataWorkerUsage: t.procedure
    .input(OrganizationDataWorkerUsageRequestBodySchema)
    .output(OrganizationDataWorkerUsageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsListSummaries: t.procedure
    .input(ListOrganizationSummariesRequestBodySchema)
    .output(ListOrganizationSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsGetOrganizationInfo: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(OrganizationInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsList: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(GroupReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsGet: t.procedure
    .input(GroupIdRequestBodySchema)
    .output(GroupReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsCreate: t.procedure
    .input(GroupCreateSchema)
    .output(GroupReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsUpdate: t.procedure
    .input(GroupUpdateSchema)
    .output(GroupReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsDelete: t.procedure.input(GroupIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1GroupsListMembers: t.procedure
    .input(GroupIdRequestBodySchema)
    .output(GroupMemberReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsAddMember: t.procedure
    .input(GroupMemberRequestBodySchema)
    .output(GroupMemberReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupsRemoveMember: t.procedure.input(GroupMemberRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1GroupPermissionsList: t.procedure
    .input(GroupIdRequestBodySchema)
    .output(GroupPermissionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupPermissionsCreate: t.procedure
    .input(GroupPermissionCreateSchema)
    .output(GroupPermissionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GroupPermissionsDelete: t.procedure
    .input(GroupPermissionIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsListPending: t.procedure
    .output(DomainVerificationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsCheck: t.procedure
    .input(DomainVerificationIdRequestBodySchema)
    .output(DomainVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeploymentMetadata: t.procedure.output(DeploymentMetadataReadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApplicationsList: t.procedure.output(ApplicationReadListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApplicationsDelete: t.procedure.input(ApplicationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ApplicationsCreate: t.procedure
    .input(ApplicationCreateSchema)
    .output(ApplicationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationsToken: t.procedure
    .input(ApplicationTokenRequestSchema)
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationList: t.procedure
    .input(ScopedConfigurationListRequestBodySchema)
    .output(ScopedConfigurationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationGetContext: t.procedure
    .input(ScopedConfigurationContextRequestBodySchema)
    .output(ScopedConfigurationContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationCreate: t.procedure
    .input(ScopedConfigurationCreateRequestBodySchema)
    .output(ScopedConfigurationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationGet: t.procedure
    .input(ScopedConfigurationReadRequestBodySchema)
    .output(ScopedConfigurationReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationUpdate: t.procedure
    .input(ScopedConfigurationUpdateRequestBodySchema)
    .output(ScopedConfigurationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScopedConfigurationDelete: t.procedure
    .input(ScopedConfigurationDeleteRequestBodySchema)
    .output(ScopedConfigurationDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutList: t.procedure
    .input(ConnectorRolloutListRequestBodySchema)
    .output(ConnectorRolloutListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutListByActorDefinitionId: t.procedure
    .input(ConnectorRolloutListByActorDefinitionIdRequestBodySchema)
    .output(ConnectorRolloutListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutListAll: t.procedure
    .output(ConnectorRolloutListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutGet: t.procedure
    .input(ConnectorRolloutReadRequestBodySchema)
    .output(ConnectorRolloutReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutGetActorSyncInfo: t.procedure
    .input(ConnectorRolloutGetActorSyncInfoRequestBodySchema)
    .output(ConnectorRolloutActorSyncInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutStart: t.procedure
    .input(ConnectorRolloutStartRequestBodySchema)
    .output(ConnectorRolloutStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutRollout: t.procedure
    .input(ConnectorRolloutRequestBodySchema)
    .output(ConnectorRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutUpdateState: t.procedure
    .input(ConnectorRolloutUpdateStateRequestBodySchema)
    .output(ConnectorRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutFinalize: t.procedure
    .input(ConnectorRolloutFinalizeRequestBodySchema)
    .output(ConnectorRolloutFinalizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualStart: t.procedure
    .input(ConnectorRolloutManualStartRequestBodySchema)
    .output(ConnectorRolloutStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualRollout: t.procedure
    .input(ConnectorRolloutManualRolloutRequestBodySchema)
    .output(ConnectorRolloutManualRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualFinalize: t.procedure
    .input(ConnectorRolloutManualFinalizeRequestBodySchema)
    .output(ConnectorRolloutManualFinalizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorRolloutManualPause: t.procedure
    .input(ConnectorRolloutUpdateStateRequestBodySchema)
    .output(ConnectorRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsIsEntitled: t.procedure
    .input(OrganizationIsEntitledRequestBodySchema)
    .output(OrganizationIsEntitledResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsGetEntitlements: t.procedure
    .input(GetEntitlementsByOrganizationIdRequestBodySchema)
    .output(GetEntitlementsByOrganizationIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsListPlans: t.procedure
    .output(ListAllEntitlementPlansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntitlementsUpdatePlan: t.procedure
    .input(UpdateOrganizationEntitlementPlanRequestBodySchema)
    .output(UpdateOrganizationEntitlementPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsCreate: t.procedure
    .input(UserInvitationCreateRequestBodySchema)
    .output(UserInvitationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitationsByCodeInviteCode: t.procedure
    .input(v.object({ inviteCode: v.string() }))
    .output(UserInvitationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsListPending: t.procedure
    .input(UserInvitationListRequestBodySchema)
    .output(v.array(UserInvitationAdminReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsAccept: t.procedure
    .input(InviteCodeRequestBodySchema)
    .output(UserInvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsDecline: t.procedure
    .input(InviteCodeRequestBodySchema)
    .output(UserInvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitationsCancel: t.procedure
    .input(UserInvitationCancelRequestBodySchema)
    .output(UserInvitationAdminReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsList: t.procedure
    .input(TagListRequestBodySchema)
    .output(v.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsUpdate: t.procedure
    .input(TagUpdateRequestBodySchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsDelete: t.procedure
    .input(TagDeleteRequestBodySchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsCreate: t.procedure
    .input(TagCreateRequestBodySchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DiagnosticToolGenerateReport: t.procedure
    .input(DiagnosticReportRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Signal: t.procedure.input(SignalInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CatalogsDiff: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunCheck: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunDiscover: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunConnect: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunReplicate: t.procedure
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
        applied_catalog_diff: v.optional(
          v.pipe(CatalogDiffSchema, v.description('internal usage')),
        ),
        signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
      }),
    )
    .output(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsRunSpec: t.procedure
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
          v.pipe(
            v.string(),
            v.description('the docker image (without tag) for a custom connector'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputCheck: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputConnect: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputDiscover: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputReplicate: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        id: v.string(),
        attempt_summary: v.optional(v.object({})),
        failures: v.optional(v.array(FailureReasonSchema)),
        catalog: v.optional(AirbyteCatalogSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsOutputSpec: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsStatus: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        id: v.string(),
        status: v.optional(v.picklist(['pending', 'running', 'completed', 'cancelled'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsGet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CommandsCancel: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkloadOutputWrite: t.procedure
    .input(v.object({ workloadId: v.string(), output: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupCreate: t.procedure
    .input(DataplaneGroupCreateRequestBodySchema)
    .output(DataplaneGroupReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupUpdate: t.procedure
    .input(DataplaneGroupUpdateRequestBodySchema)
    .output(DataplaneGroupReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupDelete: t.procedure
    .input(DataplaneGroupDeleteRequestBodySchema)
    .output(DataplaneGroupReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneGroupList: t.procedure
    .input(DataplaneGroupListRequestBodySchema)
    .output(DataplaneGroupListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationList: t.procedure
    .input(DataWorkerAllocationListRequestBodySchema)
    .output(DataWorkerAllocationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationGet: t.procedure
    .input(DataWorkerAllocationGetRequestBodySchema)
    .output(DataWorkerAllocationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationReallocate: t.procedure
    .input(DataWorkerReallocateRequestBodySchema)
    .output(DataWorkerAllocationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationAddCapacity: t.procedure
    .input(DataWorkerAddCapacityRequestBodySchema)
    .output(DataWorkerAllocationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataWorkerAllocationRemoveCapacity: t.procedure
    .input(DataWorkerRemoveCapacityRequestBodySchema)
    .output(DataWorkerAllocationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesCreate: t.procedure
    .input(DataplaneCreateRequestBodySchema)
    .output(DataplaneCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesUpdate: t.procedure
    .input(DataplaneUpdateRequestBodySchema)
    .output(DataplaneReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesDelete: t.procedure
    .input(DataplaneDeleteRequestBodySchema)
    .output(DataplaneReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesList: t.procedure
    .input(DataplaneListRequestBodySchema)
    .output(DataplaneListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesToken: t.procedure
    .input(DataplaneTokenRequestBodySchema)
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesHeartbeat: t.procedure
    .input(DataplaneHeartbeatRequestBodySchema)
    .output(DataplaneHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesSecretStoragesList: t.procedure
    .input(DataplaneSecretStoragesRequestBodySchema)
    .output(DataplaneSecretStoragesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesHealth: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(DataplaneHealthListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplanesInitialize: t.procedure
    .input(DataplaneInitRequestBodySchema)
    .output(DataplaneInitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigGet: t.procedure
    .input(GetSSOConfigRequestBodySchema)
    .output(SSOConfigReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigCreate: t.procedure.input(CreateSSOConfigRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SsoConfigDelete: t.procedure.input(DeleteSSOConfigRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SsoConfigUpdateCredentials: t.procedure
    .input(UpdateSSOCredentialsRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SsoConfigActivate: t.procedure.input(ActivateSSOConfigRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SsoConfigValidateToken: t.procedure
    .input(ValidateSSOTokenRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigGet: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(ScimConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigEnable: t.procedure
    .input(EnableScimRequestBodySchema)
    .output(ScimConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigRotateToken: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(ScimConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScimConfigDisable: t.procedure.input(OrganizationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuditLogsList: t.procedure
    .input(AuditLogListRequestBodySchema)
    .output(AuditLogReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsToken: t.procedure
    .input(ServiceAccountTokenRequestBodySchema)
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsCreate: t.procedure
    .input(DomainVerificationCreateRequestBodySchema)
    .output(DomainVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsList: t.procedure
    .input(OrganizationIdRequestBodySchema)
    .output(DomainVerificationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsDelete: t.procedure
    .input(DomainVerificationIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainVerificationsReset: t.procedure
    .input(DomainVerificationIdRequestBodySchema)
    .output(DomainVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AirbyteReleasesCreate: t.procedure
    .input(AirbyteReleaseCreateRequestBodySchema)
    .output(AirbyteReleaseReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkCreate: t.procedure
    .input(PrivateLinkCreateRequestBodySchema)
    .output(PrivateLinkReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkList: t.procedure
    .input(PrivateLinkListRequestBodySchema)
    .output(PrivateLinkReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkDelete: t.procedure.input(PrivateLinkIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateLinkGet: t.procedure
    .input(PrivateLinkInternalIdRequestBodySchema)
    .output(PrivateLinkReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkUpdate: t.procedure
    .input(PrivateLinkUpdateRequestBodySchema)
    .output(PrivateLinkReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLinkListByStatus: t.procedure
    .input(PrivateLinkListByStatusRequestBodySchema)
    .output(PrivateLinkReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdToolCallsUsage: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
