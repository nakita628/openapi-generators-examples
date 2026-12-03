import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.string().meta({ description: 'The relay auto config id' }) }))
    .output(RelayAutoConfigRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountRelayAutoConfigsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The relay auto config id' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountRelayAutoConfigsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The relay auto config id' }),
        patch: JSONPatchSchema.meta({
          description: 'A JSON patch representation of the change to make',
        }),
        comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
      }),
    )
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigsIdReset: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The Relay Proxy configuration ID' }),
        expiry: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
          })
          .exactOptional(),
      }),
    )
    .output(RelayAutoConfigRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Applications: t.procedure
    .input(
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of applications to return. Defaults to 10.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
          })
          .exactOptional(),
      }),
    )
    .output(ApplicationCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKey: t.procedure
    .input(
      z.object({
        applicationKey: z.string().meta({ description: 'The application key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
          })
          .exactOptional(),
      }),
    )
    .output(ApplicationRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKey: t.procedure
    .input(z.object({ applicationKey: z.string().meta({ description: 'The application key' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKey: t.procedure
    .input(
      z.object({
        applicationKey: z.string().meta({ description: 'The application key' }),
        body: JSONPatchSchema,
      }),
    )
    .output(ApplicationRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKeyVersions: t.procedure
    .input(
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          })
          .exactOptional(),
        applicationKey: z.string().meta({ description: 'The application key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of versions to return. Defaults to 50.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
          })
          .exactOptional(),
      }),
    )
    .output(ApplicationVersionsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      z.object({
        applicationKey: z.string().meta({ description: 'The application key' }),
        versionKey: z.string().meta({ description: 'The application version key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      z.object({
        applicationKey: z.string().meta({ description: 'The application key' }),
        versionKey: z.string().meta({ description: 'The application version key' }),
        body: JSONPatchSchema,
      }),
    )
    .output(ApplicationVersionRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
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
      z.object({
        id: z.string().meta({ description: 'The approval request ID' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    )
    .output(ExpandableApprovalRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApprovalRequestsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The approval request ID' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The approval ID' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the update',
            examples: ['Update targeting to serve true to beta testers'],
          })
          .exactOptional(),
        instructions: InstructionsSchema.meta({
          description: 'The instructions to perform when updating',
          examples: ['[ { "kind": "updateDescription", "value": "New description" } ]'],
        }),
      }),
    )
    .output(FlagConfigApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdApply: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The approval request ID' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment about the approval request',
            examples: ['Looks good, thanks for updating'],
          })
          .exactOptional(),
      }),
    )
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdReviews: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The approval request ID' }),
        kind: z
          .enum(['approve', 'comment', 'decline'])
          .meta({
            description: 'The type of review for this approval request',
            examples: ['approve'],
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({
            description: 'Optional comment about the approval request',
            examples: ['Looks good, thanks for updating'],
          })
          .exactOptional(),
      }),
    )
    .output(ApprovalRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Auditlog: t.procedure
    .input(
      z.object({
        before: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
          })
          .exactOptional(),
        after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({
            description:
              'Text to search for. You can search for the full or partial name of the resource.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          })
          .exactOptional(),
        spec: z
          .string()
          .meta({
            description: 'A resource specifier that lets you filter audit log listings by resource',
          })
          .exactOptional(),
        member: z
          .string()
          .meta({
            description:
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
          })
          .exactOptional(),
      }),
    )
    .output(AuditLogEntryListingRepCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Auditlog: t.procedure
    .input(
      z.object({
        before: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
          })
          .exactOptional(),
        after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({
            description:
              'Text to search for. You can search for the full or partial name of the resource.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          })
          .exactOptional(),
        member: z
          .string()
          .meta({
            description:
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
          })
          .exactOptional(),
        rollup: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
          })
          .exactOptional(),
        body: StatementPostListSchema,
      }),
    )
    .output(AuditLogEntryListingRepCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditlogCounts: t.procedure
    .input(
      z.object({
        before: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
          })
          .exactOptional(),
        after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          }),
        buckets: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Number of time buckets to divide the range into. Default 50, max 500.',
          })
          .exactOptional(),
        member: z
          .string()
          .meta({
            description:
              'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
          })
          .exactOptional(),
        body: StatementPostListSchema,
      }),
    )
    .output(CountBucketsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditlogId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The ID of the audit log entry' }) }))
    .output(AuditLogEntryRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CallerIdentity: t.procedure.output(CallerIdentityRepSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CodeRefsExtinctions: t.procedure
    .input(
      z.object({
        repoName: z
          .string()
          .meta({ description: 'Filter results to a specific repository' })
          .exactOptional(),
        branchName: z
          .string()
          .meta({
            description:
              'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
          })
          .exactOptional(),
        projKey: z
          .string()
          .meta({ description: 'Filter results to a specific project' })
          .exactOptional(),
        flagKey: z
          .string()
          .meta({ description: 'Filter results to a specific flag key' })
          .exactOptional(),
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
          })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
          })
          .exactOptional(),
      }),
    )
    .output(ExtinctionCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositories: t.procedure
    .input(
      z.object({
        withBranches: z
          .string()
          .meta({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data',
          })
          .exactOptional(),
        withReferencesForDefaultBranch: z
          .string()
          .meta({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          })
          .exactOptional(),
        projKey: z
          .string()
          .meta({
            description:
              'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
          })
          .exactOptional(),
        flagKey: z
          .string()
          .meta({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          })
          .exactOptional(),
      }),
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
    .input(z.object({ repo: z.string().meta({ description: 'The repository name' }) }))
    .output(RepositoryRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(z.object({ repo: z.string().meta({ description: 'The repository name' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        body: JSONPatchSchema,
      }),
    )
    .output(RepositoryRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchDeleteTasks: t.procedure
    .input(
      z.object({
        repo: z.string().meta({ description: 'The repository name to delete branches for.' }),
        body: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranches: t.procedure
    .input(z.object({ repo: z.string().meta({ description: 'The repository name' }) }))
    .output(BranchCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        branch: z.string().meta({ description: 'The url-encoded branch name' }),
        projKey: z
          .string()
          .meta({ description: 'Filter results to a specific project' })
          .exactOptional(),
        flagKey: z
          .string()
          .meta({ description: 'Filter results to a specific flag key' })
          .exactOptional(),
      }),
    )
    .output(BranchRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        branch: z.string().meta({ description: 'The URL-encoded branch name' }),
        name: z.string().meta({ description: 'The branch name', examples: ['main'] }),
        head: z
          .string()
          .meta({
            description: 'An ID representing the branch HEAD. For example, a commit SHA.',
            examples: ['a94a8fe5ccb19ba61c4c0873d391e987982fbbd3'],
          }),
        updateSequenceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved.',
            examples: [25],
          })
          .exactOptional(),
        syncTime: UnixMillisSchema.meta({
          description: 'A timestamp indicating when the branch was last synced',
          examples: ['1636558831870'],
        }),
        references: z
          .array(ReferenceRepSchema)
          .meta({ description: 'An array of flag references found on the branch' })
          .exactOptional(),
        commitTime: UnixMillisSchema.meta({
          description: 'A timestamp of the current commit',
          examples: ['1636558831870'],
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEvents: t.procedure
    .input(
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        branch: z.string().meta({ description: 'The URL-encoded branch name' }),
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
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z
          .string()
          .meta({ description: 'Filter results to a specific flag key' })
          .exactOptional(),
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
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(GenerateTrustPolicyPostRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPair:
    t.procedure
      .input(
        z.object({
          projKey: z.string().meta({ description: 'The project key' }),
          envKey: z.string().meta({ description: 'The environment key' }),
        }),
      )
      .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetup: t.procedure
    .input(
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
        kind: z
          .string()
          .meta({
            description:
              'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
          }),
        publicKey: z.string().exactOptional(),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetup: t.procedure
    .input(
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
        kind: z
          .string()
          .meta({ description: 'The destination kind (snowflake-v2, redshift, clickhouse)' }),
        name: z.string().exactOptional(),
        snowflakeHostAddress: z.string().exactOptional(),
        databaseName: z.string().exactOptional(),
        warehouseName: z.string().exactOptional(),
        roleName: z.string().exactOptional(),
        schemaName: z.string().exactOptional(),
        userName: z.string().exactOptional(),
        includeNetworkPolicy: z.boolean().exactOptional(),
        clusterIdentifier: z.string().exactOptional(),
        clusterRegion: z.string().exactOptional(),
        clusterAwsAccountId: z.string().exactOptional(),
        endpoint: z.string().exactOptional(),
        clickHouseDatabaseName: z.string().exactOptional(),
        clickHouseUserName: z.string().exactOptional(),
        clickHouseS3BucketName: z.string().exactOptional(),
        clickHouseIncludeHostRestriction: z.boolean().exactOptional(),
        clickHouseServiceRoleArn: z.string().exactOptional(),
        clickHousePassword: z.string().exactOptional(),
        s3BucketName: z.string().exactOptional(),
      }),
    )
    .output(WarehouseDestinationSetupScriptRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectKeyEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        name: z
          .string()
          .meta({
            description: 'A human-readable name for your Data Export destination',
            examples: ['example-destination'],
          })
          .exactOptional(),
        kind: z
          .enum([
            'google-pubsub',
            'kinesis',
            'mparticle',
            'segment',
            'azure-event-hubs',
            'snowflake-v2',
            'databricks',
            'bigquery',
            'redshift',
          ])
          .meta({ description: 'The type of Data Export destination', examples: ['google-pubsub'] })
          .exactOptional(),
        config: z
          .any()
          .meta({
            description:
              'An object with the configuration parameters required for the destination type',
            examples: ['{"project":"test-prod","topic":"ld-pubsub-test-192301"}'],
          })
          .exactOptional(),
        on: z
          .boolean()
          .meta({
            description:
              'Whether the export is on. Displayed as the integration status in the LaunchDarkly UI.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The Data Export destination ID' }),
      }),
    )
    .output(DestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The Data Export destination ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The Data Export destination ID' }),
        body: JSONPatchSchema,
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(FlagLinkCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        key: z
          .string()
          .meta({ description: 'The flag link key', examples: ['flag-link-key-123abc'] })
          .exactOptional(),
        integrationKey: z
          .string()
          .meta({
            description:
              'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links.',
          })
          .exactOptional(),
        timestamp: UnixMillisSchema.meta({
          description:
            'The time, in Unix milliseconds, to mark this flag link as associated with the external URL. If omitted, defaults to the creation time of this flag link.',
        }).exactOptional(),
        deepLink: z
          .string()
          .meta({
            description: 'The URL for the external resource you are linking the flag to',
            examples: ['https://example.com/archives/123123123'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title of the flag link', examples: ['Example link title'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the flag link',
            examples: ['Example link description'],
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
          })
          .exactOptional(),
      }),
    )
    .output(FlagLinkRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag link ID or Key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag link ID' }),
        body: JSONPatchSchema,
      }),
    )
    .output(FlagLinkRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusProjectKeyFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        env: z.string().meta({ description: 'Optional environment filter' }).exactOptional(),
      }),
    )
    .output(FeatureFlagStatusAcrossEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(FeatureFlagStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(FlagStatusRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        env: z
          .string()
          .meta({ description: 'Filter configurations by environment' })
          .exactOptional(),
        tag: z.string().meta({ description: 'Filter feature flags by tag' }).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of feature flags to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
          })
          .exactOptional(),
        summary: z
          .boolean()
          .meta({
            description:
              'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
          })
          .exactOptional(),
        compare: z
          .boolean()
          .meta({
            description:
              'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    )
    .output(FeatureFlagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        clone: z
          .string()
          .meta({
            description:
              'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for the feature flag',
            examples: ['My flag'],
          }),
        key: z
          .string()
          .meta({
            description: 'A unique key used to reference the flag in your code',
            examples: ['flag-key-123abc'],
          }),
        description: z
          .string()
          .meta({
            description: 'Description of the feature flag. Defaults to an empty string.',
            examples: ['This flag controls the example widgets'],
          })
          .exactOptional(),
        includeInSnippet: z
          .boolean()
          .meta({
            description:
              'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>.',
            deprecated: true,
          })
          .exactOptional(),
        clientSideAvailability: ClientSideAvailabilityPostSchema.meta({
          description: 'Which type of client-side SDKs the feature flag is available to',
          examples: ['{"usingMobileKey":true,"usingEnvironmentId":false}'],
        }).exactOptional(),
        variations: z
          .array(VariationSchema)
          .meta({
            description:
              'An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used.',
            examples: [[{ value: true }, { value: false }]],
          })
          .exactOptional(),
        temporary: z
          .boolean()
          .meta({
            description: 'Whether the flag is a temporary flag. Defaults to <code>true</code>.',
            examples: [false],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags for the feature flag. Defaults to an empty array.',
            examples: [['example-tag']],
          })
          .exactOptional(),
        customProperties: CustomPropertiesSchema.meta({
          description:
            'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
          examples: ['{ "jira.issues": {"name": "Jira issues", "value": ["is-123", "is-456"]} }'],
        }).exactOptional(),
        defaults: DefaultsSchema.meta({
          description:
            'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
          examples: ['{"onVariation":0, "offVariation":1}'],
        }).exactOptional(),
        purpose: z
          .enum(['migration', 'holdout'])
          .meta({ description: 'Purpose of the flag', examples: ['migration'] })
          .exactOptional(),
        migrationSettings: MigrationSettingsPostSchema.meta({
          description:
            'Settings relevant to flags where <code>purpose</code> is <code>migration</code>',
        }).exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this feature flag',
            examples: ['12ab3c45de678910fgh12345'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this feature flag',
            examples: ['team-1'],
          })
          .exactOptional(),
        initialPrerequisites: z
          .array(FlagPrerequisitePostSchema)
          .meta({ description: 'Initial set of prerequisite flags for all environments' })
          .exactOptional(),
        isFlagOn: z
          .boolean()
          .meta({
            description:
              'Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(DependentFlagsByEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        env: z
          .string()
          .meta({ description: 'Filter configurations by environment' })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    )
    .output(FeatureFlagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z
          .string()
          .meta({ description: 'The feature flag key. The key identifies the flag in your code.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z
          .string()
          .meta({ description: 'The feature flag key. The key identifies the flag in your code.' }),
        ignoreConflicts: z
          .boolean()
          .meta({
            description:
              'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
          })
          .exactOptional(),
        dryRun: z
          .boolean()
          .meta({
            description:
              'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
          })
          .exactOptional(),
        patch: JSONPatchSchema.meta({
          description: 'A JSON patch representation of the change to make',
        }),
        comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyCopy: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z
          .string()
          .meta({ description: 'The feature flag key. The key identifies the flag in your code.' }),
        source: FlagCopyConfigEnvironmentSchema.meta({
          description: 'The source environment',
          examples: ['{"key": "source-env-key-123abc", "currentVersion": 1}'],
        }),
        target: FlagCopyConfigEnvironmentSchema.meta({
          description: 'The target environment',
          examples: ['{"key": "target-env-key-123abc", "currentVersion": 1}'],
        }),
        comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
        includedActions: z
          .array(
            z.enum([
              'updateOn',
              'updateRules',
              'updateFallthrough',
              'updateOffVariation',
              'updatePrerequisites',
              'updateTargets',
              'updateFlagConfigMigrationSettings',
            ]),
          )
          .meta({
            description:
              'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
            examples: [['updateOn']],
          })
          .exactOptional(),
        excludedActions: z
          .array(
            z.enum([
              'updateOn',
              'updateRules',
              'updateFallthrough',
              'updateOffVariation',
              'updatePrerequisites',
              'updateTargets',
              'updateFlagConfigMigrationSettings',
            ]),
          )
          .meta({
            description:
              'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
            examples: [['updateOn']],
          })
          .exactOptional(),
      }),
    )
    .output(FeatureFlagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(MultiEnvironmentDependentFlagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(ExpiringTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the change',
            examples: ['optional comment'],
          })
          .exactOptional(),
        instructions: z
          .array(InstructionSchema)
          .meta({
            description: 'The instructions to perform when updating',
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
      }),
    )
    .output(ExpiringTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the change',
            examples: ['optional comment'],
          })
          .exactOptional(),
        instructions: z
          .array(InstructionSchema)
          .meta({
            description: 'The instructions to perform when updating',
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
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(TriggerWorkflowCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the trigger',
            examples: ['example comment'],
          })
          .exactOptional(),
        instructions: z
          .array(InstructionSchema)
          .meta({
            description:
              'The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>.',
            examples: [[{ kind: 'turnFlagOn' }]],
          })
          .exactOptional(),
        integrationKey: z
          .string()
          .meta({
            description:
              'The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported.',
            examples: ['generic-trigger'],
          }),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The flag trigger ID' }),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag trigger ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag trigger ID' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the update',
            examples: ['optional comment'],
          })
          .exactOptional(),
        instructions: z
          .array(InstructionSchema)
          .meta({
            description:
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>.',
            examples: [[{ kind: 'disableTrigger' }]],
          })
          .exactOptional(),
      }),
    )
    .output(TriggerWorkflowRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
      }),
    )
    .output(PipelineReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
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
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
        on: z
          .boolean()
          .meta({
            description: 'Whether the integration configuration is active. Default value is false.',
            examples: [false],
          })
          .exactOptional(),
        config: FormVariableConfigSchema.meta({
          description:
            'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
          examples: [
            '{"required": "example value for required formVariables property for sample-integration", "optional": "example value for optional formVariables property for sample-integration"}',
          ],
        }),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags to associate with the integration',
            examples: [['example-tag']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name to identify the integration',
            examples: ['Sample integration'],
          })
          .exactOptional(),
      }),
    )
    .output(BigSegmentStoreIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          integrationKey: z
            .string()
            .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
          integrationId: z.string().meta({ description: 'The integration ID' }),
        }),
      )
      .output(BigSegmentStoreIntegrationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          integrationKey: z
            .string()
            .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
          integrationId: z.string().meta({ description: 'The integration ID' }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          integrationKey: z
            .string()
            .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
          integrationId: z.string().meta({ description: 'The integration ID' }),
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
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(IntegrationDeliveryConfigurationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        on: z
          .boolean()
          .meta({
            description: 'Whether the integration configuration is active. Default value is false.',
            examples: [false],
          })
          .exactOptional(),
        config: FormVariableConfigSchema.meta({
          description:
            'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
          examples: [
            '{"required": "example value for required formVariables property for sample-integration", "optional": "example value for optional formVariables property for sample-integration"}',
          ],
        }),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags to associate with the integration',
            examples: [['example-tag']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name to identify the integration',
            examples: ['Sample integration'],
          })
          .exactOptional(),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The configuration ID' }),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          integrationKey: z.string().meta({ description: 'The integration key' }),
          id: z.string().meta({ description: 'The configuration ID' }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The configuration ID' }),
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
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          integrationKey: z.string().meta({ description: 'The integration key' }),
          id: z.string().meta({ description: 'The configuration ID' }),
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
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        config: FormVariableConfigSchema.meta({
          description:
            'The global configuration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this configuration.',
          examples: [
            '{"workspaceApiKey": "An API key with read permissions in the external feature management system", "workspaceId": "The ID of the workspace in the external system", "environmentId": "The ID of the environment in the external system", "splitTag": "If provided, imports only the flags from the external system with this tag. Leave blank to import all flags.", "ldApiKey": "An API key with create flag permissions in your LaunchDarkly account", "ldTag": "A tag to apply to all flags imported to LaunchDarkly", "ldMaintainer": "The ID of the member who will be the maintainer of the imported flags"}',
          ],
        }),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags to associate with the configuration',
            examples: [['example-tag']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name to identify the configuration',
            examples: ['Sample configuration'],
          })
          .exactOptional(),
      }),
    )
    .output(FlagImportIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, for example, `split`' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    )
    .output(FlagImportIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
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
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          integrationKey: z.string().meta({ description: 'The integration key' }),
          integrationId: z.string().meta({ description: 'The integration ID' }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      z.object({
        integrationKey: z
          .string()
          .meta({
            description:
              'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
          }),
        includePending: z
          .boolean()
          .meta({
            description:
              'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
          })
          .exactOptional(),
      }),
    )
    .output(IntegrationConfigurationCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        name: z
          .string()
          .meta({
            description: 'The name of the integration configuration',
            examples: ['Example integration configuration'],
          }),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the integration configuration is enabled. If omitted, defaults to true',
            examples: [true],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags for the integration', examples: [['ops']] })
          .exactOptional(),
        configValues: z
          .record(z.string(), z.any())
          .meta({
            description:
              'The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
            examples: [
              {
                optional: 'an optional property',
                required: 'the required property',
                url: 'https://example.com',
              },
            ],
          }),
        capabilityConfig: CapabilityConfigPostSchema.meta({
          description: 'The capability configuration for the integration',
          examples: ['{"auditLogEventsHook": "policy": []"}'],
        }).exactOptional(),
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      z.object({
        integrationConfigurationId: z
          .string()
          .meta({ description: 'Integration configuration ID' }),
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      z.object({
        integrationConfigurationId: z
          .string()
          .meta({ description: 'The ID of the integration configuration to be deleted' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      z.object({
        integrationConfigurationId: z
          .string()
          .meta({ description: 'The ID of the integration configuration' }),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationConfigurationsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKey: t.procedure
    .input(z.object({ integrationKey: z.string().meta({ description: 'The integration key' }) }))
    .output(IntegrationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationsIntegrationKey: t.procedure
    .input(
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for your audit log subscription.',
            examples: ['Example audit log subscription.'],
          }),
        statements: StatementPostListSchema.meta({
          description: 'The set of resources you wish to subscribe to audit log notifications for.',
        }).exactOptional(),
        on: z
          .boolean()
          .meta({
            description: 'Whether or not you want your subscription to actively send events.',
            examples: [false],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'An array of tags for this subscription.',
            examples: [['testing-tag']],
          })
          .exactOptional(),
        config: z
          .record(z.string(), z.any())
          .meta({
            description:
              'The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
            examples: [
              {
                optional: 'an optional property',
                required: 'the required property',
                url: 'https://example.com',
              },
            ],
          }),
        url: z
          .string()
          .meta({
            description:
              'Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations.',
          })
          .exactOptional(),
        apiKey: z
          .string()
          .meta({
            description: 'Datadog API key. Only necessary for legacy Datadog webhook integrations.',
          })
          .exactOptional(),
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The subscription ID' }),
      }),
    )
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The subscription ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The ID of the audit log subscription' }),
        body: JSONPatchSchema,
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Members: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of members to return in the response. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          })
          .exactOptional(),
      }),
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
      z.object({
        id: z.string().meta({ description: 'The member ID' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MembersId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The member ID' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MembersId: t.procedure
    .input(
      z.object({ id: z.string().meta({ description: 'The member ID' }), body: JSONPatchSchema }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MembersIdTeams: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The member ID' }),
        teamKeys: z
          .array(z.string())
          .meta({ description: 'List of team keys', examples: [['team1', 'team2']] }),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
          })
          .exactOptional(),
      }),
    )
    .output(MetricCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MetricsProjectKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        key: z
          .string()
          .meta({
            description: 'A unique key to reference the metric',
            examples: ['metric-key-123abc'],
          }),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for the metric',
            examples: ['Example metric'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the metric', examples: ['optional description'] })
          .exactOptional(),
        kind: z
          .enum(['pageview', 'click', 'custom', 'trace'])
          .meta({ description: 'The kind of event your metric will track', examples: ['custom'] }),
        selector: z
          .string()
          .meta({
            description: 'One or more CSS selectors. Required for click metrics only.',
            examples: ['.dropdown-toggle'],
          })
          .exactOptional(),
        urls: z
          .array(UrlPostSchema)
          .meta({
            description: 'One or more target URLs. Required for click and pageview metrics only.',
            examples: ['invalid example'],
          })
          .exactOptional(),
        isNumeric: z
          .boolean()
          .meta({
            description:
              'Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only.',
            examples: [false],
          })
          .exactOptional(),
        unit: z
          .string()
          .meta({
            description:
              'The unit of measure. Applicable for numeric custom and trace metrics only.',
            examples: ['orders'],
          })
          .exactOptional(),
        eventKey: z
          .string()
          .meta({
            description:
              'The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only.',
            examples: ['Order placed'],
          })
          .exactOptional(),
        successCriteria: z
          .enum(['HigherThanBaseline', 'LowerThanBaseline'])
          .meta({
            description:
              'Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics.',
            examples: ['HigherThanBaseline'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags for the metric', examples: [['example-tag']] })
          .exactOptional(),
        randomizationUnits: z
          .array(z.string())
          .meta({
            description: 'Deprecated, use <code>analysisUnits</code> instead.',
            examples: [['user']],
            deprecated: true,
          })
          .exactOptional(),
        analysisUnits: z
          .array(z.string())
          .meta({
            description: 'An array of analysis units allowed for this metric.',
            examples: [['user']],
          })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this metric',
            examples: ['569fdeadbeef1644facecafe'],
          })
          .exactOptional(),
        unitAggregationType: z
          .enum(['average', 'sum', 'count_distinct'])
          .meta({
            description: 'The method by which multiple unit event values are aggregated',
            examples: ['average'],
          })
          .exactOptional(),
        analysisType: z
          .string()
          .meta({ description: 'The method for analyzing metric events', examples: ['mean'] })
          .exactOptional(),
        percentileValue: z
          .int()
          .meta({
            description:
              'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
            examples: [95],
          })
          .exactOptional(),
        eventDefault: MetricEventDefaultRepSchema.exactOptional(),
        dataSource: MetricDataSourceRefRepSchema.exactOptional(),
        filters: EventFilterSchema.meta({
          description:
            'Filters for the metric to exclude certain events from being included. This is only supported for custom metrics.',
        }).exactOptional(),
        windowStartOffset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
          })
          .exactOptional(),
        windowEndOffset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
          })
          .exactOptional(),
        winsorLowerPercentile: z
          .number()
          .meta({
            description:
              'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
            examples: [1],
          })
          .exactOptional(),
        winsorUpperPercentile: z
          .number()
          .meta({
            description:
              'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
            examples: [99.5],
          })
          .exactOptional(),
        winsorIncludeImputed: z
          .boolean()
          .meta({
            description:
              "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
            examples: [false],
          })
          .exactOptional(),
        traceQuery: z
          .string()
          .meta({
            description: 'The trace query to use for the metric. Required for trace metrics.',
            examples: ['service.name = "checkout"'],
          })
          .exactOptional(),
        traceValueLocation: z
          .string()
          .meta({
            description:
              'The location in the trace to use for numeric values. Required for numeric trace metrics.',
            examples: ['duration'],
          })
          .exactOptional(),
        unitAggregationField: z
          .string()
          .meta({
            description:
              'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
          })
          .exactOptional(),
        valueColumn: z
          .string()
          .meta({
            description:
              'For numeric warehouse-native metrics, the column holding the numeric value. Overrides the value column mapped on the data source.',
          })
          .exactOptional(),
        denominator: DenominatorPostSchema.meta({
          description:
            'For ratio metrics, the denominator event configuration. Only supported for warehouse native custom metrics.',
        }).exactOptional(),
      }),
    )
    .output(MetricRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricKey: z.string().meta({ description: 'The metric key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
          })
          .exactOptional(),
        versionId: z
          .string()
          .meta({ description: 'The specific version ID of the metric' })
          .exactOptional(),
      }),
    )
    .output(MetricRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricKey: z.string().meta({ description: 'The metric key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricKey: z.string().meta({ description: 'The metric key' }),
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
    .input(z.object({ clientId: z.string().meta({ description: 'The client ID' }) }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsClientId: t.procedure
    .input(z.object({ clientId: z.string().meta({ description: 'The client ID' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2OauthClientsClientId: t.procedure
    .input(
      z.object({
        clientId: z.string().meta({ description: 'The client ID' }),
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
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The number of projects to return in the response. Defaults to 20.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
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
      z.object({
        projectKey: z.string().meta({ description: 'The project key.' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKey: t.procedure
    .input(z.object({ projectKey: z.string().meta({ description: 'The project key' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        body: JSONPatchSchema,
      }),
    )
    .output(ProjectRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyContextKinds: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
          })
          .exactOptional(),
      }),
    )
    .output(ContextKindsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyContextKindsKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        key: z.string().meta({ description: 'The context kind key' }),
        name: z.string().meta({ description: 'The context kind name', examples: ['organization'] }),
        description: z
          .string()
          .meta({
            description: 'The context kind description',
            examples: ['An example context kind for organizations'],
          })
          .exactOptional(),
        hideInTargeting: z
          .boolean()
          .meta({ description: 'Alias for archived.', examples: [false] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
            examples: [false],
          })
          .exactOptional(),
        version: z
          .int()
          .meta({
            description:
              'The context kind version. If not specified when the context kind is created, defaults to 1.',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(UpsertResponseRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The number of environments to return in the response. Defaults to 20.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          })
          .exactOptional(),
      }),
    )
    .output(EnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for the new environment',
            examples: ['My Environment'],
          }),
        key: z
          .string()
          .meta({
            description: 'A project-unique key for the new environment',
            examples: ['environment-key-123abc'],
          }),
        color: z
          .string()
          .meta({
            description: 'A color to indicate this environment in the UI',
            examples: ['F5A623'],
          }),
        defaultTtl: z
          .int()
          .meta({
            description:
              'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
            examples: [5],
          })
          .exactOptional(),
        secureMode: z
          .boolean()
          .meta({
            description:
              'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
            examples: [true],
          })
          .exactOptional(),
        defaultTrackEvents: z
          .boolean()
          .meta({
            description:
              "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
            examples: [false],
          })
          .exactOptional(),
        confirmChanges: z
          .boolean()
          .meta({
            description:
              'Requires confirmation for all flag and segment changes via the UI in this environment',
            examples: [false],
          })
          .exactOptional(),
        requireComments: z
          .boolean()
          .meta({
            description:
              'Requires comments for all flag and segment changes via the UI in this environment',
            examples: [false],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags to apply to the new environment', examples: [['ops']] })
          .exactOptional(),
        source: SourceEnvSchema.meta({
          description:
            'Indicates that the new environment created will be cloned from the provided source environment',
        }).exactOptional(),
        critical: z
          .boolean()
          .meta({ description: 'Whether the environment is critical', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        body: JSONPatchSchema,
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        expiry: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
          })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributes: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
          })
          .exactOptional(),
      }),
    )
    .output(ContextAttributeNamesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeName: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        attributeName: z.string().meta({ description: 'The attribute name' }),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
          })
          .exactOptional(),
      }),
    )
    .output(ContextAttributeValuesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearch: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          })
          .exactOptional(),
        continuationToken: z
          .string()
          .meta({
            description:
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        includeTotalCount: z
          .boolean()
          .meta({
            description:
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
          })
          .exactOptional(),
      }),
    )
    .output(ContextsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKey:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          contextKind: z.string().meta({ description: 'The context kind' }),
          contextKey: z.string().meta({ description: 'The context key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          setting: z
            .any()
            .meta({
              description:
                "The variation value to set for the context. Must match the flag's variation type.",
              examples: ['existing_variation_value_to_use'],
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({
              description: 'Optional comment describing the change',
              examples: ['make sure this context experiences a specific variation'],
            })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        kind: z.string().meta({ description: 'The context kind' }),
        key: z.string().meta({ description: 'The context key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          })
          .exactOptional(),
        continuationToken: z
          .string()
          .meta({
            description:
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        includeTotalCount: z
          .boolean()
          .meta({
            description:
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
          })
          .exactOptional(),
      }),
    )
    .output(ContextsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        kind: z
          .string()
          .meta({
            description:
              'The context kind. Multi-contexts are not stored, so delete each single context.',
          }),
        key: z.string().meta({ description: 'The context key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The maximum number of experiments to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        lifecycleState: z
          .string()
          .meta({
            description:
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
          })
          .exactOptional(),
      }),
    )
    .output(ExperimentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        name: z
          .string()
          .meta({ description: 'The experiment name', examples: ['Example experiment'] }),
        description: z
          .string()
          .meta({
            description: 'The experiment description',
            examples: ['An example experiment, used in testing'],
          })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this experiment',
            examples: ['12ab3c45de678910fgh12345'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({ description: 'The experiment key', examples: ['experiment-key-123abc'] }),
        iteration: IterationInputSchema.meta({
          description: 'Details on the construction of the initial iteration',
        }),
        holdoutId: z
          .string()
          .meta({
            description: 'The ID of the holdout',
            examples: ['f3b74309-d581-44e1-8a2b-bb2933b4fe40'],
          })
          .exactOptional(),
        tags: z.array(z.string()).meta({ description: 'Tags for the experiment' }).exactOptional(),
        methodology: z
          .enum(['bayesian', 'frequentist', 'export_only'])
          .meta({
            description:
              'The results analysis approach. Defaults to "frequentist" when not provided, or "bayesian" for multi-armed bandit experiments.',
            examples: ['frequentist'],
          })
          .exactOptional(),
        analysisConfig: AnalysisConfigInputSchema.meta({
          description: 'Details of the Analysis Configuration for this experiment',
        }).exactOptional(),
        dataSource: z
          .enum(['launchdarkly', 'snowflake'])
          .meta({
            description:
              'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
            examples: ['snowflake'],
          })
          .exactOptional(),
        type: z
          .enum(['experiment', 'mab', 'holdout'])
          .meta({ description: 'The type of experiment.', examples: ['experiment'] })
          .exactOptional(),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        experimentKey: z.string().meta({ description: 'The experiment key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    )
    .output(ExperimentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        experimentKey: z.string().meta({ description: 'The experiment key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the update',
            examples: ['Optional comment'],
          })
          .exactOptional(),
        instructions: InstructionsSchema.meta({
          description:
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          examples: ['[{"kind": "updateName", "value": "Updated experiment name"}]'],
        }),
      }),
    )
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterations:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          experimentKey: z.string().meta({ description: 'The experiment key' }),
          hypothesis: z
            .string()
            .meta({
              description: 'The expected outcome of this experiment',
              examples: ['Example hypothesis, the new button placement will increase conversion'],
            }),
          canReshuffleTraffic: z
            .boolean()
            .meta({
              description:
                'Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true.',
              examples: [true],
            })
            .exactOptional(),
          metrics: MetricsInputSchema.meta({
            description: 'Details on the metrics for this experiment',
          }),
          primarySingleMetricKey: z
            .string()
            .meta({
              description:
                'The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
              examples: ['metric-key-123abc'],
            })
            .exactOptional(),
          primaryFunnelKey: z
            .string()
            .meta({
              description:
                'The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
              examples: ['metric-group-key-123abc'],
            })
            .exactOptional(),
          treatments: TreatmentsInputSchema.meta({
            description:
              'Details on the variations you are testing in the experiment. You establish these variations in feature flags, and then reuse them in experiments.',
          }),
          flags: FlagsInputSchema.meta({
            description: 'Details on the feature flag and targeting rules for this iteration',
            examples: [
              '{"example-flag-key": { "ruleId": "e432f62b-55f6-49dd-a02f-eb24acf39d05", "flagConfigVersion": 12, "notInExperimentVariationId": "e432f62b-55f6-49dd-a02f-eb24acf39d05" }}',
            ],
          }),
          assignmentDataSource: AssignmentDataSourceInputSchema.meta({
            description:
              'Details on the custom assignment data source configuration for this iteration',
          }).exactOptional(),
          randomizationUnit: z
            .string()
            .meta({
              description: 'The unit of randomization for this iteration. Defaults to user.',
              examples: ['user'],
            })
            .exactOptional(),
          reallocationFrequencyMillis: z
            .int()
            .meta({
              description: 'The cadence (in milliseconds) to update the allocation.',
              examples: [3600000],
            })
            .exactOptional(),
          covariateId: z
            .string()
            .meta({ description: 'The ID of the covariate CSV' })
            .exactOptional(),
          attributes: z
            .array(z.string())
            .meta({
              description:
                "The attributes that this iteration's results can be sliced by, whose values come from flag evaluation events",
              examples: [['country', 'device', 'os']],
            })
            .exactOptional(),
        }),
      )
      .output(IterationRepSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluate: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of feature flags to return. Defaults to -1, which returns all flags',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
          })
          .exactOptional(),
        body: ContextInstanceSchema,
      }),
    )
    .output(ContextInstanceEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(FlagFollowersByProjEnvGetRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of holdouts to return in the response. Defaults to 20' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    )
    .output(HoldoutsCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for the holdout',
            examples: ['holdout-one-name'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({ description: 'A key that identifies the holdout', examples: ['holdout-key'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the holdout',
            examples: ['My holdout-one description'],
          })
          .exactOptional(),
        randomizationunit: z
          .string()
          .meta({
            description: 'The chosen randomization unit for the holdout base experiment',
            examples: ['user'],
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description: "The attributes that the holdout iteration's results can be sliced by",
            examples: [['country', 'device', 'os']],
          })
          .exactOptional(),
        holdoutamount: z
          .string()
          .meta({ description: 'Audience allocation for the holdout', examples: ['10'] })
          .exactOptional(),
        primarymetrickey: z
          .string()
          .meta({
            description: 'The key of the primary metric for this holdout',
            examples: ['metric-key-123abc'],
          })
          .exactOptional(),
        metrics: z
          .array(MetricInputSchema)
          .meta({ description: 'Details on the metrics for this experiment' })
          .exactOptional(),
        prerequisiteflagkey: z
          .string()
          .meta({
            description: 'The key of the flag that the holdout is dependent on',
            examples: ['flag-key-123abc'],
          })
          .exactOptional(),
        maintainerId: z.string().meta({ description: 'Maintainer id' }).exactOptional(),
      }),
    )
    .output(HoldoutRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        holdoutId: z.string().meta({ description: 'The holdout experiment ID' }),
      }),
    )
    .output(HoldoutRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        holdoutKey: z.string().meta({ description: 'The holdout experiment key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
          })
          .exactOptional(),
      }),
    )
    .output(HoldoutDetailRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        holdoutKey: z.string().meta({ description: 'The holdout key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the update',
            examples: ['Optional comment'],
          })
          .exactOptional(),
        instructions: InstructionsSchema.meta({
          description:
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          examples: ['[{"kind": "updateName", "name": "Updated holdout name"}]'],
        }),
      }),
    )
    .output(HoldoutRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluate: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        body: ContextInstanceSchema,
      }),
    )
    .output(ContextInstanceSegmentMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(z.object({ projectKey: z.string().meta({ description: 'The project key' }) }))
    .output(RandomizationSettingsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        randomizationUnits: z
          .array(RandomizationUnitInputSchema)
          .meta({ description: 'An array of randomization units allowed for this project.' }),
      }),
    )
    .output(RandomizationSettingsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperiments: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The maximum number of experiments to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        lifecycleState: z
          .string()
          .meta({
            description:
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
          })
          .exactOptional(),
      }),
    )
    .output(ExperimentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(z.object({ projectKey: z.string().meta({ description: 'The project key' }) }))
    .output(FlagDefaultsRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        tags: z
          .array(z.string())
          .meta({
            description: 'A list of default tags for each flag',
            examples: [['tag-1', 'tag-2']],
          }),
        temporary: z
          .boolean()
          .meta({
            description: 'Whether the flag should be temporary by default',
            examples: [true],
          }),
        booleanDefaults: BooleanFlagDefaultsSchema,
        defaultClientSideAvailability: DefaultClientSideAvailabilitySchema.meta({
          description: 'Which client-side SDK types can use this flag by default.',
        }),
      }),
    )
    .output(UpsertPayloadRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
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
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
        }),
      )
      .output(FlagConfigApprovalRequestsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          comment: z
            .string()
            .meta({
              description: 'Optional comment describing the approval request',
              examples: ['optional comment'],
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: "A brief description of the changes you're requesting",
              examples: ['Requesting to update targeting'],
            }),
          instructions: InstructionsSchema.meta({
            description:
              'List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions.',
            examples: [
              '[{"kind": "addTargets", "values": [ "context-key-123abc"], "variationId": "ce67d625-a8b9-4fb5-a344-ab909d9d4f4d" }]',
            ],
          }),
          notifyMemberIds: z
            .array(z.string())
            .meta({
              description:
                'An array of member IDs. These members are notified to review the approval request.',
              examples: [['1234a56b7c89d012345e678f']],
            })
            .exactOptional(),
          notifyTeamKeys: z
            .array(z.string())
            .meta({
              description:
                'An array of team keys. The members of these teams are notified to review the approval request.',
              examples: [['example-reviewer-team']],
            })
            .exactOptional(),
          executionDate: UnixMillisSchema.meta({
            description: 'Timestamp for when instructions will be executed',
            examples: ['1653926400000'],
          }).exactOptional(),
          operatingOnId: z
            .string()
            .meta({
              description:
                'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
              examples: ['6297ed79dee7dc14e1f9a80c'],
            })
            .exactOptional(),
          integrationConfig: FormVariableConfigSchema.meta({
            description:
              'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
          }).exactOptional(),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopy:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z
            .string()
            .meta({ description: 'The environment key for the target environment' }),
          comment: z
            .string()
            .meta({
              description: 'Optional comment describing the approval request',
              examples: ['optional comment'],
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'A brief description of your changes',
              examples: ['copy flag settings to another environment'],
            }),
          notifyMemberIds: z
            .array(z.string())
            .meta({
              description:
                'An array of member IDs. These members are notified to review the approval request.',
              examples: [['1234a56b7c89d012345e678f']],
            })
            .exactOptional(),
          notifyTeamKeys: z
            .array(z.string())
            .meta({
              description:
                'An array of team keys. The members of these teams are notified to review the approval request.',
              examples: [['example-reviewer-team']],
            })
            .exactOptional(),
          source: SourceFlagSchema.meta({ description: 'The flag to copy' }),
          includedActions: z
            .array(
              z.enum([
                'updateOn',
                'updateFallthrough',
                'updateOffVariation',
                'updateRules',
                'updateTargets',
                'updatePrerequisites',
              ]),
            )
            .meta({
              description:
                'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
              examples: [['updateOn']],
            })
            .exactOptional(),
          excludedActions: z
            .array(
              z.enum([
                'updateOn',
                'updateFallthrough',
                'updateOffVariation',
                'updateRules',
                'updateTargets',
                'updatePrerequisites',
              ]),
            )
            .meta({
              description:
                'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
              examples: [['updateOn']],
            })
            .exactOptional(),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The feature flag approval request ID' }),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The feature flag approval request ID' }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The approval ID' }),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApply:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The feature flag approval request ID' }),
          comment: z
            .string()
            .meta({
              description: 'Optional comment about the approval request',
              examples: ['Looks good, thanks for updating'],
            })
            .exactOptional(),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviews:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The feature flag approval request ID' }),
          kind: z
            .enum(['approve', 'comment', 'decline'])
            .meta({
              description: 'The type of review for this approval request',
              examples: ['approve'],
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({
              description: 'Optional comment about the approval request',
              examples: ['Looks good, thanks for updating'],
            })
            .exactOptional(),
        }),
      )
      .output(FlagConfigApprovalRequestResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(FlagFollowersGetRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          memberId: z
            .string()
            .meta({
              description:
                'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
            }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          memberId: z
            .string()
            .meta({
              description:
                'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
            }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
        }),
      )
      .output(FeatureFlagScheduledChangesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          ignoreConflicts: z
            .boolean()
            .meta({
              description:
                'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({
              description: 'Optional comment describing the scheduled changes',
              examples: ['optional comment'],
            })
            .exactOptional(),
          executionDate: UnixMillisSchema.meta({
            description: 'When the scheduled changes should be executed',
            examples: ['1636558831870'],
          }),
          instructions: InstructionsSchema.meta({
            description:
              'The actions to perform on the execution date for these scheduled changes. This should be an array with a single object that looks like <code>{"kind": "scheduled_action"}</code>. Supported scheduled actions include any semantic patch instructions available when updating a feature flag.',
            examples: ['[ { "kind": "turnFlagOn" }]'],
          }),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The scheduled change id' }),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The scheduled change id' }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          id: z.string().meta({ description: 'The scheduled change ID' }),
          ignoreConflicts: z
            .boolean()
            .meta({
              description:
                'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({
              description: 'Optional comment describing the update to the scheduled changes',
              examples: ['optional comment'],
            })
            .exactOptional(),
          instructions: InstructionsSchema.meta({
            description:
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
            examples: [
              '[ { "kind": "replaceScheduledChangesInstructions", "value": [ { "kind": "turnFlagOff" } ] } ]',
            ],
          }),
        }),
      )
      .output(FeatureFlagScheduledChangeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        status: z
          .string()
          .meta({
            description:
              'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The maximum number of workflows to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    )
    .output(CustomWorkflowsListingOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      z.object({
        templateKey: z
          .string()
          .meta({
            description: 'The template key to apply as a starting point for the new workflow',
          })
          .exactOptional(),
        dryRun: z
          .boolean()
          .meta({ description: 'Whether to call the endpoint in dry-run mode' })
          .exactOptional(),
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        maintainerId: ObjectIdSchema.meta({
          description: 'The ID of the workflow maintainer. Defaults to the workflow creator.',
          examples: ['12ab3c45de678910abc12345'],
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The workflow name',
            examples: ['Progressive rollout starting in two days'],
          }),
        description: z
          .string()
          .meta({
            description: 'The workflow description',
            examples: ['Turn flag on for 10% of users each day'],
          })
          .exactOptional(),
        stages: z
          .array(StageInputSchema)
          .meta({ description: 'A list of the workflow stages' })
          .exactOptional(),
      }),
    )
    .output(CustomWorkflowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          workflowId: z.string().meta({ description: 'The workflow ID' }),
        }),
      )
      .output(CustomWorkflowOutputSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          workflowId: z.string().meta({ description: 'The workflow id' }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssues:
    t.procedure
      .input(
        z.object({
          projectKey: z.string().meta({ description: 'The project key' }),
          flagKey: z.string().meta({ description: 'The migration flag key' }),
          environmentKey: z.string().meta({ description: 'The environment key' }),
          instructions: InstructionsSchema.meta({
            description:
              'Semantic patch instructions. The same ones that are valid for flags are valid here.',
          }),
          comment: z.string().exactOptional(),
        }),
      )
      .output(z.array(MigrationSafetyIssueRepSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyRelease: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
        releaseVariationId: z
          .string()
          .meta({ description: 'The variation id to release to across all phases' })
          .exactOptional(),
        releasePipelineKey: z
          .string()
          .meta({ description: 'The key of the release pipeline to attach the flag to' }),
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseId: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
        phaseId: z.string().meta({ description: 'The phase ID' }),
        status: PhaseStatusSchema.meta({
          description: 'Status of the phase',
          examples: ['Started'],
        }).exactOptional(),
        audiences: z
          .array(PipelineReleaseAudienceConfigInputSchema)
          .meta({
            description: 'Extra configuration for audiences required upon phase initialization.',
          })
          .exactOptional(),
      }),
    )
    .output(PipelineReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
          })
          .exactOptional(),
      }),
    )
    .output(LayerCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        key: z
          .string()
          .meta({ description: 'Unique identifier for the layer', examples: ['checkout-flow'] }),
        name: z.string().meta({ description: 'Layer name', examples: ['Checkout Flow'] }),
        description: z.string().meta({ description: 'The checkout flow for the application' }),
      }),
    )
    .output(LayerRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyLayersLayerKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        layerKey: z.string().meta({ description: 'The layer key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the update',
            examples: ['Optional comment'],
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'The environment key used for making environment specific updates. For example, updating the reservation of an experiment',
            examples: ['production'],
          })
          .exactOptional(),
        instructions: InstructionsSchema.meta({
          description:
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
          examples: ['[{"kind": "updateName", "name": "Updated layer name"}]'],
        }),
      }),
    )
    .output(LayerRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        filter: z
          .string()
          .meta({
            description:
              "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'This parameter is reserved for future use and is not currently supported on this endpoint.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
      }),
    )
    .output(MetricGroupCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        key: z
          .string()
          .meta({
            description: 'A unique key to reference the metric group',
            examples: ['metric-group-key-123abc'],
          }),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for the metric group',
            examples: ['My metric group'],
          }),
        kind: z
          .enum(['funnel', 'standard'])
          .meta({ description: 'The type of the metric group', examples: ['funnel'] }),
        description: z
          .string()
          .meta({
            description: 'Description of the metric group',
            examples: ['Description of the metric group'],
          })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this metric group',
            examples: ['569fdeadbeef1644facecafe'],
          }),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags for the metric group', examples: [['ops']] }),
        metrics: z
          .array(MetricInMetricGroupInputSchema)
          .meta({ description: 'An ordered list of the metrics in this metric group' }),
      }),
    )
    .output(MetricGroupRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricGroupKey: z.string().meta({ description: 'The metric group key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(MetricGroupRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricGroupKey: z.string().meta({ description: 'The metric group key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricGroupKey: z.string().meta({ description: 'The metric group key' }),
        body: JSONPatchSchema,
      }),
    )
    .output(MetricGroupRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The maximum number of items to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    )
    .output(ReleasePipelineCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        description: z
          .string()
          .meta({
            description: 'The release pipeline description',
            examples: ['Standard pipeline to roll out to production'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description: 'The unique identifier of this release pipeline',
            examples: ['standard-pipeline'],
          }),
        name: z
          .string()
          .meta({
            description: 'The name of the release pipeline',
            examples: ['Standard Pipeline'],
          }),
        phases: z
          .array(CreatePhaseInputSchema)
          .meta({
            description:
              'A logical grouping of one or more environments that share attributes for rolling out changes',
          }),
        tags: z
          .array(z.string())
          .meta({
            description: 'A list of tags for this release pipeline',
            examples: [['example-tag']],
          })
          .exactOptional(),
        isProjectDefault: z
          .boolean()
          .meta({
            description:
              'Whether or not the newly created pipeline should be set as the default pipeline for this project',
          })
          .exactOptional(),
        isLegacy: z
          .boolean()
          .meta({ description: 'Whether or not the pipeline is enabled for Release Automation.' })
          .exactOptional(),
      }),
    )
    .output(ReleasePipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The release pipeline key' }),
      }),
    )
    .output(ReleasePipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The release pipeline key' }),
        description: z
          .string()
          .meta({
            description: 'The release pipeline description',
            examples: ['Standard pipeline to roll out to production'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the release pipeline',
            examples: ['Standard Pipeline'],
          }),
        phases: z
          .array(CreatePhaseInputSchema)
          .meta({
            description:
              'A logical grouping of one or more environments that share attributes for rolling out changes',
          }),
        tags: z
          .array(z.string())
          .meta({
            description: 'A list of tags for this release pipeline',
            examples: [['example-tag']],
          })
          .exactOptional(),
      }),
    )
    .output(ReleasePipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The release pipeline key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleases: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The pipeline key' }),
        filter: z
          .string()
          .meta({
            description:
              'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The maximum number of items to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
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
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The maximum number of custom roles to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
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
      z.object({ customRoleKey: z.string().meta({ description: 'The custom role key or ID' }) }),
    )
    .output(CustomRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesCustomRoleKey: t.procedure
    .input(z.object({ customRoleKey: z.string().meta({ description: 'The custom role key' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RolesCustomRoleKey: t.procedure
    .input(
      z.object({
        customRoleKey: z.string().meta({ description: 'The custom role key' }),
        patch: JSONPatchSchema.meta({
          description: 'A JSON patch representation of the change to make',
        }),
        comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
      }),
    )
    .output(CustomRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of segments to return. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
          })
          .exactOptional(),
      }),
    )
    .output(UserSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name for the segment',
            examples: ['Example segment'],
          }),
        key: z
          .string()
          .meta({
            description: 'A unique key used to reference the segment',
            examples: ['segment-key-123abc'],
          }),
        description: z
          .string()
          .meta({
            description: "A description of the segment's purpose",
            examples: ['Bundle our sample customers together'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags for the segment', examples: [['testing']] })
          .exactOptional(),
        unbounded: z
          .boolean()
          .meta({
            description:
              'Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets.',
            examples: [false],
          })
          .exactOptional(),
        unboundedContextKind: z
          .string()
          .meta({
            description: 'For big segments, the targeted context kind.',
            examples: ['device'],
          })
          .exactOptional(),
      }),
    )
    .output(UserSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    )
    .output(UserSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        dryRun: z
          .boolean()
          .meta({
            description:
              'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
          })
          .exactOptional(),
        patch: JSONPatchSchema.meta({
          description: 'A JSON patch representation of the change to make',
        }),
        comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
      }),
    )
    .output(UserSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContexts: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        included: SegmentUserListSchema.exactOptional(),
        excluded: SegmentUserListSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        contextKey: z.string().meta({ description: 'The context key' }),
      }),
    )
    .output(BigSegmentTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExports: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportID: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        exportID: z.string().meta({ description: 'The export ID' }),
      }),
    )
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImports: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportID: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        importID: z.string().meta({ description: 'The import ID' }),
      }),
    )
    .output(ImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsers: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        included: SegmentUserListSchema.exactOptional(),
        excluded: SegmentUserListSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
      }),
    )
    .output(BigSegmentTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    )
    .output(ExpiringTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        comment: z
          .string()
          .meta({ description: 'Optional description of changes', examples: ['optional comment'] })
          .exactOptional(),
        instructions: z
          .array(PatchSegmentExpiringTargetInstructionSchema)
          .meta({
            description: 'Semantic patch instructions for the desired changes to the resource',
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
      }),
    )
    .output(ExpiringTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        comment: z
          .string()
          .meta({ description: 'Optional description of changes', examples: ['optional comment'] })
          .exactOptional(),
        instructions: z
          .array(PatchSegmentInstructionSchema)
          .meta({
            description: 'Semantic patch instructions for the desired changes to the resource',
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
      }),
    )
    .output(ExpiringUserTargetPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Teams: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of teams to return in the response. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Teams: t.procedure
    .input(
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        customRoleKeys: z
          .array(z.string())
          .meta({
            description: 'List of custom role keys the team will access',
            examples: [['example-role1', 'example-role2']],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the team', examples: ['An example team'] })
          .exactOptional(),
        key: z.string().meta({ description: 'The team key', examples: ['team-key-123abc'] }),
        memberIDs: z
          .array(z.string())
          .meta({
            description: 'A list of member IDs who belong to the team',
            examples: [['12ab3c45de678910fgh12345']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A human-friendly name for the team', examples: ['Example team'] }),
        permissionGrants: z
          .array(PermissionGrantInputSchema)
          .meta({
            description:
              'A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role.',
          })
          .exactOptional(),
        roleAttributes: RoleAttributeMapSchema.meta({
          description: 'A map of role attributes for the team',
          examples: ['{"developerProjectKey": ["default"]}'],
        }).exactOptional(),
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
      z.object({
        teamKey: z.string().meta({ description: 'The team key.' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TeamsTeamKey: t.procedure
    .input(z.object({ teamKey: z.string().meta({ description: 'The team key' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TeamsTeamKey: t.procedure
    .input(
      z.object({
        teamKey: z.string().meta({ description: 'The team key' }),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the update',
            examples: ['Optional comment about the update'],
          })
          .exactOptional(),
        instructions: InstructionsSchema.meta({
          description:
            'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
          examples: [
            '[ { "kind": "updateDescription", "value": "New description for the team" } ]',
          ],
        }),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyMaintainers: t.procedure
    .input(
      z.object({
        teamKey: z.string().meta({ description: 'The team key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The number of maintainers to return in the response. Defaults to 20.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamMaintainersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TeamsTeamKeyMembers: t.procedure
    .input(z.object({ teamKey: z.string().meta({ description: 'The team key' }) }))
    .output(TeamImportsRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyRoles: t.procedure
    .input(
      z.object({
        teamKey: z.string().meta({ description: 'The team key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of roles to return in the response. Defaults to 20.' })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    )
    .output(TeamCustomRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Templates: t.procedure
    .input(
      z.object({
        summary: z
          .boolean()
          .meta({
            description: 'Whether the entire template object or just a summary should be returned',
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'The substring in either the name or description of a template' })
          .exactOptional(),
      }),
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
    .input(z.object({ templateKey: z.string().meta({ description: 'The template key' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tokens: t.procedure
    .input(
      z.object({
        showAll: z
          .boolean()
          .meta({
            description:
              "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The number of access tokens to return in the response. Defaults to 25.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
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
    .input(z.object({ id: z.string().meta({ description: 'The ID of the access token' }) }))
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TokensId: t.procedure
    .input(
      z.object({ id: z.string().meta({ description: 'The ID of the access token to update' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TokensId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the access token to update' }),
        body: JSONPatchSchema,
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokensIdReset: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the access token to update' }),
        expiry: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
          })
          .exactOptional(),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageAiRuns: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description:
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideContexts: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideMau: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEvents: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        eventKind: z
          .string()
          .meta({
            description:
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          })
          .exactOptional(),
        destinationKind: z
          .string()
          .meta({
            description:
              'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    )
    .output(DataExportSeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        tz: z
          .string()
          .meta({
            description: 'The timezone to use for breaks between days when returning daily data.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEventsType: t.procedure
    .input(
      z.object({
        type: z
          .string()
          .meta({
            description: 'The type of event to retrieve. Must be either `received` or `published`.',
          }),
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationEvents: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        eventKey: z
          .string()
          .meta({
            description:
              'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
          })
          .exactOptional(),
        eventKind: z
          .string()
          .meta({
            description:
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationKeys: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        experimentId: z
          .string()
          .meta({
            description:
              'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMau: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description:
              'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
          })
          .exactOptional(),
        sdktype: z
          .string()
          .meta({
            description:
              'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
          })
          .exactOptional(),
        sdk: z
          .string()
          .meta({
            description:
              'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description: 'If specified, filters results to either anonymous or nonanonymous users.',
          })
          .exactOptional(),
        groupby: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauBycategory: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauSdks: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
          })
          .exactOptional(),
        sdktype: z
          .string()
          .meta({
            description:
              'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
          })
          .exactOptional(),
      }),
    )
    .output(SdkListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityErrors: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityLogs: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityMetrics: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilitySessions: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityTraces: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsAll: t.procedure
    .input(
      z.object({
        environmentId: z
          .string()
          .meta({ description: 'Filter to a specific environment ID.' })
          .exactOptional(),
        projectId: z
          .string()
          .meta({ description: 'Filter to a specific project ID.' })
          .exactOptional(),
        sdkName: z.string().meta({ description: 'Filter to a specific SDK name.' }).exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
          })
          .exactOptional(),
        sdkAppId: z
          .string()
          .meta({ description: 'Filter to a specific SDK application ID.' })
          .exactOptional(),
        connectionType: z
          .string()
          .meta({
            description: "Filter to a specific connection type (for example, 'direct', 'proxy').",
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SdkVersionDetailsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsDetails: t.procedure
    .output(z.array(SdkVersionDetailsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServersideContexts: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServiceConnections: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        connectionType: z
          .string()
          .meta({
            description:
              'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
          })
          .exactOptional(),
        relayVersion: z
          .string()
          .meta({
            description:
              'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description:
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
          })
          .exactOptional(),
        sdkAppId: z
          .string()
          .meta({
            description:
              'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepFloatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSource: t.procedure
    .input(
      z.object({
        source: z
          .string()
          .meta({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        tz: z
          .string()
          .meta({
            description: 'The timezone to use for breaks between days when returning daily data.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceBysdkversion: t.procedure
    .input(
      z.object({
        source: z
          .string()
          .meta({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        tz: z
          .string()
          .meta({
            description: 'The timezone to use for breaks between days when returning daily data.',
          })
          .exactOptional(),
        sdk: z
          .string()
          .meta({
            description:
              'If included, this filters the returned series to only those that match this SDK name.',
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'If included, this filters the returned series to only those that match this SDK version.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceSdkversions: t.procedure
    .input(
      z.object({
        source: z
          .string()
          .meta({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
      }),
    )
    .output(SdkVersionListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalContexts: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalMau: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageVegaAi: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    )
    .output(SeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageWarehouseExport: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        destinationKind: z
          .string()
          .meta({
            description:
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
          })
          .exactOptional(),
        destination: z
          .string()
          .meta({
            description:
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    )
    .output(DataExportSeriesListRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserSearchProjectKeyEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        q: z
          .string()
          .meta({
            description:
              'Full-text search for users based on name, first name, last name, e-mail address, or key',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          })
          .exactOptional(),
        searchAfter: z
          .string()
          .meta({
            description:
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
          })
          .exactOptional(),
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of elements to return per page' })
          .exactOptional(),
        searchAfter: z
          .string()
          .meta({
            description:
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
      }),
    )
    .output(UsersRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
      }),
    )
    .output(UserRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlags: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
      }),
    )
    .output(UserFlagSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    )
    .output(UserFlagSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        setting: z
          .any()
          .meta({
            description:
              "The variation value to set for the context. Must match the flag's variation type.",
            examples: ['existing_variation_value_to_use'],
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the change',
            examples: ['make sure this context experiences a specific variation'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    )
    .output(ExpiringUserTargetGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        comment: z
          .string()
          .meta({
            description: 'Optional comment describing the change',
            examples: ['optional comment'],
          })
          .exactOptional(),
        instructions: z
          .array(InstructionUserRequestSchema)
          .meta({ description: 'The instructions to perform when updating' }),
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
    .input(z.object({ id: z.string().meta({ description: 'The ID of the webhook' }) }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WebhooksId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The ID of the webhook to delete' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2WebhooksId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the webhook to update' }),
        body: JSONPatchSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      z.object({
        kind: z.array(z.string()).exactOptional(),
        pre: z.string().exactOptional(),
        archived: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        asOf: z.string().exactOptional(),
      }),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEventsProjectsRanking: t.procedure
    .input(
      z.object({
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        source: z.string().default('streaming').exactOptional(),
        dimension: z.string().default('project').exactOptional(),
        projectKey: z.array(z.string()).exactOptional(),
        search: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(5).exactOptional(),
      }),
    )
    .output(DataExportProjectRankingRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(z.object({ projectKey: z.string(), configKey: z.string() }))
    .output(AIConfigTargetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        configKey: z.string(),
        comment: z
          .string()
          .meta({ description: 'A comment describing the change' })
          .exactOptional(),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        instructions: z
          .array(z.any())
          .meta({ description: 'The semantic patch instructions to apply' }),
      }),
    )
    .output(AIConfigTargetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        sort: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(AIConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        description: z
          .string()
          .default('')
          .meta({ description: 'A description of the agent config' })
          .exactOptional(),
        key: z.string().meta({ description: 'A unique key for the agent config' }),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        mode: z
          .enum(['agent', 'completion', 'judge'])
          .default('completion')
          .meta({ description: 'The agent config mode' })
          .exactOptional(),
        name: z.string().meta({ description: 'A human-readable name for the agent config' }),
        tags: z.array(z.string()).meta({ description: 'Tags for this resource' }).exactOptional(),
        viewKeys: z
          .array(z.string())
          .meta({ description: 'Keys of the views to add the agent config to' })
          .exactOptional(),
        defaultVariation: AIConfigVariationPostSchema.exactOptional(),
        evaluationMetricKey: z
          .string()
          .meta({ description: 'Evaluation metric key for this config' })
          .exactOptional(),
        isInverted: z
          .boolean()
          .meta({
            description:
              "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\n**Required for a custom judge.** A custom judge has `mode` set to `judge` and a `key` that is not a built-in judge key. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. For a built-in judge key, this field is optional, and the API always uses the built-in direction.\n\nDo not send this field when `mode` is `agent` or `completion`.\n\nThis field is not in the schema's `required` list, because only custom judges need it.\n\nThe API returns a `400` error in these cases:\n- `isInverted is required for a custom judge: ...`: You create a custom judge without this field. Send `true` or `false`.\n- `isInverted is only supported for judge mode`: You send this field and `mode` is `agent` or `completion`. Remove the field, or set `mode` to `judge`.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
            examples: [true],
          })
          .exactOptional(),
        defaultThreshold: z
          .number()
          .meta({
            description:
              "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. Omit it to create the judge with no threshold.\n\nSend this field only when `mode` is `judge`.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: The default variation uses classifier rules.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
            examples: [0.9],
          })
          .exactOptional(),
      }),
    )
    .output(AIConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(z.object({ projectKey: z.string(), configKey: z.string() }))
    .output(AIConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(z.object({ projectKey: z.string(), configKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        configKey: z.string(),
        defaultVariationKey: z
          .string()
          .meta({ description: 'Key of the variation this config serves by default' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the agent config' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A human-readable name for the agent config' })
          .exactOptional(),
        tags: z.array(z.string()).meta({ description: 'Tags for this resource' }).exactOptional(),
        evaluationMetricKey: z
          .string()
          .meta({ description: 'Evaluation metric key for this config' })
          .exactOptional(),
        isInverted: z
          .boolean()
          .meta({
            description:
              "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nSend this field only when the agent config's `mode` is `judge`. If you omit it, the current direction does not change. For a built-in judge key, the API always returns the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`.\n\nThe API returns a `400` error in these cases:\n- `isInverted is only supported for judge mode`: You send this field and the agent config's `mode` is `agent` or `completion`. Remove the field.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
            examples: [true],
          })
          .exactOptional(),
        defaultThreshold: z
          .number()
          .meta({
            description:
              "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. If you omit it, the current threshold does not change. To remove the threshold, send `clearDefaultThreshold` instead.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and the agent config's `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: Every active variation of the judge uses classifier rules. Archived variations don't count.\n- `Threshold can't be set and cleared in the same request`: You send this field and `clearDefaultThreshold: true`.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
            examples: [0.9],
          })
          .exactOptional(),
        clearDefaultThreshold: z
          .boolean()
          .meta({
            description:
              "Set to `true` to remove the judge's threshold. Don't send it with `defaultThreshold`.\n\nThe API returns a `400` error with `Threshold is not supported` when thresholds are not available for your account.\n",
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(AIConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariations: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        configKey: z.string(),
        classifiers: z
          .array(ClassifierSchema)
          .meta({
            description:
              'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Human-readable description of this variation' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Returns the description for the agent. This is only returned for agent variations.',
          })
          .exactOptional(),
        instructions: z
          .string()
          .meta({
            description:
              'Returns the instructions for the agent. This is only returned for agent variations.',
          })
          .exactOptional(),
        key: z.string().meta({ description: 'A unique key for the variation' }),
        messages: z
          .array(MessageSchema)
          .meta({ description: 'The prompt messages for this variation' })
          .exactOptional(),
        model: z
          .object({})
          .meta({
            description:
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A human-readable name for the variation' }),
        modelConfigKey: z
          .string()
          .meta({
            description:
              "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
            examples: ['OpenAI.gpt-4.1'],
          })
          .exactOptional(),
        modelConfigVersion: z
          .int()
          .min(1)
          .meta({
            description:
              "The exact model config version to set this variation to. Requires modelConfigKey to be\nset, and the version must exist for that model config. When omitted, the variation\nrecords the model config's current (latest) version.\n",
          })
          .exactOptional(),
        outputFormat: z
          .any()
          .meta({
            description: 'JSON Schema defining the structured output format for the variation.',
          })
          .exactOptional(),
        tools: z
          .array(VariationToolPostSchema)
          .meta({
            description:
              'List of tools to use for this variation. The latest version of the tool will be used.',
          })
          .exactOptional(),
        toolKeys: z
          .array(z.string())
          .meta({
            description:
              'List of tool keys to use for this variation. The latest version of the tool will be used.',
          })
          .exactOptional(),
        skills: z
          .array(VariationSkillPostSchema)
          .meta({ description: 'List of agent skills to attach to this variation.' })
          .exactOptional(),
        judgeConfiguration: JudgeConfigurationSchema.exactOptional(),
      }),
    )
    .output(AIConfigVariationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(z.object({ projectKey: z.string(), configKey: z.string(), variationKey: z.string() }))
    .output(AIConfigVariationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(z.object({ projectKey: z.string(), configKey: z.string(), variationKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        configKey: z.string(),
        variationKey: z.string(),
        classifiers: z
          .array(ClassifierSchema)
          .meta({
            description:
              'Replaces classifier rules on a judge variation. An empty array clears them. When this array is\nnon-empty, messages must be empty.\n',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Human-readable description of what this patch changes' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description for agent when the config is in agent mode.' })
          .exactOptional(),
        instructions: z
          .string()
          .meta({ description: 'Instructions for agent when the config is in agent mode.' })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({ description: 'The prompt messages for this variation' })
          .exactOptional(),
        model: z
          .object({})
          .meta({
            description:
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
          })
          .exactOptional(),
        modelConfigKey: z
          .string()
          .meta({
            description:
              "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
            examples: ['OpenAI.gpt-4.1'],
          })
          .exactOptional(),
        modelConfigVersion: z
          .int()
          .min(1)
          .meta({
            description:
              "The exact model config version to set this variation to. Requires modelConfigKey to be\nset (either in this patch or already on the variation), and the version must exist for\nthat model config. When omitted, the variation keeps the version it is currently set to,\nunless the patch changes modelConfigKey, in which case the variation records the new\nmodel config's current (latest) version.\n",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A human-readable name for the variation' })
          .exactOptional(),
        outputFormat: z
          .any()
          .meta({
            description: 'JSON Schema defining the structured output format for the variation.',
          })
          .exactOptional(),
        published: z
          .boolean()
          .meta({ description: 'Whether to publish this version of the variation' })
          .exactOptional(),
        state: z
          .enum(['archived', 'published'])
          .meta({
            description:
              'The state to move the variation to. Omit this field to keep the current state.\n- `archived`: Archive a published variation. You cannot archive a variation that is already archived. You also cannot archive the only variation of an agent config. An agent config itself cannot be archived.\n- `published`: Restore an archived variation. You cannot publish a variation that is already published.\n',
            examples: ['archived'],
          })
          .exactOptional(),
        tools: z
          .array(VariationToolPostSchema)
          .meta({
            description:
              'List of tools to use for this variation. The latest version of the tool will be used.',
          })
          .exactOptional(),
        toolKeys: z
          .array(z.string())
          .meta({
            description:
              'List of tool keys to use for this variation. The latest version of the tool will be used.',
          })
          .exactOptional(),
        skills: z
          .array(VariationSkillPostSchema)
          .meta({
            description:
              'List of agent skills to attach to this variation. Replaces the current attachments.',
          })
          .exactOptional(),
        judgeConfiguration: JudgeConfigurationSchema.exactOptional(),
      }),
    )
    .output(AIConfigVariationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsQuickStats: t.procedure
    .input(z.object({ projectKey: z.string(), env: z.string() }))
    .output(QuickStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetrics: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        configKey: z.string(),
        from: z.int(),
        to: z.int(),
        env: z.string(),
        contextKind: z.string().exactOptional(),
        contextKey: z.string().exactOptional(),
        includeShadow: z.boolean().exactOptional(),
      }),
    )
    .output(MetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariation: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        configKey: z.string(),
        from: z.int(),
        to: z.int(),
        env: z.string(),
        contextKind: z.string().exactOptional(),
        contextKey: z.string().exactOptional(),
        includeShadow: z.boolean().exactOptional(),
      }),
    )
    .output(MetricsByVariationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        keys: z
          .array(z.string())
          .meta({
            description:
              'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
            examples: [['OpenAI.gpt-image-2']],
          }),
      }),
    )
    .output(RestrictedModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        keys: z
          .array(z.string())
          .meta({
            description:
              'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
            examples: [['OpenAI.gpt-image-2']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        restricted: z.boolean().exactOptional(),
        sort: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(ModelConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        name: z
          .string()
          .meta({ description: 'Human readable name of the model', examples: ['GPT Image 2'] }),
        key: z
          .string()
          .meta({
            description:
              'Unique key for the model config in the project, in the format `Provider.model-id`. Config variations reject other formats. Keys of global catalog models are reserved.',
            examples: ['OpenAI.gpt-image-2'],
          }),
        id: z
          .string()
          .meta({
            description: "Model ID that the provider's API uses. Cannot be changed after creation.",
            examples: ['gpt-image-2'],
          }),
        maintainerId: z
          .string()
          .meta({
            description:
              'The member ID of the maintainer. Not applied on create. To set the maintainer, update the model config after you create it.',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description:
              'The key of the team that maintains the model config. Not applied on create. To set the maintainer, update the model config after you create it.',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({ description: 'Icon for the model', examples: ['openai'] })
          .exactOptional(),
        provider: z
          .string()
          .meta({
            description:
              'Provider for the model. Use the provider prefix of `key`. Cannot be changed after creation.',
            examples: ['OpenAI'],
          })
          .exactOptional(),
        params: z
          .object({})
          .meta({
            description:
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
          })
          .exactOptional(),
        customParams: z
          .object({})
          .meta({
            description:
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags for the model config', examples: [['image']] })
          .exactOptional(),
        costPerInputToken: z
          .number()
          .meta({ description: 'Cost per input token in USD', examples: [0.000005] })
          .exactOptional(),
        costPerOutputToken: z
          .number()
          .meta({ description: 'Cost per output token in USD', examples: [0.00004] })
          .exactOptional(),
        costPerCachedInputToken: z
          .number()
          .meta({ description: 'Cost per cached input token in USD', examples: [0.00000125] })
          .exactOptional(),
      }),
    )
    .output(ModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        modelConfigKey: z.string(),
        version: z.int().min(0).exactOptional(),
      }),
    )
    .output(ModelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(z.object({ projectKey: z.string(), modelConfigKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        modelConfigKey: z.string(),
        id: z
          .string()
          .meta({
            description:
              'Immutable provider model identifier. To use a different model identifier, create a new model config.',
          })
          .exactOptional(),
        provider: z
          .string()
          .meta({
            description:
              'Immutable model provider. To use a different provider, create a new model config.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Human-readable name of the model', examples: ['GPT Image 2'] })
          .exactOptional(),
        costPerInputToken: z
          .number()
          .meta({ description: 'Cost per input token in USD', examples: [0.000005] })
          .exactOptional(),
        costPerOutputToken: z
          .number()
          .meta({ description: 'Cost per output token in USD', examples: [0.00004] })
          .exactOptional(),
        costPerCachedInputToken: z
          .number()
          .meta({ description: 'Cost per cached input token in USD', examples: [0.00000125] })
          .exactOptional(),
        params: z
          .object({})
          .meta({
            description:
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
          })
          .exactOptional(),
        customParams: z
          .object({})
          .meta({
            description:
              'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags for the model config. Replaces the current tags.',
            examples: [['image']],
          })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description:
              'The member ID of the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both. An empty string removes the maintainer.',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description:
              'The key of the team to set as the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both.',
            examples: ['example-team-key'],
          })
          .exactOptional(),
      }),
    )
    .output(ModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersions: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        modelConfigKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(ModelConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        sort: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(AIToolsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        key: z.string().meta({ description: 'A unique key for the tool' }),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        description: z.string().meta({ description: 'A description of the tool' }).exactOptional(),
        schema: z
          .object({})
          .meta({ description: "JSON Schema defining the tool's parameters for LLM consumption" }),
        customParameters: z
          .object({})
          .meta({
            description:
              'Custom metadata and configuration for application-level use (not sent to LLM)',
            examples: [{ requiresApproval: true, timeoutMs: 5000 }],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags for the tool. Tags can be used in custom role policies.',
            examples: [['support']],
          })
          .exactOptional(),
      }),
    )
    .output(AIToolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyVersions: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        toolKey: z.string(),
        sort: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(AIToolsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyReferences: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        toolKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(ToolReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(z.object({ projectKey: z.string(), toolKey: z.string() }))
    .output(AIToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(z.object({ projectKey: z.string(), toolKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        toolKey: z.string(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        description: z.string().meta({ description: 'A description of the tool' }).exactOptional(),
        schema: z
          .object({})
          .meta({ description: "JSON Schema defining the tool's parameters for LLM consumption" })
          .exactOptional(),
        customParameters: z
          .object({})
          .meta({
            description:
              'Custom metadata and configuration for application-level use (not sent to LLM)',
            examples: [{ requiresApproval: true, timeoutMs: 5000 }],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Replaces the tags on the tool. Tags can be used in custom role policies.',
            examples: [['support']],
          })
          .exactOptional(),
      }),
    )
    .output(AIToolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(PromptSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        key: z.string().meta({ description: 'A unique key for the prompt snippet' }),
        name: z.string().meta({ description: 'A human-readable name for the prompt snippet' }),
        description: z
          .string()
          .meta({ description: 'A description of the prompt snippet' })
          .exactOptional(),
        text: z.string().meta({ description: 'The text content of the prompt snippet' }),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        tags: z.array(z.string()).meta({ description: 'Tags for this resource' }).exactOptional(),
      }),
    )
    .output(PromptSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(z.object({ projectKey: z.string(), snippetKey: z.string() }))
    .output(PromptSnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(z.object({ projectKey: z.string(), snippetKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        snippetKey: z.string(),
        name: z
          .string()
          .meta({ description: 'A human-readable name for the prompt snippet' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the prompt snippet' })
          .exactOptional(),
        text: z
          .string()
          .meta({ description: 'The text content of the prompt snippet' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        tags: z.array(z.string()).meta({ description: 'Tags for this resource' }).exactOptional(),
      }),
    )
    .output(PromptSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferences: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        snippetKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(SnippetReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersions: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        snippetKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(PromptSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(AgentSkillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        key: z
          .string()
          .meta({
            description:
              "A unique key for the agent skill. The key must match `^[a-z0-9][a-z0-9-]*$`: it can only contain lowercase letters, numbers, or '-', and must start with a lowercase letter or number. The key can be at most 64 characters, and Windows reserved file names (`con`, `prn`, `aux`, `nul`, `com0`-`com9`, and `lpt0`-`lpt9`) aren't allowed.",
            examples: ['pdf-extraction'],
          }),
        name: z
          .string()
          .meta({
            description: 'Human-readable name of the agent skill.',
            examples: ['PDF extraction'],
          }),
        description: z
          .string()
          .meta({
            description: 'Human-readable description of what the agent skill does.',
            examples: ['Extracts text and tables from PDF files.'],
          })
          .exactOptional(),
        markdown: z
          .string()
          .meta({ description: 'The verbatim SKILL.md content of the agent skill' }),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags for the agent skill. Tags can be used in custom role policies.',
            examples: [['documents']],
          })
          .exactOptional(),
        tools: z
          .array(SkillToolRefSchema)
          .meta({
            description:
              'AI tools in the same project to pin to the agent skill, in the order they reach the agent. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
            examples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]],
          })
          .exactOptional(),
      }),
    )
    .output(AgentSkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(z.object({ projectKey: z.string(), skillKey: z.string() }))
    .output(AgentSkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(z.object({ projectKey: z.string(), skillKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        skillKey: z.string(),
        name: z
          .string()
          .meta({
            description: 'Human-readable name of the agent skill.',
            examples: ['PDF extraction'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Human-readable description of what the agent skill does.',
            examples: ['Extracts text and tables from PDF files.'],
          })
          .exactOptional(),
        markdown: z
          .string()
          .meta({ description: 'The verbatim SKILL.md content of the agent skill' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this resource',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this resource',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Replaces the tags on the agent skill. Tags can be used in custom role policies. Changing only the tags does not create a new version.',
            examples: [['documents']],
          })
          .exactOptional(),
        tools: z
          .array(SkillToolRefSchema)
          .meta({
            description:
              'Replaces the AI tools pinned to the agent skill, in the order they reach the agent. Leave it out to keep the current tools, or send an empty array to remove them all. A change to the tools or their order creates a new version. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
            examples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]],
          })
          .exactOptional(),
      }),
    )
    .output(AgentSkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferences: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        skillKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(AgentSkillReferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersions: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        skillKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(AgentSkillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(AgentGraphsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        key: z.string().meta({ description: 'A unique key for the agent graph' }),
        name: z.string().meta({ description: 'A human-readable name for the agent graph' }),
        description: z
          .string()
          .meta({ description: 'A description of the agent graph' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'The ID of the member who maintains this agent graph',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description: 'The key of the team that maintains this agent graph',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        rootConfigKey: z
          .string()
          .meta({
            description:
              'The config key of the root node. A missing root implies a newly created graph with metadata only.',
          })
          .exactOptional(),
        edges: z
          .array(AgentGraphEdgePostSchema)
          .meta({
            description:
              'The edges in the graph. If edges or rootConfigKey is present, both must be present.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentGraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(z.object({ projectKey: z.string(), graphKey: z.string() }))
    .output(AgentGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(z.object({ projectKey: z.string(), graphKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        graphKey: z.string(),
        name: z
          .string()
          .meta({ description: 'A human-readable name for the agent graph' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the agent graph' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description:
              'The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer.',
            examples: ['507f1f77bcf86cd799439011'],
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description:
              'The key of the team that maintains this agent graph. Pass an empty string to remove maintainer.',
            examples: ['example-team-key'],
          })
          .exactOptional(),
        rootConfigKey: z
          .string()
          .meta({
            description: 'The config key of the root node. If present, edges must also be present.',
          })
          .exactOptional(),
        edges: z
          .array(AgentGraphEdgeSchema)
          .meta({
            description:
              'The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentGraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(AgentOptimizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        key: z.string().meta({ description: 'A unique key for the agent optimization' }),
        aiConfigKey: z.string().meta({ description: 'The key of the agent config to optimize' }),
        maxAttempts: z.int().meta({ description: 'The maximum number of attempts' }),
        modelChoices: z
          .array(z.string())
          .meta({ description: 'The models to try' })
          .exactOptional(),
        judgeModel: z.string().meta({ description: 'The model used to judge responses' }),
        variableChoices: z
          .array(z.any())
          .meta({ description: 'Sets of prompt variable values to try' })
          .exactOptional(),
        acceptanceStatements: z
          .array(AgentOptimizationAcceptanceStatementSchema)
          .meta({ description: 'Statements a response must satisfy to pass' })
          .exactOptional(),
        judges: z
          .array(AgentOptimizationJudgeSchema)
          .meta({ description: 'Judges that score each response' })
          .exactOptional(),
        userInputOptions: z
          .array(z.string())
          .meta({ description: 'User inputs to test with' })
          .exactOptional(),
        groundTruthResponses: z
          .array(z.string())
          .meta({ description: 'Expected responses to compare against' })
          .exactOptional(),
        metricKey: z
          .string()
          .meta({ description: 'The key of the metric to optimize' })
          .exactOptional(),
        tokenLimit: z
          .int()
          .meta({ description: 'The maximum number of tokens to use' })
          .exactOptional(),
        variationKey: z
          .string()
          .meta({ description: 'The key of the variation to start from' })
          .exactOptional(),
        label: z.string().meta({ description: 'A label for the optimization' }).exactOptional(),
        latencyOptimization: z
          .boolean()
          .meta({ description: 'Whether to optimize for lower latency' })
          .exactOptional(),
        tokenOptimization: z
          .boolean()
          .meta({ description: 'Whether to optimize for lower token use' })
          .exactOptional(),
        autoCommit: z
          .boolean()
          .meta({ description: 'Whether to save the best result as a new variation automatically' })
          .exactOptional(),
      }),
    )
    .output(AgentOptimizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(z.object({ projectKey: z.string(), optimizationKey: z.string() }))
    .output(AgentOptimizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(z.object({ projectKey: z.string(), optimizationKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        optimizationKey: z.string(),
        maxAttempts: z
          .int()
          .meta({ description: 'The maximum number of attempts' })
          .exactOptional(),
        modelChoices: z
          .array(z.string())
          .meta({ description: 'The models to try' })
          .exactOptional(),
        judgeModel: z
          .string()
          .meta({ description: 'The model used to judge responses' })
          .exactOptional(),
        variableChoices: z
          .array(z.any())
          .meta({ description: 'Sets of prompt variable values to try' })
          .exactOptional(),
        acceptanceStatements: z
          .array(AgentOptimizationAcceptanceStatementSchema)
          .meta({ description: 'Statements a response must satisfy to pass' })
          .exactOptional(),
        judges: z
          .array(AgentOptimizationJudgeSchema)
          .meta({ description: 'Judges that score each response' })
          .exactOptional(),
        userInputOptions: z
          .array(z.string())
          .meta({ description: 'User inputs to test with' })
          .exactOptional(),
        groundTruthResponses: z
          .array(z.string())
          .meta({ description: 'Expected responses to compare against' })
          .exactOptional(),
        metricKey: z
          .string()
          .meta({ description: 'The key of the metric to optimize' })
          .exactOptional(),
        tokenLimit: z
          .int()
          .meta({ description: 'The maximum number of tokens to use' })
          .exactOptional(),
        variationKey: z
          .string()
          .meta({ description: 'The key of the variation to start from' })
          .exactOptional(),
        label: z.string().meta({ description: 'A label for the optimization' }).exactOptional(),
        latencyOptimization: z
          .boolean()
          .meta({ description: 'Whether to optimize for lower latency' })
          .exactOptional(),
        tokenOptimization: z
          .boolean()
          .meta({ description: 'Whether to optimize for lower token use' })
          .exactOptional(),
        autoCommit: z
          .boolean()
          .meta({ description: 'Whether to save the best result as a new variation automatically' })
          .exactOptional(),
      }),
    )
    .output(AgentOptimizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        optimizationKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        optimizationKey: z.string(),
        runId: z.uuid().meta({ description: 'The ID of the run this result belongs to' }),
        agentOptimizationVersion: z
          .int()
          .meta({ description: 'The version of the agent optimization used' }),
        iteration: z.int().meta({ description: 'The iteration number within the run' }),
        instructions: z.string().meta({ description: 'The instructions used for this attempt' }),
        userInput: z.string().meta({ description: 'The user input used for this attempt' }),
        parameters: z
          .any()
          .meta({ description: 'The model parameters used for this attempt' })
          .exactOptional(),
      }),
    )
    .output(AgentOptimizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResults: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        optimizationKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRuns: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        optimizationKey: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(AgentOptimizationRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunId: t.procedure
    .input(z.object({ projectKey: z.string(), optimizationKey: z.string(), runId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResults: t.procedure
    .input(z.object({ projectKey: z.string(), optimizationKey: z.string(), runId: z.uuid() }))
    .output(AgentOptimizationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultId: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        optimizationKey: z.string(),
        resultId: z.uuid(),
        status: AgentOptimizationResultStatusSchema.exactOptional(),
        activity: AgentOptimizationResultActivitySchema.exactOptional(),
        completionResponse: z.string().meta({ description: 'The model response' }).exactOptional(),
        variation: z.any().meta({ description: 'The variation that was tested' }).exactOptional(),
        scores: z.any().meta({ description: 'The scores for the response' }).exactOptional(),
        generationTokens: z
          .any()
          .meta({ description: 'Token usage for generating the response' })
          .exactOptional(),
        evaluationTokens: z
          .any()
          .meta({ description: 'Token usage for judging the response' })
          .exactOptional(),
        generationLatency: z
          .int()
          .meta({ description: 'How long the response took to generate' })
          .exactOptional(),
        evaluationLatencies: z
          .any()
          .meta({ description: 'How long each evaluation took' })
          .exactOptional(),
        createdVariationKey: z
          .string()
          .meta({ description: 'The key of the variation created from this result' })
          .exactOptional(),
      }),
    )
    .output(AgentOptimizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Announcements: t.procedure
    .input(
      z.object({
        status: z.enum(['active', 'inactive', 'scheduled']).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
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
    .input(z.object({ announcementId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AnnouncementsAnnouncementId: t.procedure
    .input(z.object({ announcementId: z.string(), body: AnnouncementJSONPatchSchema }))
    .output(AnnouncementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string().exactOptional(),
        resourceKind: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ApprovalRequestSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        autoApplyApprovedChanges: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
            examples: [true],
          })
          .exactOptional(),
        bypassApprovalsForPendingChanges: z
          .boolean()
          .meta({ description: 'Whether to skip approvals for pending changes', examples: [false] })
          .exactOptional(),
        canApplyDeclinedChanges: z
          .boolean()
          .meta({
            description: 'Allow applying the change as long as at least one person has approved',
            examples: [true],
          })
          .exactOptional(),
        canReviewOwnRequest: z
          .boolean()
          .meta({
            description: 'Allow someone who makes an approval request to apply their own change',
            examples: [false],
          })
          .exactOptional(),
        environmentKey: z.string(),
        minNumApprovals: z
          .int()
          .meta({
            description:
              'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
            examples: [1],
          })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'If approvals are required for this environment', examples: [true] })
          .exactOptional(),
        requiredApprovalTags: z
          .array(z.string())
          .meta({
            description:
              'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
            examples: [['require-approval']],
          })
          .exactOptional(),
        resourceKind: z.string(),
        serviceConfig: z
          .any()
          .meta({ description: 'Arbitrary service-specific configuration', examples: [{}] })
          .exactOptional(),
        serviceKind: z
          .string()
          .meta({
            description: 'Which service to use for managing approvals',
            examples: ['launchdarkly'],
          })
          .exactOptional(),
        serviceKindConfigurationId: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
            examples: ['1ef45a85-218f-4428-a8b2-a97e5f56c258'],
          })
          .exactOptional(),
      }),
    )
    .output(ApprovalRequestSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        sort: z.enum(['key', 'name', 'updatedAt']).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        expand: z
          .array(
            z.enum([
              'flagsSummary',
              'segmentsSummary',
              'metricsSummary',
              'aiConfigsSummary',
              'resourceSummary',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(ViewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        key: z
          .string()
          .meta({
            description:
              'Unique key for the view within the account/project. The key is converted to lowercase when the view is created, so use the lowercase form to reference the view afterward.',
          }),
        name: z.string().meta({ description: 'Human-readable name for the view' }),
        description: z
          .string()
          .default('')
          .meta({ description: 'Optional detailed description of the view' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description:
              'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description:
              'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags associated with this view' })
          .exactOptional(),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        sort: z.enum(['key', 'name', 'updatedAt']).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        expand: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(z.object({ projectKey: z.string(), viewKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        name: z.string().meta({ description: 'Human-readable name for the view' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional detailed description of the view' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description:
              'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({
            description:
              'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags associated with this view' })
          .exactOptional(),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
        body: ViewLinkRequestSchema,
      }),
    )
    .output(LinkResourceSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
        body: ViewLinkRequestSchema,
      }),
    )
    .output(UnlinkResourceSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceType: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.enum(['linkedAt', 'name']).default('linkedAt').exactOptional(),
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        expand: z.array(z.enum(['maintainer', 'resourceDetails'])).exactOptional(),
      }),
    )
    .output(ViewLinkedResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
        resourceKey: z.string(),
        environmentId: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(ViewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        flagKey: z.string(),
        environmentKey: z.string(),
        filter: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        _snapshot: z.string().exactOptional(),
      }),
    )
    .output(EnvironmentReleaseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        flagKey: z.string(),
        environmentKey: z.string(),
        beforeRuleId: z
          .string()
          .meta({
            description:
              'Insert the newly created rule or phase rules before this rule. If\nomitted, append them to the end of the rule list.\n',
          })
          .exactOptional(),
        originalVariationId: z
          .uuid()
          .meta({
            description:
              'ID of the variation the release starts from. The release\ngradually moves traffic from it to the target variation, and\nmoves traffic back to it if the release reverts.\n',
          }),
        targetVariationId: z
          .uuid()
          .meta({
            description:
              'ID of the variation being released. The release gradually moves\ntraffic to it from the original variation, and moves traffic back\nto the original variation if the release reverts.\n',
          }),
        releasePlanKey: z
          .string()
          .min(1)
          .meta({
            description:
              'Key of an environment release plan in this environment. The plan\nsupplies `randomizationUnit`, `phases`, `metrics`, `advancementMode`,\nand `cleanupBehavior`, so omit them. Omit this field to configure\nthe release inline.\n',
          })
          .exactOptional(),
        randomizationUnit: z
          .string()
          .min(1)
          .meta({
            description:
              'Key of an existing, non-archived context kind in the project that\nthe release randomizes on, such as `user`. Each phase\'s rule must\ninclude the clause `{"contextKind": "<unit>", "attribute": "kind",\n"op": "in", "values": ["<unit>"]}`. Required unless `releasePlanKey`\nis set.\n',
          })
          .exactOptional(),
        advancementMode: EnvironmentReleaseAdvancementModeSchema.meta({
          description:
            'How the release moves between phases. Required when `phases` has\nmore than one entry; a single-phase release ignores it and may omit it.\nOmit when `releasePlanKey` is set.\n',
        }).exactOptional(),
        phases: z
          .array(EnvironmentReleasePhaseInputSchema)
          .min(1)
          .meta({
            description: 'Ordered phases of the release. Required unless `releasePlanKey` is set.',
          })
          .exactOptional(),
        metrics: z
          .array(EnvironmentReleaseMetricInputSchema)
          .meta({
            description:
              "Metrics shared by every phase. Omit or pass an empty array for a\nprogressive release. Metric groups cannot be listed inline; a\nrelease plan's metric groups expand into their member metrics at\nstart. Omit when `releasePlanKey` is set.\n",
          })
          .exactOptional(),
        bypassHealthChecks: z
          .array(ReleaseHealthCheckKindSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Health check kinds that do not block this request. LaunchDarkly\nstill runs and enforces every health check kind not listed here.\n',
            examples: [
              [
                'flag_evaluations_any',
                'flag_evaluations_with_context',
                'metric_events_any',
                'metric_events_with_context',
              ],
            ],
          })
          .exactOptional(),
        cleanupBehavior: CleanupBehaviorSchema.meta({
          description:
            'What happens to the release rules after the release completes. Omit\nfor `leave_rules_in_place`. Omit when `releasePlanKey` is set.\n',
        }).exactOptional(),
        comment: z
          .string()
          .meta({ description: "Optional comment written to the flag's audit-log entry." })
          .exactOptional(),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseId: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        flagKey: z.string(),
        environmentKey: z.string(),
        releaseId: z.uuid(),
        expand: z
          .array(z.literal('metrics'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStop: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        flagKey: z.string(),
        environmentKey: z.string(),
        releaseId: z.uuid(),
        resolution: EnvironmentReleaseResolutionSchema,
        comment: z
          .string()
          .meta({ description: "Optional comment written to the flag's audit-log entry." })
          .exactOptional(),
      }),
    )
    .output(EnvironmentReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        filter: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(EnvironmentReleasePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        name: z
          .string()
          .max(256)
          .meta({
            description: 'Human-readable name for this release plan',
            examples: ['Checkout flow rollout'],
          }),
        key: z
          .string()
          .regex(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/)
          .min(1)
          .max(256)
          .meta({
            description:
              "Unique key identifying this release plan within the project. Immutable once created. Unique only among active (non-deleted) plans — a soft-deleted plan's key can be reused by a new plan.",
            examples: ['checkout-flow-rollout'],
          }),
        description: z
          .string()
          .meta({
            description: "Human-readable description of this release plan's purpose",
            examples: ['Standard rollout for checkout changes'],
          })
          .exactOptional(),
        releaseMethod: z
          .literal('progressive_release')
          .default('progressive_release')
          .meta({ description: 'Discriminates which nested config object is required' })
          .exactOptional(),
        progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      z.object({ projectKey: z.string(), environmentKey: z.string(), releasePlanKey: z.string() }),
    )
    .output(EnvironmentReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        releasePlanKey: z.string(),
        name: z
          .string()
          .max(256)
          .meta({
            description: 'Human-readable name for this release plan',
            examples: ['Checkout flow rollout'],
          }),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              "Optional. The plan version this request was based on, from a previous read. Plans start at version 1. When present it must match the plan's current version — on mismatch the request is rejected with 409 and no changes are applied, so a stale copy can't silently overwrite a concurrent edit. When omitted, the plan's version is not checked.",
            examples: [3],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: "Human-readable description of this release plan's purpose",
            examples: ['Standard rollout for checkout changes'],
          })
          .exactOptional(),
        releaseMethod: z
          .literal('progressive_release')
          .default('progressive_release')
          .meta({ description: 'Discriminates which nested config object is required' })
          .exactOptional(),
        progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      z.object({ projectKey: z.string(), environmentKey: z.string(), releasePlanKey: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string() }))
    .output(EnvironmentReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        key: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: "Key of the release plan to set as the environment's default",
            examples: ['checkout-flow-rollout'],
          }),
      }),
    )
    .output(EnvironmentReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      z.object({
        projectKey: z.string().min(1),
        limit: z.int().min(1).max(50).default(25).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(ListFlagReleasePlansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(z.object({ projectKey: z.string().min(1), body: CreateFlagReleasePlanRequestSchema }))
    .output(FlagReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(z.object({ projectKey: z.string().min(1), planKey: z.string().min(1) }))
    .output(FlagReleasePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      z.object({
        projectKey: z.string().min(1),
        planKey: z.string().min(1),
        body: PutFlagReleasePlanRequestSchema,
      }),
    )
    .output(FlagReleasePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(z.object({ projectKey: z.string().min(1), planKey: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), segmentKey: z.string() }))
    .output(SegmentScheduledChangesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        executionDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        comment: z
          .string()
          .meta({ description: 'Optional comment describing the scheduled change' })
          .exactOptional(),
        instructions: z
          .array(SegmentInstructionSchema)
          .meta({
            description: 'The segment semantic patch instructions to apply on the execution date',
          }),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        id: z.string(),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        id: z.string(),
        executionDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'The new comment describing the scheduled change. Leave out to keep the current comment, or send an empty string to clear it.',
          })
          .exactOptional(),
      }),
    )
    .output(SegmentScheduledChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountIpAllowlist: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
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
  deleteApiV2AccountIpAllowlistId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2AccountIpAllowlistId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z.string().meta({ examples: ['Updated description'] }),
      }),
    )
    .output(IpAllowlistEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeySdkKeys: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        filter: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        expand: z.string().exactOptional(),
        sort: z.enum(['createdAt', '-createdAt', 'environmentKey']).exactOptional(),
      }),
    )
    .output(SdkKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        filter: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.enum(['createdAt', '-createdAt']).exactOptional(),
      }),
    )
    .output(SdkKeysForGetSdkKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        kind: z
          .enum(['sdk', 'mobile'])
          .default('sdk')
          .meta({
            description:
              'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
          })
          .exactOptional(),
        key: z.string().meta({ description: 'The user-defined key of the SDK key.' }),
        name: z.string().meta({ description: 'The human-readable name of the SDK key.' }),
        description: z
          .string()
          .meta({ description: 'The optional description of the SDK key.' })
          .exactOptional(),
        expiry: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        viewKeys: z
          .array(z.string())
          .meta({ description: 'List of view keys to associate with the SDK key.' })
          .exactOptional(),
      }),
    )
    .output(SdkKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), sdkKeyKey: z.string() }))
    .output(SdkKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), sdkKeyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        sdkKeyKey: z.string(),
        version: z.int().exactOptional(),
        name: z
          .string()
          .meta({ description: '(Optional)The human-readable name of the SDK key.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: '(Optional) The description of the SDK key.' })
          .exactOptional(),
        expiry: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(SdkKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViews: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        sdkKeyKey: z.string(),
        expand: z.string().exactOptional(),
        viewKeys: z
          .array(z.string())
          .meta({
            description:
              'The complete target list of view keys to associate with this SDK key. An empty array removes all views from the SDK key.',
          }),
      }),
    )
    .output(SdkKeyForPutSdkKeyViewsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: z.string(),
        limit: z.int().min(1).max(50).default(25).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(AdaptiveTriggersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        name: z.string(),
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: z.string(),
        triggerSource: ObservabilityAlertSourceSchema,
        task: AdaptiveTriggerTaskSchema,
      }),
    )
    .output(AdaptiveTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }))
    .output(AdaptiveTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        triggerID: z.uuid(),
        name: z.string().exactOptional(),
        task: AdaptiveTriggerTaskSchema.exactOptional(),
      }),
    )
    .output(AdaptiveTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnable: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisable: t.procedure
    .input(z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsDeploymentsFrequency: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }).exactOptional(),
        environmentKey: z.string().meta({ description: 'The environment key' }).exactOptional(),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        bucketType: z
          .string()
          .meta({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          })
          .exactOptional(),
        bucketMs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          })
          .exactOptional(),
        groupBy: z.string().meta({ description: 'Options: `application`, `kind`' }).exactOptional(),
        expand: z.string().meta({ description: 'Options: `metrics`' }).exactOptional(),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStale: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ description: 'Property to group results by. Options: `maintainer`' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'Comma-separated list of individual maintainers to filter results.',
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({ description: 'Comma-separated list of team maintainer keys to filter results.' })
          .exactOptional(),
        expand: z.string().meta({ description: 'Options: `metrics`' }).exactOptional(),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStatus: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsLeadTime: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }).exactOptional(),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is 7 days ago.' })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is now.' })
          .exactOptional(),
        bucketType: z
          .string()
          .meta({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          })
          .exactOptional(),
        bucketMs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ description: 'Options: `application`, `stage`. Default: `stage`.' })
          .exactOptional(),
        expand: z
          .string()
          .meta({ description: 'Options: `metrics`, `percentiles`.' })
          .exactOptional(),
      }),
    )
    .output(InsightsChartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsReleasesFrequency: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        hasExperiments: z
          .boolean()
          .meta({
            description:
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
          })
          .exactOptional(),
        global: z
          .string()
          .meta({
            description:
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ description: 'Property to group results by. Options: `impact`' })
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        bucketType: z
          .string()
          .meta({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          })
          .exactOptional(),
        bucketMs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          })
          .exactOptional(),
        expand: z.string().meta({ description: 'Options: `metrics`' }).exactOptional(),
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
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
          })
          .exactOptional(),
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is 7 days ago.' })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is now.' })
          .exactOptional(),
        after: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        before: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        kind: z.string().meta({ description: 'The deployment kind' }).exactOptional(),
        status: z.string().meta({ description: 'The deployment status' }).exactOptional(),
      }),
    )
    .output(DeploymentCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      z.object({
        deploymentID: z.string().meta({ description: 'The deployment ID' }),
        expand: z
          .string()
          .meta({
            description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
          })
          .exactOptional(),
      }),
    )
    .output(DeploymentRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      z.object({
        deploymentID: z.string().meta({ description: 'The deployment ID' }),
        body: JSONPatchSchema,
      }),
    )
    .output(DeploymentRepSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsFlagEvents: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        query: z.string().meta({ description: 'Filter events by flag key' }).exactOptional(),
        impactSize: z
          .string()
          .meta({
            description:
              'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
          })
          .exactOptional(),
        hasExperiments: z
          .boolean()
          .meta({
            description:
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
          })
          .exactOptional(),
        global: z
          .string()
          .meta({
            description:
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({ description: 'Expand properties in response. Options: `experiments`' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
          })
          .exactOptional(),
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is 7 days ago.' })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is now.' })
          .exactOptional(),
        after: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        before: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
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
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Filter list of insights groups by name.' })
          .exactOptional(),
        expand: z
          .string()
          .meta({ description: 'Options: `scores`, `environment`, `metadata`' })
          .exactOptional(),
      }),
    )
    .output(InsightGroupCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      z.object({
        insightGroupKey: z.string().meta({ description: 'The insight group key' }),
        expand: z
          .string()
          .meta({ description: 'Options: `scores`, `environment`' })
          .exactOptional(),
      }),
    )
    .output(InsightGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(z.object({ insightGroupKey: z.string().meta({ description: 'The insight group key' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      z.object({
        insightGroupKey: z.string().meta({ description: 'The insight group key' }),
        body: JSONPatchSchema,
      }),
    )
    .output(InsightGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsScores: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
      }),
    )
    .output(InsightScoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsPullRequests: t.procedure
    .input(
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z
          .string()
          .meta({
            description:
              "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
          })
          .exactOptional(),
        applicationKey: z
          .string()
          .meta({
            description:
              'Filter the results to pull requests deployed to a comma separated list of applications',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Filter list of pull requests by title or author' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
          })
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        before: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
      }),
    )
    .output(PullRequestCollectionRepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsRepositories: t.procedure
    .input(
      z.object({
        expand: z
          .string()
          .meta({ description: 'Expand properties in response. Options: `projects`' })
          .exactOptional(),
      }),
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
      z.object({
        repositoryKey: z.string().meta({ description: 'The repository key' }),
        projectKey: z.string().meta({ description: 'The project key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
