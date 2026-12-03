import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AIConfigSchema,
  AIConfigTargetingSchema,
  AIConfigVariationPostSchema,
  AIConfigVariationSchema,
  AIConfigVariationsResponseSchema,
  AIConfigsSchema,
  AIToolSchema,
  AIToolsSchema,
  AccessTokenPostSchema,
  AdaptiveTriggerResourceKindSchema,
  AdaptiveTriggerSchema,
  AdaptiveTriggerTaskSchema,
  AdaptiveTriggersSchema,
  AgentGraphEdgePostSchema,
  AgentGraphEdgeSchema,
  AgentGraphSchema,
  AgentGraphsSchema,
  AgentOptimizationAcceptanceStatementSchema,
  AgentOptimizationJudgeSchema,
  AgentOptimizationResultActivitySchema,
  AgentOptimizationResultSchema,
  AgentOptimizationResultStatusSchema,
  AgentOptimizationResultsSchema,
  AgentOptimizationRunsSchema,
  AgentOptimizationSchema,
  AgentOptimizationsSchema,
  AgentSkillReferencesSchema,
  AgentSkillSchema,
  AgentSkillsSchema,
  AnalysisConfigInputSchema,
  AnnouncementJSONPatchSchema,
  AnnouncementResponseSchema,
  ApplicationCollectionRepSchema,
  ApplicationRepSchema,
  ApplicationVersionRepSchema,
  ApplicationVersionsCollectionRepSchema,
  ApprovalRequestResponseSchema,
  ApprovalRequestSettingsSchema,
  AssignmentDataSourceInputSchema,
  AuditLogEntryListingRepCollectionSchema,
  AuditLogEntryRepSchema,
  BigSegmentStoreIntegrationCollectionSchema,
  BigSegmentStoreIntegrationSchema,
  BigSegmentTargetSchema,
  BooleanFlagDefaultsSchema,
  BranchCollectionRepSchema,
  BranchRepSchema,
  BulkEditMembersRepSchema,
  BulkEditTeamsRepSchema,
  CallerIdentityRepSchema,
  CapabilityConfigPostSchema,
  ClassifierSchema,
  CleanupBehaviorSchema,
  ClientCollectionSchema,
  ClientSchema,
  ClientSideAvailabilityPostSchema,
  ContextAttributeNamesCollectionSchema,
  ContextAttributeValuesCollectionSchema,
  ContextInstanceEvaluationsSchema,
  ContextInstanceSchema,
  ContextInstanceSegmentMembershipsSchema,
  ContextKindsCollectionRepSchema,
  ContextsSchema,
  CountBucketsResultSchema,
  CreateAnnouncementBodySchema,
  CreateApprovalRequestRequestSchema,
  CreateFlagReleasePlanRequestSchema,
  CreateIpAllowlistEntryRequestSchema,
  CreatePhaseInputSchema,
  CreateWorkflowTemplateInputSchema,
  CustomPropertiesSchema,
  CustomRolePostSchema,
  CustomRoleSchema,
  CustomRolesSchema,
  CustomWorkflowOutputSchema,
  CustomWorkflowsListingOutputSchema,
  DataExportProjectRankingRepSchema,
  DataExportSeriesListRepSchema,
  DefaultClientSideAvailabilitySchema,
  DefaultsSchema,
  DenominatorPostSchema,
  DependentFlagsByEnvironmentSchema,
  DeploymentCollectionRepSchema,
  DeploymentRepSchema,
  DestinationSchema,
  DestinationsSchema,
  EnvironmentReleaseAdvancementModeSchema,
  EnvironmentReleaseCollectionSchema,
  EnvironmentReleaseMetricInputSchema,
  EnvironmentReleasePhaseInputSchema,
  EnvironmentReleasePlanProgressiveReleaseSchema,
  EnvironmentReleasePlanSchema,
  EnvironmentReleasePlansSchema,
  EnvironmentReleaseResolutionSchema,
  EnvironmentReleaseSchema,
  EnvironmentSchema,
  EnvironmentsSchema,
  EventFilterSchema,
  ExpandableApprovalRequestResponseSchema,
  ExpandableApprovalRequestsResponseSchema,
  ExperimentCollectionRepSchema,
  ExperimentSchema,
  ExpiringTargetGetResponseSchema,
  ExpiringTargetPatchResponseSchema,
  ExpiringUserTargetGetResponseSchema,
  ExpiringUserTargetPatchResponseSchema,
  ExportSchema,
  ExtinctionCollectionRepSchema,
  ExtinctionListPostSchema,
  FeatureFlagScheduledChangeSchema,
  FeatureFlagScheduledChangesSchema,
  FeatureFlagSchema,
  FeatureFlagStatusAcrossEnvironmentsSchema,
  FeatureFlagStatusesSchema,
  FeatureFlagsSchema,
  FlagConfigApprovalRequestResponseSchema,
  FlagConfigApprovalRequestsResponseSchema,
  FlagCopyConfigEnvironmentSchema,
  FlagDefaultsRepSchema,
  FlagEventCollectionRepSchema,
  FlagFollowersByProjEnvGetRepSchema,
  FlagFollowersGetRepSchema,
  FlagImportIntegrationCollectionSchema,
  FlagImportIntegrationSchema,
  FlagLinkCollectionRepSchema,
  FlagLinkRepSchema,
  FlagPrerequisitePostSchema,
  FlagReleasePlanSchema,
  FlagStatusRepSchema,
  FlagsInputSchema,
  FormVariableConfigSchema,
  GenerateTrustPolicyPostRepSchema,
  GenerateWarehouseDestinationKeyPairPostRepSchema,
  GetAnnouncementsPublic200ResponseSchema,
  HoldoutDetailRepSchema,
  HoldoutRepSchema,
  HoldoutsCollectionRepSchema,
  ImportSchema,
  InsightGroupCollectionSchema,
  InsightGroupSchema,
  InsightScoresSchema,
  InsightsChartSchema,
  InsightsRepositoryCollectionSchema,
  InsightsRepositoryProjectCollectionSchema,
  InsightsRepositoryProjectMappingsSchema,
  InstructionSchema,
  InstructionUserRequestSchema,
  InstructionsSchema,
  IntegrationConfigurationCollectionRepSchema,
  IntegrationConfigurationsRepSchema,
  IntegrationDeliveryConfigurationCollectionSchema,
  IntegrationDeliveryConfigurationResponseSchema,
  IntegrationDeliveryConfigurationSchema,
  IntegrationSchema,
  IntegrationsSchema,
  IpAllowlistEntryResponseSchema,
  IpAllowlistResponseSchema,
  IpListSchema,
  IterationInputSchema,
  IterationRepSchema,
  JSONPatchSchema,
  JudgeConfigurationSchema,
  LayerCollectionRepSchema,
  LayerRepSchema,
  LinkResourceSuccessResponseSchema,
  ListFlagReleasePlansResponseSchema,
  MemberSchema,
  MembersPatchInputSchema,
  MembersSchema,
  MessageSchema,
  MetricCollectionRepSchema,
  MetricDataSourceRefRepSchema,
  MetricEventDefaultRepSchema,
  MetricGroupCollectionRepSchema,
  MetricGroupRepSchema,
  MetricInMetricGroupInputSchema,
  MetricInputSchema,
  MetricRepSchema,
  MetricsByVariationSchema,
  MetricsInputSchema,
  MetricsSchema,
  MigrationSafetyIssueRepSchema,
  MigrationSettingsPostSchema,
  ModelConfigSchema,
  ModelConfigsSchema,
  MultiEnvironmentDependentFlagsSchema,
  NewMemberFormListPostSchema,
  OauthClientPostSchema,
  ObjectIdSchema,
  ObservabilityAlertSourceSchema,
  PatchIpAllowlistConfigRequestSchema,
  PatchSegmentExpiringTargetInstructionSchema,
  PatchSegmentInstructionSchema,
  PermissionGrantInputSchema,
  PhaseStatusSchema,
  PipelineReleaseAudienceConfigInputSchema,
  PipelineReleaseProgressionCollectionSchema,
  PipelineReleaseSchema,
  PostDeploymentEventInputSchema,
  PostInsightGroupParamsSchema,
  ProjectPostSchema,
  ProjectRepSchema,
  ProjectSchema,
  ProjectsSchema,
  PromptSnippetSchema,
  PromptSnippetsSchema,
  PullRequestCollectionRepSchema,
  PutFlagReleasePlanRequestSchema,
  QuickStatsSchema,
  RandomizationSettingsRepSchema,
  RandomizationUnitInputSchema,
  ReferenceRepSchema,
  RelayAutoConfigCollectionRepSchema,
  RelayAutoConfigPostSchema,
  RelayAutoConfigRepSchema,
  ReleaseHealthCheckKindSchema,
  ReleasePipelineCollectionSchema,
  ReleasePipelineSchema,
  RepositoryCollectionRepSchema,
  RepositoryPostSchema,
  RepositoryRepSchema,
  RestrictedModelsResponseSchema,
  RoleAttributeMapSchema,
  RootResponseSchema,
  SdkKeyForPutSdkKeyViewsSchema,
  SdkKeySchema,
  SdkKeysForGetSdkKeysSchema,
  SdkKeysSchema,
  SdkListRepSchema,
  SdkVersionDetailsRepSchema,
  SdkVersionListRepSchema,
  SegmentInstructionSchema,
  SegmentScheduledChangeSchema,
  SegmentScheduledChangesSchema,
  SegmentUserListSchema,
  SeriesListRepFloatSchema,
  SeriesListRepSchema,
  SkillToolRefSchema,
  SnippetReferencesSchema,
  SourceEnvSchema,
  SourceFlagSchema,
  StageInputSchema,
  StatementPostListSchema,
  StatisticCollectionRepSchema,
  StatisticsRootSchema,
  TagsCollectionSchema,
  TeamCustomRolesSchema,
  TeamImportsRepSchema,
  TeamMaintainersSchema,
  TeamSchema,
  TeamsPatchInputSchema,
  TeamsSchema,
  TokenSchema,
  TokensSchema,
  ToolReferencesSchema,
  TreatmentsInputSchema,
  TriggerWorkflowCollectionRepSchema,
  TriggerWorkflowRepSchema,
  UnixMillisSchema,
  UnlinkResourceSuccessResponseSchema,
  UpsertPayloadRepSchema,
  UpsertResponseRepSchema,
  UrlPostSchema,
  UserFlagSettingSchema,
  UserFlagSettingsSchema,
  UserRecordSchema,
  UserSegmentSchema,
  UserSegmentsSchema,
  UsersRepSchema,
  UsersSchema,
  VariationSchema,
  VariationSkillPostSchema,
  VariationToolPostSchema,
  VersionsRepSchema,
  ViewLinkRequestSchema,
  ViewLinkedResourcesSchema,
  ViewSchema,
  ViewsSchema,
  WarehouseDestinationSetupScriptRepSchema,
  WebhookPostSchema,
  WebhookSchema,
  WebhooksSchema,
  WorkflowTemplateOutputSchema,
  WorkflowTemplatesListingOutputRepSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2: t.procedure.output(RootResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AccountRelayAutoConfigs: t.procedure
    .output(RelayAutoConfigCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigs: t.procedure
    .input(RelayAutoConfigPostSchema)
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountRelayAutoConfigsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }))
    .output(RelayAutoConfigRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountRelayAutoConfigsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountRelayAutoConfigsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The relay auto config id')),
        patch: v.pipe(
          JSONPatchSchema,
          v.description('A JSON patch representation of the change to make'),
        ),
        comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
      }),
    )
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigsIdReset: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The Relay Proxy configuration ID')),
        expiry: v.optional(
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
              'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
            ),
          ),
        ),
      }),
    )
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Applications: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            ),
          ),
          limit: v.pipe(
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
            v.description('The number of applications to return. Defaults to 10.'),
          ),
          offset: v.pipe(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            ),
          ),
        }),
      ),
    )
    .output(ApplicationCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKey: t.procedure
    .input(
      v.object({
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            ),
          ),
        ),
      }),
    )
    .output(ApplicationRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKey: t.procedure
    .input(v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKey: t.procedure
    .input(
      v.object({
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        body: JSONPatchSchema,
      }),
    )
    .output(ApplicationRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKeyVersions: t.procedure
    .input(
      v.object({
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            ),
          ),
        ),
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        limit: v.optional(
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
            v.description('The number of versions to return. Defaults to 50.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            ),
          ),
        ),
      }),
    )
    .output(ApplicationVersionsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      v.object({
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        versionKey: v.pipe(v.string(), v.description('The application version key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      v.object({
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        versionKey: v.pipe(v.string(), v.description('The application version key')),
        body: JSONPatchSchema,
      }),
    )
    .output(ApplicationVersionRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
          limit: v.pipe(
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
              'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
            ),
          ),
          offset: v.pipe(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    )
    .output(ExpandableApprovalRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequests: t.procedure
    .input(CreateApprovalRequestRequestSchema)
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The approval request ID')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
        ),
      }),
    )
    .output(ExpandableApprovalRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApprovalRequestsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The approval request ID')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The approval ID')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the update'),
            v.metadata({ examples: ['Update targeting to serve true to beta testers'] }),
          ),
        ),
        instructions: v.pipe(
          InstructionsSchema,
          v.description('The instructions to perform when updating'),
          v.metadata({
            examples: ['[ { "kind": "updateDescription", "value": "New description" } ]'],
          }),
        ),
      }),
    )
    .output(FlagConfigApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdApply: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The approval request ID')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment about the approval request'),
            v.metadata({ examples: ['Looks good, thanks for updating'] }),
          ),
        ),
      }),
    )
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdReviews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The approval request ID')),
        kind: v.optional(
          v.pipe(
            v.picklist(['approve', 'comment', 'decline']),
            v.description('The type of review for this approval request'),
            v.metadata({ examples: ['approve'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment about the approval request'),
            v.metadata({ examples: ['Looks good, thanks for updating'] }),
          ),
        ),
      }),
    )
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Auditlog: t.procedure
    .input(
      v.partial(
        v.object({
          before: v.pipe(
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
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
            ),
          ),
          after: v.pipe(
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
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description(
              'Text to search for. You can search for the full or partial name of the resource.',
            ),
          ),
          limit: v.pipe(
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
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
            ),
          ),
          spec: v.pipe(
            v.string(),
            v.description(
              'A resource specifier that lets you filter audit log listings by resource',
            ),
          ),
          member: v.pipe(
            v.string(),
            v.description(
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description(
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            ),
          ),
        }),
      ),
    )
    .output(AuditLogEntryListingRepCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Auditlog: t.procedure
    .input(
      v.object({
        before: v.optional(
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
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
            ),
          ),
        ),
        after: v.optional(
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
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
            ),
          ),
        ),
        q: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text to search for. You can search for the full or partial name of the resource.',
            ),
          ),
        ),
        limit: v.optional(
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
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
            ),
          ),
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            ),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            ),
          ),
        ),
        rollup: v.optional(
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
              "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
            ),
          ),
        ),
        body: StatementPostListSchema,
      }),
    )
    .output(AuditLogEntryListingRepCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditlogCounts: t.procedure
    .input(
      v.object({
        before: v.optional(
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
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
            ),
          ),
        ),
        after: v.pipe(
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
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          ),
        ),
        buckets: v.optional(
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
            v.description('Number of time buckets to divide the range into. Default 50, max 500.'),
          ),
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
            ),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
            ),
          ),
        ),
        body: StatementPostListSchema,
      }),
    )
    .output(CountBucketsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditlogId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the audit log entry')) }))
    .output(AuditLogEntryRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CallerIdentity: t.procedure.output(CallerIdentityRepSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CodeRefsExtinctions: t.procedure
    .input(
      v.partial(
        v.object({
          repoName: v.pipe(v.string(), v.description('Filter results to a specific repository')),
          branchName: v.pipe(
            v.string(),
            v.description(
              'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
            ),
          ),
          projKey: v.pipe(v.string(), v.description('Filter results to a specific project')),
          flagKey: v.pipe(v.string(), v.description('Filter results to a specific flag key')),
          from: v.pipe(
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
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
            ),
          ),
          to: v.pipe(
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
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
            ),
          ),
        }),
      ),
    )
    .output(ExtinctionCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositories: t.procedure
    .input(
      v.partial(
        v.object({
          withBranches: v.pipe(
            v.string(),
            v.description(
              'If set to any value, the endpoint returns repositories with associated branch data',
            ),
          ),
          withReferencesForDefaultBranch: v.pipe(
            v.string(),
            v.description(
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            ),
          ),
          projKey: v.pipe(
            v.string(),
            v.description(
              'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
            ),
          ),
          flagKey: v.pipe(
            v.string(),
            v.description(
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            ),
          ),
        }),
      ),
    )
    .output(RepositoryCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositories: t.procedure
    .input(RepositoryPostSchema)
    .output(RepositoryRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
    .output(RepositoryRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        body: JSONPatchSchema,
      }),
    )
    .output(RepositoryRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchDeleteTasks: t.procedure
    .input(
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name to delete branches for.')),
        body: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranches: t.procedure
    .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
    .output(BranchCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        branch: v.pipe(v.string(), v.description('The url-encoded branch name')),
        projKey: v.optional(
          v.pipe(v.string(), v.description('Filter results to a specific project')),
        ),
        flagKey: v.optional(
          v.pipe(v.string(), v.description('Filter results to a specific flag key')),
        ),
      }),
    )
    .output(BranchRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        branch: v.pipe(v.string(), v.description('The URL-encoded branch name')),
        name: v.pipe(
          v.string(),
          v.description('The branch name'),
          v.metadata({ examples: ['main'] }),
        ),
        head: v.pipe(
          v.string(),
          v.description('An ID representing the branch HEAD. For example, a commit SHA.'),
          v.metadata({ examples: ['a94a8fe5ccb19ba61c4c0873d391e987982fbbd3'] }),
        ),
        updateSequenceId: v.optional(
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
              'An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved.',
            ),
            v.metadata({ examples: [25] }),
          ),
        ),
        syncTime: v.pipe(
          UnixMillisSchema,
          v.description('A timestamp indicating when the branch was last synced'),
          v.metadata({ examples: ['1636558831870'] }),
        ),
        references: v.optional(
          v.pipe(
            v.array(ReferenceRepSchema),
            v.description('An array of flag references found on the branch'),
          ),
        ),
        commitTime: v.optional(
          v.pipe(
            UnixMillisSchema,
            v.description('A timestamp of the current commit'),
            v.metadata({ examples: ['1636558831870'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEvents: t.procedure
    .input(
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        branch: v.pipe(v.string(), v.description('The URL-encoded branch name')),
        body: ExtinctionListPostSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsStatistics: t.procedure.output(StatisticsRootSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CodeRefsStatisticsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.optional(
          v.pipe(v.string(), v.description('Filter results to a specific flag key')),
        ),
      }),
    )
    .output(StatisticCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Destinations: t.procedure.output(DestinationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2DestinationsGenerateWarehouseDestinationKeyPair: t.procedure
    .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicy: t.procedure
    .input(
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(GenerateTrustPolicyPostRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPair:
    t.procedure
      .input(
        v.object({
          projKey: v.pipe(v.string(), v.description('The project key')),
          envKey: v.pipe(v.string(), v.description('The environment key')),
        }),
      )
      .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetup: t.procedure
    .input(
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(
          v.string(),
          v.description(
            'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
          ),
        ),
        publicKey: v.optional(v.string()),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetup: t.procedure
    .input(
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(
          v.string(),
          v.description('The destination kind (snowflake-v2, redshift, clickhouse)'),
        ),
        name: v.optional(v.string()),
        snowflakeHostAddress: v.optional(v.string()),
        databaseName: v.optional(v.string()),
        warehouseName: v.optional(v.string()),
        roleName: v.optional(v.string()),
        schemaName: v.optional(v.string()),
        userName: v.optional(v.string()),
        includeNetworkPolicy: v.optional(v.boolean()),
        clusterIdentifier: v.optional(v.string()),
        clusterRegion: v.optional(v.string()),
        clusterAwsAccountId: v.optional(v.string()),
        endpoint: v.optional(v.string()),
        clickHouseDatabaseName: v.optional(v.string()),
        clickHouseUserName: v.optional(v.string()),
        clickHouseS3BucketName: v.optional(v.string()),
        clickHouseIncludeHostRestriction: v.optional(v.boolean()),
        clickHouseServiceRoleArn: v.optional(v.string()),
        clickHousePassword: v.optional(v.string()),
        s3BucketName: v.optional(v.string()),
      }),
    )
    .output(WarehouseDestinationSetupScriptRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-readable name for your Data Export destination'),
            v.metadata({ examples: ['example-destination'] }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.picklist([
              'google-pubsub',
              'kinesis',
              'mparticle',
              'segment',
              'azure-event-hubs',
              'snowflake-v2',
              'databricks',
              'bigquery',
              'redshift',
            ]),
            v.description('The type of Data Export destination'),
            v.metadata({ examples: ['google-pubsub'] }),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'An object with the configuration parameters required for the destination type',
            ),
            v.metadata({ examples: ['{"project":"test-prod","topic":"ld-pubsub-test-192301"}'] }),
          ),
        ),
        on: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the export is on. Displayed as the integration status in the LaunchDarkly UI.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The Data Export destination ID')),
      }),
    )
    .output(DestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The Data Export destination ID')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The Data Export destination ID')),
        body: JSONPatchSchema,
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(FlagLinkCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('The flag link key'),
            v.metadata({ examples: ['flag-link-key-123abc'] }),
          ),
        ),
        integrationKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links.',
            ),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            UnixMillisSchema,
            v.description(
              'The time, in Unix milliseconds, to mark this flag link as associated with the external URL. If omitted, defaults to the creation time of this flag link.',
            ),
          ),
        ),
        deepLink: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL for the external resource you are linking the flag to'),
            v.metadata({ examples: ['https://example.com/archives/123123123'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the flag link'),
            v.metadata({ examples: ['Example link title'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the flag link'),
            v.metadata({ examples: ['Example link description'] }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
            ),
          ),
        ),
      }),
    )
    .output(FlagLinkRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag link ID or Key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag link ID')),
        body: JSONPatchSchema,
      }),
    )
    .output(FlagLinkRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusProjectKeyFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        env: v.optional(v.pipe(v.string(), v.description('Optional environment filter'))),
      }),
    )
    .output(FeatureFlagStatusAcrossEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(FeatureFlagStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(FlagStatusRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        env: v.optional(v.pipe(v.string(), v.description('Filter configurations by environment'))),
        tag: v.optional(v.pipe(v.string(), v.description('Filter feature flags by tag'))),
        limit: v.optional(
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
            v.description('The number of feature flags to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
            ),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            ),
          ),
        ),
        compare: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
        ),
      }),
    )
    .output(FeatureFlagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        clone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for the feature flag'),
          v.metadata({ examples: ['My flag'] }),
        ),
        key: v.pipe(
          v.string(),
          v.description('A unique key used to reference the flag in your code'),
          v.metadata({ examples: ['flag-key-123abc'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the feature flag. Defaults to an empty string.'),
            v.metadata({ examples: ['This flag controls the example widgets'] }),
          ),
        ),
        includeInSnippet: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        clientSideAvailability: v.optional(
          v.pipe(
            ClientSideAvailabilityPostSchema,
            v.description('Which type of client-side SDKs the feature flag is available to'),
            v.metadata({ examples: ['{"usingMobileKey":true,"usingEnvironmentId":false}'] }),
          ),
        ),
        variations: v.optional(
          v.pipe(
            v.array(VariationSchema),
            v.description(
              'An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used.',
            ),
            v.metadata({ examples: [[{ value: true }, { value: false }]] }),
          ),
        ),
        temporary: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the flag is a temporary flag. Defaults to <code>true</code>.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the feature flag. Defaults to an empty array.'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
        customProperties: v.optional(
          v.pipe(
            CustomPropertiesSchema,
            v.description(
              'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
            ),
            v.metadata({
              examples: [
                '{ "jira.issues": {"name": "Jira issues", "value": ["is-123", "is-456"]} }',
              ],
            }),
          ),
        ),
        defaults: v.optional(
          v.pipe(
            DefaultsSchema,
            v.description(
              'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
            ),
            v.metadata({ examples: ['{"onVariation":0, "offVariation":1}'] }),
          ),
        ),
        purpose: v.optional(
          v.pipe(
            v.picklist(['migration', 'holdout']),
            v.description('Purpose of the flag'),
            v.metadata({ examples: ['migration'] }),
          ),
        ),
        migrationSettings: v.optional(
          v.pipe(
            MigrationSettingsPostSchema,
            v.description(
              'Settings relevant to flags where <code>purpose</code> is <code>migration</code>',
            ),
          ),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this feature flag'),
            v.metadata({ examples: ['12ab3c45de678910fgh12345'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this feature flag'),
            v.metadata({ examples: ['team-1'] }),
          ),
        ),
        initialPrerequisites: v.optional(
          v.pipe(
            v.array(FlagPrerequisitePostSchema),
            v.description('Initial set of prerequisite flags for all environments'),
          ),
        ),
        isFlagOn: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>.',
            ),
          ),
        ),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(DependentFlagsByEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        env: v.optional(v.pipe(v.string(), v.description('Filter configurations by environment'))),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
        ),
      }),
    )
    .output(FeatureFlagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(
          v.string(),
          v.description('The feature flag key. The key identifies the flag in your code.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(
          v.string(),
          v.description('The feature flag key. The key identifies the flag in your code.'),
        ),
        ignoreConflicts: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
            ),
          ),
        ),
        dryRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
            ),
          ),
        ),
        patch: v.pipe(
          JSONPatchSchema,
          v.description('A JSON patch representation of the change to make'),
        ),
        comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyCopy: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(
          v.string(),
          v.description('The feature flag key. The key identifies the flag in your code.'),
        ),
        source: v.pipe(
          FlagCopyConfigEnvironmentSchema,
          v.description('The source environment'),
          v.metadata({ examples: ['{"key": "source-env-key-123abc", "currentVersion": 1}'] }),
        ),
        target: v.pipe(
          FlagCopyConfigEnvironmentSchema,
          v.description('The target environment'),
          v.metadata({ examples: ['{"key": "target-env-key-123abc", "currentVersion": 1}'] }),
        ),
        comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
        includedActions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'updateOn',
                'updateRules',
                'updateFallthrough',
                'updateOffVariation',
                'updatePrerequisites',
                'updateTargets',
                'updateFlagConfigMigrationSettings',
              ]),
            ),
            v.description(
              'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
            ),
            v.metadata({ examples: [['updateOn']] }),
          ),
        ),
        excludedActions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'updateOn',
                'updateRules',
                'updateFallthrough',
                'updateOffVariation',
                'updatePrerequisites',
                'updateTargets',
                'updateFlagConfigMigrationSettings',
              ]),
            ),
            v.description(
              'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
            ),
            v.metadata({ examples: [['updateOn']] }),
          ),
        ),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(MultiEnvironmentDependentFlagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(ExpiringTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the change'),
            v.metadata({ examples: ['optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          v.array(InstructionSchema),
          v.description('The instructions to perform when updating'),
          v.metadata({
            examples: [
              [
                {
                  kind: 'addExpireUserTargetDate',
                  userKey: 'sandy',
                  value: 1686412800000,
                  variationId: 'ce12d345-a1b2-4fb5-a123-ab123d4d5f5d',
                },
              ],
            ],
          }),
        ),
      }),
    )
    .output(ExpiringTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the change'),
            v.metadata({ examples: ['optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          v.array(InstructionSchema),
          v.description('The instructions to perform when updating'),
          v.metadata({
            examples: [
              [
                {
                  kind: 'addExpireUserTargetDate',
                  userKey: 'sandy',
                  value: 1686412800000,
                  variationId: 'ce12d345-a1b2-4fb5-a123-ab123d4d5f5d',
                },
              ],
            ],
          }),
        ),
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(TriggerWorkflowCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the trigger'),
            v.metadata({ examples: ['example comment'] }),
          ),
        ),
        instructions: v.optional(
          v.pipe(
            v.array(InstructionSchema),
            v.description(
              'The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>.',
            ),
            v.metadata({ examples: [[{ kind: 'turnFlagOn' }]] }),
          ),
        ),
        integrationKey: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported.',
          ),
          v.metadata({ examples: ['generic-trigger'] }),
        ),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The flag trigger ID')),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag trigger ID')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag trigger ID')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the update'),
            v.metadata({ examples: ['optional comment'] }),
          ),
        ),
        instructions: v.optional(
          v.pipe(
            v.array(InstructionSchema),
            v.description(
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>.',
            ),
            v.metadata({ examples: [[{ kind: 'disableTrigger' }]] }),
          ),
        ),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
      }),
    )
    .output(PipelineReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
        body: JSONPatchSchema,
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStore: t.procedure
    .output(BigSegmentStoreIntegrationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, either `redis` or `dynamodb`'),
        ),
        on: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the integration configuration is active. Default value is false.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        config: v.pipe(
          FormVariableConfigSchema,
          v.description(
            'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
          ),
          v.metadata({
            examples: [
              '{"required": "example value for required formVariables property for sample-integration", "optional": "example value for optional formVariables property for sample-integration"}',
            ],
          }),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags to associate with the integration'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name to identify the integration'),
            v.metadata({ examples: ['Sample integration'] }),
          ),
        ),
      }),
    )
    .output(BigSegmentStoreIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          integrationKey: v.pipe(
            v.string(),
            v.description('The integration key, either `redis` or `dynamodb`'),
          ),
          integrationId: v.pipe(v.string(), v.description('The integration ID')),
        }),
      )
      .output(BigSegmentStoreIntegrationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          integrationKey: v.pipe(
            v.string(),
            v.description('The integration key, either `redis` or `dynamodb`'),
          ),
          integrationId: v.pipe(v.string(), v.description('The integration ID')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          integrationKey: v.pipe(
            v.string(),
            v.description('The integration key, either `redis` or `dynamodb`'),
          ),
          integrationId: v.pipe(v.string(), v.description('The integration ID')),
          body: JSONPatchSchema,
        }),
      )
      .output(BigSegmentStoreIntegrationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationCapabilitiesFeatureStore: t.procedure
    .output(IntegrationDeliveryConfigurationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(IntegrationDeliveryConfigurationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        on: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the integration configuration is active. Default value is false.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        config: v.pipe(
          FormVariableConfigSchema,
          v.description(
            'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
          ),
          v.metadata({
            examples: [
              '{"required": "example value for required formVariables property for sample-integration", "optional": "example value for optional formVariables property for sample-integration"}',
            ],
          }),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags to associate with the integration'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name to identify the integration'),
            v.metadata({ examples: ['Sample integration'] }),
          ),
        ),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          integrationKey: v.pipe(v.string(), v.description('The integration key')),
          id: v.pipe(v.string(), v.description('The configuration ID')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidate:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          integrationKey: v.pipe(v.string(), v.description('The integration key')),
          id: v.pipe(v.string(), v.description('The configuration ID')),
        }),
      )
      .output(IntegrationDeliveryConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationCapabilitiesFlagImport: t.procedure
    .output(FlagImportIntegrationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        config: v.pipe(
          FormVariableConfigSchema,
          v.description(
            'The global configuration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this configuration.',
          ),
          v.metadata({
            examples: [
              '{"workspaceApiKey": "An API key with read permissions in the external feature management system", "workspaceId": "The ID of the workspace in the external system", "environmentId": "The ID of the environment in the external system", "splitTag": "If provided, imports only the flags from the external system with this tag. Leave blank to import all flags.", "ldApiKey": "An API key with create flag permissions in your LaunchDarkly account", "ldTag": "A tag to apply to all flags imported to LaunchDarkly", "ldMaintainer": "The ID of the member who will be the maintainer of the imported flags"}',
            ],
          }),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags to associate with the configuration'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name to identify the configuration'),
            v.metadata({ examples: ['Sample configuration'] }),
          ),
        ),
      }),
    )
    .output(FlagImportIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, for example, `split`'),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    )
    .output(FlagImportIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
        body: JSONPatchSchema,
      }),
    )
    .output(FlagImportIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTrigger:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          integrationKey: v.pipe(v.string(), v.description('The integration key')),
          integrationId: v.pipe(v.string(), v.description('The integration ID')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      v.object({
        integrationKey: v.pipe(
          v.string(),
          v.description(
            'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
          ),
        ),
        includePending: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
            ),
          ),
        ),
      }),
    )
    .output(IntegrationConfigurationCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        name: v.pipe(
          v.string(),
          v.description('The name of the integration configuration'),
          v.metadata({ examples: ['Example integration configuration'] }),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the integration configuration is enabled. If omitted, defaults to true',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the integration'),
            v.metadata({ examples: [['ops']] }),
          ),
        ),
        configValues: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
          ),
          v.metadata({
            examples: [
              {
                optional: 'an optional property',
                required: 'the required property',
                url: 'https://example.com',
              },
            ],
          }),
        ),
        capabilityConfig: v.optional(
          v.pipe(
            CapabilityConfigPostSchema,
            v.description('The capability configuration for the integration'),
            v.metadata({ examples: ['{"auditLogEventsHook": "policy": []"}'] }),
          ),
        ),
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      v.object({
        integrationConfigurationId: v.pipe(
          v.string(),
          v.description('Integration configuration ID'),
        ),
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      v.object({
        integrationConfigurationId: v.pipe(
          v.string(),
          v.description('The ID of the integration configuration to be deleted'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      v.object({
        integrationConfigurationId: v.pipe(
          v.string(),
          v.description('The ID of the integration configuration'),
        ),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKey: t.procedure
    .input(v.object({ integrationKey: v.pipe(v.string(), v.description('The integration key')) }))
    .output(IntegrationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationsIntegrationKey: t.procedure
    .input(
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for your audit log subscription.'),
          v.metadata({ examples: ['Example audit log subscription.'] }),
        ),
        statements: v.optional(
          v.pipe(
            StatementPostListSchema,
            v.description(
              'The set of resources you wish to subscribe to audit log notifications for.',
            ),
          ),
        ),
        on: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not you want your subscription to actively send events.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of tags for this subscription.'),
            v.metadata({ examples: [['testing-tag']] }),
          ),
        ),
        config: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
          ),
          v.metadata({
            examples: [
              {
                optional: 'an optional property',
                required: 'the required property',
                url: 'https://example.com',
              },
            ],
          }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations.',
            ),
          ),
        ),
        apiKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Datadog API key. Only necessary for legacy Datadog webhook integrations.',
            ),
          ),
        ),
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The subscription ID')),
      }),
    )
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The subscription ID')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The ID of the audit log subscription')),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Members: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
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
            v.description('The number of members to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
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
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            ),
          ),
        }),
      ),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Members: t.procedure
    .input(NewMemberFormListPostSchema)
    .output(MembersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Members: t.procedure
    .input(MembersPatchInputSchema)
    .output(BulkEditMembersRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MembersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The member ID')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        ),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MembersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The member ID')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MembersId: t.procedure
    .input(
      v.object({ id: v.pipe(v.string(), v.description('The member ID')), body: JSONPatchSchema }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MembersIdTeams: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The member ID')),
        teamKeys: v.pipe(
          v.array(v.string()),
          v.description('List of team keys'),
          v.metadata({ examples: [['team1', 'team2']] }),
        ),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        ),
        limit: v.optional(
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
              'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
            ),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
            ),
          ),
        ),
      }),
    )
    .output(MetricCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MetricsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        key: v.pipe(
          v.string(),
          v.description('A unique key to reference the metric'),
          v.metadata({ examples: ['metric-key-123abc'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-friendly name for the metric'),
            v.metadata({ examples: ['Example metric'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the metric'),
            v.metadata({ examples: ['optional description'] }),
          ),
        ),
        kind: v.pipe(
          v.picklist(['pageview', 'click', 'custom', 'trace']),
          v.description('The kind of event your metric will track'),
          v.metadata({ examples: ['custom'] }),
        ),
        selector: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more CSS selectors. Required for click metrics only.'),
            v.metadata({ examples: ['.dropdown-toggle'] }),
          ),
        ),
        urls: v.optional(
          v.pipe(
            v.array(UrlPostSchema),
            v.description('One or more target URLs. Required for click and pageview metrics only.'),
            v.metadata({ examples: ['invalid example'] }),
          ),
        ),
        isNumeric: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unit of measure. Applicable for numeric custom and trace metrics only.',
            ),
            v.metadata({ examples: ['orders'] }),
          ),
        ),
        eventKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only.',
            ),
            v.metadata({ examples: ['Order placed'] }),
          ),
        ),
        successCriteria: v.optional(
          v.pipe(
            v.picklist(['HigherThanBaseline', 'LowerThanBaseline']),
            v.description(
              'Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics.',
            ),
            v.metadata({ examples: ['HigherThanBaseline'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the metric'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
        randomizationUnits: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Deprecated, use <code>analysisUnits</code> instead.'),
            v.metadata({ examples: [['user']], deprecated: true }),
          ),
        ),
        analysisUnits: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of analysis units allowed for this metric.'),
            v.metadata({ examples: [['user']] }),
          ),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this metric'),
            v.metadata({ examples: ['569fdeadbeef1644facecafe'] }),
          ),
        ),
        unitAggregationType: v.optional(
          v.pipe(
            v.picklist(['average', 'sum', 'count_distinct']),
            v.description('The method by which multiple unit event values are aggregated'),
            v.metadata({ examples: ['average'] }),
          ),
        ),
        analysisType: v.optional(
          v.pipe(
            v.string(),
            v.description('The method for analyzing metric events'),
            v.metadata({ examples: ['mean'] }),
          ),
        ),
        percentileValue: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
            ),
            v.metadata({ examples: [95] }),
          ),
        ),
        eventDefault: v.optional(MetricEventDefaultRepSchema),
        dataSource: v.optional(MetricDataSourceRefRepSchema),
        filters: v.optional(
          v.pipe(
            EventFilterSchema,
            v.description(
              'Filters for the metric to exclude certain events from being included. This is only supported for custom metrics.',
            ),
          ),
        ),
        windowStartOffset: v.optional(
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
              "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
            ),
          ),
        ),
        windowEndOffset: v.optional(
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
              "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
            ),
          ),
        ),
        winsorLowerPercentile: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        winsorUpperPercentile: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
            ),
            v.metadata({ examples: [99.5] }),
          ),
        ),
        winsorIncludeImputed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        traceQuery: v.optional(
          v.pipe(
            v.string(),
            v.description('The trace query to use for the metric. Required for trace metrics.'),
            v.metadata({ examples: ['service.name = "checkout"'] }),
          ),
        ),
        traceValueLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The location in the trace to use for numeric values. Required for numeric trace metrics.',
            ),
            v.metadata({ examples: ['duration'] }),
          ),
        ),
        unitAggregationField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
            ),
          ),
        ),
        valueColumn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For numeric warehouse-native metrics, the column holding the numeric value. Overrides the value column mapped on the data source.',
            ),
          ),
        ),
        denominator: v.optional(
          v.pipe(
            DenominatorPostSchema,
            v.description(
              'For ratio metrics, the denominator event configuration. Only supported for warehouse native custom metrics.',
            ),
          ),
        ),
      }),
    )
    .output(MetricRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricKey: v.pipe(v.string(), v.description('The metric key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
            ),
          ),
        ),
        versionId: v.optional(
          v.pipe(v.string(), v.description('The specific version ID of the metric')),
        ),
      }),
    )
    .output(MetricRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricKey: v.pipe(v.string(), v.description('The metric key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricKey: v.pipe(v.string(), v.description('The metric key')),
        body: JSONPatchSchema,
      }),
    )
    .output(MetricRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClients: t.procedure.output(ClientCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2OauthClients: t.procedure
    .input(OauthClientPostSchema)
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClientsClientId: t.procedure
    .input(v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsClientId: t.procedure
    .input(v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2OauthClientsClientId: t.procedure
    .input(
      v.object({
        clientId: v.pipe(v.string(), v.description('The client ID')),
        body: JSONPatchSchema,
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Projects: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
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
            v.description('The number of projects to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Projects: t.procedure
    .input(ProjectPostSchema)
    .output(ProjectRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key.')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKey: t.procedure
    .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        body: JSONPatchSchema,
      }),
    )
    .output(ProjectRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyContextKinds: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
            ),
          ),
        ),
      }),
    )
    .output(ContextKindsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyContextKindsKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        key: v.pipe(v.string(), v.description('The context kind key')),
        name: v.pipe(
          v.string(),
          v.description('The context kind name'),
          v.metadata({ examples: ['organization'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The context kind description'),
            v.metadata({ examples: ['An example context kind for organizations'] }),
          ),
        ),
        hideInTargeting: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Alias for archived.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The context kind version. If not specified when the context kind is created, defaults to 1.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(UpsertResponseRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        limit: v.optional(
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
            v.description('The number of environments to return in the response. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            ),
          ),
        ),
      }),
    )
    .output(EnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for the new environment'),
          v.metadata({ examples: ['My Environment'] }),
        ),
        key: v.pipe(
          v.string(),
          v.description('A project-unique key for the new environment'),
          v.metadata({ examples: ['environment-key-123abc'] }),
        ),
        color: v.pipe(
          v.string(),
          v.description('A color to indicate this environment in the UI'),
          v.metadata({ examples: ['F5A623'] }),
        ),
        defaultTtl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        secureMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        defaultTrackEvents: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        confirmChanges: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Requires confirmation for all flag and segment changes via the UI in this environment',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        requireComments: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Requires comments for all flag and segment changes via the UI in this environment',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags to apply to the new environment'),
            v.metadata({ examples: [['ops']] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            SourceEnvSchema,
            v.description(
              'Indicates that the new environment created will be cloned from the provided source environment',
            ),
          ),
        ),
        critical: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the environment is critical'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        body: JSONPatchSchema,
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        expiry: v.optional(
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
              'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
            ),
          ),
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributes: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
        ),
        limit: v.optional(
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
              'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
            ),
          ),
        ),
      }),
    )
    .output(ContextAttributeNamesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeName: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        attributeName: v.pipe(v.string(), v.description('The attribute name')),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
        ),
        limit: v.optional(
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
              'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
            ),
          ),
        ),
      }),
    )
    .output(ContextAttributeValuesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearch: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        limit: v.optional(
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
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            ),
          ),
        ),
        continuationToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
        ),
        includeTotalCount: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
            ),
          ),
        ),
      }),
    )
    .output(ContextsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKey:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          contextKind: v.pipe(v.string(), v.description('The context kind')),
          contextKey: v.pipe(v.string(), v.description('The context key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          setting: v.optional(
            v.pipe(
              v.any(),
              v.description(
                "The variation value to set for the context. Must match the flag's variation type.",
              ),
              v.metadata({ examples: ['existing_variation_value_to_use'] }),
            ),
          ),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment describing the change'),
              v.metadata({ examples: ['make sure this context experiences a specific variation'] }),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(v.string(), v.description('The context kind')),
        key: v.pipe(v.string(), v.description('The context key')),
        limit: v.optional(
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
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            ),
          ),
        ),
        continuationToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
        ),
        includeTotalCount: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
            ),
          ),
        ),
      }),
    )
    .output(ContextsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(
          v.string(),
          v.description(
            'The context kind. Multi-contexts are not stored, so delete each single context.',
          ),
        ),
        key: v.pipe(v.string(), v.description('The context key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        limit: v.optional(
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
            v.description('The maximum number of experiments to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            ),
          ),
        ),
      }),
    )
    .output(ExperimentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        name: v.pipe(
          v.string(),
          v.description('The experiment name'),
          v.metadata({ examples: ['Example experiment'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The experiment description'),
            v.metadata({ examples: ['An example experiment, used in testing'] }),
          ),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this experiment'),
            v.metadata({ examples: ['12ab3c45de678910fgh12345'] }),
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description('The experiment key'),
          v.metadata({ examples: ['experiment-key-123abc'] }),
        ),
        iteration: v.pipe(
          IterationInputSchema,
          v.description('Details on the construction of the initial iteration'),
        ),
        holdoutId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the holdout'),
            v.metadata({ examples: ['f3b74309-d581-44e1-8a2b-bb2933b4fe40'] }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for the experiment'))),
        methodology: v.optional(
          v.pipe(
            v.picklist(['bayesian', 'frequentist', 'export_only']),
            v.description(
              'The results analysis approach. Defaults to "frequentist" when not provided, or "bayesian" for multi-armed bandit experiments.',
            ),
            v.metadata({ examples: ['frequentist'] }),
          ),
        ),
        analysisConfig: v.optional(
          v.pipe(
            AnalysisConfigInputSchema,
            v.description('Details of the Analysis Configuration for this experiment'),
          ),
        ),
        dataSource: v.optional(
          v.pipe(
            v.picklist(['launchdarkly', 'snowflake']),
            v.description(
              'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
            ),
            v.metadata({ examples: ['snowflake'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['experiment', 'mab', 'holdout']),
            v.description('The type of experiment.'),
            v.metadata({ examples: ['experiment'] }),
          ),
        ),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        experimentKey: v.pipe(v.string(), v.description('The experiment key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        ),
      }),
    )
    .output(ExperimentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        experimentKey: v.pipe(v.string(), v.description('The experiment key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the update'),
            v.metadata({ examples: ['Optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          InstructionsSchema,
          v.description(
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          ),
          v.metadata({
            examples: ['[{"kind": "updateName", "value": "Updated experiment name"}]'],
          }),
        ),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterations:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          experimentKey: v.pipe(v.string(), v.description('The experiment key')),
          hypothesis: v.pipe(
            v.string(),
            v.description('The expected outcome of this experiment'),
            v.metadata({
              examples: ['Example hypothesis, the new button placement will increase conversion'],
            }),
          ),
          canReshuffleTraffic: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          metrics: v.pipe(
            MetricsInputSchema,
            v.description('Details on the metrics for this experiment'),
          ),
          primarySingleMetricKey: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
              ),
              v.metadata({ examples: ['metric-key-123abc'] }),
            ),
          ),
          primaryFunnelKey: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
              ),
              v.metadata({ examples: ['metric-group-key-123abc'] }),
            ),
          ),
          treatments: v.pipe(
            TreatmentsInputSchema,
            v.description(
              'Details on the variations you are testing in the experiment. You establish these variations in feature flags, and then reuse them in experiments.',
            ),
          ),
          flags: v.pipe(
            FlagsInputSchema,
            v.description('Details on the feature flag and targeting rules for this iteration'),
            v.metadata({
              examples: [
                '{"example-flag-key": { "ruleId": "e432f62b-55f6-49dd-a02f-eb24acf39d05", "flagConfigVersion": 12, "notInExperimentVariationId": "e432f62b-55f6-49dd-a02f-eb24acf39d05" }}',
              ],
            }),
          ),
          assignmentDataSource: v.optional(
            v.pipe(
              AssignmentDataSourceInputSchema,
              v.description(
                'Details on the custom assignment data source configuration for this iteration',
              ),
            ),
          ),
          randomizationUnit: v.optional(
            v.pipe(
              v.string(),
              v.description('The unit of randomization for this iteration. Defaults to user.'),
              v.metadata({ examples: ['user'] }),
            ),
          ),
          reallocationFrequencyMillis: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The cadence (in milliseconds) to update the allocation.'),
              v.metadata({ examples: [3600000] }),
            ),
          ),
          covariateId: v.optional(v.pipe(v.string(), v.description('The ID of the covariate CSV'))),
          attributes: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                "The attributes that this iteration's results can be sliced by, whose values come from flag evaluation events",
              ),
              v.metadata({ examples: [['country', 'device', 'os']] }),
            ),
          ),
        }),
      )
      .output(IterationRepSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluate: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        limit: v.optional(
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
              'The number of feature flags to return. Defaults to -1, which returns all flags',
            ),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            ),
          ),
        ),
        body: ContextInstanceSchema,
      }),
    )
    .output(ContextInstanceEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(FlagFollowersByProjEnvGetRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        limit: v.optional(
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
            v.description('The number of holdouts to return in the response. Defaults to 20'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
      }),
    )
    .output(HoldoutsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-friendly name for the holdout'),
            v.metadata({ examples: ['holdout-one-name'] }),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('A key that identifies the holdout'),
            v.metadata({ examples: ['holdout-key'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the holdout'),
            v.metadata({ examples: ['My holdout-one description'] }),
          ),
        ),
        randomizationunit: v.optional(
          v.pipe(
            v.string(),
            v.description('The chosen randomization unit for the holdout base experiment'),
            v.metadata({ examples: ['user'] }),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("The attributes that the holdout iteration's results can be sliced by"),
            v.metadata({ examples: [['country', 'device', 'os']] }),
          ),
        ),
        holdoutamount: v.optional(
          v.pipe(
            v.string(),
            v.description('Audience allocation for the holdout'),
            v.metadata({ examples: ['10'] }),
          ),
        ),
        primarymetrickey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the primary metric for this holdout'),
            v.metadata({ examples: ['metric-key-123abc'] }),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(MetricInputSchema),
            v.description('Details on the metrics for this experiment'),
          ),
        ),
        prerequisiteflagkey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the flag that the holdout is dependent on'),
            v.metadata({ examples: ['flag-key-123abc'] }),
          ),
        ),
        maintainerId: v.optional(v.pipe(v.string(), v.description('Maintainer id'))),
      }),
    )
    .output(HoldoutRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        holdoutId: v.pipe(v.string(), v.description('The holdout experiment ID')),
      }),
    )
    .output(HoldoutRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        holdoutKey: v.pipe(v.string(), v.description('The holdout experiment key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
            ),
          ),
        ),
      }),
    )
    .output(HoldoutDetailRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        holdoutKey: v.pipe(v.string(), v.description('The holdout key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the update'),
            v.metadata({ examples: ['Optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          InstructionsSchema,
          v.description(
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          ),
          v.metadata({ examples: ['[{"kind": "updateName", "name": "Updated holdout name"}]'] }),
        ),
      }),
    )
    .output(HoldoutRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluate: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        body: ContextInstanceSchema,
      }),
    )
    .output(ContextInstanceSegmentMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
    .output(RandomizationSettingsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        randomizationUnits: v.pipe(
          v.array(RandomizationUnitInputSchema),
          v.description('An array of randomization units allowed for this project.'),
        ),
      }),
    )
    .output(RandomizationSettingsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperiments: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        limit: v.optional(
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
            v.description('The maximum number of experiments to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            ),
          ),
        ),
      }),
    )
    .output(ExperimentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
    .output(FlagDefaultsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        tags: v.pipe(
          v.array(v.string()),
          v.description('A list of default tags for each flag'),
          v.metadata({ examples: [['tag-1', 'tag-2']] }),
        ),
        temporary: v.pipe(
          v.boolean(),
          v.description('Whether the flag should be temporary by default'),
          v.metadata({ examples: [true] }),
        ),
        booleanDefaults: BooleanFlagDefaultsSchema,
        defaultClientSideAvailability: v.pipe(
          DefaultClientSideAvailabilitySchema,
          v.description('Which client-side SDK types can use this flag by default.'),
        ),
      }),
    )
    .output(UpsertPayloadRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        body: JSONPatchSchema,
      }),
    )
    .output(UpsertPayloadRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
        }),
      )
      .output(FlagConfigApprovalRequestsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment describing the approval request'),
              v.metadata({ examples: ['optional comment'] }),
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description("A brief description of the changes you're requesting"),
            v.metadata({ examples: ['Requesting to update targeting'] }),
          ),
          instructions: v.pipe(
            InstructionsSchema,
            v.description(
              'List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions.',
            ),
            v.metadata({
              examples: [
                '[{"kind": "addTargets", "values": [ "context-key-123abc"], "variationId": "ce67d625-a8b9-4fb5-a344-ab909d9d4f4d" }]',
              ],
            }),
          ),
          notifyMemberIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'An array of member IDs. These members are notified to review the approval request.',
              ),
              v.metadata({ examples: [['1234a56b7c89d012345e678f']] }),
            ),
          ),
          notifyTeamKeys: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'An array of team keys. The members of these teams are notified to review the approval request.',
              ),
              v.metadata({ examples: [['example-reviewer-team']] }),
            ),
          ),
          executionDate: v.optional(
            v.pipe(
              UnixMillisSchema,
              v.description('Timestamp for when instructions will be executed'),
              v.metadata({ examples: ['1653926400000'] }),
            ),
          ),
          operatingOnId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
              ),
              v.metadata({ examples: ['6297ed79dee7dc14e1f9a80c'] }),
            ),
          ),
          integrationConfig: v.optional(
            v.pipe(
              FormVariableConfigSchema,
              v.description(
                'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
              ),
            ),
          ),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopy:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(
            v.string(),
            v.description('The environment key for the target environment'),
          ),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment describing the approval request'),
              v.metadata({ examples: ['optional comment'] }),
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description('A brief description of your changes'),
            v.metadata({ examples: ['copy flag settings to another environment'] }),
          ),
          notifyMemberIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'An array of member IDs. These members are notified to review the approval request.',
              ),
              v.metadata({ examples: [['1234a56b7c89d012345e678f']] }),
            ),
          ),
          notifyTeamKeys: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'An array of team keys. The members of these teams are notified to review the approval request.',
              ),
              v.metadata({ examples: [['example-reviewer-team']] }),
            ),
          ),
          source: v.pipe(SourceFlagSchema, v.description('The flag to copy')),
          includedActions: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'updateOn',
                  'updateFallthrough',
                  'updateOffVariation',
                  'updateRules',
                  'updateTargets',
                  'updatePrerequisites',
                ]),
              ),
              v.description(
                'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
              ),
              v.metadata({ examples: [['updateOn']] }),
            ),
          ),
          excludedActions: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'updateOn',
                  'updateFallthrough',
                  'updateOffVariation',
                  'updateRules',
                  'updateTargets',
                  'updatePrerequisites',
                ]),
              ),
              v.description(
                'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
              ),
              v.metadata({ examples: [['updateOn']] }),
            ),
          ),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The approval ID')),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApply:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment about the approval request'),
              v.metadata({ examples: ['Looks good, thanks for updating'] }),
            ),
          ),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviews:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
          kind: v.optional(
            v.pipe(
              v.picklist(['approve', 'comment', 'decline']),
              v.description('The type of review for this approval request'),
              v.metadata({ examples: ['approve'] }),
            ),
          ),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment about the approval request'),
              v.metadata({ examples: ['Looks good, thanks for updating'] }),
            ),
          ),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(FlagFollowersGetRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          memberId: v.pipe(
            v.string(),
            v.description(
              'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          memberId: v.pipe(
            v.string(),
            v.description(
              'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
        }),
      )
      .output(FeatureFlagScheduledChangesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          ignoreConflicts: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
              ),
            ),
          ),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment describing the scheduled changes'),
              v.metadata({ examples: ['optional comment'] }),
            ),
          ),
          executionDate: v.pipe(
            UnixMillisSchema,
            v.description('When the scheduled changes should be executed'),
            v.metadata({ examples: ['1636558831870'] }),
          ),
          instructions: v.pipe(
            InstructionsSchema,
            v.description(
              'The actions to perform on the execution date for these scheduled changes. This should be an array with a single object that looks like <code>{"kind": "scheduled_action"}</code>. Supported scheduled actions include any semantic patch instructions available when updating a feature flag.',
            ),
            v.metadata({ examples: ['[ { "kind": "turnFlagOn" }]'] }),
          ),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The scheduled change id')),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The scheduled change id')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          id: v.pipe(v.string(), v.description('The scheduled change ID')),
          ignoreConflicts: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
              ),
            ),
          ),
          comment: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional comment describing the update to the scheduled changes'),
              v.metadata({ examples: ['optional comment'] }),
            ),
          ),
          instructions: v.pipe(
            InstructionsSchema,
            v.description(
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
            ),
            v.metadata({
              examples: [
                '[ { "kind": "replaceScheduledChangesInstructions", "value": [ { "kind": "turnFlagOff" } ] } ]',
              ],
            }),
          ),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
            ),
          ),
        ),
        limit: v.optional(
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
            v.description('The maximum number of workflows to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
      }),
    )
    .output(CustomWorkflowsListingOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      v.object({
        templateKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The template key to apply as a starting point for the new workflow'),
          ),
        ),
        dryRun: v.optional(
          v.pipe(v.boolean(), v.description('Whether to call the endpoint in dry-run mode')),
        ),
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        maintainerId: v.optional(
          v.pipe(
            ObjectIdSchema,
            v.description('The ID of the workflow maintainer. Defaults to the workflow creator.'),
            v.metadata({ examples: ['12ab3c45de678910abc12345'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The workflow name'),
          v.metadata({ examples: ['Progressive rollout starting in two days'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The workflow description'),
            v.metadata({ examples: ['Turn flag on for 10% of users each day'] }),
          ),
        ),
        stages: v.optional(
          v.pipe(v.array(StageInputSchema), v.description('A list of the workflow stages')),
        ),
      }),
    )
    .output(CustomWorkflowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          workflowId: v.pipe(v.string(), v.description('The workflow ID')),
        }),
      )
      .output(CustomWorkflowOutputSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          workflowId: v.pipe(v.string(), v.description('The workflow id')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssues:
    t.procedure
      .input(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          flagKey: v.pipe(v.string(), v.description('The migration flag key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          instructions: v.pipe(
            InstructionsSchema,
            v.description(
              'Semantic patch instructions. The same ones that are valid for flags are valid here.',
            ),
          ),
          comment: v.optional(v.string()),
        }),
      )
      .output(v.array(MigrationSafetyIssueRepSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyRelease: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
        releaseVariationId: v.optional(
          v.pipe(v.string(), v.description('The variation id to release to across all phases')),
        ),
        releasePipelineKey: v.pipe(
          v.string(),
          v.description('The key of the release pipeline to attach the flag to'),
        ),
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseId: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
        phaseId: v.pipe(v.string(), v.description('The phase ID')),
        status: v.optional(
          v.pipe(
            PhaseStatusSchema,
            v.description('Status of the phase'),
            v.metadata({ examples: ['Started'] }),
          ),
        ),
        audiences: v.optional(
          v.pipe(
            v.array(PipelineReleaseAudienceConfigInputSchema),
            v.description('Extra configuration for audiences required upon phase initialization.'),
          ),
        ),
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
            ),
          ),
        ),
      }),
    )
    .output(LayerCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        key: v.pipe(
          v.string(),
          v.description('Unique identifier for the layer'),
          v.metadata({ examples: ['checkout-flow'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Layer name'),
          v.metadata({ examples: ['Checkout Flow'] }),
        ),
        description: v.pipe(v.string(), v.description('The checkout flow for the application')),
      }),
    )
    .output(LayerRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyLayersLayerKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        layerKey: v.pipe(v.string(), v.description('The layer key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the update'),
            v.metadata({ examples: ['Optional comment'] }),
          ),
        ),
        environmentKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment key used for making environment specific updates. For example, updating the reservation of an experiment',
            ),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        instructions: v.pipe(
          InstructionsSchema,
          v.description(
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          ),
          v.metadata({ examples: ['[{"kind": "updateName", "name": "Updated layer name"}]'] }),
        ),
      }),
    )
    .output(LayerRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This parameter is reserved for future use and is not currently supported on this endpoint.',
            ),
          ),
        ),
        limit: v.optional(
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
              'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
            ),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
        ),
      }),
    )
    .output(MetricGroupCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        key: v.pipe(
          v.string(),
          v.description('A unique key to reference the metric group'),
          v.metadata({ examples: ['metric-group-key-123abc'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for the metric group'),
          v.metadata({ examples: ['My metric group'] }),
        ),
        kind: v.pipe(
          v.picklist(['funnel', 'standard']),
          v.description('The type of the metric group'),
          v.metadata({ examples: ['funnel'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the metric group'),
            v.metadata({ examples: ['Description of the metric group'] }),
          ),
        ),
        maintainerId: v.pipe(
          v.string(),
          v.description('The ID of the member who maintains this metric group'),
          v.metadata({ examples: ['569fdeadbeef1644facecafe'] }),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for the metric group'),
          v.metadata({ examples: [['ops']] }),
        ),
        metrics: v.pipe(
          v.array(MetricInMetricGroupInputSchema),
          v.description('An ordered list of the metrics in this metric group'),
        ),
      }),
    )
    .output(MetricGroupRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        ),
      }),
    )
    .output(MetricGroupRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
        body: JSONPatchSchema,
      }),
    )
    .output(MetricGroupRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            ),
          ),
        ),
        limit: v.optional(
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
            v.description('The maximum number of items to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
      }),
    )
    .output(ReleasePipelineCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The release pipeline description'),
            v.metadata({ examples: ['Standard pipeline to roll out to production'] }),
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description('The unique identifier of this release pipeline'),
          v.metadata({ examples: ['standard-pipeline'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the release pipeline'),
          v.metadata({ examples: ['Standard Pipeline'] }),
        ),
        phases: v.pipe(
          v.array(CreatePhaseInputSchema),
          v.description(
            'A logical grouping of one or more environments that share attributes for rolling out changes',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of tags for this release pipeline'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
        isProjectDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not the newly created pipeline should be set as the default pipeline for this project',
            ),
          ),
        ),
        isLegacy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the pipeline is enabled for Release Automation.'),
          ),
        ),
      }),
    )
    .output(ReleasePipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
      }),
    )
    .output(ReleasePipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The release pipeline description'),
            v.metadata({ examples: ['Standard pipeline to roll out to production'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the release pipeline'),
          v.metadata({ examples: ['Standard Pipeline'] }),
        ),
        phases: v.pipe(
          v.array(CreatePhaseInputSchema),
          v.description(
            'A logical grouping of one or more environments that share attributes for rolling out changes',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of tags for this release pipeline'),
            v.metadata({ examples: [['example-tag']] }),
          ),
        ),
      }),
    )
    .output(ReleasePipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleases: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The pipeline key')),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
            ),
          ),
        ),
        limit: v.optional(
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
            v.description('The maximum number of items to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
      }),
    )
    .output(PipelineReleaseProgressionCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PublicIpList: t.procedure.output(IpListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Roles: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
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
            v.description('The maximum number of custom roles to return. Defaults to 20.'),
          ),
          offset: v.pipe(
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
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    )
    .output(CustomRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(CustomRolePostSchema)
    .output(CustomRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesCustomRoleKey: t.procedure
    .input(
      v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key or ID')) }),
    )
    .output(CustomRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesCustomRoleKey: t.procedure
    .input(v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RolesCustomRoleKey: t.procedure
    .input(
      v.object({
        customRoleKey: v.pipe(v.string(), v.description('The custom role key')),
        patch: v.pipe(
          JSONPatchSchema,
          v.description('A JSON patch representation of the change to make'),
        ),
        comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
      }),
    )
    .output(CustomRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        limit: v.optional(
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
            v.description('The number of segments to return. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
            ),
          ),
        ),
      }),
    )
    .output(UserSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for the segment'),
          v.metadata({ examples: ['Example segment'] }),
        ),
        key: v.pipe(
          v.string(),
          v.description('A unique key used to reference the segment'),
          v.metadata({ examples: ['segment-key-123abc'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("A description of the segment's purpose"),
            v.metadata({ examples: ['Bundle our sample customers together'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the segment'),
            v.metadata({ examples: [['testing']] }),
          ),
        ),
        unbounded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        unboundedContextKind: v.optional(
          v.pipe(
            v.string(),
            v.description('For big segments, the targeted context kind.'),
            v.metadata({ examples: ['device'] }),
          ),
        ),
      }),
    )
    .output(UserSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    )
    .output(UserSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        dryRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
            ),
          ),
        ),
        patch: v.pipe(
          JSONPatchSchema,
          v.description('A JSON patch representation of the change to make'),
        ),
        comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
      }),
    )
    .output(UserSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContexts: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        included: v.optional(SegmentUserListSchema),
        excluded: v.optional(SegmentUserListSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        contextKey: v.pipe(v.string(), v.description('The context key')),
      }),
    )
    .output(BigSegmentTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExports: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportID: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        exportID: v.pipe(v.string(), v.description('The export ID')),
      }),
    )
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImports: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportID: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        importID: v.pipe(v.string(), v.description('The import ID')),
      }),
    )
    .output(ImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsers: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        included: v.optional(SegmentUserListSchema),
        excluded: v.optional(SegmentUserListSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
      }),
    )
    .output(BigSegmentTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    )
    .output(ExpiringTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of changes'),
            v.metadata({ examples: ['optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          v.array(PatchSegmentExpiringTargetInstructionSchema),
          v.description('Semantic patch instructions for the desired changes to the resource'),
          v.metadata({
            examples: [
              [
                {
                  contextKey: 'user@email.com',
                  contextKind: 'user',
                  kind: 'updateExpiringTarget',
                  targetType: 'included',
                  value: 1587582000000,
                  version: 0,
                },
              ],
            ],
          }),
        ),
      }),
    )
    .output(ExpiringTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of changes'),
            v.metadata({ examples: ['optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          v.array(PatchSegmentInstructionSchema),
          v.description('Semantic patch instructions for the desired changes to the resource'),
          v.metadata({
            examples: [
              [
                {
                  kind: 'updateExpireUserTargetDate',
                  targetType: 'included',
                  userKey: 'user-key-123abc',
                  value: 1587582000000,
                  version: 0,
                },
              ],
            ],
          }),
        ),
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Teams: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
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
            v.description('The number of teams to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    )
    .output(TeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Teams: t.procedure
    .input(
      v.object({
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        ),
        customRoleKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of custom role keys the team will access'),
            v.metadata({ examples: [['example-role1', 'example-role2']] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the team'),
            v.metadata({ examples: ['An example team'] }),
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description('The team key'),
          v.metadata({ examples: ['team-key-123abc'] }),
        ),
        memberIDs: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of member IDs who belong to the team'),
            v.metadata({ examples: [['12ab3c45de678910fgh12345']] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name for the team'),
          v.metadata({ examples: ['Example team'] }),
        ),
        permissionGrants: v.optional(
          v.pipe(
            v.array(PermissionGrantInputSchema),
            v.description(
              'A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role.',
            ),
          ),
        ),
        roleAttributes: v.optional(
          v.pipe(
            RoleAttributeMapSchema,
            v.description('A map of role attributes for the team'),
            v.metadata({ examples: ['{"developerProjectKey": ["default"]}'] }),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Teams: t.procedure
    .input(TeamsPatchInputSchema)
    .output(BulkEditTeamsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKey: t.procedure
    .input(
      v.object({
        teamKey: v.pipe(v.string(), v.description('The team key.')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TeamsTeamKey: t.procedure
    .input(v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TeamsTeamKey: t.procedure
    .input(
      v.object({
        teamKey: v.pipe(v.string(), v.description('The team key')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the update'),
            v.metadata({ examples: ['Optional comment about the update'] }),
          ),
        ),
        instructions: v.pipe(
          InstructionsSchema,
          v.description(
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
          ),
          v.metadata({
            examples: [
              '[ { "kind": "updateDescription", "value": "New description for the team" } ]',
            ],
          }),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyMaintainers: t.procedure
    .input(
      v.object({
        teamKey: v.pipe(v.string(), v.description('The team key')),
        limit: v.optional(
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
            v.description('The number of maintainers to return in the response. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
      }),
    )
    .output(TeamMaintainersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TeamsTeamKeyMembers: t.procedure
    .input(v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) }))
    .output(TeamImportsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyRoles: t.procedure
    .input(
      v.object({
        teamKey: v.pipe(v.string(), v.description('The team key')),
        limit: v.optional(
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
            v.description('The number of roles to return in the response. Defaults to 20.'),
          ),
        ),
        offset: v.optional(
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
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        ),
      }),
    )
    .output(TeamCustomRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Templates: t.procedure
    .input(
      v.partial(
        v.object({
          summary: v.pipe(
            v.boolean(),
            v.description(
              'Whether the entire template object or just a summary should be returned',
            ),
          ),
          search: v.pipe(
            v.string(),
            v.description('The substring in either the name or description of a template'),
          ),
        }),
      ),
    )
    .output(WorkflowTemplatesListingOutputRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Templates: t.procedure
    .input(CreateWorkflowTemplateInputSchema)
    .output(WorkflowTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TemplatesTemplateKey: t.procedure
    .input(v.object({ templateKey: v.pipe(v.string(), v.description('The template key')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tokens: t.procedure
    .input(
      v.partial(
        v.object({
          showAll: v.pipe(
            v.boolean(),
            v.description(
              "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
            ),
          ),
          limit: v.pipe(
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
            v.description('The number of access tokens to return in the response. Defaults to 25.'),
          ),
          offset: v.pipe(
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
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    )
    .output(TokensSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tokens: t.procedure
    .input(AccessTokenPostSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TokensId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the access token')) }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TokensId: t.procedure
    .input(
      v.object({ id: v.pipe(v.string(), v.description('The ID of the access token to update')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the access token to update')),
        body: JSONPatchSchema,
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokensIdReset: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the access token to update')),
        expiry: v.optional(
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
              'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
            ),
          ),
        ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageAiRuns: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description(
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideContexts: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideMau: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEvents: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          eventKind: v.pipe(
            v.string(),
            v.description(
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            ),
          ),
          destinationKind: v.pipe(
            v.string(),
            v.description(
              'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    )
    .output(DataExportSeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        ),
        tz: v.optional(
          v.pipe(
            v.string(),
            v.description('The timezone to use for breaks between days when returning daily data.'),
          ),
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEventsType: t.procedure
    .input(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The type of event to retrieve. Must be either `received` or `published`.'),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationEvents: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          eventKey: v.pipe(
            v.string(),
            v.description(
              'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
            ),
          ),
          eventKind: v.pipe(
            v.string(),
            v.description(
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationKeys: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          experimentId: v.pipe(
            v.string(),
            v.description(
              'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMau: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
          project: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
            ),
          ),
          environment: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
            ),
          ),
          sdktype: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
            ),
          ),
          sdk: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'If specified, filters results to either anonymous or nonanonymous users.',
            ),
          ),
          groupby: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauBycategory: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauSdks: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
            ),
          ),
          sdktype: v.pipe(
            v.string(),
            v.description(
              'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
            ),
          ),
        }),
      ),
    )
    .output(SdkListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityErrors: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityLogs: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilitySessions: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityTraces: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsAll: t.procedure
    .input(
      v.partial(
        v.object({
          environmentId: v.pipe(v.string(), v.description('Filter to a specific environment ID.')),
          projectId: v.pipe(v.string(), v.description('Filter to a specific project ID.')),
          sdkName: v.pipe(v.string(), v.description('Filter to a specific SDK name.')),
          sdkType: v.pipe(
            v.string(),
            v.description(
              "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
            ),
          ),
          sdkAppId: v.pipe(v.string(), v.description('Filter to a specific SDK application ID.')),
          connectionType: v.pipe(
            v.string(),
            v.description("Filter to a specific connection type (for example, 'direct', 'proxy')."),
          ),
        }),
      ),
    )
    .output(v.array(SdkVersionDetailsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsDetails: t.procedure
    .output(v.array(SdkVersionDetailsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServersideContexts: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServiceConnections: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          connectionType: v.pipe(
            v.string(),
            v.description(
              'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
            ),
          ),
          relayVersion: v.pipe(
            v.string(),
            v.description(
              'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description(
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
            ),
          ),
          sdkAppId: v.pipe(
            v.string(),
            v.description(
              'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepFloatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSource: t.procedure
    .input(
      v.object({
        source: v.pipe(
          v.string(),
          v.description(
            'The source of streaming connections to describe. Must be either `client` or `server`.',
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        ),
        tz: v.optional(
          v.pipe(
            v.string(),
            v.description('The timezone to use for breaks between days when returning daily data.'),
          ),
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceBysdkversion: t.procedure
    .input(
      v.object({
        source: v.pipe(
          v.string(),
          v.description(
            'The source of streaming connections to describe. Must be either `client` or `server`.',
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        ),
        tz: v.optional(
          v.pipe(
            v.string(),
            v.description('The timezone to use for breaks between days when returning daily data.'),
          ),
        ),
        sdk: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If included, this filters the returned series to only those that match this SDK name.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If included, this filters the returned series to only those that match this SDK version.',
            ),
          ),
        ),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceSdkversions: t.procedure
    .input(
      v.object({
        source: v.pipe(
          v.string(),
          v.description(
            'The source of streaming connections to describe. Must be either `client` or `server`.',
          ),
        ),
      }),
    )
    .output(SdkVersionListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalContexts: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalMau: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageVegaAi: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageWarehouseExport: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          destinationKind: v.pipe(
            v.string(),
            v.description(
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
            ),
          ),
          destination: v.pipe(
            v.string(),
            v.description(
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    )
    .output(DataExportSeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserSearchProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        q: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Full-text search for users based on name, first name, last name, e-mail address, or key',
            ),
          ),
        ),
        limit: v.optional(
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
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            ),
          ),
        ),
        searchAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
            ),
          ),
        ),
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        limit: v.optional(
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
            v.description('The number of elements to return per page'),
          ),
        ),
        searchAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            ),
          ),
        ),
      }),
    )
    .output(UsersRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
      }),
    )
    .output(UserRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlags: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
      }),
    )
    .output(UserFlagSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    )
    .output(UserFlagSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        setting: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The variation value to set for the context. Must match the flag's variation type.",
            ),
            v.metadata({ examples: ['existing_variation_value_to_use'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the change'),
            v.metadata({ examples: ['make sure this context experiences a specific variation'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment describing the change'),
            v.metadata({ examples: ['optional comment'] }),
          ),
        ),
        instructions: v.pipe(
          v.array(InstructionUserRequestSchema),
          v.description('The instructions to perform when updating'),
        ),
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure.output(VersionsRepSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Webhooks: t.procedure.output(WebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Webhooks: t.procedure
    .input(WebhookPostSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook')) }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook to delete')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2WebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the webhook to update')),
        body: JSONPatchSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      v.partial(
        v.object({
          kind: v.array(v.string()),
          pre: v.string(),
          archived: v.boolean(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          asOf: v.string(),
        }),
      ),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEventsProjectsRanking: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        to: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        source: v.optional(v.string(), 'streaming'),
        dimension: v.optional(v.string(), 'project'),
        projectKey: v.optional(v.array(v.string())),
        search: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
      }),
    )
    .output(DataExportProjectRankingRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(v.object({ projectKey: v.string(), configKey: v.string() }))
    .output(AIConfigTargetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        configKey: v.string(),
        comment: v.optional(v.pipe(v.string(), v.description('A comment describing the change'))),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        instructions: v.pipe(
          v.array(v.any()),
          v.description('The semantic patch instructions to apply'),
        ),
      }),
    )
    .output(AIConfigTargetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        sort: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
      }),
    )
    .output(AIConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        description: v.pipe(
          v.optional(v.string(), ''),
          v.description('A description of the agent config'),
        ),
        key: v.pipe(v.string(), v.description('A unique key for the agent config')),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['agent', 'completion', 'judge']), 'completion'),
          v.description('The agent config mode'),
        ),
        name: v.pipe(v.string(), v.description('A human-readable name for the agent config')),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for this resource'))),
        viewKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Keys of the views to add the agent config to'),
          ),
        ),
        defaultVariation: v.optional(AIConfigVariationPostSchema),
        evaluationMetricKey: v.optional(
          v.pipe(v.string(), v.description('Evaluation metric key for this config')),
        ),
        isInverted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\n**Required for a custom judge.** A custom judge has `mode` set to `judge` and a `key` that is not a built-in judge key. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. For a built-in judge key, this field is optional, and the API always uses the built-in direction.\n\nDo not send this field when `mode` is `agent` or `completion`.\n\nThis field is not in the schema's `required` list, because only custom judges need it.\n\nThe API returns a `400` error in these cases:\n- `isInverted is required for a custom judge: ...`: You create a custom judge without this field. Send `true` or `false`.\n- `isInverted is only supported for judge mode`: You send this field and `mode` is `agent` or `completion`. Remove the field, or set `mode` to `judge`.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        defaultThreshold: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. Omit it to create the judge with no threshold.\n\nSend this field only when `mode` is `judge`.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: The default variation uses classifier rules.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
            ),
            v.metadata({ examples: [0.9] }),
          ),
        ),
      }),
    )
    .output(AIConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(v.object({ projectKey: v.string(), configKey: v.string() }))
    .output(AIConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(v.object({ projectKey: v.string(), configKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        configKey: v.string(),
        defaultVariationKey: v.optional(
          v.pipe(v.string(), v.description('Key of the variation this config serves by default')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the agent config')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the agent config')),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for this resource'))),
        evaluationMetricKey: v.optional(
          v.pipe(v.string(), v.description('Evaluation metric key for this config')),
        ),
        isInverted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nSend this field only when the agent config's `mode` is `judge`. If you omit it, the current direction does not change. For a built-in judge key, the API always returns the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`.\n\nThe API returns a `400` error in these cases:\n- `isInverted is only supported for judge mode`: You send this field and the agent config's `mode` is `agent` or `completion`. Remove the field.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        defaultThreshold: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. If you omit it, the current threshold does not change. To remove the threshold, send `clearDefaultThreshold` instead.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and the agent config's `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: Every active variation of the judge uses classifier rules. Archived variations don't count.\n- `Threshold can't be set and cleared in the same request`: You send this field and `clearDefaultThreshold: true`.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
            ),
            v.metadata({ examples: [0.9] }),
          ),
        ),
        clearDefaultThreshold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` to remove the judge's threshold. Don't send it with `defaultThreshold`.\n\nThe API returns a `400` error with `Threshold is not supported` when thresholds are not available for your account.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AIConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariations: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        configKey: v.string(),
        classifiers: v.optional(
          v.pipe(
            v.array(ClassifierSchema),
            v.description(
              'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Human-readable description of this variation')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Returns the description for the agent. This is only returned for agent variations.',
            ),
          ),
        ),
        instructions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Returns the instructions for the agent. This is only returned for agent variations.',
            ),
          ),
        ),
        key: v.pipe(v.string(), v.description('A unique key for the variation')),
        messages: v.optional(
          v.pipe(v.array(MessageSchema), v.description('The prompt messages for this variation')),
        ),
        model: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('A human-readable name for the variation')),
        modelConfigKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
            ),
            v.metadata({ examples: ['OpenAI.gpt-4.1'] }),
          ),
        ),
        modelConfigVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The exact model config version to set this variation to. Requires modelConfigKey to be\nset, and the version must exist for that model config. When omitted, the variation\nrecords the model config's current (latest) version.\n",
            ),
          ),
        ),
        outputFormat: v.optional(
          v.pipe(
            v.any(),
            v.description('JSON Schema defining the structured output format for the variation.'),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(VariationToolPostSchema),
            v.description(
              'List of tools to use for this variation. The latest version of the tool will be used.',
            ),
          ),
        ),
        toolKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of tool keys to use for this variation. The latest version of the tool will be used.',
            ),
          ),
        ),
        skills: v.optional(
          v.pipe(
            v.array(VariationSkillPostSchema),
            v.description('List of agent skills to attach to this variation.'),
          ),
        ),
        judgeConfiguration: v.optional(JudgeConfigurationSchema),
      }),
    )
    .output(AIConfigVariationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }))
    .output(AIConfigVariationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        configKey: v.string(),
        variationKey: v.string(),
        classifiers: v.optional(
          v.pipe(
            v.array(ClassifierSchema),
            v.description(
              'Replaces classifier rules on a judge variation. An empty array clears them. When this array is\nnon-empty, messages must be empty.\n',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable description of what this patch changes'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description for agent when the config is in agent mode.'),
          ),
        ),
        instructions: v.optional(
          v.pipe(
            v.string(),
            v.description('Instructions for agent when the config is in agent mode.'),
          ),
        ),
        messages: v.optional(
          v.pipe(v.array(MessageSchema), v.description('The prompt messages for this variation')),
        ),
        model: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            ),
          ),
        ),
        modelConfigKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
            ),
            v.metadata({ examples: ['OpenAI.gpt-4.1'] }),
          ),
        ),
        modelConfigVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The exact model config version to set this variation to. Requires modelConfigKey to be\nset (either in this patch or already on the variation), and the version must exist for\nthat model config. When omitted, the variation keeps the version it is currently set to,\nunless the patch changes modelConfigKey, in which case the variation records the new\nmodel config's current (latest) version.\n",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the variation')),
        ),
        outputFormat: v.optional(
          v.pipe(
            v.any(),
            v.description('JSON Schema defining the structured output format for the variation.'),
          ),
        ),
        published: v.optional(
          v.pipe(v.boolean(), v.description('Whether to publish this version of the variation')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['archived', 'published']),
            v.description(
              'The state to move the variation to. Omit this field to keep the current state.\n- `archived`: Archive a published variation. You cannot archive a variation that is already archived. You also cannot archive the only variation of an agent config. An agent config itself cannot be archived.\n- `published`: Restore an archived variation. You cannot publish a variation that is already published.\n',
            ),
            v.metadata({ examples: ['archived'] }),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(VariationToolPostSchema),
            v.description(
              'List of tools to use for this variation. The latest version of the tool will be used.',
            ),
          ),
        ),
        toolKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of tool keys to use for this variation. The latest version of the tool will be used.',
            ),
          ),
        ),
        skills: v.optional(
          v.pipe(
            v.array(VariationSkillPostSchema),
            v.description(
              'List of agent skills to attach to this variation. Replaces the current attachments.',
            ),
          ),
        ),
        judgeConfiguration: v.optional(JudgeConfigurationSchema),
      }),
    )
    .output(AIConfigVariationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsQuickStats: t.procedure
    .input(v.object({ projectKey: v.string(), env: v.string() }))
    .output(QuickStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetrics: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        configKey: v.string(),
        from: v.pipe(v.number(), v.integer()),
        to: v.pipe(v.number(), v.integer()),
        env: v.string(),
        contextKind: v.optional(v.string()),
        contextKey: v.optional(v.string()),
        includeShadow: v.optional(v.boolean()),
      }),
    )
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariation: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        configKey: v.string(),
        from: v.pipe(v.number(), v.integer()),
        to: v.pipe(v.number(), v.integer()),
        env: v.string(),
        contextKind: v.optional(v.string()),
        contextKey: v.optional(v.string()),
        includeShadow: v.optional(v.boolean()),
      }),
    )
    .output(MetricsByVariationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        keys: v.pipe(
          v.array(v.string()),
          v.description(
            'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
          ),
          v.metadata({ examples: [['OpenAI.gpt-image-2']] }),
        ),
      }),
    )
    .output(RestrictedModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        keys: v.pipe(
          v.array(v.string()),
          v.description(
            'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
          ),
          v.metadata({ examples: [['OpenAI.gpt-image-2']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        restricted: v.optional(v.boolean()),
        sort: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(v.array(ModelConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Human readable name of the model'),
          v.metadata({ examples: ['GPT Image 2'] }),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'Unique key for the model config in the project, in the format `Provider.model-id`. Config variations reject other formats. Keys of global catalog models are reserved.',
          ),
          v.metadata({ examples: ['OpenAI.gpt-image-2'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description("Model ID that the provider's API uses. Cannot be changed after creation."),
          v.metadata({ examples: ['gpt-image-2'] }),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The member ID of the maintainer. Not applied on create. To set the maintainer, update the model config after you create it.',
            ),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the team that maintains the model config. Not applied on create. To set the maintainer, update the model config after you create it.',
            ),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('Icon for the model'),
            v.metadata({ examples: ['openai'] }),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provider for the model. Use the provider prefix of `key`. Cannot be changed after creation.',
            ),
            v.metadata({ examples: ['OpenAI'] }),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            ),
          ),
        ),
        customParams: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the model config'),
            v.metadata({ examples: [['image']] }),
          ),
        ),
        costPerInputToken: v.optional(
          v.pipe(
            v.number(),
            v.description('Cost per input token in USD'),
            v.metadata({ examples: [0.000005] }),
          ),
        ),
        costPerOutputToken: v.optional(
          v.pipe(
            v.number(),
            v.description('Cost per output token in USD'),
            v.metadata({ examples: [0.00004] }),
          ),
        ),
        costPerCachedInputToken: v.optional(
          v.pipe(
            v.number(),
            v.description('Cost per cached input token in USD'),
            v.metadata({ examples: [0.00000125] }),
          ),
        ),
      }),
    )
    .output(ModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        modelConfigKey: v.string(),
        version: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(ModelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(v.object({ projectKey: v.string(), modelConfigKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        modelConfigKey: v.string(),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable provider model identifier. To use a different model identifier, create a new model config.',
            ),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable model provider. To use a different provider, create a new model config.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable name of the model'),
            v.metadata({ examples: ['GPT Image 2'] }),
          ),
        ),
        costPerInputToken: v.optional(
          v.pipe(
            v.number(),
            v.description('Cost per input token in USD'),
            v.metadata({ examples: [0.000005] }),
          ),
        ),
        costPerOutputToken: v.optional(
          v.pipe(
            v.number(),
            v.description('Cost per output token in USD'),
            v.metadata({ examples: [0.00004] }),
          ),
        ),
        costPerCachedInputToken: v.optional(
          v.pipe(
            v.number(),
            v.description('Cost per cached input token in USD'),
            v.metadata({ examples: [0.00000125] }),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            ),
          ),
        ),
        customParams: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the model config. Replaces the current tags.'),
            v.metadata({ examples: [['image']] }),
          ),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The member ID of the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both. An empty string removes the maintainer.',
            ),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the team to set as the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both.',
            ),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
      }),
    )
    .output(ModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersions: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        modelConfigKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ModelConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        sort: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
      }),
    )
    .output(AIToolsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        key: v.pipe(v.string(), v.description('A unique key for the tool')),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the tool'))),
        schema: v.pipe(
          v.object({}),
          v.description("JSON Schema defining the tool's parameters for LLM consumption"),
        ),
        customParameters: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Custom metadata and configuration for application-level use (not sent to LLM)',
            ),
            v.metadata({ examples: [{ requiresApproval: true, timeoutMs: 5000 }] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the tool. Tags can be used in custom role policies.'),
            v.metadata({ examples: [['support']] }),
          ),
        ),
      }),
    )
    .output(AIToolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyVersions: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        toolKey: v.string(),
        sort: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AIToolsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyReferences: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        toolKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ToolReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(v.object({ projectKey: v.string(), toolKey: v.string() }))
    .output(AIToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(v.object({ projectKey: v.string(), toolKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        toolKey: v.string(),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the tool'))),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description("JSON Schema defining the tool's parameters for LLM consumption"),
          ),
        ),
        customParameters: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Custom metadata and configuration for application-level use (not sent to LLM)',
            ),
            v.metadata({ examples: [{ requiresApproval: true, timeoutMs: 5000 }] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Replaces the tags on the tool. Tags can be used in custom role policies.',
            ),
            v.metadata({ examples: [['support']] }),
          ),
        ),
      }),
    )
    .output(AIToolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
      }),
    )
    .output(PromptSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        key: v.pipe(v.string(), v.description('A unique key for the prompt snippet')),
        name: v.pipe(v.string(), v.description('A human-readable name for the prompt snippet')),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the prompt snippet')),
        ),
        text: v.pipe(v.string(), v.description('The text content of the prompt snippet')),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for this resource'))),
      }),
    )
    .output(PromptSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(v.object({ projectKey: v.string(), snippetKey: v.string() }))
    .output(PromptSnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(v.object({ projectKey: v.string(), snippetKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        snippetKey: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the prompt snippet')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the prompt snippet')),
        ),
        text: v.optional(
          v.pipe(v.string(), v.description('The text content of the prompt snippet')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for this resource'))),
      }),
    )
    .output(PromptSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferences: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        snippetKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SnippetReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersions: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        snippetKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PromptSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(AgentSkillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        key: v.pipe(
          v.string(),
          v.description(
            "A unique key for the agent skill. The key must match `^[a-z0-9][a-z0-9-]*$`: it can only contain lowercase letters, numbers, or '-', and must start with a lowercase letter or number. The key can be at most 64 characters, and Windows reserved file names (`con`, `prn`, `aux`, `nul`, `com0`-`com9`, and `lpt0`-`lpt9`) aren't allowed.",
          ),
          v.metadata({ examples: ['pdf-extraction'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable name of the agent skill.'),
          v.metadata({ examples: ['PDF extraction'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable description of what the agent skill does.'),
            v.metadata({ examples: ['Extracts text and tables from PDF files.'] }),
          ),
        ),
        markdown: v.pipe(
          v.string(),
          v.description('The verbatim SKILL.md content of the agent skill'),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for the agent skill. Tags can be used in custom role policies.'),
            v.metadata({ examples: [['documents']] }),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(SkillToolRefSchema),
            v.description(
              'AI tools in the same project to pin to the agent skill, in the order they reach the agent. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
            ),
            v.metadata({
              examples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]],
            }),
          ),
        ),
      }),
    )
    .output(AgentSkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(v.object({ projectKey: v.string(), skillKey: v.string() }))
    .output(AgentSkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(v.object({ projectKey: v.string(), skillKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        skillKey: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable name of the agent skill.'),
            v.metadata({ examples: ['PDF extraction'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable description of what the agent skill does.'),
            v.metadata({ examples: ['Extracts text and tables from PDF files.'] }),
          ),
        ),
        markdown: v.optional(
          v.pipe(v.string(), v.description('The verbatim SKILL.md content of the agent skill')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this resource'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this resource'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Replaces the tags on the agent skill. Tags can be used in custom role policies. Changing only the tags does not create a new version.',
            ),
            v.metadata({ examples: [['documents']] }),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(SkillToolRefSchema),
            v.description(
              'Replaces the AI tools pinned to the agent skill, in the order they reach the agent. Leave it out to keep the current tools, or send an empty array to remove them all. A change to the tools or their order creates a new version. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
            ),
            v.metadata({
              examples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]],
            }),
          ),
        ),
      }),
    )
    .output(AgentSkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferences: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        skillKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AgentSkillReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersions: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        skillKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AgentSkillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
      }),
    )
    .output(AgentGraphsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        key: v.pipe(v.string(), v.description('A unique key for the agent graph')),
        name: v.pipe(v.string(), v.description('A human-readable name for the agent graph')),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the agent graph')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the member who maintains this agent graph'),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the team that maintains this agent graph'),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        rootConfigKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The config key of the root node. A missing root implies a newly created graph with metadata only.',
            ),
          ),
        ),
        edges: v.optional(
          v.pipe(
            v.array(AgentGraphEdgePostSchema),
            v.description(
              'The edges in the graph. If edges or rootConfigKey is present, both must be present.',
            ),
          ),
        ),
      }),
    )
    .output(AgentGraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(v.object({ projectKey: v.string(), graphKey: v.string() }))
    .output(AgentGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(v.object({ projectKey: v.string(), graphKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        graphKey: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the agent graph')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the agent graph')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer.',
            ),
            v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the team that maintains this agent graph. Pass an empty string to remove maintainer.',
            ),
            v.metadata({ examples: ['example-team-key'] }),
          ),
        ),
        rootConfigKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The config key of the root node. If present, edges must also be present.',
            ),
          ),
        ),
        edges: v.optional(
          v.pipe(
            v.array(AgentGraphEdgeSchema),
            v.description(
              'The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges.',
            ),
          ),
        ),
      }),
    )
    .output(AgentGraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
      }),
    )
    .output(AgentOptimizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        key: v.pipe(v.string(), v.description('A unique key for the agent optimization')),
        aiConfigKey: v.pipe(v.string(), v.description('The key of the agent config to optimize')),
        maxAttempts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The maximum number of attempts'),
        ),
        modelChoices: v.optional(v.pipe(v.array(v.string()), v.description('The models to try'))),
        judgeModel: v.pipe(v.string(), v.description('The model used to judge responses')),
        variableChoices: v.optional(
          v.pipe(v.array(v.any()), v.description('Sets of prompt variable values to try')),
        ),
        acceptanceStatements: v.optional(
          v.pipe(
            v.array(AgentOptimizationAcceptanceStatementSchema),
            v.description('Statements a response must satisfy to pass'),
          ),
        ),
        judges: v.optional(
          v.pipe(
            v.array(AgentOptimizationJudgeSchema),
            v.description('Judges that score each response'),
          ),
        ),
        userInputOptions: v.optional(
          v.pipe(v.array(v.string()), v.description('User inputs to test with')),
        ),
        groundTruthResponses: v.optional(
          v.pipe(v.array(v.string()), v.description('Expected responses to compare against')),
        ),
        metricKey: v.optional(
          v.pipe(v.string(), v.description('The key of the metric to optimize')),
        ),
        tokenLimit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of tokens to use'),
          ),
        ),
        variationKey: v.optional(
          v.pipe(v.string(), v.description('The key of the variation to start from')),
        ),
        label: v.optional(v.pipe(v.string(), v.description('A label for the optimization'))),
        latencyOptimization: v.optional(
          v.pipe(v.boolean(), v.description('Whether to optimize for lower latency')),
        ),
        tokenOptimization: v.optional(
          v.pipe(v.boolean(), v.description('Whether to optimize for lower token use')),
        ),
        autoCommit: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to save the best result as a new variation automatically'),
          ),
        ),
      }),
    )
    .output(AgentOptimizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(v.object({ projectKey: v.string(), optimizationKey: v.string() }))
    .output(AgentOptimizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(v.object({ projectKey: v.string(), optimizationKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        maxAttempts: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The maximum number of attempts')),
        ),
        modelChoices: v.optional(v.pipe(v.array(v.string()), v.description('The models to try'))),
        judgeModel: v.optional(
          v.pipe(v.string(), v.description('The model used to judge responses')),
        ),
        variableChoices: v.optional(
          v.pipe(v.array(v.any()), v.description('Sets of prompt variable values to try')),
        ),
        acceptanceStatements: v.optional(
          v.pipe(
            v.array(AgentOptimizationAcceptanceStatementSchema),
            v.description('Statements a response must satisfy to pass'),
          ),
        ),
        judges: v.optional(
          v.pipe(
            v.array(AgentOptimizationJudgeSchema),
            v.description('Judges that score each response'),
          ),
        ),
        userInputOptions: v.optional(
          v.pipe(v.array(v.string()), v.description('User inputs to test with')),
        ),
        groundTruthResponses: v.optional(
          v.pipe(v.array(v.string()), v.description('Expected responses to compare against')),
        ),
        metricKey: v.optional(
          v.pipe(v.string(), v.description('The key of the metric to optimize')),
        ),
        tokenLimit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of tokens to use'),
          ),
        ),
        variationKey: v.optional(
          v.pipe(v.string(), v.description('The key of the variation to start from')),
        ),
        label: v.optional(v.pipe(v.string(), v.description('A label for the optimization'))),
        latencyOptimization: v.optional(
          v.pipe(v.boolean(), v.description('Whether to optimize for lower latency')),
        ),
        tokenOptimization: v.optional(
          v.pipe(v.boolean(), v.description('Whether to optimize for lower token use')),
        ),
        autoCommit: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to save the best result as a new variation automatically'),
          ),
        ),
      }),
    )
    .output(AgentOptimizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        runId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the run this result belongs to'),
        ),
        agentOptimizationVersion: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The version of the agent optimization used'),
        ),
        iteration: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The iteration number within the run'),
        ),
        instructions: v.pipe(v.string(), v.description('The instructions used for this attempt')),
        userInput: v.pipe(v.string(), v.description('The user input used for this attempt')),
        parameters: v.optional(
          v.pipe(v.any(), v.description('The model parameters used for this attempt')),
        ),
      }),
    )
    .output(AgentOptimizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResults: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRuns: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AgentOptimizationRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunId: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        runId: v.pipe(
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
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResults: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        runId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultId: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        resultId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(AgentOptimizationResultStatusSchema),
        activity: v.optional(AgentOptimizationResultActivitySchema),
        completionResponse: v.optional(v.pipe(v.string(), v.description('The model response'))),
        variation: v.optional(v.pipe(v.any(), v.description('The variation that was tested'))),
        scores: v.optional(v.pipe(v.any(), v.description('The scores for the response'))),
        generationTokens: v.optional(
          v.pipe(v.any(), v.description('Token usage for generating the response')),
        ),
        evaluationTokens: v.optional(
          v.pipe(v.any(), v.description('Token usage for judging the response')),
        ),
        generationLatency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('How long the response took to generate'),
          ),
        ),
        evaluationLatencies: v.optional(
          v.pipe(v.any(), v.description('How long each evaluation took')),
        ),
        createdVariationKey: v.optional(
          v.pipe(v.string(), v.description('The key of the variation created from this result')),
        ),
      }),
    )
    .output(AgentOptimizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Announcements: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.picklist(['active', 'inactive', 'scheduled']),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GetAnnouncementsPublic200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Announcements: t.procedure
    .input(CreateAnnouncementBodySchema)
    .output(AnnouncementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AnnouncementsAnnouncementId: t.procedure
    .input(v.object({ announcementId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AnnouncementsAnnouncementId: t.procedure
    .input(v.object({ announcementId: v.string(), body: AnnouncementJSONPatchSchema }))
    .output(AnnouncementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.optional(v.string()),
        resourceKind: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ApprovalRequestSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        autoApplyApprovedChanges: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        bypassApprovalsForPendingChanges: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to skip approvals for pending changes'),
            v.metadata({ examples: [false] }),
          ),
        ),
        canApplyDeclinedChanges: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Allow applying the change as long as at least one person has approved'),
            v.metadata({ examples: [true] }),
          ),
        ),
        canReviewOwnRequest: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Allow someone who makes an approval request to apply their own change'),
            v.metadata({ examples: [false] }),
          ),
        ),
        environmentKey: v.string(),
        minNumApprovals: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If approvals are required for this environment'),
            v.metadata({ examples: [true] }),
          ),
        ),
        requiredApprovalTags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
            ),
            v.metadata({ examples: [['require-approval']] }),
          ),
        ),
        resourceKind: v.string(),
        serviceConfig: v.optional(
          v.pipe(
            v.any(),
            v.description('Arbitrary service-specific configuration'),
            v.metadata({ examples: [{}] }),
          ),
        ),
        serviceKind: v.optional(
          v.pipe(
            v.string(),
            v.description('Which service to use for managing approvals'),
            v.metadata({ examples: ['launchdarkly'] }),
          ),
        ),
        serviceKindConfigurationId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
            ),
            v.metadata({ examples: ['1ef45a85-218f-4428-a8b2-a97e5f56c258'] }),
          ),
        ),
      }),
    )
    .output(ApprovalRequestSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        sort: v.optional(v.picklist(['key', 'name', 'updatedAt'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        expand: v.optional(
          v.array(
            v.picklist([
              'flagsSummary',
              'segmentsSummary',
              'metricsSummary',
              'aiConfigsSummary',
              'resourceSummary',
            ]),
          ),
        ),
      }),
    )
    .output(ViewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        key: v.pipe(
          v.string(),
          v.description(
            'Unique key for the view within the account/project. The key is converted to lowercase when the view is created, so use the lowercase form to reference the view afterward.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Human-readable name for the view')),
        description: v.pipe(
          v.optional(v.string(), ''),
          v.description('Optional detailed description of the view'),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            ),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(v.string()), v.description('Tags associated with this view')),
        ),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        sort: v.optional(v.picklist(['key', 'name', 'updatedAt'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        expand: v.optional(
          v.array(
            v.picklist([
              'allFlags',
              'allSegments',
              'allMetrics',
              'allAIConfigs',
              'allResources',
              'maintainer',
              'flagsSummary',
              'segmentsSummary',
              'metricsSummary',
              'aiConfigsSummary',
              'resourceSummary',
            ]),
          ),
        ),
      }),
    )
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(v.object({ projectKey: v.string(), viewKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Human-readable name for the view'))),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional detailed description of the view')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            ),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(v.string()), v.description('Tags associated with this view')),
        ),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
        body: ViewLinkRequestSchema,
      }),
    )
    .output(LinkResourceSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
        body: ViewLinkRequestSchema,
      }),
    )
    .output(UnlinkResourceSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceType: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.picklist(['linkedAt', 'name']), 'linkedAt'),
        query: v.optional(v.string()),
        filter: v.optional(v.string()),
        expand: v.optional(v.array(v.picklist(['maintainer', 'resourceDetails']))),
      }),
    )
    .output(ViewLinkedResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
        resourceKey: v.string(),
        environmentId: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ViewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        flagKey: v.string(),
        environmentKey: v.string(),
        filter: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        _snapshot: v.optional(v.string()),
      }),
    )
    .output(EnvironmentReleaseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        flagKey: v.string(),
        environmentKey: v.string(),
        beforeRuleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Insert the newly created rule or phase rules before this rule. If\nomitted, append them to the end of the rule list.\n',
            ),
          ),
        ),
        originalVariationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'ID of the variation the release starts from. The release\ngradually moves traffic from it to the target variation, and\nmoves traffic back to it if the release reverts.\n',
          ),
        ),
        targetVariationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'ID of the variation being released. The release gradually moves\ntraffic to it from the original variation, and moves traffic back\nto the original variation if the release reverts.\n',
          ),
        ),
        releasePlanKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Key of an environment release plan in this environment. The plan\nsupplies `randomizationUnit`, `phases`, `metrics`, `advancementMode`,\nand `cleanupBehavior`, so omit them. Omit this field to configure\nthe release inline.\n',
            ),
          ),
        ),
        randomizationUnit: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Key of an existing, non-archived context kind in the project that\nthe release randomizes on, such as `user`. Each phase\'s rule must\ninclude the clause `{"contextKind": "<unit>", "attribute": "kind",\n"op": "in", "values": ["<unit>"]}`. Required unless `releasePlanKey`\nis set.\n',
            ),
          ),
        ),
        advancementMode: v.optional(
          v.pipe(
            EnvironmentReleaseAdvancementModeSchema,
            v.description(
              'How the release moves between phases. Required when `phases` has\nmore than one entry; a single-phase release ignores it and may omit it.\nOmit when `releasePlanKey` is set.\n',
            ),
          ),
        ),
        phases: v.optional(
          v.pipe(
            v.pipe(v.array(EnvironmentReleasePhaseInputSchema), v.minLength(1)),
            v.description(
              'Ordered phases of the release. Required unless `releasePlanKey` is set.',
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(EnvironmentReleaseMetricInputSchema),
            v.description(
              "Metrics shared by every phase. Omit or pass an empty array for a\nprogressive release. Metric groups cannot be listed inline; a\nrelease plan's metric groups expand into their member metrics at\nstart. Omit when `releasePlanKey` is set.\n",
            ),
          ),
        ),
        bypassHealthChecks: v.optional(
          v.pipe(
            v.pipe(
              v.array(ReleaseHealthCheckKindSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Health check kinds that do not block this request. LaunchDarkly\nstill runs and enforces every health check kind not listed here.\n',
            ),
            v.metadata({
              examples: [
                [
                  'flag_evaluations_any',
                  'flag_evaluations_with_context',
                  'metric_events_any',
                  'metric_events_with_context',
                ],
              ],
            }),
          ),
        ),
        cleanupBehavior: v.optional(
          v.pipe(
            CleanupBehaviorSchema,
            v.description(
              'What happens to the release rules after the release completes. Omit\nfor `leave_rules_in_place`. Omit when `releasePlanKey` is set.\n',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description("Optional comment written to the flag's audit-log entry."),
          ),
        ),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseId: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        flagKey: v.string(),
        environmentKey: v.string(),
        releaseId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.array(v.literal('metrics')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStop: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        flagKey: v.string(),
        environmentKey: v.string(),
        releaseId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resolution: EnvironmentReleaseResolutionSchema,
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description("Optional comment written to the flag's audit-log entry."),
          ),
        ),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        filter: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(EnvironmentReleasePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Human-readable name for this release plan'),
          v.metadata({ examples: ['Checkout flow rollout'] }),
        ),
        key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description(
            "Unique key identifying this release plan within the project. Immutable once created. Unique only among active (non-deleted) plans — a soft-deleted plan's key can be reused by a new plan.",
          ),
          v.metadata({ examples: ['checkout-flow-rollout'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Human-readable description of this release plan's purpose"),
            v.metadata({ examples: ['Standard rollout for checkout changes'] }),
          ),
        ),
        releaseMethod: v.pipe(
          v.optional(v.literal('progressive_release'), 'progressive_release'),
          v.description('Discriminates which nested config object is required'),
        ),
        progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
    )
    .output(EnvironmentReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        releasePlanKey: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Human-readable name for this release plan'),
          v.metadata({ examples: ['Checkout flow rollout'] }),
        ),
        version: v.optional(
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
              "Optional. The plan version this request was based on, from a previous read. Plans start at version 1. When present it must match the plan's current version — on mismatch the request is rejected with 409 and no changes are applied, so a stale copy can't silently overwrite a concurrent edit. When omitted, the plan's version is not checked.",
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Human-readable description of this release plan's purpose"),
            v.metadata({ examples: ['Standard rollout for checkout changes'] }),
          ),
        ),
        releaseMethod: v.pipe(
          v.optional(v.literal('progressive_release'), 'progressive_release'),
          v.description('Discriminates which nested config object is required'),
        ),
        progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(v.object({ projectKey: v.string(), environmentKey: v.string() }))
    .output(EnvironmentReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description("Key of the release plan to set as the environment's default"),
          v.metadata({ examples: ['checkout-flow-rollout'] }),
        ),
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(v.object({ projectKey: v.string(), environmentKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 25),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(ListFlagReleasePlansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        body: CreateFlagReleasePlanRequestSchema,
      }),
    )
    .output(FlagReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        planKey: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(FlagReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        planKey: v.pipe(v.string(), v.minCodePoints(1)),
        body: PutFlagReleasePlanRequestSchema,
      }),
    )
    .output(FlagReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        planKey: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(v.object({ projectKey: v.string(), environmentKey: v.string(), segmentKey: v.string() }))
    .output(SegmentScheduledChangesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        executionDate: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Optional comment describing the scheduled change')),
        ),
        instructions: v.pipe(
          v.array(SegmentInstructionSchema),
          v.description('The segment semantic patch instructions to apply on the execution date'),
        ),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        id: v.string(),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        id: v.string(),
        executionDate: v.optional(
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
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new comment describing the scheduled change. Leave out to keep the current comment, or send an empty string to clear it.',
            ),
          ),
        ),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountIpAllowlist: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(IpAllowlistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountIpAllowlist: t.procedure
    .input(CreateIpAllowlistEntryRequestSchema)
    .output(IpAllowlistEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountIpAllowlist: t.procedure
    .input(PatchIpAllowlistConfigRequestSchema)
    .output(IpAllowlistResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountIpAllowlistId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2AccountIpAllowlistId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.pipe(v.string(), v.metadata({ examples: ['Updated description'] })),
      }),
    )
    .output(IpAllowlistEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeySdkKeys: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        filter: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
        sort: v.optional(v.picklist(['createdAt', '-createdAt', 'environmentKey'])),
      }),
    )
    .output(SdkKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        filter: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.picklist(['createdAt', '-createdAt'])),
      }),
    )
    .output(SdkKeysForGetSdkKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        kind: v.pipe(
          v.optional(v.picklist(['sdk', 'mobile']), 'sdk'),
          v.description(
            'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
          ),
        ),
        key: v.pipe(v.string(), v.description('The user-defined key of the SDK key.')),
        name: v.pipe(v.string(), v.description('The human-readable name of the SDK key.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The optional description of the SDK key.')),
        ),
        expiry: v.optional(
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
        viewKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of view keys to associate with the SDK key.'),
          ),
        ),
      }),
    )
    .output(SdkKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }))
    .output(SdkKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        sdkKeyKey: v.string(),
        version: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(
          v.pipe(v.string(), v.description('(Optional)The human-readable name of the SDK key.')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('(Optional) The description of the SDK key.')),
        ),
        expiry: v.optional(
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
    .output(SdkKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViews: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        sdkKeyKey: v.string(),
        expand: v.optional(v.string()),
        viewKeys: v.pipe(
          v.array(v.string()),
          v.description(
            'The complete target list of view keys to associate with this SDK key. An empty array removes all views from the SDK key.',
          ),
        ),
      }),
    )
    .output(SdkKeyForPutSdkKeyViewsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 25),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(AdaptiveTriggersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        name: v.string(),
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: v.string(),
        triggerSource: ObservabilityAlertSourceSchema,
        task: AdaptiveTriggerTaskSchema,
      }),
    )
    .output(AdaptiveTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AdaptiveTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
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
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.string()),
        task: v.optional(AdaptiveTriggerTaskSchema),
      }),
    )
    .output(AdaptiveTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnable: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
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
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisable: t.procedure
    .input(
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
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
  getApiV2EngineeringInsightsChartsDeploymentsFrequency: t.procedure
    .input(
      v.partial(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          applicationKey: v.pipe(
            v.string(),
            v.description('Comma separated list of application keys'),
          ),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          bucketType: v.pipe(
            v.string(),
            v.description(
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            ),
          ),
          bucketMs: v.pipe(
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
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            ),
          ),
          groupBy: v.pipe(v.string(), v.description('Options: `application`, `kind`')),
          expand: v.pipe(v.string(), v.description('Options: `metrics`')),
        }),
      ),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStale: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        groupBy: v.optional(
          v.pipe(v.string(), v.description('Property to group results by. Options: `maintainer`')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of individual maintainers to filter results.'),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of team maintainer keys to filter results.'),
          ),
        ),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`'))),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStatus: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsLeadTime: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.optional(v.pipe(v.string(), v.description('The environment key'))),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        from: v.optional(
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
            v.description('Unix timestamp in milliseconds. Default value is 7 days ago.'),
          ),
        ),
        to: v.optional(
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
            v.description('Unix timestamp in milliseconds. Default value is now.'),
          ),
        ),
        bucketType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            ),
          ),
        ),
        bucketMs: v.optional(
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
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            ),
          ),
        ),
        groupBy: v.optional(
          v.pipe(v.string(), v.description('Options: `application`, `stage`. Default: `stage`.')),
        ),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`, `percentiles`.'))),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsReleasesFrequency: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        hasExperiments: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
            ),
          ),
        ),
        global: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            ),
          ),
        ),
        groupBy: v.optional(
          v.pipe(v.string(), v.description('Property to group results by. Options: `impact`')),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        bucketType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            ),
          ),
        ),
        bucketMs: v.optional(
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
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            ),
          ),
        ),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`'))),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EngineeringInsightsDeploymentEvents: t.procedure
    .input(PostDeploymentEventInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeployments: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        limit: v.optional(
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
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            ),
          ),
        ),
        from: v.optional(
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
            v.description('Unix timestamp in milliseconds. Default value is 7 days ago.'),
          ),
        ),
        to: v.optional(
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
            v.description('Unix timestamp in milliseconds. Default value is now.'),
          ),
        ),
        after: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        before: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        kind: v.optional(v.pipe(v.string(), v.description('The deployment kind'))),
        status: v.optional(v.pipe(v.string(), v.description('The deployment status'))),
      }),
    )
    .output(DeploymentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      v.object({
        deploymentID: v.pipe(v.string(), v.description('The deployment ID')),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            ),
          ),
        ),
      }),
    )
    .output(DeploymentRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      v.object({
        deploymentID: v.pipe(v.string(), v.description('The deployment ID')),
        body: JSONPatchSchema,
      }),
    )
    .output(DeploymentRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsFlagEvents: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Filter events by flag key'))),
        impactSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
            ),
          ),
        ),
        hasExperiments: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
            ),
          ),
        ),
        global: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description('Expand properties in response. Options: `experiments`'),
          ),
        ),
        limit: v.optional(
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
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
            ),
          ),
        ),
        from: v.optional(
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
            v.description('Unix timestamp in milliseconds. Default value is 7 days ago.'),
          ),
        ),
        to: v.optional(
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
            v.description('Unix timestamp in milliseconds. Default value is now.'),
          ),
        ),
        after: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        before: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
      }),
    )
    .output(FlagEventCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EngineeringInsightsInsightsGroup: t.procedure
    .input(PostInsightGroupParamsSchema)
    .output(InsightGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroups: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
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
              'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
            ),
          ),
          offset: v.pipe(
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
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
            ),
          ),
          query: v.pipe(v.string(), v.description('Filter list of insights groups by name.')),
          expand: v.pipe(v.string(), v.description('Options: `scores`, `environment`, `metadata`')),
        }),
      ),
    )
    .output(InsightGroupCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      v.object({
        insightGroupKey: v.pipe(v.string(), v.description('The insight group key')),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `scores`, `environment`'))),
      }),
    )
    .output(InsightGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      v.object({ insightGroupKey: v.pipe(v.string(), v.description('The insight group key')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      v.object({
        insightGroupKey: v.pipe(v.string(), v.description('The insight group key')),
        body: JSONPatchSchema,
      }),
    )
    .output(InsightGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsScores: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
      }),
    )
    .output(InsightScoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsPullRequests: t.procedure
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
            ),
          ),
        ),
        applicationKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter the results to pull requests deployed to a comma separated list of applications',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('Filter list of pull requests by title or author')),
        ),
        limit: v.optional(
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
              'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
            ),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        before: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
      }),
    )
    .output(PullRequestCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsRepositories: t.procedure
    .input(
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description('Expand properties in response. Options: `projects`'),
          ),
        }),
      ),
    )
    .output(InsightsRepositoryCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EngineeringInsightsRepositoriesProjects: t.procedure
    .input(InsightsRepositoryProjectMappingsSchema)
    .output(InsightsRepositoryProjectCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKey: t.procedure
    .input(
      v.object({
        repositoryKey: v.pipe(v.string(), v.description('The repository key')),
        projectKey: v.pipe(v.string(), v.description('The project key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
