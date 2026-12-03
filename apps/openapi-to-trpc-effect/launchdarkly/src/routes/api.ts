import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  getApiV2: t.procedure.output(Schema.toStandardSchemaV1(RootResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AccountRelayAutoConfigs: t.procedure
    .output(Schema.toStandardSchemaV1(RelayAutoConfigCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(RelayAutoConfigPostSchema))
    .output(Schema.toStandardSchemaV1(RelayAutoConfigRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountRelayAutoConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The relay auto config id' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelayAutoConfigRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountRelayAutoConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The relay auto config id' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountRelayAutoConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The relay auto config id' }),
          patch: JSONPatchSchema.annotate({
            description: 'A JSON patch representation of the change to make',
          }),
          comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelayAutoConfigRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountRelayAutoConfigsIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The Relay Proxy configuration ID' }),
          expiry: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelayAutoConfigRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Applications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of applications to return. Defaults to 10.' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApplicationsApplicationKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            }),
          ),
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of versions to return. Defaults to 50.' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationVersionsCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          versionKey: Schema.String.annotate({ description: 'The application version key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApplicationsApplicationKeyVersionsVersionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          versionKey: Schema.String.annotate({ description: 'The application version key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationVersionRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpandableApprovalRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequests: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApprovalRequestRequestSchema))
    .output(Schema.toStandardSchemaV1(ApprovalRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The approval request ID' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpandableApprovalRequestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApprovalRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The approval request ID' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The approval ID' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the update',
              jsonSchemaExamples: ['Update targeting to serve true to beta testers'],
            }),
          ),
          instructions: InstructionsSchema.annotate({
            description: 'The instructions to perform when updating',
            jsonSchemaExamples: ['[ { "kind": "updateDescription", "value": "New description" } ]'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The approval request ID' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment about the approval request',
              jsonSchemaExamples: ['Looks good, thanks for updating'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequestsIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The approval request ID' }),
          kind: Schema.optionalKey(
            Schema.Literals(['approve', 'comment', 'decline']).annotate({
              description: 'The type of review for this approval request',
              jsonSchemaExamples: ['approve'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment about the approval request',
              jsonSchemaExamples: ['Looks good, thanks for updating'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Auditlog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
              }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
              }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text to search for. You can search for the full or partial name of the resource.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
              }),
          ),
          spec: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A resource specifier that lets you filter audit log listings by resource',
            }),
          ),
          member: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditLogEntryListingRepCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Auditlog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
              }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
              }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text to search for. You can search for the full or partial name of the resource.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
              }),
          ),
          member: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            }),
          ),
          rollup: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
              }),
          ),
          body: StatementPostListSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditLogEntryListingRepCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditlogCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
              }),
          ),
          after: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
            }),
          buckets: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Number of time buckets to divide the range into. Default 50, max 500.',
              }),
          ),
          member: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
            }),
          ),
          body: StatementPostListSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountBucketsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditlogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the audit log entry' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditLogEntryRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CallerIdentity: t.procedure
    .output(Schema.toStandardSchemaV1(CallerIdentityRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsExtinctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repoName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific repository' }),
          ),
          branchName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
            }),
          ),
          projKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific project' }),
          ),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific flag key' }),
          ),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
              }),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtinctionCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withBranches: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to any value, the endpoint returns repositories with associated branch data',
            }),
          ),
          withReferencesForDefaultBranch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            }),
          ),
          projKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
            }),
          ),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositories: t.procedure
    .input(Schema.toStandardSchemaV1(RepositoryPostSchema))
    .output(Schema.toStandardSchemaV1(RepositoryRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CodeRefsRepositoriesRepo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchDeleteTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({
            description: 'The repository name to delete branches for.',
          }),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          branch: Schema.String.annotate({ description: 'The url-encoded branch name' }),
          projKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific project' }),
          ),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific flag key' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CodeRefsRepositoriesRepoBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          branch: Schema.String.annotate({ description: 'The URL-encoded branch name' }),
          name: Schema.String.annotate({
            description: 'The branch name',
            jsonSchemaExamples: ['main'],
          }),
          head: Schema.String.annotate({
            description: 'An ID representing the branch HEAD. For example, a commit SHA.',
            jsonSchemaExamples: ['a94a8fe5ccb19ba61c4c0873d391e987982fbbd3'],
          }),
          updateSequenceId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved.',
                jsonSchemaExamples: [25],
              }),
          ),
          syncTime: UnixMillisSchema.annotate({
            description: 'A timestamp indicating when the branch was last synced',
            jsonSchemaExamples: ['1636558831870'],
          }),
          references: Schema.optionalKey(
            Schema.Array(ReferenceRepSchema).annotate({
              description: 'An array of flag references found on the branch',
            }),
          ),
          commitTime: Schema.optionalKey(
            UnixMillisSchema.annotate({
              description: 'A timestamp of the current commit',
              jsonSchemaExamples: ['1636558831870'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          branch: Schema.String.annotate({ description: 'The URL-encoded branch name' }),
          body: ExtinctionListPostSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsStatistics: t.procedure
    .output(Schema.toStandardSchemaV1(StatisticsRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CodeRefsStatisticsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific flag key' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatisticCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Destinations: t.procedure
    .output(Schema.toStandardSchemaV1(DestinationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsGenerateWarehouseDestinationKeyPair: t.procedure
    .output(Schema.toStandardSchemaV1(GenerateWarehouseDestinationKeyPairPostRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateTrustPolicyPostRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPair:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projKey: Schema.String.annotate({ description: 'The project key' }),
            envKey: Schema.String.annotate({ description: 'The environment key' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GenerateWarehouseDestinationKeyPairPostRepSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({
            description:
              'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
          }),
          publicKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({
            description: 'The destination kind (snowflake-v2, redshift, clickhouse)',
          }),
          name: Schema.optionalKey(Schema.String),
          snowflakeHostAddress: Schema.optionalKey(Schema.String),
          databaseName: Schema.optionalKey(Schema.String),
          warehouseName: Schema.optionalKey(Schema.String),
          roleName: Schema.optionalKey(Schema.String),
          schemaName: Schema.optionalKey(Schema.String),
          userName: Schema.optionalKey(Schema.String),
          includeNetworkPolicy: Schema.optionalKey(Schema.Boolean),
          clusterIdentifier: Schema.optionalKey(Schema.String),
          clusterRegion: Schema.optionalKey(Schema.String),
          clusterAwsAccountId: Schema.optionalKey(Schema.String),
          endpoint: Schema.optionalKey(Schema.String),
          clickHouseDatabaseName: Schema.optionalKey(Schema.String),
          clickHouseUserName: Schema.optionalKey(Schema.String),
          clickHouseS3BucketName: Schema.optionalKey(Schema.String),
          clickHouseIncludeHostRestriction: Schema.optionalKey(Schema.Boolean),
          clickHouseServiceRoleArn: Schema.optionalKey(Schema.String),
          clickHousePassword: Schema.optionalKey(Schema.String),
          s3BucketName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WarehouseDestinationSetupScriptRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DestinationsProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-readable name for your Data Export destination',
              jsonSchemaExamples: ['example-destination'],
            }),
          ),
          kind: Schema.optionalKey(
            Schema.Literals([
              'google-pubsub',
              'kinesis',
              'mparticle',
              'segment',
              'azure-event-hubs',
              'snowflake-v2',
              'databricks',
              'bigquery',
              'redshift',
            ]).annotate({
              description: 'The type of Data Export destination',
              jsonSchemaExamples: ['google-pubsub'],
            }),
          ),
          config: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'An object with the configuration parameters required for the destination type',
              jsonSchemaExamples: ['{"project":"test-prod","topic":"ld-pubsub-test-192301"}'],
            }),
          ),
          on: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the export is on. Displayed as the integration status in the LaunchDarkly UI.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The Data Export destination ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The Data Export destination ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DestinationsProjectKeyEnvironmentKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The Data Export destination ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagLinkCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The flag link key',
              jsonSchemaExamples: ['flag-link-key-123abc'],
            }),
          ),
          integrationKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links.',
            }),
          ),
          timestamp: Schema.optionalKey(
            UnixMillisSchema.annotate({
              description:
                'The time, in Unix milliseconds, to mark this flag link as associated with the external URL. If omitted, defaults to the creation time of this flag link.',
            }),
          ),
          deepLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL for the external resource you are linking the flag to',
              jsonSchemaExamples: ['https://example.com/archives/123123123'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the flag link',
              jsonSchemaExamples: ['Example link title'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the flag link',
              jsonSchemaExamples: ['Example link description'],
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagLinkRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag link ID or Key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag link ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagLinkRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusProjectKeyFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          env: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional environment filter' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagStatusAcrossEnvironmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagStatusesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagStatusRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          env: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter configurations by environment' }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter feature flags by tag' }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of feature flags to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            }),
          ),
          compare: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          clone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'A human-friendly name for the feature flag',
            jsonSchemaExamples: ['My flag'],
          }),
          key: Schema.String.annotate({
            description: 'A unique key used to reference the flag in your code',
            jsonSchemaExamples: ['flag-key-123abc'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the feature flag. Defaults to an empty string.',
              jsonSchemaExamples: ['This flag controls the example widgets'],
            }),
          ),
          includeInSnippet: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>.',
              jsonSchemaDeprecated: true,
            }),
          ),
          clientSideAvailability: Schema.optionalKey(
            ClientSideAvailabilityPostSchema.annotate({
              description: 'Which type of client-side SDKs the feature flag is available to',
              jsonSchemaExamples: ['{"usingMobileKey":true,"usingEnvironmentId":false}'],
            }),
          ),
          variations: Schema.optionalKey(
            Schema.Array(VariationSchema).annotate({
              description:
                'An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used.',
              jsonSchemaExamples: [[{ value: true }, { value: false }]],
            }),
          ),
          temporary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the flag is a temporary flag. Defaults to <code>true</code>.',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the feature flag. Defaults to an empty array.',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
          customProperties: Schema.optionalKey(
            CustomPropertiesSchema.annotate({
              description:
                'Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration.',
              jsonSchemaExamples: [
                '{ "jira.issues": {"name": "Jira issues", "value": ["is-123", "is-456"]} }',
              ],
            }),
          ),
          defaults: Schema.optionalKey(
            DefaultsSchema.annotate({
              description:
                'The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used.',
              jsonSchemaExamples: ['{"onVariation":0, "offVariation":1}'],
            }),
          ),
          purpose: Schema.optionalKey(
            Schema.Literals(['migration', 'holdout']).annotate({
              description: 'Purpose of the flag',
              jsonSchemaExamples: ['migration'],
            }),
          ),
          migrationSettings: Schema.optionalKey(
            MigrationSettingsPostSchema.annotate({
              description:
                'Settings relevant to flags where <code>purpose</code> is <code>migration</code>',
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this feature flag',
              jsonSchemaExamples: ['12ab3c45de678910fgh12345'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this feature flag',
              jsonSchemaExamples: ['team-1'],
            }),
          ),
          initialPrerequisites: Schema.optionalKey(
            Schema.Array(FlagPrerequisitePostSchema).annotate({
              description: 'Initial set of prerequisite flags for all environments',
            }),
          ),
          isFlagOn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DependentFlagsByEnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          env: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter configurations by environment' }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({
            description: 'The feature flag key. The key identifies the flag in your code.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({
            description: 'The feature flag key. The key identifies the flag in your code.',
          }),
          ignoreConflicts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
            }),
          ),
          dryRun: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
            }),
          ),
          patch: JSONPatchSchema.annotate({
            description: 'A JSON patch representation of the change to make',
          }),
          comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({
            description: 'The feature flag key. The key identifies the flag in your code.',
          }),
          source: FlagCopyConfigEnvironmentSchema.annotate({
            description: 'The source environment',
            jsonSchemaExamples: ['{"key": "source-env-key-123abc", "currentVersion": 1}'],
          }),
          target: FlagCopyConfigEnvironmentSchema.annotate({
            description: 'The target environment',
            jsonSchemaExamples: ['{"key": "target-env-key-123abc", "currentVersion": 1}'],
          }),
          comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
          includedActions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'updateOn',
                'updateRules',
                'updateFallthrough',
                'updateOffVariation',
                'updatePrerequisites',
                'updateTargets',
                'updateFlagConfigMigrationSettings',
              ]),
            ).annotate({
              description:
                'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
              jsonSchemaExamples: [['updateOn']],
            }),
          ),
          excludedActions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'updateOn',
                'updateRules',
                'updateFallthrough',
                'updateOffVariation',
                'updatePrerequisites',
                'updateTargets',
                'updateFlagConfigMigrationSettings',
              ]),
            ).annotate({
              description:
                'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied.',
              jsonSchemaExamples: [['updateOn']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureFlagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MultiEnvironmentDependentFlagsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringTargetGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the change',
              jsonSchemaExamples: ['optional comment'],
            }),
          ),
          instructions: Schema.Array(InstructionSchema).annotate({
            description: 'The instructions to perform when updating',
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringTargetPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringUserTargetGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the change',
              jsonSchemaExamples: ['optional comment'],
            }),
          ),
          instructions: Schema.Array(InstructionSchema).annotate({
            description: 'The instructions to perform when updating',
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringUserTargetPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerWorkflowCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the trigger',
              jsonSchemaExamples: ['example comment'],
            }),
          ),
          instructions: Schema.optionalKey(
            Schema.Array(InstructionSchema).annotate({
              description:
                'The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>.',
              jsonSchemaExamples: [[{ kind: 'turnFlagOn' }]],
            }),
          ),
          integrationKey: Schema.String.annotate({
            description:
              'The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported.',
            jsonSchemaExamples: ['generic-trigger'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerWorkflowRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The flag trigger ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerWorkflowRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag trigger ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag trigger ID' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the update',
              jsonSchemaExamples: ['optional comment'],
            }),
          ),
          instructions: Schema.optionalKey(
            Schema.Array(InstructionSchema).annotate({
              description:
                'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>.',
              jsonSchemaExamples: [[{ kind: 'disableTrigger' }]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerWorkflowRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2FlagsProjectKeyFlagKeyRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStore: t.procedure
    .output(Schema.toStandardSchemaV1(BigSegmentStoreIntegrationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, either `redis` or `dynamodb`',
          }),
          on: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the integration configuration is active. Default value is false.',
              jsonSchemaExamples: [false],
            }),
          ),
          config: FormVariableConfigSchema.annotate({
            description:
              'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
            jsonSchemaExamples: [
              '{"required": "example value for required formVariables property for sample-integration", "optional": "example value for optional formVariables property for sample-integration"}',
            ],
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags to associate with the integration',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name to identify the integration',
              jsonSchemaExamples: ['Sample integration'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigSegmentStoreIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            integrationKey: Schema.String.annotate({
              description: 'The integration key, either `redis` or `dynamodb`',
            }),
            integrationId: Schema.String.annotate({ description: 'The integration ID' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BigSegmentStoreIntegrationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            integrationKey: Schema.String.annotate({
              description: 'The integration key, either `redis` or `dynamodb`',
            }),
            integrationId: Schema.String.annotate({ description: 'The integration ID' }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            integrationKey: Schema.String.annotate({
              description: 'The integration key, either `redis` or `dynamodb`',
            }),
            integrationId: Schema.String.annotate({ description: 'The integration ID' }),
            body: JSONPatchSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BigSegmentStoreIntegrationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationCapabilitiesFeatureStore: t.procedure
    .output(Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          on: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the integration configuration is active. Default value is false.',
              jsonSchemaExamples: [false],
            }),
          ),
          config: FormVariableConfigSchema.annotate({
            description:
              'The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration.',
            jsonSchemaExamples: [
              '{"required": "example value for required formVariables property for sample-integration", "optional": "example value for optional formVariables property for sample-integration"}',
            ],
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags to associate with the integration',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name to identify the integration',
              jsonSchemaExamples: ['Sample integration'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The configuration ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            integrationKey: Schema.String.annotate({ description: 'The integration key' }),
            id: Schema.String.annotate({ description: 'The configuration ID' }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The configuration ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            integrationKey: Schema.String.annotate({ description: 'The integration key' }),
            id: Schema.String.annotate({ description: 'The configuration ID' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationCapabilitiesFlagImport: t.procedure
    .output(Schema.toStandardSchemaV1(FlagImportIntegrationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          config: FormVariableConfigSchema.annotate({
            description:
              'The global configuration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this configuration.',
            jsonSchemaExamples: [
              '{"workspaceApiKey": "An API key with read permissions in the external feature management system", "workspaceId": "The ID of the workspace in the external system", "environmentId": "The ID of the environment in the external system", "splitTag": "If provided, imports only the flags from the external system with this tag. Leave blank to import all flags.", "ldApiKey": "An API key with create flag permissions in your LaunchDarkly account", "ldTag": "A tag to apply to all flags imported to LaunchDarkly", "ldMaintainer": "The ID of the member who will be the maintainer of the imported flags"}',
            ],
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags to associate with the configuration',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name to identify the configuration',
              jsonSchemaExamples: ['Sample configuration'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagImportIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, for example, `split`',
          }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagImportIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagImportIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTrigger:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            integrationKey: Schema.String.annotate({ description: 'The integration key' }),
            integrationId: Schema.String.annotate({ description: 'The integration ID' }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({
            description:
              'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
          }),
          includePending: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationConfigurationCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationConfigurationsKeysIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          name: Schema.String.annotate({
            description: 'The name of the integration configuration',
            jsonSchemaExamples: ['Example integration configuration'],
          }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the integration configuration is enabled. If omitted, defaults to true',
              jsonSchemaExamples: [true],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the integration',
              jsonSchemaExamples: [['ops']],
            }),
          ),
          configValues: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
            jsonSchemaExamples: [
              {
                optional: 'an optional property',
                required: 'the required property',
                url: 'https://example.com',
              },
            ],
          }),
          capabilityConfig: Schema.optionalKey(
            CapabilityConfigPostSchema.annotate({
              description: 'The capability configuration for the integration',
              jsonSchemaExamples: ['{"auditLogEventsHook": "policy": []"}'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationConfigurationsRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationConfigurationId: Schema.String.annotate({
            description: 'Integration configuration ID',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationConfigurationsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationConfigurationId: Schema.String.annotate({
            description: 'The ID of the integration configuration to be deleted',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationConfigurationsIntegrationConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationConfigurationId: Schema.String.annotate({
            description: 'The ID of the integration configuration',
          }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationConfigurationsRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2IntegrationsIntegrationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          name: Schema.String.annotate({
            description: 'A human-friendly name for your audit log subscription.',
            jsonSchemaExamples: ['Example audit log subscription.'],
          }),
          statements: Schema.optionalKey(
            StatementPostListSchema.annotate({
              description:
                'The set of resources you wish to subscribe to audit log notifications for.',
            }),
          ),
          on: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not you want your subscription to actively send events.',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of tags for this subscription.',
              jsonSchemaExamples: [['testing-tag']],
            }),
          ),
          config: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure.',
            jsonSchemaExamples: [
              {
                optional: 'an optional property',
                required: 'the required property',
                url: 'https://example.com',
              },
            ],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations.',
            }),
          ),
          apiKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Datadog API key. Only necessary for legacy Datadog webhook integrations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The subscription ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The subscription ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2IntegrationsIntegrationKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The ID of the audit log subscription' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Members: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of members to return in the response. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Members: t.procedure
    .input(Schema.toStandardSchemaV1(NewMemberFormListPostSchema))
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Members: t.procedure
    .input(Schema.toStandardSchemaV1(MembersPatchInputSchema))
    .output(Schema.toStandardSchemaV1(BulkEditMembersRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MembersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The member ID' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MembersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The member ID' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MembersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The member ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MembersIdTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The member ID' }),
          teamKeys: Schema.Array(Schema.String).annotate({
            description: 'List of team keys',
            jsonSchemaExamples: [['team1', 'team2']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
              }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MetricsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          key: Schema.String.annotate({
            description: 'A unique key to reference the metric',
            jsonSchemaExamples: ['metric-key-123abc'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-friendly name for the metric',
              jsonSchemaExamples: ['Example metric'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the metric',
              jsonSchemaExamples: ['optional description'],
            }),
          ),
          kind: Schema.Literals(['pageview', 'click', 'custom', 'trace']).annotate({
            description: 'The kind of event your metric will track',
            jsonSchemaExamples: ['custom'],
          }),
          selector: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One or more CSS selectors. Required for click metrics only.',
              jsonSchemaExamples: ['.dropdown-toggle'],
            }),
          ),
          urls: Schema.optionalKey(
            Schema.Array(UrlPostSchema).annotate({
              description: 'One or more target URLs. Required for click and pageview metrics only.',
              jsonSchemaExamples: ['invalid example'],
            }),
          ),
          isNumeric: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only.',
              jsonSchemaExamples: [false],
            }),
          ),
          unit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unit of measure. Applicable for numeric custom and trace metrics only.',
              jsonSchemaExamples: ['orders'],
            }),
          ),
          eventKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only.',
              jsonSchemaExamples: ['Order placed'],
            }),
          ),
          successCriteria: Schema.optionalKey(
            Schema.Literals(['HigherThanBaseline', 'LowerThanBaseline']).annotate({
              description:
                'Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics.',
              jsonSchemaExamples: ['HigherThanBaseline'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the metric',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
          randomizationUnits: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deprecated, use <code>analysisUnits</code> instead.',
              jsonSchemaExamples: [['user']],
              jsonSchemaDeprecated: true,
            }),
          ),
          analysisUnits: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of analysis units allowed for this metric.',
              jsonSchemaExamples: [['user']],
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this metric',
              jsonSchemaExamples: ['569fdeadbeef1644facecafe'],
            }),
          ),
          unitAggregationType: Schema.optionalKey(
            Schema.Literals(['average', 'sum', 'count_distinct']).annotate({
              description: 'The method by which multiple unit event values are aggregated',
              jsonSchemaExamples: ['average'],
            }),
          ),
          analysisType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The method for analyzing metric events',
              jsonSchemaExamples: ['mean'],
            }),
          ),
          percentileValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>.',
              jsonSchemaExamples: [95],
            }),
          ),
          eventDefault: Schema.optionalKey(MetricEventDefaultRepSchema),
          dataSource: Schema.optionalKey(MetricDataSourceRefRepSchema),
          filters: Schema.optionalKey(
            EventFilterSchema.annotate({
              description:
                'Filters for the metric to exclude certain events from being included. This is only supported for custom metrics.',
            }),
          ),
          windowStartOffset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
              }),
          ),
          windowEndOffset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation",
              }),
          ),
          winsorLowerPercentile: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization.',
              jsonSchemaExamples: [1],
            }),
          ),
          winsorUpperPercentile: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile.',
              jsonSchemaExamples: [99.5],
            }),
          ),
          winsorIncludeImputed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true, the percentile bound calculation includes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events.",
              jsonSchemaExamples: [false],
            }),
          ),
          traceQuery: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The trace query to use for the metric. Required for trace metrics.',
              jsonSchemaExamples: ['service.name = "checkout"'],
            }),
          ),
          traceValueLocation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The location in the trace to use for numeric values. Required for numeric trace metrics.',
              jsonSchemaExamples: ['duration'],
            }),
          ),
          unitAggregationField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The warehouse column to use for counting distinct values. Required when the unitAggregationType is count_distinct.',
            }),
          ),
          valueColumn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For numeric warehouse-native metrics, the column holding the numeric value. Overrides the value column mapped on the data source.',
            }),
          ),
          denominator: Schema.optionalKey(
            DenominatorPostSchema.annotate({
              description:
                'For ratio metrics, the denominator event configuration. Only supported for warehouse native custom metrics.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricKey: Schema.String.annotate({ description: 'The metric key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
            }),
          ),
          versionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The specific version ID of the metric' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricKey: Schema.String.annotate({ description: 'The metric key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2MetricsProjectKeyMetricKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricKey: Schema.String.annotate({ description: 'The metric key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClients: t.procedure
    .output(Schema.toStandardSchemaV1(ClientCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OauthClients: t.procedure
    .input(Schema.toStandardSchemaV1(OauthClientPostSchema))
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ clientId: Schema.String.annotate({ description: 'The client ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ clientId: Schema.String.annotate({ description: 'The client ID' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2OauthClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.annotate({ description: 'The client ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of projects to return in the response. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Projects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectPostSchema))
    .output(Schema.toStandardSchemaV1(ProjectRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key.' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyContextKinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextKindsCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyContextKindsKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          key: Schema.String.annotate({ description: 'The context kind key' }),
          name: Schema.String.annotate({
            description: 'The context kind name',
            jsonSchemaExamples: ['organization'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The context kind description',
              jsonSchemaExamples: ['An example context kind for organizations'],
            }),
          ),
          hideInTargeting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Alias for archived.',
              jsonSchemaExamples: [false],
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the context kind is archived. Archived context kinds are unavailable for targeting.',
              jsonSchemaExamples: [false],
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The context kind version. If not specified when the context kind is created, defaults to 1.',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpsertResponseRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of environments to return in the response. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          name: Schema.String.annotate({
            description: 'A human-friendly name for the new environment',
            jsonSchemaExamples: ['My Environment'],
          }),
          key: Schema.String.annotate({
            description: 'A project-unique key for the new environment',
            jsonSchemaExamples: ['environment-key-123abc'],
          }),
          color: Schema.String.annotate({
            description: 'A color to indicate this environment in the UI',
            jsonSchemaExamples: ['F5A623'],
          }),
          defaultTtl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time (in minutes) that the PHP SDK can cache feature flag rules locally',
              jsonSchemaExamples: [5],
            }),
          ),
          secureMode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Ensures that one end user of the client-side SDK cannot inspect the variations for another end user',
              jsonSchemaExamples: [true],
            }),
          ),
          defaultTrackEvents: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The initial value of trackEvents for flags created in this environment. Does not affect existing flags. Required for Data Export, but doesn't enable Data Export on its own.",
              jsonSchemaExamples: [false],
            }),
          ),
          confirmChanges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Requires confirmation for all flag and segment changes via the UI in this environment',
              jsonSchemaExamples: [false],
            }),
          ),
          requireComments: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Requires comments for all flag and segment changes via the UI in this environment',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags to apply to the new environment',
              jsonSchemaExamples: [['ops']],
            }),
          ),
          source: Schema.optionalKey(
            SourceEnvSchema.annotate({
              description:
                'Indicates that the new environment created will be cloned from the provided source environment',
            }),
          ),
          critical: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the environment is critical',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          expiry: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextAttributeNamesCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          attributeName: Schema.String.annotate({ description: 'The attribute name' }),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextAttributeValuesCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
              }),
          ),
          continuationToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          includeTotalCount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            contextKind: Schema.String.annotate({ description: 'The context kind' }),
            contextKey: Schema.String.annotate({ description: 'The context key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            setting: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  "The variation value to set for the context. Must match the flag's variation type.",
                jsonSchemaExamples: ['existing_variation_value_to_use'],
              }),
            ),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment describing the change',
                jsonSchemaExamples: ['make sure this context experiences a specific variation'],
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({ description: 'The context kind' }),
          key: Schema.String.annotate({ description: 'The context key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
              }),
          ),
          continuationToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          includeTotalCount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({
            description:
              'The context kind. Multi-contexts are not stored, so delete each single context.',
          }),
          key: Schema.String.annotate({ description: 'The context key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The maximum number of experiments to return. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
          lifecycleState: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          name: Schema.String.annotate({
            description: 'The experiment name',
            jsonSchemaExamples: ['Example experiment'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The experiment description',
              jsonSchemaExamples: ['An example experiment, used in testing'],
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this experiment',
              jsonSchemaExamples: ['12ab3c45de678910fgh12345'],
            }),
          ),
          key: Schema.String.annotate({
            description: 'The experiment key',
            jsonSchemaExamples: ['experiment-key-123abc'],
          }),
          iteration: IterationInputSchema.annotate({
            description: 'Details on the construction of the initial iteration',
          }),
          holdoutId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the holdout',
              jsonSchemaExamples: ['f3b74309-d581-44e1-8a2b-bb2933b4fe40'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags for the experiment' }),
          ),
          methodology: Schema.optionalKey(
            Schema.Literals(['bayesian', 'frequentist', 'export_only']).annotate({
              description:
                'The results analysis approach. Defaults to "frequentist" when not provided, or "bayesian" for multi-armed bandit experiments.',
              jsonSchemaExamples: ['frequentist'],
            }),
          ),
          analysisConfig: Schema.optionalKey(
            AnalysisConfigInputSchema.annotate({
              description: 'Details of the Analysis Configuration for this experiment',
            }),
          ),
          dataSource: Schema.optionalKey(
            Schema.Literals(['launchdarkly', 'snowflake']).annotate({
              description:
                'The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided.',
              jsonSchemaExamples: ['snowflake'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['experiment', 'mab', 'holdout']).annotate({
              description: 'The type of experiment.',
              jsonSchemaExamples: ['experiment'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          experimentKey: Schema.String.annotate({ description: 'The experiment key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          experimentKey: Schema.String.annotate({ description: 'The experiment key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the update',
              jsonSchemaExamples: ['Optional comment'],
            }),
          ),
          instructions: InstructionsSchema.annotate({
            description:
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
            jsonSchemaExamples: ['[{"kind": "updateName", "value": "Updated experiment name"}]'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            experimentKey: Schema.String.annotate({ description: 'The experiment key' }),
            hypothesis: Schema.String.annotate({
              description: 'The expected outcome of this experiment',
              jsonSchemaExamples: [
                'Example hypothesis, the new button placement will increase conversion',
              ],
            }),
            canReshuffleTraffic: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true.',
                jsonSchemaExamples: [true],
              }),
            ),
            metrics: MetricsInputSchema.annotate({
              description: 'Details on the metrics for this experiment',
            }),
            primarySingleMetricKey: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
                jsonSchemaExamples: ['metric-key-123abc'],
              }),
            ),
            primaryFunnelKey: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present.',
                jsonSchemaExamples: ['metric-group-key-123abc'],
              }),
            ),
            treatments: TreatmentsInputSchema.annotate({
              description:
                'Details on the variations you are testing in the experiment. You establish these variations in feature flags, and then reuse them in experiments.',
            }),
            flags: FlagsInputSchema.annotate({
              description: 'Details on the feature flag and targeting rules for this iteration',
              jsonSchemaExamples: [
                '{"example-flag-key": { "ruleId": "e432f62b-55f6-49dd-a02f-eb24acf39d05", "flagConfigVersion": 12, "notInExperimentVariationId": "e432f62b-55f6-49dd-a02f-eb24acf39d05" }}',
              ],
            }),
            assignmentDataSource: Schema.optionalKey(
              AssignmentDataSourceInputSchema.annotate({
                description:
                  'Details on the custom assignment data source configuration for this iteration',
              }),
            ),
            randomizationUnit: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The unit of randomization for this iteration. Defaults to user.',
                jsonSchemaExamples: ['user'],
              }),
            ),
            reallocationFrequencyMillis: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The cadence (in milliseconds) to update the allocation.',
                jsonSchemaExamples: [3600000],
              }),
            ),
            covariateId: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the covariate CSV' }),
            ),
            attributes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "The attributes that this iteration's results can be sliced by, whose values come from flag evaluation events",
                jsonSchemaExamples: [['country', 'device', 'os']],
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(IterationRepSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of feature flags to return. Defaults to -1, which returns all flags',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            }),
          ),
          body: ContextInstanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextInstanceEvaluationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagFollowersByProjEnvGetRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of holdouts to return in the response. Defaults to 20',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldoutsCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-friendly name for the holdout',
              jsonSchemaExamples: ['holdout-one-name'],
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A key that identifies the holdout',
              jsonSchemaExamples: ['holdout-key'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the holdout',
              jsonSchemaExamples: ['My holdout-one description'],
            }),
          ),
          randomizationunit: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The chosen randomization unit for the holdout base experiment',
              jsonSchemaExamples: ['user'],
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "The attributes that the holdout iteration's results can be sliced by",
              jsonSchemaExamples: [['country', 'device', 'os']],
            }),
          ),
          holdoutamount: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Audience allocation for the holdout',
              jsonSchemaExamples: ['10'],
            }),
          ),
          primarymetrickey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the primary metric for this holdout',
              jsonSchemaExamples: ['metric-key-123abc'],
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(MetricInputSchema).annotate({
              description: 'Details on the metrics for this experiment',
            }),
          ),
          prerequisiteflagkey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the flag that the holdout is dependent on',
              jsonSchemaExamples: ['flag-key-123abc'],
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Maintainer id' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldoutRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          holdoutId: Schema.String.annotate({ description: 'The holdout experiment ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldoutRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          holdoutKey: Schema.String.annotate({ description: 'The holdout experiment key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldoutDetailRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          holdoutKey: Schema.String.annotate({ description: 'The holdout key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the update',
              jsonSchemaExamples: ['Optional comment'],
            }),
          ),
          instructions: InstructionsSchema.annotate({
            description:
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
            jsonSchemaExamples: ['[{"kind": "updateName", "name": "Updated holdout name"}]'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldoutRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          body: ContextInstanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextInstanceSegmentMembershipsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RandomizationSettingsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyExperimentationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          randomizationUnits: Schema.Array(RandomizationUnitInputSchema).annotate({
            description: 'An array of randomization units allowed for this project.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RandomizationSettingsRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The maximum number of experiments to return. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
          lifecycleState: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagDefaultsRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          tags: Schema.Array(Schema.String).annotate({
            description: 'A list of default tags for each flag',
            jsonSchemaExamples: [['tag-1', 'tag-2']],
          }),
          temporary: Schema.Boolean.annotate({
            description: 'Whether the flag should be temporary by default',
            jsonSchemaExamples: [true],
          }),
          booleanDefaults: BooleanFlagDefaultsSchema,
          defaultClientSideAvailability: DefaultClientSideAvailabilitySchema.annotate({
            description: 'Which client-side SDK types can use this flag by default.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpsertPayloadRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyFlagDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpsertPayloadRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestsResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment describing the approval request',
                jsonSchemaExamples: ['optional comment'],
              }),
            ),
            description: Schema.String.annotate({
              description: "A brief description of the changes you're requesting",
              jsonSchemaExamples: ['Requesting to update targeting'],
            }),
            instructions: InstructionsSchema.annotate({
              description:
                'List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions.',
              jsonSchemaExamples: [
                '[{"kind": "addTargets", "values": [ "context-key-123abc"], "variationId": "ce67d625-a8b9-4fb5-a344-ab909d9d4f4d" }]',
              ],
            }),
            notifyMemberIds: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'An array of member IDs. These members are notified to review the approval request.',
                jsonSchemaExamples: [['1234a56b7c89d012345e678f']],
              }),
            ),
            notifyTeamKeys: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'An array of team keys. The members of these teams are notified to review the approval request.',
                jsonSchemaExamples: [['example-reviewer-team']],
              }),
            ),
            executionDate: Schema.optionalKey(
              UnixMillisSchema.annotate({
                description: 'Timestamp for when instructions will be executed',
                jsonSchemaExamples: ['1653926400000'],
              }),
            ),
            operatingOnId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
                jsonSchemaExamples: ['6297ed79dee7dc14e1f9a80c'],
              }),
            ),
            integrationConfig: Schema.optionalKey(
              FormVariableConfigSchema.annotate({
                description:
                  'Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopy:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({
              description: 'The environment key for the target environment',
            }),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment describing the approval request',
                jsonSchemaExamples: ['optional comment'],
              }),
            ),
            description: Schema.String.annotate({
              description: 'A brief description of your changes',
              jsonSchemaExamples: ['copy flag settings to another environment'],
            }),
            notifyMemberIds: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'An array of member IDs. These members are notified to review the approval request.',
                jsonSchemaExamples: [['1234a56b7c89d012345e678f']],
              }),
            ),
            notifyTeamKeys: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'An array of team keys. The members of these teams are notified to review the approval request.',
                jsonSchemaExamples: [['example-reviewer-team']],
              }),
            ),
            source: SourceFlagSchema.annotate({ description: 'The flag to copy' }),
            includedActions: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'updateOn',
                  'updateFallthrough',
                  'updateOffVariation',
                  'updateRules',
                  'updateTargets',
                  'updatePrerequisites',
                ]),
              ).annotate({
                description:
                  'Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
                jsonSchemaExamples: [['updateOn']],
              }),
            ),
            excludedActions: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'updateOn',
                  'updateFallthrough',
                  'updateOffVariation',
                  'updateRules',
                  'updateTargets',
                  'updatePrerequisites',
                ]),
              ).annotate({
                description:
                  'Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied.',
                jsonSchemaExamples: [['updateOn']],
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The approval ID' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApply:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment about the approval request',
                jsonSchemaExamples: ['Looks good, thanks for updating'],
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviews:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
            kind: Schema.optionalKey(
              Schema.Literals(['approve', 'comment', 'decline']).annotate({
                description: 'The type of review for this approval request',
                jsonSchemaExamples: ['approve'],
              }),
            ),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment about the approval request',
                jsonSchemaExamples: ['Looks good, thanks for updating'],
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FlagConfigApprovalRequestResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagFollowersGetRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            memberId: Schema.String.annotate({
              description:
                'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
            }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            memberId: Schema.String.annotate({
              description:
                'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
            }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureFlagScheduledChangesSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            ignoreConflicts: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
              }),
            ),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment describing the scheduled changes',
                jsonSchemaExamples: ['optional comment'],
              }),
            ),
            executionDate: UnixMillisSchema.annotate({
              description: 'When the scheduled changes should be executed',
              jsonSchemaExamples: ['1636558831870'],
            }),
            instructions: InstructionsSchema.annotate({
              description:
                'The actions to perform on the execution date for these scheduled changes. This should be an array with a single object that looks like <code>{"kind": "scheduled_action"}</code>. Supported scheduled actions include any semantic patch instructions available when updating a feature flag.',
              jsonSchemaExamples: ['[ { "kind": "turnFlagOn" }]'],
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureFlagScheduledChangeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The scheduled change id' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureFlagScheduledChangeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The scheduled change id' }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            id: Schema.String.annotate({ description: 'The scheduled change ID' }),
            ignoreConflicts: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
              }),
            ),
            comment: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional comment describing the update to the scheduled changes',
                jsonSchemaExamples: ['optional comment'],
              }),
            ),
            instructions: InstructionsSchema.annotate({
              description:
                'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
              jsonSchemaExamples: [
                '[ { "kind": "replaceScheduledChangesInstructions", "value": [ { "kind": "turnFlagOff" } ] } ]',
              ],
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureFlagScheduledChangeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The maximum number of workflows to return. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomWorkflowsListingOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The template key to apply as a starting point for the new workflow',
            }),
          ),
          dryRun: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to call the endpoint in dry-run mode',
            }),
          ),
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          maintainerId: Schema.optionalKey(
            ObjectIdSchema.annotate({
              description: 'The ID of the workflow maintainer. Defaults to the workflow creator.',
              jsonSchemaExamples: ['12ab3c45de678910abc12345'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The workflow name',
            jsonSchemaExamples: ['Progressive rollout starting in two days'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The workflow description',
              jsonSchemaExamples: ['Turn flag on for 10% of users each day'],
            }),
          ),
          stages: Schema.optionalKey(
            Schema.Array(StageInputSchema).annotate({
              description: 'A list of the workflow stages',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomWorkflowOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            workflowId: Schema.String.annotate({ description: 'The workflow ID' }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomWorkflowOutputSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            workflowId: Schema.String.annotate({ description: 'The workflow id' }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssues:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectKey: Schema.String.annotate({ description: 'The project key' }),
            flagKey: Schema.String.annotate({ description: 'The migration flag key' }),
            environmentKey: Schema.String.annotate({ description: 'The environment key' }),
            instructions: InstructionsSchema.annotate({
              description:
                'Semantic patch instructions. The same ones that are valid for flags are valid here.',
            }),
            comment: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(MigrationSafetyIssueRepSchema)))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
          releaseVariationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The variation id to release to across all phases',
            }),
          ),
          releasePipelineKey: Schema.String.annotate({
            description: 'The key of the release pipeline to attach the flag to',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
          phaseId: Schema.String.annotate({ description: 'The phase ID' }),
          status: Schema.optionalKey(
            PhaseStatusSchema.annotate({
              description: 'Status of the phase',
              jsonSchemaExamples: ['Started'],
            }),
          ),
          audiences: Schema.optionalKey(
            Schema.Array(PipelineReleaseAudienceConfigInputSchema).annotate({
              description: 'Extra configuration for audiences required upon phase initialization.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LayerCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyLayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          key: Schema.String.annotate({
            description: 'Unique identifier for the layer',
            jsonSchemaExamples: ['checkout-flow'],
          }),
          name: Schema.String.annotate({
            description: 'Layer name',
            jsonSchemaExamples: ['Checkout Flow'],
          }),
          description: Schema.String.annotate({
            description: 'The checkout flow for the application',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LayerRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyLayersLayerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          layerKey: Schema.String.annotate({ description: 'The layer key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the update',
              jsonSchemaExamples: ['Optional comment'],
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The environment key used for making environment specific updates. For example, updating the reservation of an experiment',
              jsonSchemaExamples: ['production'],
            }),
          ),
          instructions: InstructionsSchema.annotate({
            description:
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element.',
            jsonSchemaExamples: ['[{"kind": "updateName", "name": "Updated layer name"}]'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LayerRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This parameter is reserved for future use and is not currently supported on this endpoint.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricGroupCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyMetricGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          key: Schema.String.annotate({
            description: 'A unique key to reference the metric group',
            jsonSchemaExamples: ['metric-group-key-123abc'],
          }),
          name: Schema.String.annotate({
            description: 'A human-friendly name for the metric group',
            jsonSchemaExamples: ['My metric group'],
          }),
          kind: Schema.Literals(['funnel', 'standard']).annotate({
            description: 'The type of the metric group',
            jsonSchemaExamples: ['funnel'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the metric group',
              jsonSchemaExamples: ['Description of the metric group'],
            }),
          ),
          maintainerId: Schema.String.annotate({
            description: 'The ID of the member who maintains this metric group',
            jsonSchemaExamples: ['569fdeadbeef1644facecafe'],
          }),
          tags: Schema.Array(Schema.String).annotate({
            description: 'Tags for the metric group',
            jsonSchemaExamples: [['ops']],
          }),
          metrics: Schema.Array(MetricInMetricGroupInputSchema).annotate({
            description: 'An ordered list of the metrics in this metric group',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricGroupRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricGroupKey: Schema.String.annotate({ description: 'The metric group key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricGroupRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricGroupKey: Schema.String.annotate({ description: 'The metric group key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricGroupKey: Schema.String.annotate({ description: 'The metric group key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricGroupRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The maximum number of items to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleasePipelineCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyReleasePipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The release pipeline description',
              jsonSchemaExamples: ['Standard pipeline to roll out to production'],
            }),
          ),
          key: Schema.String.annotate({
            description: 'The unique identifier of this release pipeline',
            jsonSchemaExamples: ['standard-pipeline'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the release pipeline',
            jsonSchemaExamples: ['Standard Pipeline'],
          }),
          phases: Schema.Array(CreatePhaseInputSchema).annotate({
            description:
              'A logical grouping of one or more environments that share attributes for rolling out changes',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of tags for this release pipeline',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
          isProjectDefault: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the newly created pipeline should be set as the default pipeline for this project',
            }),
          ),
          isLegacy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the pipeline is enabled for Release Automation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleasePipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The release pipeline key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleasePipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The release pipeline key' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The release pipeline description',
              jsonSchemaExamples: ['Standard pipeline to roll out to production'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the release pipeline',
            jsonSchemaExamples: ['Standard Pipeline'],
          }),
          phases: Schema.Array(CreatePhaseInputSchema).annotate({
            description:
              'A logical grouping of one or more environments that share attributes for rolling out changes',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of tags for this release pipeline',
              jsonSchemaExamples: [['example-tag']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleasePipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The release pipeline key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The pipeline key' }),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The maximum number of items to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineReleaseProgressionCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PublicIpList: t.procedure.output(Schema.toStandardSchemaV1(IpListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Roles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The maximum number of custom roles to return. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(Schema.toStandardSchemaV1(CustomRolePostSchema))
    .output(Schema.toStandardSchemaV1(CustomRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesCustomRoleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customRoleKey: Schema.String.annotate({ description: 'The custom role key or ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesCustomRoleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customRoleKey: Schema.String.annotate({ description: 'The custom role key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RolesCustomRoleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customRoleKey: Schema.String.annotate({ description: 'The custom role key' }),
          patch: JSONPatchSchema.annotate({
            description: 'A JSON patch representation of the change to make',
          }),
          comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of segments to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSegmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          name: Schema.String.annotate({
            description: 'A human-friendly name for the segment',
            jsonSchemaExamples: ['Example segment'],
          }),
          key: Schema.String.annotate({
            description: 'A unique key used to reference the segment',
            jsonSchemaExamples: ['segment-key-123abc'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "A description of the segment's purpose",
              jsonSchemaExamples: ['Bundle our sample customers together'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the segment',
              jsonSchemaExamples: [['testing']],
            }),
          ),
          unbounded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets.',
              jsonSchemaExamples: [false],
            }),
          ),
          unboundedContextKind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For big segments, the targeted context kind.',
              jsonSchemaExamples: ['device'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          dryRun: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
            }),
          ),
          patch: JSONPatchSchema.annotate({
            description: 'A JSON patch representation of the change to make',
          }),
          comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          included: Schema.optionalKey(SegmentUserListSchema),
          excluded: Schema.optionalKey(SegmentUserListSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          contextKey: Schema.String.annotate({ description: 'The context key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigSegmentTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          exportID: Schema.String.annotate({ description: 'The export ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          importID: Schema.String.annotate({ description: 'The import ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          included: Schema.optionalKey(SegmentUserListSchema),
          excluded: Schema.optionalKey(SegmentUserListSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigSegmentTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringTargetGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of changes',
              jsonSchemaExamples: ['optional comment'],
            }),
          ),
          instructions: Schema.Array(PatchSegmentExpiringTargetInstructionSchema).annotate({
            description: 'Semantic patch instructions for the desired changes to the resource',
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringTargetPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringUserTargetGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of changes',
              jsonSchemaExamples: ['optional comment'],
            }),
          ),
          instructions: Schema.Array(PatchSegmentInstructionSchema).annotate({
            description: 'Semantic patch instructions for the desired changes to the resource',
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringUserTargetPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Teams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of teams to return in the response. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Teams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
          customRoleKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of custom role keys the team will access',
              jsonSchemaExamples: [['example-role1', 'example-role2']],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the team',
              jsonSchemaExamples: ['An example team'],
            }),
          ),
          key: Schema.String.annotate({
            description: 'The team key',
            jsonSchemaExamples: ['team-key-123abc'],
          }),
          memberIDs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of member IDs who belong to the team',
              jsonSchemaExamples: [['12ab3c45de678910fgh12345']],
            }),
          ),
          name: Schema.String.annotate({
            description: 'A human-friendly name for the team',
            jsonSchemaExamples: ['Example team'],
          }),
          permissionGrants: Schema.optionalKey(
            Schema.Array(PermissionGrantInputSchema).annotate({
              description:
                'A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role.',
            }),
          ),
          roleAttributes: Schema.optionalKey(
            RoleAttributeMapSchema.annotate({
              description: 'A map of role attributes for the team',
              jsonSchemaExamples: ['{"developerProjectKey": ["default"]}'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Teams: t.procedure
    .input(Schema.toStandardSchemaV1(TeamsPatchInputSchema))
    .output(Schema.toStandardSchemaV1(BulkEditTeamsRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamKey: Schema.String.annotate({ description: 'The team key.' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TeamsTeamKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TeamsTeamKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamKey: Schema.String.annotate({ description: 'The team key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the update',
              jsonSchemaExamples: ['Optional comment about the update'],
            }),
          ),
          instructions: InstructionsSchema.annotate({
            description:
              'The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object.',
            jsonSchemaExamples: [
              '[ { "kind": "updateDescription", "value": "New description for the team" } ]',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyMaintainers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamKey: Schema.String.annotate({ description: 'The team key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of maintainers to return in the response. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMaintainersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TeamsTeamKeyMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamImportsRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TeamsTeamKeyRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamKey: Schema.String.annotate({ description: 'The team key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of roles to return in the response. Defaults to 20.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamCustomRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Templates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the entire template object or just a summary should be returned',
            }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The substring in either the name or description of a template',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowTemplatesListingOutputRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Templates: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkflowTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(WorkflowTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TemplatesTemplateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateKey: Schema.String.annotate({ description: 'The template key' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          showAll: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of access tokens to return in the response. Defaults to 25.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokensSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tokens: t.procedure
    .input(Schema.toStandardSchemaV1(AccessTokenPostSchema))
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token to update' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token to update' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokensIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token to update' }),
          expiry: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageAiRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideContexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageClientsideMau: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          eventKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            }),
          ),
          destinationKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExportSeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          tz: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timezone to use for breaks between days when returning daily data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageEventsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.annotate({
            description: 'The type of event to retrieve. Must be either `received` or `published`.',
          }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          eventKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
            }),
          ),
          eventKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageExperimentationKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          experimentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMau: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
            }),
          ),
          sdktype: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
            }),
          ),
          sdk: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, filters results to either anonymous or nonanonymous users.',
            }),
          ),
          groupby: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauBycategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageMauSdks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
            }),
          ),
          sdktype: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilitySessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageObservabilityTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific environment ID.' }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific project ID.' }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific SDK name.' }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
            }),
          ),
          sdkAppId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific SDK application ID.' }),
          ),
          connectionType: Schema.optionalKey(
            Schema.String.annotate({
              description: "Filter to a specific connection type (for example, 'direct', 'proxy').",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SdkVersionDetailsRepSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageSdkVersionsDetails: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SdkVersionDetailsRepSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServersideContexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageServiceConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          connectionType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
            }),
          ),
          relayVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
            }),
          ),
          sdkAppId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepFloatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          tz: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timezone to use for breaks between days when returning daily data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceBysdkversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          tz: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timezone to use for breaks between days when returning daily data.',
            }),
          ),
          sdk: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If included, this filters the returned series to only those that match this SDK name.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If included, this filters the returned series to only those that match this SDK version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageStreamsSourceSdkversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkVersionListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalContexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageTotalMau: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageVegaAi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageWarehouseExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          destinationKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
            }),
          ),
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExportSeriesListRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserSearchProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Full-text search for users based on name, first name, last name, e-mail address, or key',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
              }),
          ),
          searchAfter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of elements to return per page' }),
          ),
          searchAfter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserFlagSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserFlagSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          setting: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The variation value to set for the context. Must match the flag's variation type.",
              jsonSchemaExamples: ['existing_variation_value_to_use'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the change',
              jsonSchemaExamples: ['make sure this context experiences a specific variation'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringUserTargetGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the change',
              jsonSchemaExamples: ['optional comment'],
            }),
          ),
          instructions: Schema.Array(InstructionUserRequestSchema).annotate({
            description: 'The instructions to perform when updating',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpiringUserTargetPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Versions: t.procedure.output(Schema.toStandardSchemaV1(VersionsRepSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Webhooks: t.procedure.output(Schema.toStandardSchemaV1(WebhooksSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Webhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookPostSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the webhook' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the webhook to delete' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the webhook to update' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kind: Schema.optionalKey(Schema.Array(Schema.String)),
          pre: Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          asOf: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsageDataExportEventsProjectsRanking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          to: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('streaming'))),
          dimension: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('project'))),
          projectKey: Schema.optionalKey(Schema.Array(Schema.String)),
          search: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExportProjectRankingRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigTargetingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'A comment describing the change' }),
          ),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          instructions: Schema.Array(Schema.Unknown).annotate({
            description: 'The semantic patch instructions to apply',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigTargetingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'A description of the agent config',
          }),
          key: Schema.String.annotate({ description: 'A unique key for the agent config' }),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          mode: Schema.Literals(['agent', 'completion', 'judge'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('completion')))
            .annotate({ description: 'The agent config mode' }),
          name: Schema.String.annotate({
            description: 'A human-readable name for the agent config',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags for this resource' }),
          ),
          viewKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Keys of the views to add the agent config to',
            }),
          ),
          defaultVariation: Schema.optionalKey(AIConfigVariationPostSchema),
          evaluationMetricKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Evaluation metric key for this config' }),
          ),
          isInverted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\n**Required for a custom judge.** A custom judge has `mode` set to `judge` and a `key` that is not a built-in judge key. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`. For a built-in judge key, this field is optional, and the API always uses the built-in direction.\n\nDo not send this field when `mode` is `agent` or `completion`.\n\nThis field is not in the schema's `required` list, because only custom judges need it.\n\nThe API returns a `400` error in these cases:\n- `isInverted is required for a custom judge: ...`: You create a custom judge without this field. Send `true` or `false`.\n- `isInverted is only supported for judge mode`: You send this field and `mode` is `agent` or `completion`. Remove the field, or set `mode` to `judge`.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
              jsonSchemaExamples: [true],
            }),
          ),
          defaultThreshold: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. Omit it to create the judge with no threshold.\n\nSend this field only when `mode` is `judge`.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: The default variation uses classifier rules.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
              jsonSchemaExamples: [0.9],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          defaultVariationKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key of the variation this config serves by default',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the agent config' }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the agent config' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags for this resource' }),
          ),
          evaluationMetricKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Evaluation metric key for this config' }),
          ),
          isInverted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The success direction of a judge. Offline evaluations use it to decide whether a score passes.\n\n- `true`: A lower score is better. Use this for a judge that scores bad output, such as a toxicity or hallucination judge.\n- `false`: A higher score is better. Use this for a judge that scores good output, such as an accuracy or relevance judge.\n\nSend this field only when the agent config's `mode` is `judge`. If you omit it, the current direction does not change. For a built-in judge key, the API always returns the built-in direction. Built-in judge keys are `ld-ai-judge-accuracy`, `ld-ai-judge-relevance`, and `ld-ai-judge-toxicity`, with or without a `-<timestamp>` suffix such as `ld-ai-judge-accuracy-1760000000000`.\n\nThe API returns a `400` error in these cases:\n- `isInverted is only supported for judge mode`: You send this field and the agent config's `mode` is `agent` or `completion`. Remove the field.\n- `isInverted is not supported`: Custom judges are not available for your account. Remove the field from the request.\n",
              jsonSchemaExamples: [true],
            }),
          ),
          defaultThreshold: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The judge's threshold: the pass line for its main score, from 0 to 1. It applies wherever the judge is used. If you omit it, the current threshold does not change. To remove the threshold, send `clearDefaultThreshold` instead.\n\nThe API returns a `400` error in these cases:\n- `Threshold is only supported for judges`: You send this field and the agent config's `mode` is `agent` or `completion`.\n- `Threshold must be from 0 to 1`: The value is below 0 or above 1.\n- `Thresholds don't support classifier rules yet`: Every active variation of the judge uses classifier rules. Archived variations don't count.\n- `Threshold can't be set and cleared in the same request`: You send this field and `clearDefaultThreshold: true`.\n- `Threshold is not supported`: Thresholds are not available for your account. Remove the field from the request.\n",
              jsonSchemaExamples: [0.9],
            }),
          ),
          clearDefaultThreshold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` to remove the judge's threshold. Don't send it with `defaultThreshold`.\n\nThe API returns a `400` error with `Threshold is not supported` when thresholds are not available for your account.\n",
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          classifiers: Schema.optionalKey(
            Schema.Array(ClassifierSchema).annotate({
              description:
                'Classifier rules for a judge variation. When this array is non-empty, messages must be empty.\n',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable description of this variation' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Returns the description for the agent. This is only returned for agent variations.',
            }),
          ),
          instructions: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Returns the instructions for the agent. This is only returned for agent variations.',
            }),
          ),
          key: Schema.String.annotate({ description: 'A unique key for the variation' }),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description: 'The prompt messages for this variation',
            }),
          ),
          model: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            }),
          ),
          name: Schema.String.annotate({ description: 'A human-readable name for the variation' }),
          modelConfigKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
              jsonSchemaExamples: ['OpenAI.gpt-4.1'],
            }),
          ),
          modelConfigVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The exact model config version to set this variation to. Requires modelConfigKey to be\nset, and the version must exist for that model config. When omitted, the variation\nrecords the model config's current (latest) version.\n",
            }),
          ),
          outputFormat: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'JSON Schema defining the structured output format for the variation.',
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(VariationToolPostSchema).annotate({
              description:
                'List of tools to use for this variation. The latest version of the tool will be used.',
            }),
          ),
          toolKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of tool keys to use for this variation. The latest version of the tool will be used.',
            }),
          ),
          skills: Schema.optionalKey(
            Schema.Array(VariationSkillPostSchema).annotate({
              description: 'List of agent skills to attach to this variation.',
            }),
          ),
          judgeConfiguration: Schema.optionalKey(JudgeConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigVariationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          variationKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigVariationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          variationKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          variationKey: Schema.String,
          classifiers: Schema.optionalKey(
            Schema.Array(ClassifierSchema).annotate({
              description:
                'Replaces classifier rules on a judge variation. An empty array clears them. When this array is\nnon-empty, messages must be empty.\n',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable description of what this patch changes',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description for agent when the config is in agent mode.',
            }),
          ),
          instructions: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Instructions for agent when the config is in agent mode.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description: 'The prompt messages for this variation',
            }),
          ),
          model: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            }),
          ),
          modelConfigKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The key that GET /api/v2/projects/{projectKey}/ai-configs/model-configs returns for the\nmodel config. Do not use a custom model config's ID, which is the provider model ID.\n",
              jsonSchemaExamples: ['OpenAI.gpt-4.1'],
            }),
          ),
          modelConfigVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The exact model config version to set this variation to. Requires modelConfigKey to be\nset (either in this patch or already on the variation), and the version must exist for\nthat model config. When omitted, the variation keeps the version it is currently set to,\nunless the patch changes modelConfigKey, in which case the variation records the new\nmodel config's current (latest) version.\n",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the variation' }),
          ),
          outputFormat: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'JSON Schema defining the structured output format for the variation.',
            }),
          ),
          published: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to publish this version of the variation',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['archived', 'published']).annotate({
              description:
                'The state to move the variation to. Omit this field to keep the current state.\n- `archived`: Archive a published variation. You cannot archive a variation that is already archived. You also cannot archive the only variation of an agent config. An agent config itself cannot be archived.\n- `published`: Restore an archived variation. You cannot publish a variation that is already published.\n',
              jsonSchemaExamples: ['archived'],
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(VariationToolPostSchema).annotate({
              description:
                'List of tools to use for this variation. The latest version of the tool will be used.',
            }),
          ),
          toolKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of tool keys to use for this variation. The latest version of the tool will be used.',
            }),
          ),
          skills: Schema.optionalKey(
            Schema.Array(VariationSkillPostSchema).annotate({
              description:
                'List of agent skills to attach to this variation. Replaces the current attachments.',
            }),
          ),
          judgeConfiguration: Schema.optionalKey(JudgeConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIConfigVariationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsQuickStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String, env: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(QuickStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          from: Schema.Number.check(Schema.isInt()),
          to: Schema.Number.check(Schema.isInt()),
          env: Schema.String,
          contextKind: Schema.optionalKey(Schema.String),
          contextKey: Schema.optionalKey(Schema.String),
          includeShadow: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          from: Schema.Number.check(Schema.isInt()),
          to: Schema.Number.check(Schema.isInt()),
          env: Schema.String,
          contextKind: Schema.optionalKey(Schema.String),
          contextKey: Schema.optionalKey(Schema.String),
          includeShadow: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsByVariationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          keys: Schema.Array(Schema.String).annotate({
            description:
              'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
            jsonSchemaExamples: [['OpenAI.gpt-image-2']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestrictedModelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          keys: Schema.Array(Schema.String).annotate({
            description:
              'Model config keys, not provider model IDs. Get keys from the list AI model configs endpoint.',
            jsonSchemaExamples: [['OpenAI.gpt-image-2']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          restricted: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ModelConfigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsModelConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          name: Schema.String.annotate({
            description: 'Human readable name of the model',
            jsonSchemaExamples: ['GPT Image 2'],
          }),
          key: Schema.String.annotate({
            description:
              'Unique key for the model config in the project, in the format `Provider.model-id`. Config variations reject other formats. Keys of global catalog models are reserved.',
            jsonSchemaExamples: ['OpenAI.gpt-image-2'],
          }),
          id: Schema.String.annotate({
            description: "Model ID that the provider's API uses. Cannot be changed after creation.",
            jsonSchemaExamples: ['gpt-image-2'],
          }),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The member ID of the maintainer. Not applied on create. To set the maintainer, update the model config after you create it.',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the team that maintains the model config. Not applied on create. To set the maintainer, update the model config after you create it.',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Icon for the model',
              jsonSchemaExamples: ['openai'],
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provider for the model. Use the provider prefix of `key`. Cannot be changed after creation.',
              jsonSchemaExamples: ['OpenAI'],
            }),
          ),
          params: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            }),
          ),
          customParams: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the model config',
              jsonSchemaExamples: [['image']],
            }),
          ),
          costPerInputToken: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Cost per input token in USD',
              jsonSchemaExamples: [0.000005],
            }),
          ),
          costPerOutputToken: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Cost per output token in USD',
              jsonSchemaExamples: [0.00004],
            }),
          ),
          costPerCachedInputToken: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Cost per cached input token in USD',
              jsonSchemaExamples: [0.00000125],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          modelConfigKey: Schema.String,
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, modelConfigKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          modelConfigKey: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable provider model identifier. To use a different model identifier, create a new model config.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable model provider. To use a different provider, create a new model config.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable name of the model',
              jsonSchemaExamples: ['GPT Image 2'],
            }),
          ),
          costPerInputToken: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Cost per input token in USD',
              jsonSchemaExamples: [0.000005],
            }),
          ),
          costPerOutputToken: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Cost per output token in USD',
              jsonSchemaExamples: [0.00004],
            }),
          ),
          costPerCachedInputToken: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Cost per cached input token in USD',
              jsonSchemaExamples: [0.00000125],
            }),
          ),
          params: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            }),
          ),
          customParams: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Freeform JSON object. LaunchDarkly does not validate the keys. In a model config, `params` and `customParams` hold parameters that the provider\'s API accepts, for example `{"temperature": 0.7, "maxTokens": 4096}`.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the model config. Replaces the current tags.',
              jsonSchemaExamples: [['image']],
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The member ID of the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both. An empty string removes the maintainer.',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the team to set as the new maintainer. Set `maintainerId` or `maintainerTeamKey`, not both.',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          modelConfigKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIToolsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          key: Schema.String.annotate({ description: 'A unique key for the tool' }),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the tool' }),
          ),
          schema: Schema.Struct({}).annotate({
            description: "JSON Schema defining the tool's parameters for LLM consumption",
          }),
          customParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Custom metadata and configuration for application-level use (not sent to LLM)',
              jsonSchemaExamples: [{ requiresApproval: true, timeoutMs: 5000 }],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the tool. Tags can be used in custom role policies.',
              jsonSchemaExamples: [['support']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIToolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          toolKey: Schema.String,
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIToolsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKeyReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          toolKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolReferencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiToolsToolKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          toolKey: Schema.String,
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the tool' }),
          ),
          schema: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "JSON Schema defining the tool's parameters for LLM consumption",
            }),
          ),
          customParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Custom metadata and configuration for application-level use (not sent to LLM)',
              jsonSchemaExamples: [{ requiresApproval: true, timeoutMs: 5000 }],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Replaces the tags on the tool. Tags can be used in custom role policies.',
              jsonSchemaExamples: [['support']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AIToolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSnippetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsPromptSnippets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          key: Schema.String.annotate({ description: 'A unique key for the prompt snippet' }),
          name: Schema.String.annotate({
            description: 'A human-readable name for the prompt snippet',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the prompt snippet' }),
          ),
          text: Schema.String.annotate({ description: 'The text content of the prompt snippet' }),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags for this resource' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          snippetKey: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the prompt snippet' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the prompt snippet' }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text content of the prompt snippet' }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags for this resource' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          snippetKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetReferencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          snippetKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSnippetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSkillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAiConfigsSkills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          key: Schema.String.annotate({
            description:
              "A unique key for the agent skill. The key must match `^[a-z0-9][a-z0-9-]*$`: it can only contain lowercase letters, numbers, or '-', and must start with a lowercase letter or number. The key can be at most 64 characters, and Windows reserved file names (`con`, `prn`, `aux`, `nul`, `com0`-`com9`, and `lpt0`-`lpt9`) aren't allowed.",
            jsonSchemaExamples: ['pdf-extraction'],
          }),
          name: Schema.String.annotate({
            description: 'Human-readable name of the agent skill.',
            jsonSchemaExamples: ['PDF extraction'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable description of what the agent skill does.',
              jsonSchemaExamples: ['Extracts text and tables from PDF files.'],
            }),
          ),
          markdown: Schema.String.annotate({
            description: 'The verbatim SKILL.md content of the agent skill',
          }),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for the agent skill. Tags can be used in custom role policies.',
              jsonSchemaExamples: [['documents']],
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(SkillToolRefSchema).annotate({
              description:
                'AI tools in the same project to pin to the agent skill, in the order they reach the agent. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
              jsonSchemaExamples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSkillSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSkillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          skillKey: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable name of the agent skill.',
              jsonSchemaExamples: ['PDF extraction'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable description of what the agent skill does.',
              jsonSchemaExamples: ['Extracts text and tables from PDF files.'],
            }),
          ),
          markdown: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The verbatim SKILL.md content of the agent skill',
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this resource',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this resource',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Replaces the tags on the agent skill. Tags can be used in custom role policies. Changing only the tags does not create a new version.',
              jsonSchemaExamples: [['documents']],
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(SkillToolRefSchema).annotate({
              description:
                'Replaces the AI tools pinned to the agent skill, in the order they reach the agent. Leave it out to keep the current tools, or send an empty array to remove them all. A change to the tools or their order creates a new version. Each tool key can appear once, and a skill can pin up to 20 tools by default. You need read access to each tool.',
              jsonSchemaExamples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSkillSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          skillKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSkillReferencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          skillKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSkillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentGraphsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentGraphs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          key: Schema.String.annotate({ description: 'A unique key for the agent graph' }),
          name: Schema.String.annotate({
            description: 'A human-readable name for the agent graph',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the agent graph' }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the member who maintains this agent graph',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the team that maintains this agent graph',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          rootConfigKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The config key of the root node. A missing root implies a newly created graph with metadata only.',
            }),
          ),
          edges: Schema.optionalKey(
            Schema.Array(AgentGraphEdgePostSchema).annotate({
              description:
                'The edges in the graph. If edges or rootConfigKey is present, both must be present.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentGraphSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, graphKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentGraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, graphKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentGraphsGraphKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          graphKey: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the agent graph' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the agent graph' }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer.',
              jsonSchemaExamples: ['507f1f77bcf86cd799439011'],
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the team that maintains this agent graph. Pass an empty string to remove maintainer.',
              jsonSchemaExamples: ['example-team-key'],
            }),
          ),
          rootConfigKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The config key of the root node. If present, edges must also be present.',
            }),
          ),
          edges: Schema.optionalKey(
            Schema.Array(AgentGraphEdgeSchema).annotate({
              description:
                'The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentGraphSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          key: Schema.String.annotate({ description: 'A unique key for the agent optimization' }),
          aiConfigKey: Schema.String.annotate({
            description: 'The key of the agent config to optimize',
          }),
          maxAttempts: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The maximum number of attempts',
          }),
          modelChoices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The models to try' }),
          ),
          judgeModel: Schema.String.annotate({ description: 'The model used to judge responses' }),
          variableChoices: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Sets of prompt variable values to try',
            }),
          ),
          acceptanceStatements: Schema.optionalKey(
            Schema.Array(AgentOptimizationAcceptanceStatementSchema).annotate({
              description: 'Statements a response must satisfy to pass',
            }),
          ),
          judges: Schema.optionalKey(
            Schema.Array(AgentOptimizationJudgeSchema).annotate({
              description: 'Judges that score each response',
            }),
          ),
          userInputOptions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'User inputs to test with' }),
          ),
          groundTruthResponses: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Expected responses to compare against',
            }),
          ),
          metricKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key of the metric to optimize' }),
          ),
          tokenLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The maximum number of tokens to use',
            }),
          ),
          variationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key of the variation to start from' }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({ description: 'A label for the optimization' }),
          ),
          latencyOptimization: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to optimize for lower latency' }),
          ),
          tokenOptimization: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to optimize for lower token use' }),
          ),
          autoCommit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to save the best result as a new variation automatically',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          maxAttempts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The maximum number of attempts',
            }),
          ),
          modelChoices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The models to try' }),
          ),
          judgeModel: Schema.optionalKey(
            Schema.String.annotate({ description: 'The model used to judge responses' }),
          ),
          variableChoices: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Sets of prompt variable values to try',
            }),
          ),
          acceptanceStatements: Schema.optionalKey(
            Schema.Array(AgentOptimizationAcceptanceStatementSchema).annotate({
              description: 'Statements a response must satisfy to pass',
            }),
          ),
          judges: Schema.optionalKey(
            Schema.Array(AgentOptimizationJudgeSchema).annotate({
              description: 'Judges that score each response',
            }),
          ),
          userInputOptions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'User inputs to test with' }),
          ),
          groundTruthResponses: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Expected responses to compare against',
            }),
          ),
          metricKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key of the metric to optimize' }),
          ),
          tokenLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The maximum number of tokens to use',
            }),
          ),
          variationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The key of the variation to start from' }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({ description: 'A label for the optimization' }),
          ),
          latencyOptimization: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to optimize for lower latency' }),
          ),
          tokenOptimization: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to optimize for lower token use' }),
          ),
          autoCommit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to save the best result as a new variation automatically',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          runId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the run this result belongs to',
          }),
          agentOptimizationVersion: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The version of the agent optimization used',
          }),
          iteration: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The iteration number within the run',
          }),
          instructions: Schema.String.annotate({
            description: 'The instructions used for this attempt',
          }),
          userInput: Schema.String.annotate({
            description: 'The user input used for this attempt',
          }),
          parameters: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The model parameters used for this attempt' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationRunsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          resultId: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(AgentOptimizationResultStatusSchema),
          activity: Schema.optionalKey(AgentOptimizationResultActivitySchema),
          completionResponse: Schema.optionalKey(
            Schema.String.annotate({ description: 'The model response' }),
          ),
          variation: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The variation that was tested' }),
          ),
          scores: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The scores for the response' }),
          ),
          generationTokens: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Token usage for generating the response' }),
          ),
          evaluationTokens: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Token usage for judging the response' }),
          ),
          generationLatency: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'How long the response took to generate',
            }),
          ),
          evaluationLatencies: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'How long each evaluation took' }),
          ),
          createdVariationKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the variation created from this result',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentOptimizationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Announcements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive', 'scheduled'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnnouncementsPublic200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Announcements: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnnouncementBodySchema))
    .output(Schema.toStandardSchemaV1(AnnouncementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AnnouncementsAnnouncementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ announcementId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AnnouncementsAnnouncementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ announcementId: Schema.String, body: AnnouncementJSONPatchSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnouncementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.optionalKey(Schema.String),
          resourceKind: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalRequestsProjectsProjectKeySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          autoApplyApprovedChanges: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.\n',
              jsonSchemaExamples: [true],
            }),
          ),
          bypassApprovalsForPendingChanges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to skip approvals for pending changes',
              jsonSchemaExamples: [false],
            }),
          ),
          canApplyDeclinedChanges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow applying the change as long as at least one person has approved',
              jsonSchemaExamples: [true],
            }),
          ),
          canReviewOwnRequest: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow someone who makes an approval request to apply their own change',
              jsonSchemaExamples: [false],
            }),
          ),
          environmentKey: Schema.String,
          minNumApprovals: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.\n',
              jsonSchemaExamples: [1],
            }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If approvals are required for this environment',
              jsonSchemaExamples: [true],
            }),
          ),
          requiredApprovalTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Require approval only on flags with the provided tags. Otherwise all flags will require approval.\n',
              jsonSchemaExamples: [['require-approval']],
            }),
          ),
          resourceKind: Schema.String,
          serviceConfig: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Arbitrary service-specific configuration',
              jsonSchemaExamples: [{}],
            }),
          ),
          serviceKind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Which service to use for managing approvals',
              jsonSchemaExamples: ['launchdarkly'],
            }),
          ),
          serviceKindConfigurationId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.\n',
              jsonSchemaExamples: ['1ef45a85-218f-4428-a8b2-a97e5f56c258'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          sort: Schema.optionalKey(Schema.Literals(['key', 'name', 'updatedAt'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'flagsSummary',
                'segmentsSummary',
                'metricsSummary',
                'aiConfigsSummary',
                'resourceSummary',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          key: Schema.String.annotate({
            description:
              'Unique key for the view within the account/project. The key is converted to lowercase when the view is created, so use the lowercase form to reference the view afterward.',
          }),
          name: Schema.String.annotate({ description: 'Human-readable name for the view' }),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Optional detailed description of the view',
          }),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags associated with this view' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          sort: Schema.optionalKey(Schema.Literals(['key', 'name', 'updatedAt'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, viewKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyViewsViewKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable name for the view' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional detailed description of the view' }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags associated with this view' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
          body: ViewLinkRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkResourceSuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
          body: ViewLinkRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnlinkResourceSuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.Literals(['linkedAt', 'name']).pipe(
            Schema.withDecodingDefault(Effect.succeed('linkedAt')),
          ),
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['maintainer', 'resourceDetails'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewLinkedResourcesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
          resourceKey: Schema.String,
          environmentId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          _snapshot: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleaseCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
          beforeRuleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Insert the newly created rule or phase rules before this rule. If\nomitted, append them to the end of the rule list.\n',
            }),
          ),
          originalVariationId: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'ID of the variation the release starts from. The release\ngradually moves traffic from it to the target variation, and\nmoves traffic back to it if the release reverts.\n',
          }),
          targetVariationId: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'ID of the variation being released. The release gradually moves\ntraffic to it from the original variation, and moves traffic back\nto the original variation if the release reverts.\n',
          }),
          releasePlanKey: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Key of an environment release plan in this environment. The plan\nsupplies `randomizationUnit`, `phases`, `metrics`, `advancementMode`,\nand `cleanupBehavior`, so omit them. Omit this field to configure\nthe release inline.\n',
            }),
          ),
          randomizationUnit: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Key of an existing, non-archived context kind in the project that\nthe release randomizes on, such as `user`. Each phase\'s rule must\ninclude the clause `{"contextKind": "<unit>", "attribute": "kind",\n"op": "in", "values": ["<unit>"]}`. Required unless `releasePlanKey`\nis set.\n',
            }),
          ),
          advancementMode: Schema.optionalKey(
            EnvironmentReleaseAdvancementModeSchema.annotate({
              description:
                'How the release moves between phases. Required when `phases` has\nmore than one entry; a single-phase release ignores it and may omit it.\nOmit when `releasePlanKey` is set.\n',
            }),
          ),
          phases: Schema.optionalKey(
            Schema.Array(EnvironmentReleasePhaseInputSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Ordered phases of the release. Required unless `releasePlanKey` is set.',
              }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(EnvironmentReleaseMetricInputSchema).annotate({
              description:
                "Metrics shared by every phase. Omit or pass an empty array for a\nprogressive release. Metric groups cannot be listed inline; a\nrelease plan's metric groups expand into their member metrics at\nstart. Omit when `releasePlanKey` is set.\n",
            }),
          ),
          bypassHealthChecks: Schema.optionalKey(
            Schema.Array(ReleaseHealthCheckKindSchema)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'Health check kinds that do not block this request. LaunchDarkly\nstill runs and enforces every health check kind not listed here.\n',
                jsonSchemaExamples: [
                  [
                    'flag_evaluations_any',
                    'flag_evaluations_with_context',
                    'metric_events_any',
                    'metric_events_with_context',
                  ],
                ],
              }),
          ),
          cleanupBehavior: Schema.optionalKey(
            CleanupBehaviorSchema.annotate({
              description:
                'What happens to the release rules after the release completes. Omit\nfor `leave_rules_in_place`. Omit when `releasePlanKey` is set.\n',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: "Optional comment written to the flag's audit-log entry.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
          releaseId: Schema.String.check(Schema.isUUID()),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literal('metrics')).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
          releaseId: Schema.String.check(Schema.isUUID()),
          resolution: EnvironmentReleaseResolutionSchema,
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: "Optional comment written to the flag's audit-log entry.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleasePlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for this release plan',
            jsonSchemaExamples: ['Checkout flow rollout'],
          }),
          key: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9][._\-a-zA-Z0-9]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              "Unique key identifying this release plan within the project. Immutable once created. Unique only among active (non-deleted) plans — a soft-deleted plan's key can be reused by a new plan.",
            jsonSchemaExamples: ['checkout-flow-rollout'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "Human-readable description of this release plan's purpose",
              jsonSchemaExamples: ['Standard rollout for checkout changes'],
            }),
          ),
          releaseMethod: Schema.Literal('progressive_release')
            .pipe(Schema.withDecodingDefault(Effect.succeed('progressive_release')))
            .annotate({ description: 'Discriminates which nested config object is required' }),
          progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleasePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          releasePlanKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleasePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          releasePlanKey: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for this release plan',
            jsonSchemaExamples: ['Checkout flow rollout'],
          }),
          version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  "Optional. The plan version this request was based on, from a previous read. Plans start at version 1. When present it must match the plan's current version — on mismatch the request is rejected with 409 and no changes are applied, so a stale copy can't silently overwrite a concurrent edit. When omitted, the plan's version is not checked.",
                jsonSchemaExamples: [3],
              }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "Human-readable description of this release plan's purpose",
              jsonSchemaExamples: ['Standard rollout for checkout changes'],
            }),
          ),
          releaseMethod: Schema.Literal('progressive_release')
            .pipe(Schema.withDecodingDefault(Effect.succeed('progressive_release')))
            .annotate({ description: 'Discriminates which nested config object is required' }),
          progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleasePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          releasePlanKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleasePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "Key of the release plan to set as the environment's default",
            jsonSchemaExamples: ['checkout-flow-rollout'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentReleasePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFlagReleasePlansResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyFlagReleasePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          body: CreateFlagReleasePlanRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagReleasePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          planKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagReleasePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          planKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          body: PutFlagReleasePlanRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagReleasePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          planKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentScheduledChangesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          executionDate: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment describing the scheduled change',
            }),
          ),
          instructions: Schema.Array(SegmentInstructionSchema).annotate({
            description: 'The segment semantic patch instructions to apply on the execution date',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentScheduledChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentScheduledChangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          id: Schema.String,
          executionDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new comment describing the scheduled change. Leave out to keep the current comment, or send an empty string to clear it.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentScheduledChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountIpAllowlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpAllowlistResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AccountIpAllowlist: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIpAllowlistEntryRequestSchema))
    .output(Schema.toStandardSchemaV1(IpAllowlistEntryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountIpAllowlist: t.procedure
    .input(Schema.toStandardSchemaV1(PatchIpAllowlistConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(IpAllowlistResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AccountIpAllowlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2AccountIpAllowlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.String.annotate({ jsonSchemaExamples: ['Updated description'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpAllowlistEntryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeySdkKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['createdAt', '-createdAt', 'environmentKey'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Literals(['createdAt', '-createdAt'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeysForGetSdkKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          kind: Schema.Literals(['sdk', 'mobile'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('sdk')))
            .annotate({
              description:
                'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
            }),
          key: Schema.String.annotate({ description: 'The user-defined key of the SDK key.' }),
          name: Schema.String.annotate({ description: 'The human-readable name of the SDK key.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The optional description of the SDK key.' }),
          ),
          expiry: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          viewKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of view keys to associate with the SDK key.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Optional)The human-readable name of the SDK key.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: '(Optional) The description of the SDK key.' }),
          ),
          expiry: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
          expand: Schema.optionalKey(Schema.String),
          viewKeys: Schema.Array(Schema.String).annotate({
            description:
              'The complete target list of view keys to associate with this SDK key. An empty array removes all views from the SDK key.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SdkKeyForPutSdkKeyViewsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          resourceKind: AdaptiveTriggerResourceKindSchema,
          resourceKey: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdaptiveTriggersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          name: Schema.String,
          resourceKind: AdaptiveTriggerResourceKindSchema,
          resourceKey: Schema.String,
          triggerSource: ObservabilityAlertSourceSchema,
          task: AdaptiveTriggerTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdaptiveTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdaptiveTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          task: Schema.optionalKey(AdaptiveTriggerTaskSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdaptiveTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsDeploymentsFrequency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The project key' }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The environment key' }),
          ),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          bucketType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            }),
          ),
          bucketMs: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
              }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `application`, `kind`' }),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ description: 'Options: `metrics`' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Property to group results by. Options: `maintainer`',
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of individual maintainers to filter results.',
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of team maintainer keys to filter results.',
            }),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ description: 'Options: `metrics`' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsFlagsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsLeadTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The environment key' }),
          ),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
              }),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unix timestamp in milliseconds. Default value is now.' }),
          ),
          bucketType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            }),
          ),
          bucketMs: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
              }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Options: `application`, `stage`. Default: `stage`.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `metrics`, `percentiles`.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsChartsReleasesFrequency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          hasExperiments: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
            }),
          ),
          global: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Property to group results by. Options: `impact`',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          bucketType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            }),
          ),
          bucketMs: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
              }),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ description: 'Options: `metrics`' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EngineeringInsightsDeploymentEvents: t.procedure
    .input(Schema.toStandardSchemaV1(PostDeploymentEventInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of deployments to return. Default is 20. Maximum allowed is 100.',
              }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            }),
          ),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
              }),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unix timestamp in milliseconds. Default value is now.' }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          before: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          kind: Schema.optionalKey(Schema.String.annotate({ description: 'The deployment kind' })),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'The deployment status' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploymentID: Schema.String.annotate({ description: 'The deployment ID' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsDeploymentsDeploymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploymentID: Schema.String.annotate({ description: 'The deployment ID' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentRepSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsFlagEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter events by flag key' }),
          ),
          impactSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
            }),
          ),
          hasExperiments: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
            }),
          ),
          global: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Expand properties in response. Options: `experiments`',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of deployments to return. Default is 20. Maximum allowed is 100.',
              }),
          ),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
              }),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unix timestamp in milliseconds. Default value is now.' }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          before: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagEventCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EngineeringInsightsInsightsGroup: t.procedure
    .input(Schema.toStandardSchemaV1(PostInsightGroupParamsSchema))
    .output(Schema.toStandardSchemaV1(InsightGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
              }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter list of insights groups by name.' }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `scores`, `environment`, `metadata`' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightGroupCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightGroupKey: Schema.String.annotate({ description: 'The insight group key' }),
          expand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `scores`, `environment`' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightGroupKey: Schema.String.annotate({ description: 'The insight group key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightGroupKey: Schema.String.annotate({ description: 'The insight group key' }),
          body: JSONPatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsInsightsScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightScoresSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsPullRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
            }),
          ),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter the results to pull requests deployed to a comma separated list of applications',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter list of pull requests by title or author',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
              }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          before: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestCollectionRepSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EngineeringInsightsRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Expand properties in response. Options: `projects`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsRepositoryCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EngineeringInsightsRepositoriesProjects: t.procedure
    .input(Schema.toStandardSchemaV1(InsightsRepositoryProjectMappingsSchema))
    .output(Schema.toStandardSchemaV1(InsightsRepositoryProjectCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repositoryKey: Schema.String.annotate({ description: 'The repository key' }),
          projectKey: Schema.String.annotate({ description: 'The project key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
