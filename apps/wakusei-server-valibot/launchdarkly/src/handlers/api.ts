import { os } from '@orpc/server'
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
  ContextInstanceSegmentMembershipsSchema,
  ContextKindsCollectionRepSchema,
  ContextsSchema,
  CountBucketsResultSchema,
  CreateAnnouncementBodySchema,
  CreateApprovalRequestRequestSchema,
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

export const getApiV2 = os
  .route({
    method: 'GET',
    path: '/api/v2',
    tags: ['Other'],
    summary: 'Root resource',
    description:
      "Get all of the resource categories the API supports. In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.",
    successDescription: 'Root response',
  })
  .output(RootResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountRelayAutoConfigs = os
  .route({
    method: 'GET',
    path: '/api/v2/account/relay-auto-configs',
    tags: ['Relay Proxy configurations'],
    summary: 'List Relay Proxy configs',
    description: 'Get a list of Relay Proxy configurations in the account.',
    successDescription: 'Relay auto configs collection response',
  })
  .output(RelayAutoConfigCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AccountRelayAutoConfigs = os
  .route({
    method: 'POST',
    path: '/api/v2/account/relay-auto-configs',
    tags: ['Relay Proxy configurations'],
    summary: 'Create a new Relay Proxy config',
    description: 'Create a Relay Proxy config.',
    successStatus: 201,
    successDescription: 'Relay auto config response',
  })
  .input(RelayAutoConfigPostSchema)
  .output(RelayAutoConfigRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountRelayAutoConfigsId = os
  .route({
    method: 'GET',
    path: '/api/v2/account/relay-auto-configs/{id}',
    tags: ['Relay Proxy configurations'],
    summary: 'Get Relay Proxy config',
    description: 'Get a single Relay Proxy auto config by ID.',
    successDescription: 'Relay auto config response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }))
  .output(RelayAutoConfigRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AccountRelayAutoConfigsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/account/relay-auto-configs/{id}',
    tags: ['Relay Proxy configurations'],
    summary: 'Delete Relay Proxy config by ID',
    description: 'Delete a Relay Proxy config.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2AccountRelayAutoConfigsId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/account/relay-auto-configs/{id}',
    tags: ['Relay Proxy configurations'],
    summary: 'Update a Relay Proxy config',
    description:
      'Update a Relay Proxy configuration. Updating a configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Relay auto config response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('The relay auto config id')),
      patch: JSONPatchSchema,
      comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
    }),
  )
  .output(RelayAutoConfigRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AccountRelayAutoConfigsIdReset = os
  .route({
    method: 'POST',
    path: '/api/v2/account/relay-auto-configs/{id}/reset',
    tags: ['Relay Proxy configurations'],
    summary: 'Reset Relay Proxy configuration key',
    description:
      "Reset a Relay Proxy configuration's secret key with an optional expiry time for the old key.",
    successDescription: 'Relay auto config response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('The Relay Proxy configuration ID')),
      expiry: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Applications = os
  .route({
    method: 'GET',
    path: '/api/v2/applications',
    tags: ['Applications (beta)'],
    summary: 'Get applications',
    description:
      '\nGet a list of applications.\n\n### Expanding the applications response\n\nLaunchDarkly supports expanding the "Get applications" response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `flags` includes details on the flags that have been evaluated by the application\n\nFor example, use `?expand=flags` to include the `flags` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Applications response',
  })
  .input(
    v.object({
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of applications to return. Defaults to 10.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .output(ApplicationCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApplicationsApplicationKey = os
  .route({
    method: 'GET',
    path: '/api/v2/applications/{applicationKey}',
    tags: ['Applications (beta)'],
    summary: 'Get application by key',
    description:
      '\nRetrieve an application by the application key.\n\n### Expanding the application response\n\nLaunchDarkly supports expanding the "Get application" response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `flags` includes details on the flags that have been evaluated by the application\n\nFor example, use `?expand=flags` to include the `flags` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Application response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ApplicationsApplicationKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/applications/{applicationKey}',
    tags: ['Applications (beta)'],
    summary: 'Delete application',
    description: 'Delete an application.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ApplicationsApplicationKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/applications/{applicationKey}',
    tags: ['Applications (beta)'],
    summary: 'Update application',
    description:
      'Update an application. You can update the `description` and `kind` fields. Requires a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes to the application. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Application response',
  })
  .input(v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }))
  .output(ApplicationRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApplicationsApplicationKeyVersions = os
  .route({
    method: 'GET',
    path: '/api/v2/applications/{applicationKey}/versions',
    tags: ['Applications (beta)'],
    summary: 'Get application versions by application key',
    description: 'Get a list of versions for a specific application in an account.',
    successDescription: 'Application versions response',
  })
  .input(
    v.object({
      applicationKey: v.pipe(v.string(), v.description('The application key')),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ApplicationsApplicationKeyVersionsVersionKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/applications/{applicationKey}/versions/{versionKey}',
    tags: ['Applications (beta)'],
    summary: 'Delete application version',
    description: 'Delete an application version.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      applicationKey: v.pipe(v.string(), v.description('The application key')),
      versionKey: v.pipe(v.string(), v.description('The application version key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ApplicationsApplicationKeyVersionsVersionKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/applications/{applicationKey}/versions/{versionKey}',
    tags: ['Applications (beta)'],
    summary: 'Update application version',
    description:
      'Update an application version. You can update the `supported` field. Requires a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes to the application version. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Application version response',
  })
  .input(
    v.object({
      applicationKey: v.pipe(v.string(), v.description('The application key')),
      versionKey: v.pipe(v.string(), v.description('The application version key')),
    }),
  )
  .output(ApplicationVersionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApprovalRequests = os
  .route({
    method: 'GET',
    path: '/api/v2/approval-requests',
    tags: ['Approvals'],
    summary: 'List approval requests',
    description:
      'Get all approval requests.\n\n### Filtering approvals\n\nLaunchDarkly supports the `filter` query param for filtering, with the following fields:\n\n- `notifyMemberIds` filters for only approvals that are assigned to a member in the specified list. For example: `filter=notifyMemberIds anyOf ["memberId1", "memberId2"]`.\n- `requestorId` filters for only approvals that correspond to the ID of the member who requested the approval. For example: `filter=requestorId equals 457034721476302714390214`.\n- `resourceId` filters for only approvals that correspond to the the specified resource identifier. For example: `filter=resourceId equals proj/my-project:env/my-environment:flag/my-flag`.\n- `resourceKind` filters for only approvals that correspond to the specified resource kind. For example: `filter=resourceKind equals flag`. Currently, `flag`, `segment`, and `aiConfig` resource kinds are supported.\n- `reviewStatus` filters for only approvals which correspond to the review status in the specified list. The possible values are `approved`, `declined`, and `pending`. For example: `filter=reviewStatus anyOf ["pending", "approved"]`.\n- `status` filters for only approvals which correspond to the status in the specified list. The possible values are `pending`, `scheduled`, `failed`, and `completed`. For example: `filter=status anyOf ["pending", "scheduled"]`.\n- `creationDate` filters for only approvals created before or after a time. Use the `before` or `after` operator with Unix milliseconds or an RFC 3339 timestamp in quotes. Both are exclusive. For example: `filter=creationDate after 1794000000000` or `filter=creationDate after "2026-11-10T00:00:00Z", creationDate before "2026-11-17T00:00:00Z"`. URL-encode a `+` in a timestamp\'s offset as `%2B`, or use `Z`.\n\nYou can also apply multiple filters at once. For example, setting `filter=projectKey equals my-project, reviewStatus anyOf ["pending","approved"]` matches approval requests which correspond to the `my-project` project key, and a review status of either `pending` or `approved`.\n\n### Expanding approval response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `flag` includes the flag the approval request belongs to\n- `project` includes the project the approval request belongs to\n- `environments` includes the environments the approval request relates to\n\nFor example, `expand=project,flag` includes the `project` and `flag` fields in the response.\n',
    successDescription: 'Approval request collection response',
  })
  .input(
    v.object({
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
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
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of approvals to return. Defaults to 20. Maximum limit is 200.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        ),
      ),
    }),
  )
  .output(ExpandableApprovalRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ApprovalRequests = os
  .route({
    method: 'POST',
    path: '/api/v2/approval-requests',
    tags: ['Approvals'],
    summary: 'Create approval request',
    description:
      'Create an approval request.\n\nThis endpoint requires a list of `instructions`, in semantic patch format, that will be applied when the approval request is approved and applied.\n\n### Flags\n\nIf you are creating an approval request for a flag, you can use the following `instructions`:\n\n- `addVariation`\n- `removeVariation`\n- `updateVariation`\n- `updateDefaultVariation`\n\nFor details on using these instructions, read [Update feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag).\n\nTo create an approval for a flag specific to an environment, use [Create approval request for a flag](https://launchdarkly.com/docs/api/approvals/post-approval-request-for-flag).\n\n### AgentControl\n\nIf you are creating an approval request for an AgentControl config, you can use the semantic patch instructions listed under [Update config targeting](https://launchdarkly.com/docs/api/agent-control/patch-ai-config-targeting).\n\n### Segments\n\nIf you are creating an approval request for a segment, you can use the semantic patch instructions listed under [Patch segment](https://launchdarkly.com/docs/api/segments/patch-segment).\n',
    successStatus: 201,
    successDescription: 'Approval request response',
  })
  .input(CreateApprovalRequestRequestSchema)
  .output(ApprovalRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApprovalRequestsId = os
  .route({
    method: 'GET',
    path: '/api/v2/approval-requests/{id}',
    tags: ['Approvals'],
    summary: 'Get approval request',
    description:
      'Get an approval request by approval request ID.\n\n### Expanding approval response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `environments` includes the environments the approval request relates to\n- `flag` includes the flag the approval request belongs to\n- `project` includes the project the approval request belongs to\n- `resource` includes details on the resource (flag or segment) the approval request relates to\n\nFor example, `expand=project,flag` includes the `project` and `flag` fields in the response.\n',
    successDescription: 'Approval request response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ApprovalRequestsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/approval-requests/{id}',
    tags: ['Approvals'],
    summary: 'Delete approval request',
    description: 'Delete an approval request.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The approval request ID')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ApprovalRequestsId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/approval-requests/{id}',
    tags: ['Approvals (beta)'],
    summary: 'Update approval request',
    description:
      'Perform a partial update to an approval request. Updating an approval request uses the semantic patch format. This endpoint works with any approval requests.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating an approval request.\n\n#### addReviewers\n\nAdds the specified members and teams to the existing list of reviewers. You must include at least one of `notifyMemberIds` and `notifyTeamKeys`.\n\n##### Parameters\n\n- `notifyMemberIds`: (Optional) List of member IDs.\n- `notifyTeamKeys`: (Optional) List of team keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addReviewers",\n    "notifyMemberIds": [ "user-key-123abc", "user-key-456def" ],\n    "notifyTeamKeys": [ "team-key-789abc"]\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the description (title) of the approval request.\n\n##### Parameters\n\n- `value`: (Required) The new description for the approval request. Must be non-empty and no more than 5000 characters.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Updated approval request title"\n  }]\n}\n```\n',
    successDescription: 'Approval request response',
  })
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
      instructions: InstructionsSchema,
    }),
  )
  .output(FlagConfigApprovalRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ApprovalRequestsIdApply = os
  .route({
    method: 'POST',
    path: '/api/v2/approval-requests/{id}/apply',
    tags: ['Approvals'],
    summary: 'Apply approval request',
    description:
      'Apply an approval request that has been approved. This endpoint works with any approval requests.',
    successDescription: 'Approval request apply response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ApprovalRequestsIdReviews = os
  .route({
    method: 'POST',
    path: '/api/v2/approval-requests/{id}/reviews',
    tags: ['Approvals'],
    summary: 'Review approval request',
    description: 'Review an approval request by approving or denying changes.',
    successDescription: 'Approval request review response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Auditlog = os
  .route({
    method: 'GET',
    path: '/api/v2/auditlog',
    tags: ['Audit log'],
    summary: 'List audit log entries',
    description:
      'Get a list of all audit log entries. The query parameters let you restrict the results that return by date ranges, resource specifiers, or a full-text search query.\n\nLaunchDarkly uses a resource specifier syntax to name resources or collections of resources. To learn more, read [Specifying resources in the advanced editor](https://launchdarkly.com/docs/home/account/roles/role-resources#specifying-resources-in-the-advanced-editor).\n',
    successDescription: 'Audit log entries response',
  })
  .input(
    v.object({
      before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
          ),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          ),
        ),
      ),
      spec: v.optional(
        v.pipe(
          v.string(),
          v.description('A resource specifier that lets you filter audit log listings by resource'),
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
    }),
  )
  .output(AuditLogEntryListingRepCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Auditlog = os
  .route({
    method: 'POST',
    path: '/api/v2/auditlog',
    tags: ['Audit log'],
    summary: 'Search audit log entries',
    description:
      'Search your audit log entries. The query parameters let you restrict the results that return by date ranges, or a full-text search query. The request body lets you restrict the results that return by resource specifiers.\n\nLaunchDarkly uses a resource specifier syntax to name resources or collections of resources. To learn more, read [Specifying resources in the advanced editor](https://launchdarkly.com/docs/home/account/roles/role-resources#specifying-resources-in-the-advanced-editor).\n',
    successDescription: 'Audit log entries response',
  })
  .input(
    v.object({
      before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
          ),
        ),
      ),
    }),
  )
  .output(AuditLogEntryListingRepCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuditlogCounts = os
  .route({
    method: 'POST',
    path: '/api/v2/auditlog/counts',
    tags: ['Audit log'],
    summary: 'Get audit log entry counts',
    description:
      'Returns aggregate counts of audit log entries per time bucket. Used for dashboard overlays that show flag targeting changes.',
    successDescription: 'Audit log entry counts response',
  })
  .input(
    v.object({
      before: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
          v.string(),
          v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
    }),
  )
  .output(CountBucketsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuditlogId = os
  .route({
    method: 'GET',
    path: '/api/v2/auditlog/{id}',
    tags: ['Audit log'],
    summary: 'Get audit log entry',
    description:
      'Fetch a detailed audit log entry representation. The detailed representation includes several fields that are not present in the summary representation, including:\n\n- `previousVersion`: a JSON representation of the previous version of the entity.\n- `currentVersion`: a JSON representation of the current version of the entity.\n- `delta`: the JSON patch body that was used in the request to update the entity. This is only included if the update was made through a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch). It is null when the update was made using [semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch). Because most [flag updates](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag) are made using semantic patch, this field is rarely returned.\n',
    successDescription: 'Audit log entry response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the audit log entry')) }))
  .output(AuditLogEntryRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CallerIdentity = os
  .route({
    method: 'GET',
    path: '/api/v2/caller-identity',
    tags: ['Other'],
    summary: 'Identify the caller',
    description:
      'Get basic information about the identity used (session cookie, API token, SDK keys, etc.) to call the API',
    successDescription: 'Caller Identity',
  })
  .output(CallerIdentityRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsExtinctions = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/extinctions',
    tags: ['Code references'],
    summary: 'List extinctions',
    description:
      'Get a list of all extinctions. LaunchDarkly creates an extinction event after you remove all code references to a flag. To learn more, read [About extinction events](https://launchdarkly.com/docs/home/observability/code-references#about-extinction-events).',
    successDescription: 'Extinction collection response',
  })
  .input(
    v.object({
      repoName: v.optional(
        v.pipe(v.string(), v.description('Filter results to a specific repository')),
      ),
      branchName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
          ),
        ),
      ),
      projKey: v.optional(
        v.pipe(v.string(), v.description('Filter results to a specific project')),
      ),
      flagKey: v.optional(
        v.pipe(v.string(), v.description('Filter results to a specific flag key')),
      ),
      from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
          ),
        ),
      ),
    }),
  )
  .output(ExtinctionCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsRepositories = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/repositories',
    tags: ['Code references'],
    summary: 'List repositories',
    description:
      'Get a list of connected repositories. Optionally, you can include branch metadata with the `withBranches` query parameter. Embed references for the default branch with `ReferencesForDefaultBranch`. You can also filter the list of code references by project key and flag key.',
    successDescription: 'Repository collection response',
  })
  .input(
    v.object({
      withBranches: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If set to any value, the endpoint returns repositories with associated branch data',
          ),
        ),
      ),
      withReferencesForDefaultBranch: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          ),
        ),
      ),
      projKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
          ),
        ),
      ),
      flagKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          ),
        ),
      ),
    }),
  )
  .output(RepositoryCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CodeRefsRepositories = os
  .route({
    method: 'POST',
    path: '/api/v2/code-refs/repositories',
    tags: ['Code references'],
    summary: 'Create repository',
    description: 'Create a repository with the specified name.',
    successDescription: 'Repository response',
  })
  .input(RepositoryPostSchema)
  .output(RepositoryRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsRepositoriesRepo = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/repositories/{repo}',
    tags: ['Code references'],
    summary: 'Get repository',
    description: 'Get a single repository by name.',
    successDescription: 'Repository response',
  })
  .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
  .output(RepositoryRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CodeRefsRepositoriesRepo = os
  .route({
    method: 'DELETE',
    path: '/api/v2/code-refs/repositories/{repo}',
    tags: ['Code references'],
    summary: 'Delete repository',
    description: 'Delete a repository with the specified name.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CodeRefsRepositoriesRepo = os
  .route({
    method: 'PATCH',
    path: '/api/v2/code-refs/repositories/{repo}',
    tags: ['Code references'],
    summary: 'Update repository',
    description:
      "Update a repository's settings. Updating repository settings uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).",
    successDescription: 'Repository response',
  })
  .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
  .output(RepositoryRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CodeRefsRepositoriesRepoBranchDeleteTasks = os
  .route({
    method: 'POST',
    path: '/api/v2/code-refs/repositories/{repo}/branch-delete-tasks',
    tags: ['Code references'],
    summary: 'Delete branches',
    description: 'Asynchronously delete a number of branches.',
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      repo: v.pipe(v.string(), v.description('The repository name to delete branches for.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsRepositoriesRepoBranches = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/repositories/{repo}/branches',
    tags: ['Code references'],
    summary: 'List branches',
    description: 'Get a list of branches.',
    successDescription: 'Branch collection response',
  })
  .input(v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }))
  .output(BranchCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsRepositoriesRepoBranchesBranch = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/repositories/{repo}/branches/{branch}',
    tags: ['Code references'],
    summary: 'Get branch',
    description: 'Get a specific branch in a repository.',
    successDescription: 'Branch response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CodeRefsRepositoriesRepoBranchesBranch = os
  .route({
    method: 'PUT',
    path: '/api/v2/code-refs/repositories/{repo}/branches/{branch}',
    tags: ['Code references'],
    summary: 'Upsert branch',
    description:
      "Create a new branch if it doesn't exist, or update the branch if it already exists.",
    successDescription: 'Action succeeded',
  })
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
      syncTime: UnixMillisSchema,
      references: v.optional(
        v.pipe(
          v.array(ReferenceRepSchema),
          v.description('An array of flag references found on the branch'),
        ),
      ),
      commitTime: v.optional(UnixMillisSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CodeRefsRepositoriesRepoBranchesBranchExtinctionEvents = os
  .route({
    method: 'POST',
    path: '/api/v2/code-refs/repositories/{repo}/branches/{branch}/extinction-events',
    tags: ['Code references'],
    summary: 'Create extinction',
    description: 'Create a new extinction.',
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      repo: v.pipe(v.string(), v.description('The repository name')),
      branch: v.pipe(v.string(), v.description('The URL-encoded branch name')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsStatistics = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/statistics',
    tags: ['Code references'],
    summary: 'Get links to code reference repositories for each project',
    description: 'Get links for all projects that have code references.',
    successDescription: 'Statistic root response',
  })
  .output(StatisticsRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CodeRefsStatisticsProjectKey = os
  .route({
    method: 'GET',
    path: '/api/v2/code-refs/statistics/{projectKey}',
    tags: ['Code references'],
    summary: 'Get code references statistics for flags',
    description:
      'Get statistics about all the code references across repositories for all flags in your project that have code references in the default branch, for example, `main`. Optionally, you can include the `flagKey` query parameter to limit your request to statistics about code references for a single flag. This endpoint returns the number of references to your flag keys in your repositories, as well as a link to each repository.',
    successDescription: 'Statistic collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      flagKey: v.optional(
        v.pipe(v.string(), v.description('Filter results to a specific flag key')),
      ),
    }),
  )
  .output(StatisticCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Destinations = os
  .route({
    method: 'GET',
    path: '/api/v2/destinations',
    tags: ['Data Export destinations'],
    summary: 'List destinations',
    description:
      'Get a list of Data Export destinations configured across all projects and environments.',
    successDescription: 'Destination collection response',
  })
  .output(DestinationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DestinationsGenerateWarehouseDestinationKeyPair = os
  .route({
    method: 'POST',
    path: '/api/v2/destinations/generate-warehouse-destination-key-pair',
    tags: ['Data Export destinations'],
    summary: 'Generate Snowflake destination key pair',
    description:
      'Generate key pair to allow Data Export to authenticate into a Snowflake warehouse destination',
    successStatus: 201,
    successDescription: 'Generate warehouse destination key pair response',
  })
  .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateTrustPolicy = os
  .route({
    method: 'POST',
    path: '/api/v2/destinations/projects/{projKey}/environments/{envKey}/generate-trust-policy',
    tags: ['Data Export destinations'],
    summary: 'Generate trust policy',
    description:
      'Trust policy to allow Data Export to assume the role and perform operations on AWS resources',
    successStatus: 201,
    successDescription: 'Generate trust policy response',
  })
  .input(
    v.object({
      projKey: v.pipe(v.string(), v.description('The project key')),
      envKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(GenerateTrustPolicyPostRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyGenerateWarehouseDestinationKeyPair =
  os
    .route({
      method: 'POST',
      path: '/api/v2/destinations/projects/{projKey}/environments/{envKey}/generate-warehouse-destination-key-pair',
      tags: ['Data Export destinations'],
      summary: 'Generate Snowflake destination key pair',
      description:
        'Generate key pair to allow Data Export to authenticate into a Snowflake warehouse destination',
      successStatus: 201,
      successDescription: 'Generate warehouse destination key pair response',
    })
    .input(
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(GenerateWarehouseDestinationKeyPairPostRepSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindCompleteSetup = os
  .route({
    method: 'POST',
    path: '/api/v2/destinations/projects/{projKey}/environments/{envKey}/kinds/{kind}/complete-setup',
    tags: ['Data Export destinations'],
    summary: 'Complete warehouse destination setup',
    description:
      'Complete the setup of a warehouse destination by providing the Snowflake host address and the public keys from the /setup response. The custom names are read from the stored configuration.',
    successStatus: 201,
    successDescription: 'Completed destination',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DestinationsProjectsProjKeyEnvironmentsEnvKeyKindsKindSetup = os
  .route({
    method: 'POST',
    path: '/api/v2/destinations/projects/{projKey}/environments/{envKey}/kinds/{kind}/setup',
    tags: ['Data Export destinations'],
    summary: 'Generate warehouse destination setup script',
    description:
      'Generate the SQL setup script required to prepare a warehouse for LaunchDarkly Data Export. For Snowflake, this also generates a key pair. Custom Snowflake object names may be provided. If omitted, defaults are used.',
    successStatus: 201,
    successDescription: 'Generate warehouse destination setup script response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DestinationsProjectKeyEnvironmentKey = os
  .route({
    method: 'POST',
    path: '/api/v2/destinations/{projectKey}/{environmentKey}',
    tags: ['Data Export destinations'],
    summary: 'Create Data Export destination',
    description:
      "\nCreate a new Data Export destination.\n\nIn the `config` request body parameter, the fields required depend on the type of Data Export destination.\n\n<details>\n<summary>Click to expand <code>config</code> parameter details</summary>\n\n#### Azure Event Hubs\n\nTo create a Data Export destination with a `kind` of `azure-event-hubs`, the `config` object requires the following fields:\n\n* `namespace`: The Event Hub Namespace name\n* `name`: The Event Hub name\n* `policyName`: The shared access signature policy name. You can find your policy name in the settings of your Azure Event Hubs Namespace.\n* `policyKey`: The shared access signature key. You can find your policy key in the settings of your Azure Event Hubs Namespace.\n\n#### Google Cloud Pub/Sub\n\nTo create a Data Export destination with a `kind` of `google-pubsub`, the `config` object requires the following fields:\n\n* `project`: The Google PubSub project ID for the project to publish to\n* `topic`: The Google PubSub topic ID for the topic to publish to\n\n#### Amazon Kinesis\n\nTo create a Data Export destination with a `kind` of `kinesis`, the `config` object requires the following fields:\n\n* `region`: The Kinesis stream's AWS region key\n* `roleArn`: The Amazon Resource Name (ARN) of the AWS role that will be writing to Kinesis\n* `streamName`: The name of the Kinesis stream that LaunchDarkly is sending events to. This is not the ARN of the stream.\n\n#### mParticle\n\nTo create a Data Export destination with a `kind` of `mparticle`, the `config` object requires the following fields:\n\n* `apiKey`: The mParticle API key\n* `secret`: The mParticle API secret\n* `userIdentity`: The type of identifier you use to identify your end users in mParticle\n* `anonymousUserIdentity`: The type of identifier you use to identify your anonymous end users in mParticle\n\n#### Segment\n\nTo create a Data Export destination with a `kind` of `segment`, the `config` object requires the following fields:\n\n* `writeKey`: The Segment write key. This is used to authenticate calls from LaunchDarkly to Segment.\n\n#### Snowflake\n\nTo create a Data Export destination with a `kind` of `snowflake-v2`, the `config` object requires the following fields:\n\n* `publicKey`: The `publicKey` is returned as part of the [Generate Snowflake destination key pair](https://launchdarkly.com/docs/api/data-export-destinations/post-generate-warehouse-destination-key-pair) response. It is the `public_key` field.\n* `snowflakeHostAddress`: Your Snowflake account URL.\n\n</details>\n",
    successStatus: 201,
    successDescription: 'Destination response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DestinationsProjectKeyEnvironmentKeyId = os
  .route({
    method: 'GET',
    path: '/api/v2/destinations/{projectKey}/{environmentKey}/{id}',
    tags: ['Data Export destinations'],
    summary: 'Get destination',
    description:
      'Get a single Data Export destination by ID. The destination must belong to the environment in the URL. Otherwise, the response is 404.',
    successDescription: 'Destination response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      id: v.pipe(v.string(), v.description('The Data Export destination ID')),
    }),
  )
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DestinationsProjectKeyEnvironmentKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/destinations/{projectKey}/{environmentKey}/{id}',
    tags: ['Data Export destinations'],
    summary: 'Delete Data Export destination',
    description:
      'Delete a Data Export destination by ID. The destination must belong to the environment in the URL. Otherwise, the response is 404.',
    successStatus: 204,
    successDescription: 'Destination response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      id: v.pipe(v.string(), v.description('The Data Export destination ID')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2DestinationsProjectKeyEnvironmentKeyId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/destinations/{projectKey}/{environmentKey}/{id}',
    tags: ['Data Export destinations'],
    summary: 'Update Data Export destination',
    description:
      'Update a Data Export destination. The destination must belong to the environment in the URL. Otherwise, the response is 404. Updating a destination uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Destination response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      id: v.pipe(v.string(), v.description('The Data Export destination ID')),
    }),
  )
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flag-links/projects/{projectKey}/flags/{featureFlagKey}',
    tags: ['Flag links (beta)'],
    summary: 'List flag links',
    description: 'Get a list of all flag links.',
    successDescription: 'Flag link collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(FlagLinkCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKey = os
  .route({
    method: 'POST',
    path: '/api/v2/flag-links/projects/{projectKey}/flags/{featureFlagKey}',
    tags: ['Flag links (beta)'],
    summary: 'Create flag link',
    description:
      'Create a new flag link. Flag links let you reference external resources and associate them with your flags.',
    successStatus: 201,
    successDescription: 'Flag link response',
  })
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
      timestamp: v.optional(UnixMillisSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/flag-links/projects/{projectKey}/flags/{featureFlagKey}/{id}',
    tags: ['Flag links (beta)'],
    summary: 'Delete flag link',
    description: 'Delete a flag link by ID or key.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      id: v.pipe(v.string(), v.description('The flag link ID or Key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2FlagLinksProjectsProjectKeyFlagsFeatureFlagKeyId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/flag-links/projects/{projectKey}/flags/{featureFlagKey}/{id}',
    tags: ['Flag links (beta)'],
    summary: 'Update flag link',
    description:
      'Update a flag link. Updating a flag link uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Flag link response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      id: v.pipe(v.string(), v.description('The flag link ID')),
    }),
  )
  .output(FlagLinkRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagStatusProjectKeyFeatureFlagKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flag-status/{projectKey}/{featureFlagKey}',
    tags: ['Feature flags'],
    summary: 'Get flag status across environments',
    description: 'Get the status for a particular feature flag across environments.',
    successDescription: 'Flag status across environments response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      env: v.optional(v.pipe(v.string(), v.description('Optional environment filter'))),
    }),
  )
  .output(FeatureFlagStatusAcrossEnvironmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagStatusesProjectKeyEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flag-statuses/{projectKey}/{environmentKey}',
    tags: ['Feature flags'],
    summary: 'List feature flag statuses',
    description:
      "Get a list of statuses for all feature flags. The status includes the last time the feature flag was requested, as well as a state, which is one of the following:\n\n- `new`: You created the flag fewer than seven days ago and it has never been requested.\n- `active`: LaunchDarkly is receiving requests for this flag, but there are either multiple variations configured, or it is toggled off, or there have been changes to configuration in the past seven days.\n- `inactive`: You created the feature flag more than seven days ago, and hasn't been requested within the past seven days.\n- `launched`: LaunchDarkly is receiving requests for this flag, it is toggled on, there is only one variation configured, and there have been no changes to configuration in the past seven days.\n\nTo learn more, read [Flag statuses](https://launchdarkly.com/docs/home/observability/flag-status).\n",
    successDescription: 'Flag Statuses collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(FeatureFlagStatusesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagStatusesProjectKeyEnvironmentKeyFeatureFlagKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flag-statuses/{projectKey}/{environmentKey}/{featureFlagKey}',
    tags: ['Feature flags'],
    summary: 'Get feature flag status',
    description: 'Get the status for a particular feature flag.',
    successDescription: 'Flag status response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(FlagStatusRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}',
    tags: ['Feature flags'],
    summary: 'List feature flags',
    description:
      'Get a list of all feature flags in the given project. You can include information specific to different environments by adding `env` query parameter. For example, setting `env=production` adds configuration details about your production environment to the response. You can also filter feature flags by tag with the `tag` query parameter.\n\n> #### Recommended use\n>\n> This endpoint can return a large amount of information. We recommend using some or all of these query parameters to decrease response time and overall payload size: `limit`, `env`, `query`, and `filter=creationDate`.\n\n### Filtering flags\n\nYou can filter on certain fields using the `filter` query parameter. For example, setting `filter=query:dark-mode,tags:beta+test` matches flags with the string `dark-mode` in their key or name, ignoring case, which also have the tags `beta` and `test`.\n\nThe `filter` query parameter supports the following arguments:\n\n| Filter argument       | Description | Example              |\n|-----------------------|-------------|----------------------|\n| `applicationEvaluated`  | A string. It filters the list to flags that are evaluated in the application with the given key. | `filter=applicationEvaluated:com.launchdarkly.cafe` |\n| `archived`              | (deprecated) A boolean value. It filters the list to archived flags. | Use `filter=state:archived` instead |\n| `contextKindsEvaluated` | A `+`-separated list of context kind keys. It filters the list to flags which have been evaluated in the past 30 days for all of the context kinds in the list. | `filter=contextKindsEvaluated:user+application` |\n| `codeReferences.max`    | An integer value. Use `0` to return flags that do not have code references. | `filter=codeReferences.max:0` |\n| `codeReferences.min`    | An integer value. Use `1` to return flags that do have code references. | `filter=codeReferences.min:1` |\n| `creationDate`          | An object with an optional `before` field whose value is Unix time in milliseconds. It filters the list to flags created before the date. | `filter=creationDate:{"before":1690527600000}` |\n| `evaluated`             | An object that contains a key of `after` and a value in Unix time in milliseconds. It filters the list to all flags that have been evaluated since the time you specify, in the environment provided. This filter requires the `filterEnv` filter. | `filter=evaluated:{"after":1690527600000},filterEnv:production` |\n| `filterEnv`             | A valid environment key. You must use this field for filters that are environment-specific. If there are multiple environment-specific filters, you only need to include this field once. | `filter=evaluated:{"after": 1590768455282},filterEnv:production` |\n| `guardedRollout` | A string, one of `any`, `monitoring`, `regressed`, `rolledBack`, `completed`, `archived`. It filters the list to flags that are part of guarded rollouts. | `filter=guardedRollout:monitoring` |\n| `hasExperiment`         | A boolean value. It filters the list to flags that are used in an experiment. | `filter=hasExperiment:true` |\n| `maintainerId`          | A valid member ID. It filters the list to flags that are maintained by this member. | `filter=maintainerId:12ab3c45de678910abc12345` |\n| `maintainerTeamKey`     | A string. It filters the list to flags that are maintained by the team with this key. | `filter=maintainerTeamKey:example-team-key` |\n| `query`                 | A string. It filters the list to flags that include the specified string in their key or name. It is not case sensitive. | `filter=query:example` |\n| `releasePipeline`       | A release pipeline key. It filters the list to flags that are either currently active in the release pipeline or have completed the release pipeline. | `filter=releasePipeline:default-release-pipeline` |\n| `state`                 | A string, either `live`, `deprecated`, or `archived`. It filters the list to flags in this state. | `filter=state:archived` |\n| `sdkAvailability`       | A string, one of `client`, `mobile`, `anyClient`, `server`. Using `client` filters the list to flags whose client-side SDK availability is set to use the client-side ID. Using `mobile` filters to flags set to use the mobile key. Using `anyClient` filters to flags set to use either the client-side ID or the mobile key. Using `server` filters to flags set to use neither, that is, to flags only available in server-side SDKs.  | `filter=sdkAvailability:client` |\n| `tags`                  | A `+`-separated list of tags. It filters the list to flags that have all of the tags in the list. | `filter=tags:beta+test` |\n| `type`                  | A string, either `temporary` or `permanent`. It filters the list to flags with the specified type. | `filter=type:permanent` |\n\nThe documented values for the `filter` query are prior to URL encoding. For example, the `+` in `filter=tags:beta+test` must be encoded to `%2B`.\n\nBy default, this endpoint returns all flags. You can page through the list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the returned `_links` field. These links will not be present if the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page.\n\n### Sorting flags\n\nYou can sort flags based on the following fields:\n\n- `creationDate` sorts by the creation date of the flag.\n- `key` sorts by the key of the flag.\n- `maintainerId` sorts by the flag maintainer.\n- `name` sorts by flag name.\n- `tags` sorts by tags.\n- `targetingModifiedDate` sorts by the date that the flag\'s targeting rules were last modified in a given environment. It must be used with `env` parameter and it can not be combined with any other sort. If multiple `env` values are provided, it will perform sort using the first one. For example, `sort=-targetingModifiedDate&env=production&env=staging` returns results sorted by `targetingModifiedDate` for the `production` environment.\n- `type` sorts by flag type\n\nAll fields are sorted in ascending order by default. To sort in descending order, prefix the field with a dash ( - ). For example, `sort=-name` sorts the response by flag name in descending order.\n\n### Expanding response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `codeReferences` includes code references for the feature flag\n- `evaluation` includes evaluation information within returned environments, including which context kinds the flag has been evaluated for in the past 30 days\n- `migrationSettings` includes migration settings information within the flag and within returned environments. These settings are only included for migration flags, that is, where `purpose` is `migration`.\n\nFor example, `expand=evaluation` includes the `evaluation` field in the response.\n\n### Migration flags\nFor migration flags, the cohort information is included in the `rules` property of a flag\'s response, and default cohort information is included in the `fallthrough` property of a flag\'s response.\nTo learn more, read [Migration Flags](https://launchdarkly.com/docs/home/flags/migration).\n',
    successDescription: 'Global flags collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      env: v.optional(v.pipe(v.string(), v.description('Filter configurations by environment'))),
      tag: v.optional(v.pipe(v.string(), v.description('Filter feature flags by tag'))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
          ),
        ),
      ),
      summary: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2FlagsProjectKey = os
  .route({
    method: 'POST',
    path: '/api/v2/flags/{projectKey}',
    tags: ['Feature flags'],
    summary: 'Create a feature flag',
    description:
      'Create a feature flag with the given name, key, and variations.\n\n<details>\n<summary>Click to expand instructions for <strong>creating a migration flag</strong></summary>\n\n### Creating a migration flag\n\nWhen you create a migration flag, the variations are pre-determined based on the number of stages in the migration.\n\nTo create a migration flag, omit the `variations` and `defaults` information. Instead, provide a `purpose` of `migration`, and `migrationSettings`. If you create a migration flag with six stages, `contextKind` is required. Otherwise, it should be omitted.\n\nHere\'s an example:\n\n```json\n{\n  "key": "flag-key-123",\n  "purpose": "migration",\n  "migrationSettings": {\n    "stageCount": 6,\n    "contextKind": "account"\n  }\n}\n```\n\nTo learn more, read [Migration Flags](https://launchdarkly.com/docs/home/flags/migration).\n\n</details>\n',
    successStatus: 201,
    successDescription: 'Global flag response',
  })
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
      clientSideAvailability: v.optional(ClientSideAvailabilityPostSchema),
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
      customProperties: v.optional(CustomPropertiesSchema),
      defaults: v.optional(DefaultsSchema),
      purpose: v.optional(
        v.pipe(
          v.picklist(['migration', 'holdout']),
          v.description('Purpose of the flag'),
          v.metadata({ examples: ['migration'] }),
        ),
      ),
      migrationSettings: v.optional(MigrationSettingsPostSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyEnvironmentKeyFeatureFlagKeyDependentFlags = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{environmentKey}/{featureFlagKey}/dependent-flags',
    tags: ['Feature flags (beta)'],
    summary: 'List dependent feature flags by environment',
    description:
      '> ### Flag prerequisites is an Enterprise feature\n>\n> Flag prerequisites is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nList dependent flags across all environments for the flag specified in the path parameters. A dependent flag is a flag that uses another flag as a prerequisite. To learn more, read [Flag prerequisites](https://launchdarkly.com/docs/home/flags/prereqs).\n',
    successDescription: 'Dependent flags collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(DependentFlagsByEnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFeatureFlagKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}',
    tags: ['Feature flags'],
    summary: 'Get feature flag',
    description:
      'Get a single feature flag by key. By default, this returns the configurations for all environments. You can filter environments with the `env` query parameter. For example, setting `env=production` restricts the returned configurations to just the `production` environment.\n\n> #### Recommended use\n>\n> This endpoint can return a large amount of information. Specifying one or multiple environments with the `env` parameter can decrease response time and overall payload size. We recommend using this parameter to return only the environments relevant to your query.\n\n### Expanding response\n\nLaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:\n\n- `evaluation` includes evaluation information within returned environments, including which context kinds the flag has been evaluated for in the past 30 days \n- `migrationSettings` includes migration settings information within the flag and within returned environments. These settings are only included for migration flags, that is, where `purpose` is `migration`.\n\nFor example, `expand=evaluation` includes the `evaluation` field in the response.\n',
    successDescription: 'Global flag response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2FlagsProjectKeyFeatureFlagKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}',
    tags: ['Feature flags'],
    summary: 'Delete feature flag',
    description:
      'Delete a feature flag in all environments. Use with caution: only delete feature flags your application no longer uses.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(
        v.string(),
        v.description('The feature flag key. The key identifies the flag in your code.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2FlagsProjectKeyFeatureFlagKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}',
    tags: ['Feature flags'],
    summary: 'Update feature flag',
    description:
      'Perform a partial update to a feature flag. The request body must be a valid semantic patch, JSON patch, or JSON merge patch. To learn more the different formats, read [Updates](https://launchdarkly.com/docs/api#updates).\n\n### Using semantic patches on a feature flag\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nThe body of a semantic patch request for updating feature flags takes the following properties:\n\n* `comment` (string): (Optional) A description of the update.\n* `environmentKey` (string): (Required for some instructions only) The key of the LaunchDarkly environment.\n* `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object. The body of a single semantic patch can contain many different instructions.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating feature flags.\n\n<details>\n<summary>Click to expand instructions for <strong>turning flags on and off</strong></summary>\n\nThese instructions require the `environmentKey` parameter.\n\n#### turnFlagOff\n\nSets the flag\'s targeting state to **Off**.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "turnFlagOff" } ]\n}\n```\n\n#### turnFlagOn\n\nSets the flag\'s targeting state to **On**.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "turnFlagOn" } ]\n}\n```\n\n</details><br />\n\n<details>\n<summary>Click to expand instructions for <strong>working with targeting and variations</strong></summary>\n\nThese instructions require the `environmentKey` parameter.\n\nSeveral of the instructions for working with targeting and variations require flag rule IDs, variation IDs, or clause IDs as parameters. Each of these are returned as part of the [Get feature flag](https://launchdarkly.com/docs/api/feature-flags/get-feature-flag) response. The flag rule ID is the `_id` field of each element in the `rules` array within each environment listed in the `environments` object. The variation ID is the `_id` field in each element of the `variations` array. The clause ID is the `_id` field of each element of the `clauses` array within the `rules` array within each environment listed in the `environments` object.\n\n#### addClauses\n\nAdds the given clauses to the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addClauses",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauses": [{\n\t\t\t"contextKind": "user",\n\t\t\t"attribute": "country",\n\t\t\t"op": "in",\n\t\t\t"negate": false,\n\t\t\t"values": ["USA", "Canada"]\n\t\t}]\n\t}]\n}\n```\n\n#### addPrerequisite\n\nAdds the flag indicated by `key` with variation `variationId` as a prerequisite to the flag in the path parameter.\n\n##### Parameters\n\n- `key`: Flag key of the prerequisite flag.\n- `variationId`: ID of a variation of the prerequisite flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addPrerequisite",\n\t\t"key": "example-prereq-flag-key",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### addRule\n\nAdds a new targeting rule to the flag. The rule may contain `clauses` and serve the variation that `variationId` indicates, or serve a percentage rollout that `rolloutWeights`, `rolloutBucketBy`, and `rolloutContextKind` indicate.\n\nIf you set `beforeRuleId`, this adds the new rule before the indicated rule. Otherwise, adds the new rule to the end of the list.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `beforeRuleId`: (Optional) ID of a flag rule.\n- Either\n  - `variationId`: ID of a variation of the flag.\n\n  or\n\n  - `rolloutWeights`: (Optional) Map of `variationId` to weight, in thousandths of a percent (0-100000).\n  - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n  - `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "addRule",\n    "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n    "clauses": [{\n      "contextKind": "organization",\n      "attribute": "located_in",\n      "op": "in",\n      "negate": false,\n      "values": ["Sweden", "Norway"]\n    }]\n  }]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "addRule",\n    "clauses": [{\n      "contextKind": "organization",\n      "attribute": "located_in",\n      "op": "in",\n      "negate": false,\n      "values": ["Sweden", "Norway"]\n    }],\n    "rolloutContextKind": "organization",\n    "rolloutWeights": {\n      "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n      "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n    }\n  }]\n}\n```\n\n#### addTargets\n\nAdds context keys to the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Returns an error if this causes the flag to target the same context key in multiple variations.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addTargets",\n\t\t"values": ["context-key-123abc", "context-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### addUserTargets\n\nAdds user keys to the individual user targets for the variation that `variationId` specifies. Returns an error if this causes the flag to target the same user key in multiple variations. If you are working with contexts, use `addTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addUserTargets",\n\t\t"values": ["user-key-123abc", "user-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### addValuesToClause\n\nAdds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "addValuesToClause",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n\t\t"values": ["beta_testers"]\n\t}]\n}\n```\n\n#### addVariation\n\nAdds a variation to the flag.\n\n##### Parameters\n\n- `value`: The variation value.\n- `name`: (Optional) The variation name.\n- `description`: (Optional) A description for the variation.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "addVariation", "value": 20, "name": "New variation" } ]\n}\n```\n\n#### clearTargets\n\nRemoves all individual targets from the variation that `variationId` specifies. This includes both user and non-user targets.\n\n##### Parameters\n\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "clearTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### clearUserTargets\n\nRemoves all individual user targets from the variation that `variationId` specifies. If you are working with contexts, use `clearTargets` instead of this instruction.\n\n##### Parameters\n\n- `variationId`: ID of a variation on the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "clearUserTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### removeClauses\n\nRemoves the clauses specified by `clauseIds` from the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseIds`: Array of IDs of clauses in the rule.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeClauses",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]\n\t}]\n}\n```\n\n#### removePrerequisite\n\nRemoves the prerequisite flag indicated by `key`. Does nothing if this prerequisite does not exist.\n\n##### Parameters\n\n- `key`: Flag key of an existing prerequisite flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "removePrerequisite", "key": "prereq-flag-key-123abc" } ]\n}\n```\n\n#### removeRule\n\nRemoves the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "removeRule", "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" } ]\n}\n```\n\n#### removeTargets\n\nRemoves context keys from the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Does nothing if the flag does not target the context keys.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a flag variation.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeTargets",\n\t\t"values": ["context-key-123abc", "context-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### removeUserTargets\n\nRemoves user keys from the individual user targets for the variation that `variationId` specifies. Does nothing if the flag does not target the user keys. If you are working with contexts, use `removeTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n- `variationId`: ID of a flag variation.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeUserTargets",\n\t\t"values": ["user-key-123abc", "user-key-456def"],\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### removeValuesFromClause\n\nRemoves `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "removeValuesFromClause",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n\t\t"values": ["beta_testers"]\n\t}]\n}\n```\n\n#### removeVariation\n\nRemoves a variation from the flag.\n\n##### Parameters\n\n- `variationId`: ID of a variation of the flag to remove.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "removeVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### reorderRules\n\nRearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules on the flag.\n\n##### Parameters\n\n- `ruleIds`: Array of IDs of all rules in the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "reorderRules",\n\t\t"ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]\n\t}]\n}\n```\n\n#### replacePrerequisites\n\nRemoves all existing prerequisites and replaces them with the list you provide.\n\n##### Parameters\n\n- `prerequisites`: A list of prerequisites. Each item in the list must include a flag `key` and `variationId`.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replacePrerequisites",\n      "prerequisites": [\n        {\n          "key": "prereq-flag-key-123abc",\n          "variationId": "10a58772-3121-400f-846b-b8a04e8944ed"\n        },\n        {\n          "key": "another-prereq-flag-key-456def",\n          "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43"\n        }\n      ]\n    }\n  ]\n}\n```\n\n#### replaceRules\n\nRemoves all targeting rules for the flag and replaces them with the list you provide.\n\n##### Parameters\n\n- `rules`: A list of rules.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replaceRules",\n      "rules": [\n        {\n          "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n          "description": "My new rule",\n          "clauses": [\n            {\n              "contextKind": "user",\n              "attribute": "segmentMatch",\n              "op": "segmentMatch",\n              "values": ["test"]\n            }\n          ],\n          "trackEvents": true\n        }\n      ]\n    }\n  ]\n}\n```\n\n#### replaceTargets\n\nRemoves all existing targeting and replaces it with the list of targets you provide.\n\n##### Parameters\n\n- `targets`: A list of context targeting. Each item in the list includes an optional `contextKind` that defaults to `user`, a required `variationId`, and a required list of `values`.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replaceTargets",\n      "targets": [\n        {\n          "contextKind": "user",\n          "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n          "values": ["user-key-123abc"]\n        },\n        {\n          "contextKind": "device",\n          "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",\n          "values": ["device-key-456def"]\n        }\n      ]\n    }    \n  ]\n}\n```\n\n#### replaceUserTargets\n\nRemoves all existing user targeting and replaces it with the list of targets you provide. In the list of targets, you must include a target for each of the flag\'s variations. If you are working with contexts, use `replaceTargets` instead of this instruction.\n\n##### Parameters\n\n- `targets`: A list of user targeting. Each item in the list must include a `variationId` and a list of `values`.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [\n    {\n      "kind": "replaceUserTargets",\n      "targets": [\n        {\n          "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n          "values": ["user-key-123abc", "user-key-456def"]\n        },\n        {\n          "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",\n          "values": ["user-key-789ghi"]\n        }\n      ]\n    }\n  ]\n}\n```\n\n#### updateClause\n\nReplaces the clause indicated by `ruleId` and `clauseId` with `clause`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `clauseId`: ID of a clause in that rule.\n- `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "updateClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",\n    "clause": {\n      "contextKind": "user",\n      "attribute": "country",\n      "op": "in",\n      "negate": false,\n      "values": ["Mexico", "Canada"]\n    }\n  }]\n}\n```\n\n#### updateDefaultVariation\n\nUpdates the default on or off variation of the flag.\n\n##### Parameters\n\n- `onVariationValue`: (Optional) The value of the variation of the new on variation.\n- `offVariationValue`: (Optional) The value of the variation of the new off variation\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "updateDefaultVariation", "OnVariationValue": true, "OffVariationValue": false } ]\n}\n```\n\n#### updateFallthroughVariationOrRollout\n\nUpdates the default or "fallthrough" rule for the flag, which the flag serves when a context matches none of the targeting rules. The rule can serve either the variation that `variationId` indicates, or a percentage rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `variationId`: ID of a variation of the flag.\n\nor\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateFallthroughVariationOrRollout",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateFallthroughVariationOrRollout",\n\t\t"rolloutContextKind": "user",\n\t\t"rolloutWeights": {\n\t\t\t"2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n\t\t\t"e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n\t\t}\n\t}]\n}\n```\n\n#### updateOffVariation\n\nUpdates the default off variation to `variationId`. The flag serves the default off variation when the flag\'s targeting is **Off**.\n\n##### Parameters\n\n- `variationId`: ID of a variation of the flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "updateOffVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### updatePrerequisite\n\nChanges the prerequisite flag that `key` indicates to use the variation that `variationId` indicates. Returns an error if this prerequisite does not exist.\n\n##### Parameters\n\n- `key`: Flag key of an existing prerequisite flag.\n- `variationId`: ID of a variation of the prerequisite flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updatePrerequisite",\n\t\t"key": "example-prereq-flag-key",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### updateRuleDescription\n\nUpdates the description of the feature flag rule.\n\n##### Parameters\n\n- `description`: The new human-readable description for this rule.\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the flag.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateRuleDescription",\n\t\t"description": "New rule description",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n\t}]\n}\n```\n\n#### updateRuleTrackEvents\n\nUpdates whether the SDK sends a detailed event for every evaluation of this rule, instead of only summary counts. Required for Data Export, but doesn\'t enable Data Export on its own.\n\n##### Parameters\n\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the flag.\n- `trackEvents`: Whether or not detailed events are sent for this rule.\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateRuleTrackEvents",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"trackEvents": true\n\t}]\n}\n```\n\n#### updateRuleVariationOrRollout\n\nUpdates what `ruleId` serves when its clauses evaluate to true. The rule can serve either the variation that `variationId` indicates, or a percent rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the flag.\n- `variationId`: ID of a variation of the flag.\n\n  or\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example:\n\n```json\n{\n\t"environmentKey": "environment-key-123abc",\n\t"instructions": [{\n\t\t"kind": "updateRuleVariationOrRollout",\n\t\t"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n\t\t"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n\t}]\n}\n```\n\n#### updateTrackEvents\n\nUpdates whether the SDK sends detailed evaluation events for this flag, for all rules. Required for Data Export, but doesn\'t enable Data Export on its own.\n\n##### Parameters\n\n- `trackEvents`: Whether or not detailed events are sent for this flag.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "updateTrackEvents", "trackEvents": true } ]\n}\n```\n\n#### updateTrackEventsFallthrough\n\nUpdates whether the SDK sends detailed evaluation events for the flag\'s default rule. Required for Data Export, but doesn\'t enable Data Export on its own.\n\n##### Parameters\n\n- `trackEvents`: Whether or not detailed events are sent for the default rule.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [ { "kind": "updateTrackEventsFallthrough", "trackEvents": true } ]\n}\n```\n\n#### updateVariation\n\nUpdates a variation of the flag.\n\n##### Parameters\n\n- `variationId`: The ID of the variation to update.\n- `name`: (Optional) The updated variation name.\n- `value`: (Optional) The updated variation value.\n- `description`: (Optional) The updated variation description.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [ { "kind": "updateVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00", "value": 20 } ]\n}\n```\n\n</details><br />\n\n<details>\n<summary>Click to expand instructions for <strong>updating flag settings</strong></summary>\n\nThese instructions do not require the `environmentKey` parameter. They make changes that apply to the flag across all environments.\n\n#### addCustomProperties\n\nAdds a new custom property to the feature flag. Custom properties are used to associate feature flags with LaunchDarkly integrations. For example, if you create an integration with an issue tracking service, you may want to associate a flag with a list of issues related to a feature\'s development.\n\n##### Parameters\n\n - `key`: The custom property key.\n - `name`: The custom property name.\n - `values`: A list of the associated values for the custom property.\n\nHere\'s an example:\n\n```json\n{\n\t"instructions": [{\n\t\t"kind": "addCustomProperties",\n\t\t"key": "example-custom-property",\n\t\t"name": "Example custom property",\n\t\t"values": ["value1", "value2"]\n\t}]\n}\n```\n\n#### addTags\n\nAdds tags to the feature flag.\n\n##### Parameters\n\n- `values`: A list of tags to add.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "addTags", "values": ["tag1", "tag2"] } ]\n}\n```\n\n#### makeFlagPermanent\n\nMarks the feature flag as permanent. LaunchDarkly does not prompt you to remove permanent flags, even if one variation is rolled out to all your customers.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "makeFlagPermanent" } ]\n}\n```\n\n#### makeFlagTemporary\n\nMarks the feature flag as temporary.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "makeFlagTemporary" } ]\n}\n```\n\n#### removeCustomProperties\n\nRemoves the associated values from a custom property. If all the associated values are removed, this instruction also removes the custom property.\n\n##### Parameters\n\n - `key`: The custom property key.\n - `values`: A list of the associated values to remove from the custom property.\n\n```json\n{\n\t"instructions": [{\n\t\t"kind": "replaceCustomProperties",\n\t\t"key": "example-custom-property",\n\t\t"values": ["value1", "value2"]\n\t}]\n}\n```\n\n#### removeMaintainer\n\nRemoves the flag\'s maintainer. To set a new maintainer, use the `updateMaintainerMember` or `updateMaintainerTeam` instructions.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "removeMaintainer" } ]\n}\n```\n\n#### removeTags\n\nRemoves tags from the feature flag.\n\n##### Parameters\n\n- `values`: A list of tags to remove.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "removeTags", "values": ["tag1", "tag2"] } ]\n}\n```\n\n#### replaceCustomProperties\n\nReplaces the existing associated values for a custom property with the new values.\n\n##### Parameters\n\n - `key`: The custom property key.\n - `name`: The custom property name.\n - `values`: A list of the new associated values for the custom property.\n\nHere\'s an example:\n\n```json\n{\n "instructions": [{\n   "kind": "replaceCustomProperties",\n   "key": "example-custom-property",\n   "name": "Example custom property",\n   "values": ["value1", "value2"]\n }]\n}\n```\n\n#### turnOffClientSideAvailability\n\nTurns off client-side SDK availability for the flag. This is equivalent to unchecking the **SDKs using Mobile key** and/or **SDKs using Client-side ID** boxes for the flag. If you\'re using a client-side or mobile SDK, you must expose your feature flags in order for the client-side or mobile SDKs to evaluate them.\n\n##### Parameters\n\n- `value`: Use "usingMobileKey" to turn off availability for mobile SDKs. Use "usingEnvironmentId" to turn on availability for client-side SDKs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "turnOffClientSideAvailability", "value": "usingMobileKey" } ]\n}\n```\n\n#### turnOnClientSideAvailability\n\nTurns on client-side SDK availability for the flag. This is equivalent to checking the **SDKs using Mobile key** and/or **SDKs using Client-side ID** boxes for the flag. If you\'re using a client-side or mobile SDK, you must expose your feature flags in order for the client-side or mobile SDKs to evaluate them.\n\n##### Parameters\n\n- `value`: Use "usingMobileKey" to turn on availability for mobile SDKs. Use "usingEnvironmentId" to turn on availability for client-side SDKs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "turnOnClientSideAvailability", "value": "usingMobileKey" } ]\n}\n```\n\n#### updateDescription\n\nUpdates the feature flag description.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateDescription", "value": "Updated flag description" } ]\n}\n```\n#### updateMaintainerMember\n\nUpdates the maintainer of the flag to an existing member and removes the existing maintainer.\n\n##### Parameters\n\n- `value`: The ID of the member.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateMaintainerMember", "value": "61e9b714fd47591727db558a" } ]\n}\n```\n\n#### updateMaintainerTeam\n\nUpdates the maintainer of the flag to an existing team and removes the existing maintainer.\n\n##### Parameters\n\n- `value`: The key of the team.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateMaintainerTeam", "value": "example-team-key" } ]\n}\n```\n\n#### updateName\n\nUpdates the feature flag name.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "updateName", "value": "Updated flag name" } ]\n}\n```\n\n</details><br />\n\n<details>\n<summary>Click to expand instructions for <strong>updating the flag lifecycle</strong></summary>\n\nThese instructions do not require the `environmentKey` parameter. They make changes that apply to the flag across all environments.\n\n#### archiveFlag\n\nArchives the feature flag. This retires it from LaunchDarkly without deleting it. You cannot archive a flag that is a prerequisite of other flags.\n\n```json\n{\n  "instructions": [ { "kind": "archiveFlag" } ]\n}\n```\n\n#### deleteFlag\n\nDeletes the feature flag and its rules. You cannot restore a deleted flag. If this flag is requested again, the flag value defined in code will be returned for all contexts.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "deleteFlag" } ]\n}\n```\n\n#### deprecateFlag\n\nDeprecates the feature flag. This hides it from the live flags list without archiving or deleting it. You cannot deprecate an archived flag. If the flag is archived, this instruction fails with a `409` status code and makes no changes. To deprecate an archived flag, restore it with `restoreFlag` first.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "deprecateFlag" } ]\n}\n```\n\n#### restoreDeprecatedFlag\n\nRestores the feature flag if it was previously deprecated. If the flag is archived, this instruction fails with a `409` status code and makes no changes. To restore an archived flag, use `restoreFlag`.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "restoreDeprecatedFlag" } ]\n}\n```\n\n#### restoreFlag\n\nRestores the feature flag if it was previously archived.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [ { "kind": "restoreFlag" } ]\n}\n```\n\n</details>\n\n### Using JSON patches on a feature flag\n\nIf you do not include the semantic patch header described above, you can use a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes.\n\nIn the JSON patch representation, use a JSON pointer in the `path` element to describe what field to change. Use the [Get feature flag](https://launchdarkly.com/docs/api/feature-flags/get-feature-flag) endpoint to find the field you want to update.\n\nThere are a few special cases to keep in mind when determining the value of the `path` element:\n\n  * To add an individual target to a specific variation if the flag variation already has individual targets, the path for the JSON patch operation is:\n\n  ```json\n  [\n    {\n      "op": "add",\n      "path": "/environments/devint/targets/0/values/-",\n      "value": "TestClient10"\n    }\n  ]\n  ```\n\n  * To add an individual target to a specific variation if the flag variation does not already have individual targets, the path for the JSON patch operation is:\n\n  ```json\n  [\n    {\n      "op": "add",\n      "path": "/environments/devint/targets/-",\n      "value": { "variation": 0, "values": ["TestClient10"] }\n    }\n  ]\n  ```\n\n  * To add a flag to a release pipeline, the path for the JSON patch operation is:\n\n  ```json\n  [\n    {\n      "op": "add",\n      "path": "/releasePipelineKey",\n      "value": "example-release-pipeline-key"\n    }\n  ]\n  ```\n\n### Required approvals\nIf a request attempts to alter a flag configuration in an environment where approvals are required for the flag, the request will fail with a 405. Changes to the flag configuration in that environment will require creating an [approval request](https://launchdarkly.com/docs/api/approvals).\n\n### Conflicts\nIf a flag configuration change made through this endpoint would cause a pending scheduled change or approval request to fail, this endpoint will return a 400. You can ignore this check by adding an `ignoreConflicts` query parameter set to `true`.\n\n### Migration flags\nFor migration flags, the cohort information is included in the `rules` property of a flag\'s response. You can update cohorts by updating `rules`. Default cohort information is included in the `fallthrough` property of a flag\'s response. You can update the default cohort by updating `fallthrough`.\nWhen you update the rollout for a cohort or the default cohort through the API, provide a rollout instead of a single `variationId`.\nTo learn more, read [Migration flags](https://launchdarkly.com/docs/home/flags/migration).\n',
    successDescription: 'Global flag response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(
        v.string(),
        v.description('The feature flag key. The key identifies the flag in your code.'),
      ),
      ignoreConflicts: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
          ),
        ),
      ),
      dryRun: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
          ),
        ),
      ),
      patch: JSONPatchSchema,
      comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
    }),
  )
  .output(FeatureFlagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2FlagsProjectKeyFeatureFlagKeyCopy = os
  .route({
    method: 'POST',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/copy',
    tags: ['Feature flags'],
    summary: 'Copy feature flag',
    description:
      "\n> ### Copying flag settings is an Enterprise feature\n>\n> Copying flag settings is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nCopy flag settings from a source environment to a target environment.\n\nBy default, this operation copies the entire flag configuration. You can use the `includedActions` or `excludedActions` to specify that only part of the flag configuration is copied.\n\nIf you provide the optional `currentVersion` of a flag, this operation tests to ensure that the current flag version in the environment matches the version you've specified. The operation rejects attempts to copy flag settings if the environment's current version  of the flag does not match the version you've specified. You can use this to enforce optimistic locking on copy attempts.\n",
    successStatus: 201,
    successDescription: 'Global flag response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(
        v.string(),
        v.description('The feature flag key. The key identifies the flag in your code.'),
      ),
      source: FlagCopyConfigEnvironmentSchema,
      target: FlagCopyConfigEnvironmentSchema,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFeatureFlagKeyDependentFlags = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/dependent-flags',
    tags: ['Feature flags (beta)'],
    summary: 'List dependent feature flags',
    description:
      '> ### Flag prerequisites is an Enterprise feature\n>\n> Flag prerequisites is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nList dependent flags across all environments for the flag specified in the path parameters. A dependent flag is a flag that uses another flag as a prerequisite. To learn more, read [Flag prerequisites](https://launchdarkly.com/docs/home/flags/prereqs).\n',
    successDescription: 'Multi environment dependent flags collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(MultiEnvironmentDependentFlagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/expiring-targets/{environmentKey}',
    tags: ['Feature flags'],
    summary: 'Get expiring context targets for feature flag',
    description: 'Get a list of context targets on a feature flag that are scheduled for removal.',
    successDescription: 'Expiring target response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(ExpiringTargetGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringTargetsEnvironmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/expiring-targets/{environmentKey}',
    tags: ['Feature flags'],
    summary: 'Update expiring context targets on feature flag',
    description:
      'Schedule a context for removal from individual targeting on a feature flag. The flag must already individually target the context.\n\nYou can add, update, or remove a scheduled removal date. You can only schedule a context for removal on a single variation per flag.\n\nUpdating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring targets</strong></summary>\n\n#### addExpiringTarget\n\nAdds a date and time that LaunchDarkly will remove the context from the flag\'s individual targeting.\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the context from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `contextKey`: The context key for the context to remove from individual targeting\n* `contextKind`: The kind of context represented by the `contextKey`\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExpiringTarget",\n    "value": 1754006460000,\n    "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user"\n  }]\n}\n```\n\n#### updateExpiringTarget\n\nUpdates the date and time that LaunchDarkly will remove the context from the flag\'s individual targeting\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the context from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `contextKey`: The context key for the context to remove from individual targeting\n* `contextKind`: The kind of context represented by the `contextKey`\n* `version`: (Optional) The version of the expiring target to update. If included, update will fail if version doesn\'t match current version of the expiring target.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExpiringTarget",\n    "value": 1754006460000,\n    "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user"\n  }]\n}\n```\n\n#### removeExpiringTarget\n\nRemoves the scheduled removal of the context from the flag\'s individual targeting. The context will remain part of the flag\'s individual targeting until you explicitly remove it, or until you schedule another removal.\n\n##### Parameters\n\n* `variationId`: ID of a variation on the flag\n* `contextKey`: The context key for the context to remove from individual targeting\n* `contextKind`: The kind of context represented by the `contextKey`\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExpiringTarget",\n    "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user"\n  }]\n}\n```\n\n</details>\n',
    successDescription: 'Expiring target response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/expiring-user-targets/{environmentKey}',
    tags: ['Feature flags'],
    summary: 'Get expiring user targets for feature flag',
    description:
      '\n> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring context targets for feature flag](https://launchdarkly.com/docs/api/feature-flags/get-expiring-context-targets) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nGet a list of user targets on a feature flag that are scheduled for removal.\n',
    successDescription: 'Expiring user target response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(ExpiringUserTargetGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2FlagsProjectKeyFeatureFlagKeyExpiringUserTargetsEnvironmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/expiring-user-targets/{environmentKey}',
    tags: ['Feature flags'],
    summary: 'Update expiring user targets on feature flag',
    description:
      "> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Update expiring context targets on feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-expiring-targets) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nSchedule a target for removal from individual targeting on a feature flag. The flag must already serve a variation to specific targets based on their key.\n\nYou can add, update, or remove a scheduled removal date. You can only schedule a target for removal on a single variation per flag.\n\nUpdating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring user targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>\n\n#### addExpireUserTargetDate\n\nAdds a date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `userKey`: The user key for the user to remove from individual targeting\n\n#### updateExpireUserTargetDate\n\nUpdates the date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag\n* `variationId`: ID of a variation on the flag\n* `userKey`: The user key for the user to remove from individual targeting\n* `version`: (Optional) The version of the expiring user target to update. If included, update will fail if version doesn't match current version of the expiring user target.\n\n#### removeExpireUserTargetDate\n\nRemoves the scheduled removal of the user from the flag's individual targeting. The user will remain part of the flag's individual targeting until you explicitly remove them, or until you schedule another removal.\n\n##### Parameters\n\n* `variationId`: ID of a variation on the flag\n* `userKey`: The user key for the user to remove from individual targeting\n\n</details>\n",
    successDescription: 'Expiring user target response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/triggers/{environmentKey}',
    tags: ['Flag triggers'],
    summary: 'List flag triggers',
    description: 'Get a list of all flag triggers.',
    successDescription: 'Flag trigger collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(TriggerWorkflowCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKey = os
  .route({
    method: 'POST',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/triggers/{environmentKey}',
    tags: ['Flag triggers'],
    summary: 'Create flag trigger',
    description: 'Create a new flag trigger.',
    successStatus: 201,
    successDescription: 'Flag trigger response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/triggers/{environmentKey}/{id}',
    tags: ['Flag triggers'],
    summary: 'Get flag trigger by ID',
    description: 'Get a flag trigger by ID.',
    successDescription: 'Flag trigger response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      id: v.pipe(v.string(), v.description('The flag trigger ID')),
    }),
  )
  .output(TriggerWorkflowRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/triggers/{environmentKey}/{id}',
    tags: ['Flag triggers'],
    summary: 'Delete flag trigger',
    description: 'Delete a flag trigger by ID.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      id: v.pipe(v.string(), v.description('The flag trigger ID')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2FlagsProjectKeyFeatureFlagKeyTriggersEnvironmentKeyId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/flags/{projectKey}/{featureFlagKey}/triggers/{environmentKey}/{id}',
    tags: ['Flag triggers'],
    summary: 'Update flag trigger',
    description:
      'Update a flag trigger. Updating a flag trigger uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating flag triggers.\n\n<details>\n<summary>Click to expand instructions for <strong>updating flag triggers</strong></summary>\n\n#### replaceTriggerActionInstructions\n\nRemoves the existing trigger action and replaces it with the new instructions.\n\n##### Parameters\n\n- `value`: An array of the new `kind`s of actions to perform when triggering. Supported flag actions are `turnFlagOn` and `turnFlagOff`.\n\nHere\'s an example that replaces the existing action with new instructions to turn flag targeting off:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "replaceTriggerActionInstructions",\n      "value": [ {"kind": "turnFlagOff"} ]\n    }\n  ]\n}\n```\n\n#### cycleTriggerUrl\n\nGenerates a new URL for this trigger. You must update any clients using the trigger to use this new URL.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "cycleTriggerUrl" }]\n}\n```\n\n#### disableTrigger\n\nDisables the trigger. This saves the trigger configuration, but the trigger stops running. To re-enable, use `enableTrigger`.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "disableTrigger" }]\n}\n```\n\n#### enableTrigger\n\nEnables the trigger. If you previously disabled the trigger, it begins running again.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "enableTrigger" }]\n}\n```\n\n</details>\n',
    successDescription: 'Flag trigger response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FlagsProjectKeyFlagKeyRelease = os
  .route({
    method: 'GET',
    path: '/api/v2/flags/{projectKey}/{flagKey}/release',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Get release for flag',
    description: 'Get currently active release for a flag',
    deprecated: true,
    successDescription: 'Release response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      flagKey: v.pipe(v.string(), v.description('The flag key')),
    }),
  )
  .output(PipelineReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2FlagsProjectKeyFlagKeyRelease = os
  .route({
    method: 'DELETE',
    path: '/api/v2/flags/{projectKey}/{flagKey}/release',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Delete a release for flag',
    description: 'Deletes a release from a flag',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      flagKey: v.pipe(v.string(), v.description('The flag key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2FlagsProjectKeyFlagKeyRelease = os
  .route({
    method: 'PATCH',
    path: '/api/v2/flags/{projectKey}/{flagKey}/release',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Patch release for flag',
    description:
      'This endpoint is only available for releases that are part of a legacy release pipeline. Releases for new release pipelines should use the [Update phase status for release](https://launchdarkly.com/docs/api/release-pipelines-deprecated/update-phase-status) endpoint.\n\nUpdate currently active release for a flag. Updating releases requires the [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) format. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).\n\nYou can only use this endpoint to mark a release phase complete or incomplete. To indicate which phase to update, use the array index in the `path`. For example, to mark the first phase of a release as complete, use the following request body:\n\n```\n  [\n    {\n      "op": "replace",\n      "path": "/phase/0/complete",\n      "value": true\n    }\n  ]\n```\n',
    deprecated: true,
    successDescription: 'Release response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      flagKey: v.pipe(v.string(), v.description('The flag key')),
    }),
  )
  .output(PipelineReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesBigSegmentStore = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-capabilities/big-segment-store',
    tags: ['Persistent store integrations (beta)'],
    summary: 'List all big segment store integrations',
    description: 'List all big segment store integrations.',
    successDescription: 'Big segment store collection response',
  })
  .output(BigSegmentStoreIntegrationCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKey =
  os
    .route({
      method: 'POST',
      path: '/api/v2/integration-capabilities/big-segment-store/{projectKey}/{environmentKey}/{integrationKey}',
      tags: ['Persistent store integrations (beta)'],
      summary: 'Create big segment store integration',
      description:
        '\nCreate a persistent store integration.\n\nIf you are using server-side SDKs, segments synced from external tools and larger list-based segments require a persistent store within your infrastructure. LaunchDarkly keeps the persistent store up to date and consults it during flag evaluation.\n\nYou can use either Redis or DynamoDB as your persistent store. When you create a persistent store integration, the fields in the `config` object in the request vary depending on which persistent store you use.\n\nIf you are using Redis to create your persistent store integration, you will need to know:\n\n* Your Redis host\n* Your Redis port\n* Your Redis username\n* Your Redis password\n* Whether or not LaunchDarkly should connect using TLS\n\nIf you are using DynamoDB to create your persistent store integration, you will need to know:\n\n* Your DynamoDB table name. The table must have the following schema:\n  * Partition key: `namespace` (string)\n  * Sort key: `key` (string)\n* Your DynamoDB Amazon Web Services (AWS) region.\n* Your AWS role Amazon Resource Name (ARN). This is the role that LaunchDarkly will assume to manage your DynamoDB table.\n* The External ID you specified when creating your Amazon Resource Name (ARN).\n\nTo learn more, read [Segment configuration](https://launchdarkly.com/docs/home/flags/segment-config).\n',
      successStatus: 201,
      successDescription: 'Big segment store response',
    })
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
        config: FormVariableConfigSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId =
  os
    .route({
      method: 'GET',
      path: '/api/v2/integration-capabilities/big-segment-store/{projectKey}/{environmentKey}/{integrationKey}/{integrationId}',
      tags: ['Persistent store integrations (beta)'],
      summary: 'Get big segment store integration by ID',
      description: 'Get a big segment store integration by ID.',
      successDescription: 'Big segment store response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId =
  os
    .route({
      method: 'DELETE',
      path: '/api/v2/integration-capabilities/big-segment-store/{projectKey}/{environmentKey}/{integrationKey}/{integrationId}',
      tags: ['Persistent store integrations (beta)'],
      summary: 'Delete big segment store integration',
      description:
        'Delete a persistent store integration. Each integration uses either Redis or DynamoDB.',
      successStatus: 204,
      successDescription: 'Action completed successfully',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2IntegrationCapabilitiesBigSegmentStoreProjectKeyEnvironmentKeyIntegrationKeyIntegrationId =
  os
    .route({
      method: 'PATCH',
      path: '/api/v2/integration-capabilities/big-segment-store/{projectKey}/{environmentKey}/{integrationKey}/{integrationId}',
      tags: ['Persistent store integrations (beta)'],
      summary: 'Update big segment store integration',
      description:
        'Update a big segment store integration. Updating a big segment store requires a [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      successDescription: 'Big segment store response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesFeatureStore = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-capabilities/featureStore',
    tags: ['Integration delivery configurations (beta)'],
    summary: 'List all delivery configurations',
    description: 'List all delivery configurations.',
    successDescription: 'Integration delivery configuration collection response',
  })
  .output(IntegrationDeliveryConfigurationCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-capabilities/featureStore/{projectKey}/{environmentKey}',
    tags: ['Integration delivery configurations (beta)'],
    summary: 'Get delivery configurations by environment',
    description: 'Get delivery configurations by environment.',
    successDescription: 'Integration delivery configuration collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(IntegrationDeliveryConfigurationCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKey = os
  .route({
    method: 'POST',
    path: '/api/v2/integration-capabilities/featureStore/{projectKey}/{environmentKey}/{integrationKey}',
    tags: ['Integration delivery configurations (beta)'],
    summary: 'Create delivery configuration',
    description: 'Create a delivery configuration.',
    successStatus: 201,
    successDescription: 'Integration delivery configuration response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      on: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the integration configuration is active. Default value is false.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      config: FormVariableConfigSchema,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId =
  os
    .route({
      method: 'GET',
      path: '/api/v2/integration-capabilities/featureStore/{projectKey}/{environmentKey}/{integrationKey}/{id}',
      tags: ['Integration delivery configurations (beta)'],
      summary: 'Get delivery configuration by ID',
      description: 'Get delivery configuration by ID.',
      successDescription: 'Integration delivery configuration response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId =
  os
    .route({
      method: 'DELETE',
      path: '/api/v2/integration-capabilities/featureStore/{projectKey}/{environmentKey}/{integrationKey}/{id}',
      tags: ['Integration delivery configurations (beta)'],
      summary: 'Delete delivery configuration',
      description: 'Delete a delivery configuration.',
      successStatus: 204,
      successDescription: 'Action succeeded',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyId =
  os
    .route({
      method: 'PATCH',
      path: '/api/v2/integration-capabilities/featureStore/{projectKey}/{environmentKey}/{integrationKey}/{id}',
      tags: ['Integration delivery configurations (beta)'],
      summary: 'Update delivery configuration',
      description:
        'Update an integration delivery configuration. Updating an integration delivery configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
      successDescription: 'Integration delivery configuration response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    )
    .output(IntegrationDeliveryConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationCapabilitiesFeatureStoreProjectKeyEnvironmentKeyIntegrationKeyIdValidate =
  os
    .route({
      method: 'POST',
      path: '/api/v2/integration-capabilities/featureStore/{projectKey}/{environmentKey}/{integrationKey}/{id}/validate',
      tags: ['Integration delivery configurations (beta)'],
      summary: 'Validate delivery configuration',
      description:
        "Validate the saved delivery configuration, using the `validationRequest` in the integration's `manifest.json` file.",
      successDescription: 'Integration delivery configuration validation response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    )
    .output(IntegrationDeliveryConfigurationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesFlagImport = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-capabilities/flag-import',
    tags: ['Flag import configurations (beta)'],
    summary: 'List all flag import configurations',
    description: 'List all flag import configurations.',
    successDescription: 'Flag Import Configuration response',
  })
  .output(FlagImportIntegrationCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKey = os
  .route({
    method: 'POST',
    path: '/api/v2/integration-capabilities/flag-import/{projectKey}/{integrationKey}',
    tags: ['Flag import configurations (beta)'],
    summary: 'Create a flag import configuration',
    description:
      'Create a new flag import configuration. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`. The `config` object in the request body schema is described by the global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration. It varies slightly based on the `integrationKey`.',
    successDescription: 'Flag Import Configuration response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      config: FormVariableConfigSchema,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-capabilities/flag-import/{projectKey}/{integrationKey}/{integrationId}',
    tags: ['Flag import configurations (beta)'],
    summary: 'Get a single flag import configuration',
    description:
      'Get a single flag import configuration by ID. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.',
    successDescription: 'Flag import response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/integration-capabilities/flag-import/{projectKey}/{integrationKey}/{integrationId}',
    tags: ['Flag import configurations (beta)'],
    summary: 'Delete a flag import configuration',
    description:
      'Delete a flag import configuration by ID. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.',
    successStatus: 204,
    successDescription: 'Action completed successfully',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      integrationId: v.pipe(v.string(), v.description('The integration ID')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/integration-capabilities/flag-import/{projectKey}/{integrationKey}/{integrationId}',
    tags: ['Flag import configurations (beta)'],
    summary: 'Update a flag import configuration',
    description:
      'Updating a flag import configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the import configuration fields that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array.<br/><br/>You can update the `config`, `tags`, and `name` of the flag import configuration.',
    successDescription: 'Flag import response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      integrationId: v.pipe(v.string(), v.description('The integration ID')),
    }),
  )
  .output(FlagImportIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationCapabilitiesFlagImportProjectKeyIntegrationKeyIntegrationIdTrigger =
  os
    .route({
      method: 'POST',
      path: '/api/v2/integration-capabilities/flag-import/{projectKey}/{integrationKey}/{integrationId}/trigger',
      tags: ['Flag import configurations (beta)'],
      summary: 'Trigger a single flag import run',
      description:
        'Trigger a single flag import run for an existing flag import configuration. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.',
      successStatus: 201,
      successDescription: 'Import job queued successfully',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationConfigurationsKeysIntegrationKey = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-configurations/keys/{integrationKey}',
    tags: ['Integrations (beta)'],
    summary: 'Get all configurations for the integration',
    description:
      'Get all integration configurations with the specified integration key. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
    successDescription: 'List of Integration Configurations',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
          ),
        ),
      ),
    }),
  )
  .output(IntegrationConfigurationCollectionRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationConfigurationsKeysIntegrationKey = os
  .route({
    method: 'POST',
    path: '/api/v2/integration-configurations/keys/{integrationKey}',
    tags: ['Integrations (beta)'],
    summary: 'Create integration configuration',
    description:
      'Create a new integration configuration. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
    successStatus: 201,
    successDescription: 'Integration Configuration response',
  })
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
      capabilityConfig: v.optional(CapabilityConfigPostSchema),
    }),
  )
  .output(IntegrationConfigurationsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationConfigurationsIntegrationConfigurationId = os
  .route({
    method: 'GET',
    path: '/api/v2/integration-configurations/{integrationConfigurationId}',
    tags: ['Integrations (beta)'],
    summary: 'Get an integration configuration',
    description:
      'Get integration configuration with the specified ID. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
    successDescription: 'Integration Configuration response',
  })
  .input(
    v.object({
      integrationConfigurationId: v.pipe(v.string(), v.description('Integration configuration ID')),
    }),
  )
  .output(IntegrationConfigurationsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2IntegrationConfigurationsIntegrationConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/integration-configurations/{integrationConfigurationId}',
    tags: ['Integrations (beta)'],
    summary: 'Delete integration configuration',
    description:
      'Delete an integration configuration by ID. This endpoint does not include persistent store integrations or flag import configurations. To manage those, use the [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configuration](https://launchdarkly.com/docs/api/flag-import-configurations-beta) endpoints.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      integrationConfigurationId: v.pipe(
        v.string(),
        v.description('The ID of the integration configuration to be deleted'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2IntegrationConfigurationsIntegrationConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/integration-configurations/{integrationConfigurationId}',
    tags: ['Integrations (beta)'],
    summary: 'Update integration configuration',
    description:
      'Update an integration configuration. Updating an integration configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Integration configuration response',
  })
  .input(
    v.object({
      integrationConfigurationId: v.pipe(
        v.string(),
        v.description('The ID of the integration configuration'),
      ),
    }),
  )
  .output(IntegrationConfigurationsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationsIntegrationKey = os
  .route({
    method: 'GET',
    path: '/api/v2/integrations/{integrationKey}',
    tags: ['Integration audit log subscriptions'],
    summary: 'Get audit log subscriptions by integration',
    description: 'Get all audit log subscriptions associated with a given integration.',
    successDescription: 'Integrations collection response',
  })
  .input(v.object({ integrationKey: v.pipe(v.string(), v.description('The integration key')) }))
  .output(IntegrationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2IntegrationsIntegrationKey = os
  .route({
    method: 'POST',
    path: '/api/v2/integrations/{integrationKey}',
    tags: ['Integration audit log subscriptions'],
    summary: 'Create audit log subscription',
    description:
      'Create an audit log subscription.<br /><br />For each subscription, you must specify the set of resources you wish to subscribe to audit log notifications for. You can describe these resources using a custom role policy. To learn more, read [Custom role concepts](https://launchdarkly.com/docs/home/account/role-concepts).',
    successStatus: 201,
    successDescription: 'Integration response',
  })
  .input(
    v.object({
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      name: v.pipe(
        v.string(),
        v.description('A human-friendly name for your audit log subscription.'),
        v.metadata({ examples: ['Example audit log subscription.'] }),
      ),
      statements: v.optional(StatementPostListSchema),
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
          v.description('Datadog API key. Only necessary for legacy Datadog webhook integrations.'),
        ),
      ),
    }),
  )
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IntegrationsIntegrationKeyId = os
  .route({
    method: 'GET',
    path: '/api/v2/integrations/{integrationKey}/{id}',
    tags: ['Integration audit log subscriptions'],
    summary: 'Get audit log subscription by ID',
    description: 'Get an audit log subscription by ID.',
    successDescription: 'Integration response',
  })
  .input(
    v.object({
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      id: v.pipe(v.string(), v.description('The subscription ID')),
    }),
  )
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2IntegrationsIntegrationKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/integrations/{integrationKey}/{id}',
    tags: ['Integration audit log subscriptions'],
    summary: 'Delete audit log subscription',
    description: 'Delete an audit log subscription.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      id: v.pipe(v.string(), v.description('The subscription ID')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2IntegrationsIntegrationKeyId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/integrations/{integrationKey}/{id}',
    tags: ['Integration audit log subscriptions'],
    summary: 'Update audit log subscription',
    description:
      'Update an audit log subscription configuration. Updating an audit log subscription uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Integration response',
  })
  .input(
    v.object({
      integrationKey: v.pipe(v.string(), v.description('The integration key')),
      id: v.pipe(v.string(), v.description('The ID of the audit log subscription')),
    }),
  )
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Members = os
  .route({
    method: 'GET',
    path: '/api/v2/members',
    tags: ['Account members'],
    summary: 'List account members',
    description:
      'Return a list of account members.\n\nBy default, this returns the first 20 members. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the returned `_links` field. These links are not present if the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page.\n\n### Filtering members\n\nLaunchDarkly supports the following fields for filters:\n\n- `query` is a string that matches against the members\' emails and names. It is not case sensitive.\n- `role` is a `|` separated list of roles and custom roles. It filters the list to members who have any of the roles in the list. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `id` is a `|` separated list of member IDs. It filters the list to members who match any of the IDs in the list.\n- `email` is a `|` separated list of member emails. It filters the list to members who match any of the emails in the list.\n- `team` is a string that matches against the key of the teams the members belong to. It is not case sensitive.\n- `noteam` is a boolean that filters the list of members who are not on a team if true and members on a team if false.\n- `lastSeen` is a JSON object in one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `accessCheck` is a string that represents a specific action on a specific resource and is in the format `<ActionSpecifier>:<ResourceSpecifier>`. It filters the list to members who have the ability to perform that action on that resource. Note: `accessCheck` is only supported in API version `20220603` and earlier. To learn more, read [Versioning](https://launchdarkly.com/docs/api#versioning).\n  - For example, the filter `accessCheck:createApprovalRequest:proj/default:env/test:flag/alternate-page` matches members with the ability to create an approval request for the `alternate-page` flag in the `test` environment of the `default` project.\n  - Wildcard and tag filters are not supported when filtering for access.\n\nFor example, the filter `query:abc,role:admin|customrole` matches members with the string `abc` in their email or name, ignoring case, who also are either an `Owner` or `Admin` or have the custom role `customrole`.\n\n### Sorting members\n\nLaunchDarkly supports two fields for sorting: `displayName` and `lastSeen`:\n\n- `displayName` sorts by first + last name, using the member\'s email if no name is set.\n- `lastSeen` sorts by the `_lastSeen` property. LaunchDarkly considers members that have never been seen or have no data the oldest.\n\n### Expanding the members response\nLaunchDarkly supports two fields for expanding the "List members" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `customRoles` includes a list of the roles that you have assigned to the member.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the member.\n\nFor example, `expand=roleAttributes` includes `roleAttributes` field in the response.\n',
    successDescription: 'Members collection response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of members to return in the response. Defaults to 20.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          ),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of properties that can reveal additional information in the response.',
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
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Members = os
  .route({
    method: 'POST',
    path: '/api/v2/members',
    tags: ['Account members'],
    summary: 'Invite new members',
    description:
      'Invite one or more new members to join an account. Each member is sent an invitation. Members with Admin or Owner roles may create new members, as well as anyone with a `createMember` permission for "member/\\*". If a member cannot be invited, the entire request is rejected and no members are invited from that request.\n\nEach member _must_ have an `email` field and either a `role` or a `customRoles` field. If any of the fields are not populated correctly, the request is rejected with the reason specified in the "message" field of the response.\n\nValid base role names that you can provide for the `role` field include `reader`, `writer`, `admin`, `owner/admin`, and `no_access`. To learn more about base roles, read [Organization roles](https://launchdarkly.com/docs/home/account/roles/organization-roles).\n\nIf you are using the `customRoles` field instead, you can provide the key for any role that you have created, or for any preset [organization role](https://launchdarkly.com/docs/home/account/roles/organization-roles) or [project role](https://launchdarkly.com/docs/home/account/roles/project-roles) provided by LaunchDarkly. Some preset roles additionally require that you specify `roleAttributes`. To learn more, read [Using role scope](https://launchdarkly.com/docs/home/account/roles/role-scope).\n\nRequests to create account members will not work if SCIM is enabled for the account.\n\nYou can assign new members to teams with the `teamKeys` field. Teams are available only on Enterprise plans. If your plan does not include teams, a request that includes a non-empty `teamKeys` field returns an HTTP response code of 403 (Forbidden). Omit `teamKeys` to invite members without assigning them to a team.\n\n_No more than 50 members may be created per request._\n\nA request may also fail because of conflicts with existing members. These conflicts are reported using the additional `code` and `invalid_emails` response fields with the following possible values for `code`:\n\n- **email_already_exists_in_account**: A member with this email address already exists in this account.\n- **email_taken_in_different_account**: A member with this email address exists in another account.\n- **duplicate_email**s: This request contains two or more members with the same email address.\n\nA request that fails for one of the above reasons returns an HTTP response code of 400 (Bad Request).\n',
    successStatus: 201,
    successDescription: 'Member collection response',
  })
  .input(NewMemberFormListPostSchema)
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2Members = os
  .route({
    method: 'PATCH',
    path: '/api/v2/members',
    tags: ['Account members'],
    summary: 'Modify account members',
    description:
      '> ### Full use of this API resource is an Enterprise feature\n>\n> The ability to perform a partial update to multiple members is available to customers on an Enterprise plan. If you are on another plan, you can update members individually. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).\n\nPerform a partial update to multiple members. Updating members uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating members.\n\n<details>\n<summary>Click to expand instructions for <strong>updating members</strong></summary>\n\n#### replaceMembersRoles\n\nReplaces the roles of the specified members. This also removes all custom roles assigned to the specified members.\n\n##### Parameters\n\n- `value`: The new role. Must be a valid [base role](https://launchdarkly.com/docs/home/getting-started/vocabulary#base-role). To learn more, read [Roles](https://launchdarkly.com/docs/home/account/roles).\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembersRoles",\n    "value": "reader",\n    "memberIDs": [\n      "1234a56b7c89d012345e678f",\n      "507f1f77bcf86cd799439011"\n    ]\n  }]\n}\n```\n\n#### replaceAllMembersRoles\n\nReplaces the roles of all members. This also removes all custom roles assigned to the specified members.\n\nMembers that match any of the filters are **excluded** from the update.\n\n##### Parameters\n\n- `value`: The new role. Must be a valid [base role](https://launchdarkly.com/docs/home/getting-started/vocabulary#base-role). To learn more, read [Roles](https://launchdarkly.com/docs/home/account/roles).\n- `filterLastSeen`: (Optional) A JSON object with one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `filterQuery`: (Optional) A string that matches against the members\' emails and names. It is not case sensitive.\n- `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive.\n- `ignoredMemberIDs`: (Optional) A list of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceAllMembersRoles",\n    "value": "reader",\n    "filterLastSeen": { "never": true }\n  }]\n}\n```\n\n#### replaceMembersCustomRoles\n\nReplaces the custom roles of the specified members.\n\n##### Parameters\n\n- `values`: List of new custom roles. Must be a valid custom role key or ID.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembersCustomRoles",\n    "values": [ "example-custom-role" ],\n    "memberIDs": [\n      "1234a56b7c89d012345e678f",\n      "507f1f77bcf86cd799439011"\n    ]\n  }]\n}\n```\n\n#### replaceAllMembersCustomRoles\n\nReplaces the custom roles of all members. Members that match any of the filters are **excluded** from the update.\n\n##### Parameters\n\n- `values`: List of new roles. Must be a valid custom role key or ID.\n- `filterLastSeen`: (Optional) A JSON object with one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `filterQuery`: (Optional) A string that matches against the members\' emails and names. It is not case sensitive.\n- `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive.\n- `ignoredMemberIDs`: (Optional) A list of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceAllMembersCustomRoles",\n    "values": [ "example-custom-role" ],\n    "filterLastSeen": { "never": true }\n  }]\n}\n```\n\n#### replaceMembersRoleAttributes\n\nReplaces the role attributes of the specified members.\n\n##### Parameters\n\n- `value`: Map of role attribute keys to lists of values.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembersRoleAttributes",\n    "value": {\n      "myRoleProjectKey": ["mobile", "web"],\n      "myRoleEnvironmentKey": ["production"]\n    },\n    "memberIDs": [\n      "1234a56b7c89d012345e678f",\n      "507f1f77bcf86cd799439011"\n    ]\n  }]\n}\n```\n\n</details>\n',
    successDescription: 'Members response',
  })
  .input(MembersPatchInputSchema)
  .output(BulkEditMembersRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MembersId = os
  .route({
    method: 'GET',
    path: '/api/v2/members/{id}',
    tags: ['Account members'],
    summary: 'Get account member',
    description:
      'Get a single account member by member ID.\n\n`me` is a reserved value for the `id` parameter that returns the caller\'s member information.\n\n### Expanding the member response\nLaunchDarkly supports the following fields for expanding the "Get member" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `customRoles` includes details on each custom role assigned to the member, including the role key, name, and ID.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the member.\n\nFor example, `expand=customRoles,roleAttributes` includes both the `customRolesInfo` and `roleAttributes` fields in the response.\n',
    successDescription: 'Member response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2MembersId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/members/{id}',
    tags: ['Account members'],
    summary: 'Delete account member',
    description:
      'Delete a single account member by ID. Requests to delete account members will not work if SCIM is enabled for the account.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The member ID')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2MembersId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/members/{id}',
    tags: ['Account members'],
    summary: 'Modify an account member',
    description:
      '\nUpdate a single account member. Updating a member uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).\n\nTo update fields in the account member object that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array. For example, to add a new custom role to a member, use the following request body:\n\n```\n  [\n    {\n      "op": "add",\n      "path": "/customRoles/0",\n      "value": "some-role-id"\n    }\n  ]\n```\n\nYou can update only an account member\'s role or custom role using a JSON patch. Members can update their own names and email addresses though the LaunchDarkly UI.\n\nWhen SAML SSO or SCIM is enabled for the account, account members are managed in the Identity Provider (IdP). Requests to update account members will succeed, but the IdP will override the update shortly afterwards.\n',
    successDescription: 'Member response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The member ID')) }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2MembersIdTeams = os
  .route({
    method: 'POST',
    path: '/api/v2/members/{id}/teams',
    tags: ['Account members'],
    summary: 'Add a member to teams',
    description: 'Add one member to one or more teams.',
    successStatus: 201,
    successDescription: 'Member response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MetricsProjectKey = os
  .route({
    method: 'GET',
    path: '/api/v2/metrics/{projectKey}',
    tags: ['Metrics'],
    summary: 'List metrics',
    description:
      'Get a list of all metrics for the specified project.\n\n### Filtering metrics\n\nThe `filter` parameter supports the following operators: `contains`, `equals`, `anyOf`.\n\n#### Supported fields and operators\n\nYou can only filter certain fields in metrics when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.\n\nWhen you search for metrics, the `filter` parameter supports the following fields and operators:\n\n|<div style="width:120px">Field</div> |Description |Supported operators |\n|---|---|---|\n| `dataSourceKeys` | The data source that provides events for this metric (for example, "launchdarkly-hosted"). | `anyOf`, `notEquals` |\n| `eventKeys` | The metric event key. | `anyOf` |\n| `eventKind` | The metric event kind. One of `custom`, `pageview`, `click`. | `equals` |\n| `hasConnections` | Whether the metric has connections to experiments or guarded rollouts. One of `true`, `false`. | `equals` |\n| `isNumeric` | Whether the metric is numeric. One of `true`, `false`. | `equals` |\n| `maintainerIds` | A comma-separated list of metric maintainer IDs. | `anyOf` |\n| `maintainerTeamKey` | The metric maintainer team key. | `equals` |\n| `metricUsedIn` | Filter by where the metric is used. One of `experiments`, `guarded_rollouts`, `any`, `none`. | `equals` |\n| `query` | A "fuzzy" search across metric key and name. Supply a string or list of strings to the operator. | `equals` |\n| `tags` | The metric tags. | `contains` |\n| `unitAggregationType` | The metric\'s unit aggregation type. One of `sum`, `average`. | `equals` |\n| `versionIds` | The metric version number. | `anyOf` |\n| `view` | The view used to restrict access to the metric. | `equals` |\n\nFor example, the filter `?filter=tags contains ["tag1", "tag2", "tag3"]` matches metrics that have all three tags.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `[` in `?filter=tags contains ["tag1", "tag2", "tag3"]` must be encoded to `%5B`.\n\n### Expanding the metric list response\n\nLaunchDarkly supports expanding the "List metrics" response. By default, the expandable field is **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add the following supported field:\n\n- `experimentCount` includes the number of experiments from the specific project that use the metric\n\nFor example, `expand=experimentCount` includes the `experimentCount` field for each metric in the response.\n',
    successDescription: 'Metrics collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2MetricsProjectKey = os
  .route({
    method: 'POST',
    path: '/api/v2/metrics/{projectKey}',
    tags: ['Metrics'],
    summary: 'Create metric',
    description:
      'Create a new metric in the specified project. The expected `POST` body differs depending on the specified `kind` property.',
    successStatus: 201,
    successDescription: 'Metric response',
  })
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
      filters: v.optional(EventFilterSchema),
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
      denominator: v.optional(DenominatorPostSchema),
    }),
  )
  .output(MetricRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MetricsProjectKeyMetricKey = os
  .route({
    method: 'GET',
    path: '/api/v2/metrics/{projectKey}/{metricKey}',
    tags: ['Metrics'],
    summary: 'Get metric',
    description:
      'Get information for a single metric from the specific project.\n\n### Expanding the metric response\nLaunchDarkly supports four fields for expanding the "Get metric" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `experiments` includes all experiments from the specific project that use the metric\n- `experimentCount` includes the number of experiments from the specific project that use the metric\n- `metricGroups` includes all metric groups from the specific project that use the metric\n- `metricGroupCount` includes the number of metric groups from the specific project that use the metric\n\nFor example, `expand=experiments` includes the `experiments` field in the response.\n',
    successDescription: 'Metric response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2MetricsProjectKeyMetricKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/metrics/{projectKey}/{metricKey}',
    tags: ['Metrics'],
    summary: 'Delete metric',
    description: 'Delete a metric by key.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      metricKey: v.pipe(v.string(), v.description('The metric key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2MetricsProjectKeyMetricKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/metrics/{projectKey}/{metricKey}',
    tags: ['Metrics'],
    summary: 'Update metric',
    description:
      'Patch a metric by key. Updating a metric uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Metric response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      metricKey: v.pipe(v.string(), v.description('The metric key')),
    }),
  )
  .output(MetricRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthClients = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/clients',
    tags: ['OAuth2 Clients'],
    summary: 'Get clients',
    description: 'Get all OAuth 2.0 clients registered by your account.',
    successDescription: 'OAuth 2.0 client collection response',
  })
  .output(ClientCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OauthClients = os
  .route({
    method: 'POST',
    path: '/api/v2/oauth/clients',
    tags: ['OAuth2 Clients'],
    summary: 'Create a LaunchDarkly OAuth 2.0 client',
    description:
      'Create (register) a LaunchDarkly OAuth2 client. OAuth2 clients allow you to build custom integrations using LaunchDarkly as your identity provider.',
    successStatus: 201,
    successDescription: 'OAuth 2.0 client response',
  })
  .input(OauthClientPostSchema)
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthClientsClientId = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/clients/{clientId}',
    tags: ['OAuth2 Clients'],
    summary: 'Get client by ID',
    description: 'Get a registered OAuth 2.0 client by unique client ID.',
    successDescription: 'OAuth 2.0 client response',
  })
  .input(v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) }))
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OauthClientsClientId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/oauth/clients/{clientId}',
    tags: ['OAuth2 Clients'],
    summary: 'Delete OAuth 2.0 client',
    description: 'Delete an existing OAuth 2.0 client by unique client ID.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2OauthClientsClientId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/oauth/clients/{clientId}',
    tags: ['OAuth2 Clients'],
    summary: 'Patch client by ID',
    description:
      'Patch an existing OAuth 2.0 client by client ID. Updating an OAuth2 client uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates). Only `name`, `description`, and `redirectUri` may be patched.',
    successDescription: 'OAuth 2.0 client response',
  })
  .input(v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) }))
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OpenapiJson = os
  .route({
    method: 'GET',
    path: '/api/v2/openapi.json',
    tags: ['Other'],
    summary: 'Gets the OpenAPI spec in json',
    description:
      "Get the latest version of the OpenAPI specification for the LaunchDarkly API in JSON format. In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.",
    successDescription: 'OpenAPI Spec',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Projects = os
  .route({
    method: 'GET',
    path: '/api/v2/projects',
    tags: ['Projects'],
    summary: 'List projects',
    description:
      'Return a list of projects.\n\nBy default, this returns the first 20 projects. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.\n\n### Filtering projects\n\nLaunchDarkly supports three fields for filters:\n- `query` is a string that matches against the projects\' names and keys. It is not case sensitive.\n- `tags` is a `+`-separated list of project tags. It filters the list of projects that have all of the tags in the list.\n- `keys` is a `|` separated list of project keys. It filters the list to projects that have any of the keys in the list.\n\nFor example, the filter `filter=query:abc,tags:tag-1+tag-2` matches projects with the string `abc` in their name or key and also are tagged with `tag-1` and `tag-2`. The filter is not case-sensitive.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `+` in `filter=tags:tag-1+tag-2` must be encoded to `%2B`.\n\n### Sorting projects\n\nLaunchDarkly supports two fields for sorting:\n- `name` sorts by project name.\n- `createdOn` sorts by the creation date of the project.\n\nFor example, `sort=name` sorts the response by project name in ascending order.\n\n### Expanding the projects response\n\nLaunchDarkly supports one field for expanding the "List projects" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with the `environments` field.\n\n* `environments` includes a paginated list of the project environments.\n\nFor example, `expand=environments` includes the `environments` field for each project in the response.\n',
    successDescription: 'Project collection response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of projects to return in the response. Defaults to 20.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of filters. Each filter is constructed as `field:value`.',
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
  .output(ProjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Projects = os
  .route({
    method: 'POST',
    path: '/api/v2/projects',
    tags: ['Projects'],
    summary: 'Create project',
    description:
      'Create a new project with the given key and name. Project keys must be unique within an account.',
    successStatus: 201,
    successDescription: 'Project response',
  })
  .input(ProjectPostSchema)
  .output(ProjectRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}',
    tags: ['Projects'],
    summary: 'Get project',
    description:
      'Get a single project by key.\n\n### Expanding the project response\n\nLaunchDarkly supports one field for expanding the "Get project" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n* `environments` includes a paginated list of the project environments.\n\nFor example, `expand=environments` includes the `environments` field for the project in the response.\n',
    successDescription: 'Project response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}',
    tags: ['Projects'],
    summary: 'Delete project',
    description:
      'Delete a project by key. Use this endpoint with caution. Deleting a project will delete all associated environments and feature flags. You cannot delete the last project in an account.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}',
    tags: ['Projects'],
    summary: 'Update project',
    description:
      'Update a project. Updating a project uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the project fields that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array. For example, `"path": "/tags/0"` adds a tag.<br/><br/>Note that `tags` are always deduplicated and returned in alphabetical order, regardless of the array index used in the patch path.',
    successDescription: 'Project response',
  })
  .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
  .output(ProjectRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyContextKinds = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/context-kinds',
    tags: ['Contexts'],
    summary: 'Get context kinds',
    description: 'Get all context kinds for a given project.',
    successDescription: 'Context kinds collection response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyContextKindsKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/context-kinds/{key}',
    tags: ['Contexts'],
    summary: 'Create or update context kind',
    description:
      'Create or update a context kind by key. Only the included fields will be updated.',
    successDescription: 'Context kind upsert response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironments = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments',
    tags: ['Environments'],
    summary: 'List environments',
    description:
      "Return a list of environments for the specified project.\n\nBy default, this returns the first 20 environments. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.\n\n### Filtering environments\n\nLaunchDarkly supports the following fields for filters:\n- `query` is a string that matches against the environments' names and keys. It is not case sensitive.\n- `tags` is a `+`-separated list of environment tags. It filters the list of environments that have all of the tags in the list.\n- `critical` is a boolean filter. `critical:true` returns only environments marked as critical, and `critical:false` returns only non-critical environments.\n\nFor example, the filter `filter=query:abc,tags:tag-1+tag-2` matches environments with the string `abc` in their name or key and also are tagged with `tag-1` and `tag-2`. The filter is not case-sensitive.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `+` in `filter=tags:tag-1+tag-2` must be encoded to `%2B`.\n\n### Sorting environments\n\nLaunchDarkly supports the following fields for sorting:\n\n- `createdOn` sorts by the creation date of the environment.\n- `critical` sorts by whether the environments are marked as critical.\n- `name` sorts by environment name.\n\nFor example, `sort=name` sorts the response by environment name in ascending order.\n",
    successDescription: 'Environments collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironments = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments',
    tags: ['Environments'],
    summary: 'Create environment',
    description:
      '> ### Approval settings\n>\n> You cannot configure approval settings when you create a new environment. Use [Update environment](https://launchdarkly.com/docs/api/environments/patch-environment) to update approval settings.\n>\n> The `approvalSettings` and `resourceApprovalSettings` keys are only returned when the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.\n\nCreate a new environment in a specified project with a given name, key, swatch color, and default TTL.\n',
    successStatus: 201,
    successDescription: 'Environment response',
  })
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
      source: v.optional(SourceEnvSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}',
    tags: ['Environments'],
    summary: 'Get environment',
    description:
      '> ### Approval settings\n>\n> The `approvalSettings` and `resourceApprovalSettings` keys are only returned when the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.\n\nGet an environment given a project and key.\n',
    successDescription: 'Environment response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}',
    tags: ['Environments'],
    summary: 'Delete environment',
    description: 'Delete a environment by key.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}',
    tags: ['Environments'],
    summary: 'Update environment',
    description:
      '\nUpdate an environment. Updating an environment uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).\n\nTo update fields in the environment object that are arrays, set the `path` to the name of the field and then append `/<array index>`. Using `/0` appends to the beginning of the array.\n\n### Approval settings\n\nThis request only returns the `approvalSettings` and `resourceApprovalSettings` if the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.\n\nOnly the `canReviewOwnRequest`, `canApplyDeclinedChanges`, `minNumApprovals`, `required` and `requiredApprovalTagsfields` are editable.\n\nIf you try to patch the environment by setting both `required` and `requiredApprovalTags`, the request fails and an error appears. You can specify either required approvals for all flags in an environment or those with specific tags, but not both.\n',
    successDescription: 'Environment response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyApiKey = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/apiKey',
    tags: ['Environments'],
    summary: 'Reset environment SDK key',
    description: "Reset an environment's SDK key with an optional expiry time for the old key.",
    successDescription: 'Environment response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      expiry: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributes = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/context-attributes',
    tags: ['Contexts'],
    summary: 'Get context attribute names',
    description: 'Get context attribute names.',
    successDescription: 'Context attribute names collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextAttributesAttributeName = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/context-attributes/{attributeName}',
    tags: ['Contexts'],
    summary: 'Get context attribute values',
    description: 'Get context attribute values.',
    successDescription: 'Context attribute values collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsSearch = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/contexts/search',
    tags: ['Contexts'],
    summary: 'Search for contexts',
    description:
      '\nSearch for contexts.\n\nYou can use either the query parameters or the request body parameters. If both are provided, there is an error.\n\nResults are sorted by context kind and key. Each context appears once, with its most recently reported attributes. Results include contexts that LaunchDarkly has received within the last 30 days.\n\nTo learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/api/contexts#filtering-contexts). To learn more about contexts, read [Contexts](https://launchdarkly.com/docs/home/flags/contexts).\n',
    successDescription: 'Contexts collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
          ),
        ),
      ),
    }),
  )
  .output(ContextsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsContextKindContextKeyFlagsFeatureFlagKey =
  os
    .route({
      method: 'PUT',
      path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/contexts/{contextKind}/{contextKey}/flags/{featureFlagKey}',
      tags: ['Context settings'],
      summary: 'Update flag settings for context',
      description:
        '\nEnable or disable a feature flag for a context based on its context kind and key.\n\nIn the request body, the `setting` should be the variation value to set for the context. It must match the flag\'s variation type. For example, for a boolean flag you can use `"setting": true` or `"setting": false` in the request body. For a string flag, you can use `"setting": "existing_variation_value_to_use"`.\n\nOmitting the `setting` attribute from the request body, or including a `setting` of `null`, erases the current setting for a context.\n\nIf you previously patched the flag, and the patch included the context\'s data, LaunchDarkly continues to use that data. If LaunchDarkly has never encountered the combination of the context\'s key and kind before, it calculates the flag values based on the context kind and key.\n',
      successStatus: 204,
      successDescription: 'Action succeeded',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/contexts/{kind}/{key}',
    tags: ['Contexts'],
    summary: 'Get contexts',
    description:
      'Get contexts based on kind and key. Returns one item for each application from which LaunchDarkly has received the context, with the `applicationId` field populated.',
    successDescription: 'Contexts collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      kind: v.pipe(v.string(), v.description('The context kind')),
      key: v.pipe(v.string(), v.description('The context key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
          ),
        ),
      ),
    }),
  )
  .output(ContextsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyContextsKindKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/contexts/{kind}/{key}',
    tags: ['Contexts (beta)'],
    summary: 'Delete context',
    description:
      "Delete a context by kind and key. Deletion is asynchronous: a `202` means the delete was accepted, and the context's data is removed from every table shortly after.",
    successStatus: 202,
    successDescription: 'Delete accepted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/experiments',
    tags: ['Experiments'],
    summary: 'Get experiments',
    description:
      'Get details about all experiments in an environment.\n\n### Filtering experiments\n\nLaunchDarkly supports the `filter` query param for filtering, with the following fields:\n\n- `flagKey` filters for only experiments that use the flag with the given key.\n- `metricKey` filters for only experiments that use the metric with the given key.\n- `status` filters for only experiments with an iteration with the given status. An iteration can have the status `not_started`, `running` or `stopped`.\n\nFor example, `filter=flagKey:my-flag,status:running,metricKey:page-load-ms` filters for experiments for the given flag key and the given metric key which have a currently running iteration.\n\n### Expanding the experiments response\n\nLaunchDarkly supports five fields for expanding the "Get experiments" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `previousIterations` includes all iterations prior to the current iteration. By default only the current iteration is included in the response.\n- `draftIteration` includes the iteration which has not been started yet, if any.\n- `secondaryMetrics` includes secondary metrics. By default only the primary metric is included in the response.\n- `treatments` includes all treatment and parameter details. By default treatment data is not included in the response.\n- `analysisConfig` includes the analysis configuration for the experiment, such as the Bayesian threshold or significance threshold.\n\nFor example, `expand=draftIteration,treatments` includes the `draftIteration` and `treatments` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response.\n',
    successDescription: 'Experiment collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperiments = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/experiments',
    tags: ['Experiments'],
    summary: 'Create experiment',
    description:
      "Create an experiment.\n\nTo run this experiment, you'll need to [create an iteration](https://launchdarkly.com/docs/api/experiments/create-iteration) and then [update the experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) with the `startIteration` instruction.\n\n### Experiment types\n\nUse the `type` field to specify the experiment type: `experiment` (default), `mab` (multi-armed bandit), or `holdout`.\n\nFor multi-armed bandit experiments, set `reallocationFrequencyMillis` on the iteration to control how often traffic is reallocated across variations.\n\n### Results analysis\n\nUse the `methodology` field to specify the results analysis approach: `frequentist` (default) or `bayesian`. Multi-armed bandit experiments support only `bayesian`, which is their default.\n\nUse the `dataSource` field to specify the source of metric data: `launchdarkly` (default), `snowflake`, or `databricks`.\n\nUse the `analysisConfig` field to customize analysis settings such as the Bayesian threshold, significance threshold, or multiple comparison correction method.\n\nTo learn more, read [Creating experiments](https://launchdarkly.com/docs/home/experimentation/create).\n",
    successStatus: 201,
    successDescription: 'Experiment response',
  })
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
      iteration: IterationInputSchema,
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
      analysisConfig: v.optional(AnalysisConfigInputSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/experiments/{experimentKey}',
    tags: ['Experiments'],
    summary: 'Get experiment',
    description:
      'Get details about an experiment.\n\n### Expanding the experiment response\n\nLaunchDarkly supports five fields for expanding the "Get experiment" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `previousIterations` includes all iterations prior to the current iteration. By default only the current iteration is included in the response.\n- `draftIteration` includes the iteration which has not been started yet, if any.\n- `secondaryMetrics` includes secondary metrics. By default only the primary metric is included in the response.\n- `treatments` includes all treatment and parameter details. By default treatment data is not included in the response.\n- `analysisConfig` includes the analysis configuration for the experiment, such as the Bayesian threshold or significance threshold.\n\nFor example, `expand=draftIteration,treatments` includes the `draftIteration` and `treatments` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response.\n',
    successDescription: 'Experiment response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/experiments/{experimentKey}',
    tags: ['Experiments'],
    summary: 'Patch experiment',
    description:
      'Update an experiment. Updating an experiment uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating experiments.\n\n#### updateName\n\n> **Deprecated**: `updateName` will be removed in a future version. Use `updateExperimentFields` instead.\n\nUpdates the experiment name.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Example updated experiment name"\n  }]\n}\n```\n\n#### updateDescription\n\n> **Deprecated**: `updateDescription` will be removed in a future version. Use `updateExperimentFields` instead.\n\nUpdates the experiment description.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Example updated description"\n  }]\n}\n```\n\n#### updateExperimentFields\n\nUpdates one or more fields on an experiment or its current iteration. Each field update specifies an operation (`add`, `update`, or `remove`) and an optional value.\n\nWhich fields are mutable depends on the current iteration status. To discover which fields and operations are allowed, expand `mutableFieldsByStatus` on the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response.\n\n##### Parameters\n\n- `value`: An object mapping field names to field updates. Each field update has the following properties:\n  - `operation`: The operation to perform. One of `add`, `update`, or `remove`.\n  - `value`: The new value for the field. Required for `add` and `update` operations.\n\nTo find which fields are supported and which operations are allowed for each iteration status, expand `mutableFieldsByStatus` on the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExperimentFields",\n    "value": {\n      "name": {\n        "operation": "update",\n        "value": "Updated experiment name"\n      },\n      "tags": {\n        "operation": "add",\n        "value": ["tag1", "tag2"]\n      }\n    }\n  }]\n}\n```\n\n##### Custom assignment source fields\n\nIf your experiment reads its assignment data from your data warehouse, two additional fields control the assignment source it uses.\n\nUse `assignmentDataSource` to attach an assignment source to an iteration, change which source it points at, or detach it. Its value is an object with the following properties:\n\n- `key`: (Required) The key of the assignment data source.\n- `experimentId`: The experiment identifier in the assignment data source. You can omit this while the experiment is a draft, but you must set it before you start the experiment.\n- `startTime`: (Optional) The start of the assignment data window, in Unix milliseconds.\n- `endTime`: (Optional) The end of the assignment data window, in Unix milliseconds. This must be later than `startTime`.\n\nTo detach the assignment source, send `null` as the value. You can only change this field while the iteration is still a draft.\n\nUse `assignmentDataSourceWindow` to change only the dates on an assignment source that is already attached. Its value is an object with the same `startTime` and `endTime` properties. The iteration must already have an assignment source. This is how you adjust the dates after an iteration has run, because the source itself is fixed at that point.\n\nMulti-armed bandits use flags for assignment, so they support neither field.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExperimentFields",\n    "value": {\n      "assignmentDataSource": {\n        "operation": "update",\n        "value": {\n          "key": "my-assignment-data-source",\n          "experimentId": "experiment-123",\n          "startTime": 1690000000000,\n          "endTime": 1690600000000\n        }\n      }\n    }\n  }]\n}\n```\n\n#### saveAndStartNewIteration\n\nStops the current running iteration, creates a new iteration from it, optionally applies field updates, and starts the new iteration. This is a convenience instruction that combines stopping, updating, and starting in a single operation.\n\n##### Parameters\n\n- `changeJustification`: (Optional) The reason for stopping and starting a new iteration.\n- `value`: (Optional) An object mapping field names to field updates, using the same format as `updateExperimentFields`. These updates are applied to the new iteration before it is started.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "saveAndStartNewIteration",\n    "changeJustification": "Adjusting hypothesis based on early results",\n    "value": {\n      "hypothesis": {\n        "operation": "update",\n        "value": "Updated hypothesis text"\n      }\n    }\n  }]\n}\n```\n\n#### startIteration\n\nStarts a new iteration for this experiment. You must [create a new iteration](https://launchdarkly.com/docs/api/experiments/create-iteration) before calling this instruction.\n\nAn iteration may not be started until it meets the following criteria:\n\n* Its associated flag is toggled on and is not archived\n* Its `randomizationUnit` is set\n* At least one of its `treatments` has a non-zero `allocationPercent`\n\n##### Parameters\n\n- `changeJustification`: The reason for starting a new iteration. Required when you call `startIteration` on an already running experiment, otherwise optional.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "startIteration",\n    "changeJustification": "It\'s time to start a new iteration"\n  }]\n}\n```\n\n#### stopIteration\n\nStops the current iteration for this experiment.\n\n##### Parameters\n\n- `winningTreatmentId`: The ID of the winning treatment. Treatment IDs are returned as part of the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response. They are the `_id` of each element in the `treatments` array.\n- `winningReason`: The reason for the winner\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "stopIteration",\n    "winningTreatmentId": "3a548ec2-72ac-4e59-8518-5c24f5609ccf",\n    "winningReason": "Example reason to stop the iteration"\n  }]\n}\n```\n\n#### archiveExperiment\n\nArchives this experiment. Archived experiments are hidden by default in the LaunchDarkly user interface. You cannot start new iterations for archived experiments.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "archiveExperiment" }]\n}\n```\n\n#### restoreExperiment\n\nRestores an archived experiment. After restoring an experiment, you can start new iterations for it again.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "restoreExperiment" }]\n}\n```\n',
    successDescription: 'Experiment response',
  })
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
      instructions: InstructionsSchema,
    }),
  )
  .output(ExperimentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyExperimentsExperimentKeyIterations =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/experiments/{experimentKey}/iterations',
      tags: ['Experiments'],
      summary: 'Create iteration',
      description:
        '> **Deprecated**: This endpoint will be removed in a future version. Use the `updateExperimentFields` and `saveAndStartNewIteration` instructions on [Update experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) instead.\n\nCreate an experiment iteration.\n\nExperiment iterations let you record experiments in individual blocks of time. Initially, iterations are created with a status of `not_started` and appear in the `draftIteration` field of an experiment. To start or stop an iteration, [update the experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) with the `startIteration` or `stopIteration` instruction.\n\nTo learn more, read [Start experiment iterations](https://launchdarkly.com/docs/home/experimentation/create#start-an-experiment-iteration).\n',
      deprecated: true,
      successDescription: 'Iteration response',
    })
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
        metrics: MetricsInputSchema,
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
        treatments: TreatmentsInputSchema,
        flags: FlagsInputSchema,
        assignmentDataSource: v.optional(AssignmentDataSourceInputSchema),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFlagsEvaluate = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/flags/evaluate',
    tags: ['Contexts'],
    summary: 'Evaluate flags for context instance',
    description:
      'Evaluate flags for a context instance, for example, to determine the expected flag variation. **Do not use this API instead of an SDK.** The LaunchDarkly SDKs are specialized for the tasks of evaluating feature flags in your application at scale and generating analytics events based on those evaluations. This API is not designed for that use case. Any evaluations you perform with this API will not be reflected in features such as flag statuses and flag insights. Context instances evaluated by this API will not appear in the Contexts list. To learn more, read [Comparing LaunchDarkly SDKs and REST API](https://launchdarkly.com/docs/guides/api/comparing-sdk-rest-api).\n\n### Filtering\n\nLaunchDarkly supports the `filter` query param for filtering, with the following fields:\n\n- `query` filters for a string that matches against the flags\' keys and names. It is not case sensitive. For example: `filter=query equals dark-mode`.\n- `tags` filters the list to flags that have all of the tags in the list. For example: `filter=tags contains ["beta","q1"]`.\n\nYou can also apply multiple filters at once. For example, setting `filter=query equals dark-mode, tags contains ["beta","q1"]` matches flags which match the key or name `dark-mode` and are tagged `beta` and `q1`.\n',
    successDescription: 'Flag evaluation collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
    }),
  )
  .output(ContextInstanceEvaluationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyFollowers = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/followers',
    tags: ['Follow flags'],
    summary: 'Get followers of all flags in a given project and environment',
    description: 'Get followers of all flags in a given environment and project',
    successDescription: 'Flags and flag followers response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(FlagFollowersByProjEnvGetRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/holdouts',
    tags: ['Holdouts'],
    summary: 'Get all holdouts',
    successDescription: 'All Holdouts response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldouts = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/holdouts',
    tags: ['Holdouts'],
    summary: 'Create holdout',
    description: 'Create a new holdout in the specified project.',
    successStatus: 201,
    successDescription: 'Holdout response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsIdHoldoutId = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/holdouts/id/{holdoutId}',
    tags: ['Holdouts'],
    summary: 'Get Holdout by Id',
    successDescription: 'Holdout response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      holdoutId: v.pipe(v.string(), v.description('The holdout experiment ID')),
    }),
  )
  .output(HoldoutRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/holdouts/{holdoutKey}',
    tags: ['Holdouts'],
    summary: 'Get holdout',
    description:
      'Get details about a holdout.\n\n### Expanding the holdout response\n\nLaunchDarkly supports the following fields for expanding the "Get holdout" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n- `draftIteration` includes the iteration which has not been started yet, if any, for this holdout.\n- `previousIterations` includes all iterations prior to the current iteration, for this holdout. By default only the current iteration is included in the response.\n- `rel-draftIteration` includes the iteration which has not been started yet, if any, for the experiments related to this holdout.\n- `rel-metrics` includes metrics for experiments related to this holdout.\n- `rel-previousIterations` includes all iterations prior to the current iteration, for the experiments related to this holdout.\n- `rel-secondaryMetrics` includes secondary metrics for experiments related to this holdout.\n- `rel-treatments` includes all treatment and parameter details for experiments related to this holdout.\n- `secondaryMetrics` includes secondary metrics for this holdout. By default only the primary metric is included in the response.\n- `treatments` includes all treatment and parameter details for this holdout. By default treatment data is not included in the response.\n\nFor example, `expand=draftIteration,rel-draftIteration` includes the `draftIteration` and `rel-draftIteration` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response.\n',
    successDescription: 'HoldoutDetail response with full experiments',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyHoldoutsHoldoutKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/holdouts/{holdoutKey}',
    tags: ['Holdouts'],
    summary: 'Patch holdout',
    description:
      'Updates an existing holdout, and returns the updated holdout. Updating holdouts uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating holdouts.\n\n<details>\n<summary>Click to expand instructions for <strong>updating holdouts</strong></summary>\n\n#### endHoldout\n\nEnds a holdout.\n\n##### Parameters\n\nNone.\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing why the holdout is ending",\n  "instructions": [{\n    "kind": "endHoldout"\n  }]\n}\n```\n\n#### removeExperiment\n\nRemoves an experiment from a holdout.\n\n##### Parameters\n\n- `value`: The key of the experiment to remove\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing the change",\n  "instructions": [{\n    "kind": "removeExperiment",\n    "value": "experiment-key"\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the description of the holdout.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing the update",\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Updated holdout description"\n  }]\n}\n```\n\n#### updateName\n\nUpdates the name of the holdout.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "comment": "Optional comment describing the update",\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Updated holdout name"\n  }]\n}\n```\n\n</details>\n',
    successDescription: 'Holdout response',
  })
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
      instructions: InstructionsSchema,
    }),
  )
  .output(HoldoutRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyMobileKey = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/mobileKey',
    tags: ['Environments'],
    summary: 'Reset environment mobile SDK key',
    description:
      "Reset an environment's mobile key. The optional expiry for the old key is deprecated for this endpoint, so the old key will always expire immediately.",
    successDescription: 'Environment response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySegmentsEvaluate = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/segments/evaluate',
    tags: ['Segments'],
    summary: 'List segment memberships for context instance',
    description:
      'For a given context instance with attributes, get membership details for all segments. In the request body, pass in the context instance.',
    successDescription: 'Context instance segment membership collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(ContextInstanceSegmentMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyExperimentationSettings = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/experimentation-settings',
    tags: ['Experiments'],
    summary: 'Get experimentation settings',
    description: 'Get current experimentation settings for the given project',
    successDescription: 'Experimentation settings response',
  })
  .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
  .output(RandomizationSettingsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyExperimentationSettings = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/experimentation-settings',
    tags: ['Experiments'],
    summary: 'Update experimentation settings',
    description: 'Update experimentation settings for the given project',
    successDescription: 'Experimentation settings response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyExperiments = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/experiments',
    tags: ['Experiments'],
    summary: 'Get experiments any environment',
    description: 'Get a list of experiments from across all environments in the project',
    successDescription: 'Experiment collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagDefaults = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flag-defaults',
    tags: ['Projects'],
    summary: 'Get flag defaults for project',
    description: 'Get the flag defaults for a specific project.',
    successDescription: 'Flag defaults response',
  })
  .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
  .output(FlagDefaultsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyFlagDefaults = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/flag-defaults',
    tags: ['Projects'],
    summary: 'Create or update flag defaults for project',
    description: 'Create or update flag defaults for a project.',
    successDescription: 'Flag default response',
  })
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
      defaultClientSideAvailability: DefaultClientSideAvailabilitySchema,
    }),
  )
  .output(UpsertPayloadRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyFlagDefaults = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/flag-defaults',
    tags: ['Projects'],
    summary: 'Update flag default for project',
    description:
      'Update a flag default. Updating a flag default uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Flag default response',
  })
  .input(v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }))
  .output(UpsertPayloadRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests =
  os
    .route({
      method: 'GET',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests',
      tags: ['Approvals'],
      summary: 'List approval requests for a flag',
      description: 'Get all approval requests for a feature flag.',
      successDescription: 'Approval request collection response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(FlagConfigApprovalRequestsResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequests =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests',
      tags: ['Approvals'],
      summary: 'Create approval request for a flag',
      description: 'Create an approval request for a feature flag.',
      successStatus: 201,
      successDescription: 'Approval request response',
    })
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
        instructions: InstructionsSchema,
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
        executionDate: v.optional(UnixMillisSchema),
        operatingOnId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change.',
            ),
            v.metadata({ examples: ['6297ed79dee7dc14e1f9a80c'] }),
          ),
        ),
        integrationConfig: v.optional(FormVariableConfigSchema),
      }),
    )
    .output(FlagConfigApprovalRequestResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsFlagCopy =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests-flag-copy',
      tags: ['Approvals'],
      summary: 'Create approval request to copy flag configurations across environments',
      description:
        "Create an approval request to copy a feature flag's configuration across environments.",
      successStatus: 201,
      successDescription: 'Approval request response',
    })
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
        source: SourceFlagSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId =
  os
    .route({
      method: 'GET',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests/{id}',
      tags: ['Approvals'],
      summary: 'Get approval request for a flag',
      description: 'Get a single approval request for a feature flag.',
      successDescription: 'Approval request response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
      }),
    )
    .output(FlagConfigApprovalRequestResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId =
  os
    .route({
      method: 'DELETE',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests/{id}',
      tags: ['Approvals'],
      summary: 'Delete approval request for a flag',
      description: 'Delete an approval request for a feature flag.',
      successStatus: 204,
      successDescription: 'Action succeeded',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsId =
  os
    .route({
      method: 'PATCH',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests/{id}',
      tags: ['Approvals (beta)'],
      summary: 'Update flag approval request',
      description:
        'Perform a partial update to an approval request. Updating an approval request uses the semantic patch format. This endpoint requires a feature flag key, and can only be used for updating approval requests for flags.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating an approval request.\n\n#### addReviewers\n\nAdds the specified members and teams to the existing list of reviewers. You must include at least one of `notifyMemberIds` and `notifyTeamKeys`.\n\n##### Parameters\n\n- `notifyMemberIds`: (Optional) List of member IDs.\n- `notifyTeamKeys`: (Optional) List of team keys.\n\n#### updateDescription\n\nUpdates the description (title) of the approval request.\n\n##### Parameters\n\n- `value`: (Required) The new description for the approval request. Must be non-empty and no more than 5000 characters.\n',
      successDescription: 'Approval request response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The approval ID')),
      }),
    )
    .output(FlagConfigApprovalRequestResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdApply =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests/{id}/apply',
      tags: ['Approvals'],
      summary: 'Apply approval request for a flag',
      description:
        'Apply an approval request that has been approved. This endpoint requires a feature flag key, and can only be used for applying approval requests on flags.',
      successDescription: 'Approval request apply response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyApprovalRequestsIdReviews =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/approval-requests/{id}/reviews',
      tags: ['Approvals'],
      summary: 'Review approval request for a flag',
      description: 'Review an approval request by approving or denying changes.',
      successDescription: 'Approval request review response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowers = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/followers',
    tags: ['Follow flags'],
    summary: 'Get followers of a flag in a project and environment',
    description: 'Get a list of members following a flag in a project and environment',
    successDescription: 'Flag followers response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(FlagFollowersGetRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId =
  os
    .route({
      method: 'PUT',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/followers/{memberId}',
      tags: ['Follow flags'],
      summary: 'Add a member as a follower of a flag in a project and environment',
      description: 'Add a member as a follower to a flag in a project and environment',
      successStatus: 204,
      successDescription: 'Action succeeded',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyFollowersMemberId =
  os
    .route({
      method: 'DELETE',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/followers/{memberId}',
      tags: ['Follow flags'],
      summary: 'Remove a member as a follower of a flag in a project and environment',
      description: 'Remove a member as a follower to a flag in a project and environment',
      successStatus: 204,
      successDescription: 'Action succeeded',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges =
  os
    .route({
      method: 'GET',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/scheduled-changes',
      tags: ['Scheduled changes'],
      summary: 'List scheduled changes',
      description: 'Get a list of scheduled changes that will be applied to the feature flag.',
      successDescription: 'Scheduled changes collection response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    )
    .output(FeatureFlagScheduledChangesSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChanges =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/scheduled-changes',
      tags: ['Scheduled changes'],
      summary: 'Create scheduled changes workflow',
      description:
        'Create scheduled changes for a feature flag. The changes you schedule may include any semantic patch instructions available when [updating a feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag#using-semantic-patches-on-a-feature-flag). If the `ignoreConflicts` query parameter is false and there are conflicts between these instructions and existing scheduled changes, the request will fail. If the parameter is true and there are conflicts, the request will succeed.',
      successStatus: 201,
      successDescription: 'Scheduled changes response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        ignoreConflicts: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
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
        executionDate: UnixMillisSchema,
        instructions: InstructionsSchema,
      }),
    )
    .output(FeatureFlagScheduledChangeSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId =
  os
    .route({
      method: 'GET',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/scheduled-changes/{id}',
      tags: ['Scheduled changes'],
      summary: 'Get a scheduled change',
      description: 'Get a scheduled change that will be applied to the feature flag by ID.',
      successDescription: 'Scheduled changes response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The scheduled change id')),
      }),
    )
    .output(FeatureFlagScheduledChangeSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId =
  os
    .route({
      method: 'DELETE',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/scheduled-changes/{id}',
      tags: ['Scheduled changes'],
      summary: 'Delete scheduled changes workflow',
      description: 'Delete a scheduled changes workflow.',
      successStatus: 204,
      successDescription: 'Action succeeded',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The scheduled change id')),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyScheduledChangesId =
  os
    .route({
      method: 'PATCH',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/scheduled-changes/{id}',
      tags: ['Scheduled changes'],
      summary: 'Update scheduled changes workflow',
      description:
        '\nUpdate a scheduled change, overriding existing instructions with the new ones. Updating a scheduled change uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating scheduled changes.\n\n<details>\n<summary>Click to expand instructions for <strong>updating scheduled changes</strong></summary>\n\n#### deleteScheduledChange\n\nRemoves the scheduled change.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{ "kind": "deleteScheduledChange" }]\n}\n```\n\n#### replaceScheduledChangesInstructions\n\nRemoves the existing scheduled changes and replaces them with the new instructions.\n\n##### Parameters\n\n- `value`: An array of the new actions to perform when the execution date for these scheduled changes arrives. Supported scheduled actions are `turnFlagOn` and `turnFlagOff`.\n\nHere\'s an example that replaces the scheduled changes with new instructions to turn flag targeting off:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "replaceScheduledChangesInstructions",\n      "value": [ {"kind": "turnFlagOff"} ]\n    }\n  ]\n}\n```\n\n#### updateScheduledChangesExecutionDate\n\nUpdates the execution date for the scheduled changes.\n\n##### Parameters\n\n- `value`: the new execution date, in Unix milliseconds.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "updateScheduledChangesExecutionDate",\n      "value": 1754092860000\n    }\n  ]\n}\n```\n\n</details>\n',
      successDescription: 'Scheduled changes response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The scheduled change ID')),
        ignoreConflicts: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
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
        instructions: InstructionsSchema,
      }),
    )
    .output(FeatureFlagScheduledChangeSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/workflows',
    tags: ['Workflows'],
    summary: 'Get workflows',
    description: 'Display workflows associated with a feature flag.',
    successDescription: 'Workflows collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflows = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/workflows',
    tags: ['Workflows'],
    summary: 'Create workflow',
    description:
      '> ### Workflows are in maintenance mode\n>\n> The workflows feature is in maintenance mode, and is planned for future deprecation at a date not yet specified. We will work with existing customers using workflows to migrate to a replacement solution when deprecation occurs.\n\nCreate a workflow for a feature flag. You can create a workflow directly, or you can apply a template to create a new workflow.\n\n### Creating a workflow\n\nYou can use the create workflow endpoint to create a workflow directly by adding a `stages` array to the request body.\n\nFor each stage, define the `name`, `conditions` when the stage should be executed, and `action` that describes the stage. For approval stages, only standard LaunchDarkly approvals are permitted. Workflows of `kind` `integration-approval` cannot be used for custom workflows. \n\n<details>\n<summary>Click to expand example</summary>\n\n_Example request body_\n```json\n{\n  "name": "Progressive rollout starting in two days",\n  "description": "Turn flag targeting on and increase feature rollout in 10% increments each day",\n  "stages": [\n    {\n      "name": "10% rollout on day 1",\n      "conditions": [\n        {\n          "kind": "schedule",\n          "scheduleKind": "relative", // or "absolute"\n              //  If "scheduleKind" is "absolute", set "executionDate";\n              // "waitDuration" and "waitDurationUnit" will be ignored\n          "waitDuration": 2,\n          "waitDurationUnit": "calendarDay"\n        },\n        {\n          "kind": "ld-approval",\n          "notifyMemberIds": [ "507f1f77bcf86cd799439011" ],\n          "notifyTeamKeys": [ "team-key-123abc" ]\n        }\n      ],\n      "action": {\n        "instructions": [\n          {\n            "kind": "turnFlagOn"\n          },\n          {\n            "kind": "updateFallthroughVariationOrRollout",\n            "rolloutWeights": {\n              "452f5fb5-7320-4ba3-81a1-8f4324f79d49": 90000,\n              "fc15f6a4-05d3-4aa4-a997-446be461345d": 10000\n            }\n          }\n        ]\n      }\n    }\n  ]\n}\n```\n</details>\n\n### Creating a workflow by applying a workflow template\n\nYou can also create a workflow by applying a workflow template. If you pass a valid workflow template key as the `templateKey` query parameter with the request, the API will attempt to create a new workflow with the stages defined in the workflow template with the corresponding key.\n\n#### Applicability of stages\nTemplates are created in the context of a particular flag in a particular environment in a particular project. However, because workflows created from a template can be applied to any project, environment, and flag, some steps of the workflow may need to be updated in order to be applicable for the target resource.\n\nYou can pass a `dryRun` query parameter to tell the API to return a report of which steps of the workflow template are applicable in the target project/environment/flag, and which will need to be updated. When the `dryRun` query parameter is present the response body includes a `meta` property that holds a list of parameters that could potentially be inapplicable for the target resource. Each of these parameters will include a `valid` field. You will need to update any invalid parameters in order to create the new workflow. You can do this using the `parameters` property, which overrides the workflow template parameters.\n\n#### Overriding template parameters\nYou can use the `parameters` property in the request body to tell the API to override the specified workflow template parameters with new values that are specific to your target project/environment/flag.\n\n<details>\n<summary>Click to expand example</summary>\n\n_Example request body_\n```json\n{\n\t"name": "workflow created from my-template",\n\t"description": "description of my workflow",\n\t"parameters": [\n\t\t{\n\t\t\t"_id": "62cf2bc4cadbeb7697943f3b",\n\t\t\t"path": "/clauses/0/values",\n\t\t\t"default": {\n\t\t\t\t"value": ["updated-segment"]\n\t\t\t}\n\t\t},\n\t\t{\n\t\t\t"_id": "62cf2bc4cadbeb7697943f3d",\n\t\t\t"path": "/variationId",\n\t\t\t"default": {\n\t\t\t\t"value": "abcd1234-abcd-1234-abcd-1234abcd12"\n\t\t\t}\n\t\t}\n\t]\n}\n```\n</details>\n\nIf there are any steps in the template that are not applicable to the target resource, the workflow will not be created, and the `meta` property will be included in the response body detailing which parameters need to be updated.\n',
    successStatus: 201,
    successDescription: 'Workflow response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      templateKey: v.optional(
        v.pipe(
          v.string(),
          v.description('The template key to apply as a starting point for the new workflow'),
        ),
      ),
      dryRun: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to call the endpoint in dry-run mode'),
        ),
      ),
      maintainerId: v.optional(ObjectIdSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId =
  os
    .route({
      method: 'GET',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Get custom workflow',
      description: 'Get a specific workflow by ID.',
      successDescription: 'Workflow response',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        workflowId: v.pipe(v.string(), v.description('The workflow ID')),
      }),
    )
    .output(CustomWorkflowOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyFlagsFeatureFlagKeyEnvironmentsEnvironmentKeyWorkflowsWorkflowId =
  os
    .route({
      method: 'DELETE',
      path: '/api/v2/projects/{projectKey}/flags/{featureFlagKey}/environments/{environmentKey}/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Delete workflow',
      description: 'Delete a workflow from a feature flag.',
      successStatus: 204,
      successDescription: 'Action completed successfully',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        workflowId: v.pipe(v.string(), v.description('The workflow id')),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyMigrationSafetyIssues =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/flags/{flagKey}/environments/{environmentKey}/migration-safety-issues',
      tags: ['Feature flags'],
      summary: 'Get migration safety issues',
      description:
        'Returns the migration safety issues that are associated with the POSTed flag patch. The patch must use the semantic patch format for updating feature flags.',
      successDescription: 'Migration safety issues found',
    })
    .input(
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The migration flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        instructions: InstructionsSchema,
        comment: v.optional(v.string()),
      }),
    )
    .output(v.array(MigrationSafetyIssueRepSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyFlagsFlagKeyRelease = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/flags/{flagKey}/release',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Create a new release for flag',
    description: 'Creates a release by adding a flag to a release pipeline',
    deprecated: true,
    successDescription: 'Release response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyFlagsFlagKeyReleasePhasesPhaseId = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/flags/{flagKey}/release/phases/{phaseId}',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Update phase status for release',
    description: 'Updates the execution status of a phase of a release',
    deprecated: true,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      flagKey: v.pipe(v.string(), v.description('The flag key')),
      phaseId: v.pipe(v.string(), v.description('The phase ID')),
      status: v.optional(PhaseStatusSchema),
      audiences: v.optional(
        v.pipe(
          v.array(PipelineReleaseAudienceConfigInputSchema),
          v.description('Extra configuration for audiences required upon phase initialization.'),
        ),
      ),
    }),
  )
  .output(PipelineReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyLayers = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/layers',
    tags: ['Layers'],
    summary: 'Get layers',
    description: 'Get a collection of all layers for a project',
    successDescription: 'Layer Collection response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyLayers = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/layers',
    tags: ['Layers'],
    summary: 'Create layer',
    description:
      'Create a layer. Experiments running in the same layer are granted mutually-exclusive traffic.\n',
    successStatus: 201,
    successDescription: 'Layer response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyLayersLayerKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/layers/{layerKey}',
    tags: ['Layers'],
    summary: 'Update layer',
    description:
      'Update a layer by adding, changing, or removing traffic reservations for experiments, or by changing layer name or description.\nUpdating a layer uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating layers.\n\n<details>\n<summary>Click to expand instructions for <strong>updating layers</strong></summary>\n\n#### updateName\n\nUpdates the layer name.\n\n##### Parameters\n\n- `name`: The new layer name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n      "kind": "updateName",\n      "name": "New name"\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the layer description.\n\n##### Parameters\n\n- `description`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n      "kind": "updateDescription",\n      "description": "New description"\n  }]\n}\n```\n\n#### updateExperimentReservation\n\nAdds or updates a traffic reservation for an experiment in a layer.\n\n##### Parameters\n\n- `experimentKey`: The key of the experiment whose reservation you are adding to or updating in the layer.\n- `reservationPercent`: The amount of traffic in the layer to reserve. Must be an integer. Zero is allowed until iteration start.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "production",\n  "instructions": [{\n      "kind": "updateExperimentReservation",\n      "experimentKey": "exp-key",\n      "reservationPercent": 10\n  }]\n}\n```\n\n#### removeExperiment\n\nRemoves a traffic reservation for an experiment from a layer.\n\n##### Parameters\n\n- `experimentKey`: The key of the experiment whose reservation you want to remove from the layer.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "production",\n  "instructions": [{\n      "kind": "removeExperiment",\n      "experimentKey": "exp-key"\n  }]\n}\n```\n\n</details>\n',
    successDescription: 'Layer response',
  })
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
      instructions: InstructionsSchema,
    }),
  )
  .output(LayerRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyMetricGroups = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/metric-groups',
    tags: ['Metrics (beta)'],
    summary: 'List metric groups',
    description:
      "Get a list of all metric groups for the specified project.\n\n### Expanding the metric groups response\n\nThis endpoint does not support response expansion.\n\nAlthough the API accepts an `expand` query parameter for compatibility reasons, it does not currently modify the response. The parameter is reserved for future use.\n\n### Filtering metric groups\n\nThe `filter` parameter supports the following operators: `contains`, `equals`, `anyOf`.\n\n#### Supported fields and operators\n\nYou can only filter certain fields in metrics when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.\n\nWhen you search for metrics, the `filter` parameter supports the following fields and operators:\n\n|<div style=\"width:120px\">Field</div> |Description |Supported operators |\n|---|---|---|\n| `experimentStatus` | The experiment's status. One of `not_started`, `running`, `stopped`, `started`. | `equals` |\n| `hasConnections` | Whether the metric group has connections to experiments or guarded rollouts. One of `true`, `false`. | `equals` |\n| `kind` | The metric group kind. One of `funnel`, `standard`. | `equals` |\n| `maintainerIds` | The metric maintainer IDs. | `anyOf` |\n| `maintainerTeamKey` | The metric maintainer team key. | `equals` |\n| `query` | A \"fuzzy\" search across metric group key and name. Supply a string or list of strings to the operator. | `equals` |\n\n### Sorting metric groups\n\nLaunchDarkly supports the following fields for sorting:\n\n- `name` sorts by metric group name.\n- `createdAt` sorts by the creation date of the metric group.\n- `connectionCount` sorts by the number of connections to experiments the metric group has.\n\nBy default, the sort is in ascending order. Use `-` to sort in descending order. For example, `?sort=name` sorts the response by metric group name in ascending order, and `?sort=-name` sorts in descending order.\n\n#### Sample query\n\n`filter=experimentStatus equals 'not_started' and query equals 'metric name'`\n",
    successDescription: 'Metric group collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyMetricGroups = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/metric-groups',
    tags: ['Metrics (beta)'],
    summary: 'Create metric group',
    description: 'Create a new metric group in the specified project',
    successStatus: 201,
    successDescription: 'Metric group response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/metric-groups/{metricGroupKey}',
    tags: ['Metrics (beta)'],
    summary: 'Get metric group',
    description:
      'Get information for a single metric group from the specific project.\n\n### Expanding the metric group response\nLaunchDarkly supports two fields for expanding the "Get metric group" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with either or both of the following fields:\n\n- `experiments` includes all experiments from the specific project that use the metric group\n- `experimentCount` includes the number of experiments from the specific project that use the metric group\n\nFor example, `expand=experiments` includes the `experiments` field in the response.\n',
    successDescription: 'Metric group response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/metric-groups/{metricGroupKey}',
    tags: ['Metrics (beta)'],
    summary: 'Delete metric group',
    description: 'Delete a metric group by key.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyMetricGroupsMetricGroupKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/metric-groups/{metricGroupKey}',
    tags: ['Metrics (beta)'],
    summary: 'Patch metric group',
    description:
      'Patch a metric group by key. Updating a metric group uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes.',
    successDescription: 'Metric group response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
    }),
  )
  .output(MetricGroupRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyReleasePipelines = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/release-pipelines',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Get all release pipelines',
    description:
      'Get all release pipelines for a project.\n\n### Filtering release pipelines\n\nLaunchDarkly supports the following fields for filters:\n\n- `query` is a string that matches against the release pipeline `key`, `name`, and `description`. It is not case sensitive. For example: `?filter=query:examplePipeline`.\n\n- `env` is a string that matches an environment key. For example: `?filter=env:production`.\n',
    deprecated: true,
    successDescription: 'Release pipeline collection',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyReleasePipelines = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/release-pipelines',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Create a release pipeline',
    description:
      'Creates a new release pipeline.\n\nThe first release pipeline you create is automatically set as the default release pipeline for your project. To change the default release pipeline, use the [Update project](https://launchdarkly.com/docs/api/projects/patch-project) API to set the `defaultReleasePipelineKey`.\n\nYou can create up to 20 release pipelines per project.\n',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Release pipeline response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyReleasePipelinesPipelineKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/release-pipelines/{pipelineKey}',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Get release pipeline by key',
    description: 'Get a release pipeline by key',
    deprecated: true,
    successDescription: 'Release pipeline response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
    }),
  )
  .output(ReleasePipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyReleasePipelinesPipelineKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/release-pipelines/{pipelineKey}',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Update a release pipeline',
    description: 'Updates a release pipeline.',
    deprecated: true,
    successDescription: 'Release pipeline response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyReleasePipelinesPipelineKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/release-pipelines/{pipelineKey}',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Delete release pipeline',
    description:
      'Deletes a release pipeline.\n\nYou cannot delete the default release pipeline.\n\nIf you want to delete a release pipeline that is currently the default, create a second release pipeline and set it as the default. Then delete the first release pipeline. To change the default release pipeline, use the [Update project](https://launchdarkly.com/docs/api/projects/patch-project) API to set the `defaultReleasePipelineKey`.\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyReleasePipelinesPipelineKeyReleases = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/release-pipelines/{pipelineKey}/releases',
    tags: ['Release pipelines (deprecated)'],
    summary: 'Get release progressions for release pipeline',
    description:
      'Get details on the progression of all releases, across all flags, for a release pipeline',
    deprecated: true,
    successDescription: 'Release progression collection',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PublicIpList = os
  .route({
    method: 'GET',
    path: '/api/v2/public-ip-list',
    tags: ['Other'],
    summary: 'Gets the public IP list',
    description:
      "Get a list of IP ranges the LaunchDarkly service uses. You can use this list to allow LaunchDarkly through your firewall. We post upcoming changes to this list in advance on our [status page](https://status.launchdarkly.com/). <br /><br />In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.",
    successDescription: 'Public IP response',
  })
  .output(IpListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Roles = os
  .route({
    method: 'GET',
    path: '/api/v2/roles',
    tags: ['Custom roles'],
    summary: 'List custom roles',
    description:
      'Get a complete list of custom roles. This includes project and organization roles that you create, or that are provided as presets by LaunchDarkly. It does not include base roles.',
    successDescription: 'Custom roles collection response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The maximum number of custom roles to return. Defaults to 20.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .output(CustomRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Roles = os
  .route({
    method: 'POST',
    path: '/api/v2/roles',
    tags: ['Custom roles'],
    summary: 'Create custom role',
    description: 'Create a new custom role',
    successStatus: 201,
    successDescription: 'Custom role response',
  })
  .input(CustomRolePostSchema)
  .output(CustomRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RolesCustomRoleKey = os
  .route({
    method: 'GET',
    path: '/api/v2/roles/{customRoleKey}',
    tags: ['Custom roles'],
    summary: 'Get custom role',
    description: 'Get a single custom role by key or ID',
    successDescription: 'Custom role response',
  })
  .input(
    v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key or ID')) }),
  )
  .output(CustomRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2RolesCustomRoleKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/roles/{customRoleKey}',
    tags: ['Custom roles'],
    summary: 'Delete custom role',
    description: 'Delete a custom role by key',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2RolesCustomRoleKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/roles/{customRoleKey}',
    tags: ['Custom roles'],
    summary: 'Update custom role',
    description:
      'Update a single custom role. Updating a custom role uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the `policy` array, set the `path` to `/policy` and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array.',
    successDescription: 'Custom role response',
  })
  .input(
    v.object({
      customRoleKey: v.pipe(v.string(), v.description('The custom role key')),
      patch: JSONPatchSchema,
      comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
    }),
  )
  .output(CustomRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}',
    tags: ['Segments'],
    summary: 'List segments',
    description:
      'Get a list of all segments in the given project.\n\nSegments can be rule-based, list-based, or synced. Big segments include larger list-based segments and synced segments. Some fields in the response only apply to big segments.\n\n### Filtering segments\n\nThe `filter` parameter supports the following operators: `equals`, `anyOf`, and `exists`.\n\nYou can also combine filters in the following ways:\n\n- Use a comma (`,`) as an AND operator\n- Use a vertical bar (`|`) as an OR operator\n- Use parentheses (`()`) to group filters\n\n#### Supported fields and operators\n\nYou can only filter certain fields in segments when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.\n\nWhen you search for segments, the `filter` parameter supports the following fields and operators:\n\n|<div style="width:120px">Field</div> |Description |Supported operators |\n|---|---|---|\n| `excludedKeys` | The segment keys of segments to exclude from the results. | `anyOf` |\n| `external` | Whether the segment is a synced segment. | `exists` |\n| `includedKeys` | The segment keys of segments to include in the results. | `anyOf` |\n| `query` | A "fuzzy" search across segment key, name, and description. Supply a string or list of strings to the operator. | `equals` |\n| `tags` | The segment tags. | `anyOf` |\n| `unbounded` | Whether the segment is a standard segment (`false`) or a big segment (`true`). Standard segments include rule-based segments and smaller list-based segments. Big segments include larger list-based segments and synced segments. | `equals` |\n\nHere are a few examples:\n\n* The filter `?filter=tags anyOf ["enterprise", "beta"],query equals "toggle"` matches segments with "toggle" in their key, name, or description that also have "enterprise" or "beta" as a tag.\n* The filter `?filter=excludedKeys anyOf ["segmentKey1", "segmentKey2"]` excludes the segments with those keys from the results.\n* The filter `?filter=unbounded equals true` matches larger list-based segments and synced segments.\n\nThe documented values for `filter` query parameters are prior to URL encoding. For example, the `[` in `?filter=tags anyOf ["enterprise", "beta"]` must be encoded to `%5B`.\n',
    successDescription: 'Segment collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SegmentsProjectKeyEnvironmentKey = os
  .route({
    method: 'POST',
    path: '/api/v2/segments/{projectKey}/{environmentKey}',
    tags: ['Segments'],
    summary: 'Create segment',
    description:
      'Create a new segment. The new segment has no individual targets or rules.\n\nThe request body only accepts the fields documented below. If you include targeting fields such as `included`, `excluded`, `includedContexts`, `excludedContexts`, or `rules`, LaunchDarkly ignores them and does not return an error. These fields are empty in the response.\n\nTo add individual targets or rules after you create the segment, use [Update segment](https://launchdarkly.com/docs/api/segments/patch-segment) with a semantic patch. For example, use the `addIncludedTargets` or `addExcludedTargets` instruction to add individual targets, and the `addRule` instruction to add a rule. For big segments, use the `addBigSegmentIncludedTargets` or `addBigSegmentExcludedTargets` instruction.\n',
    successStatus: 201,
    successDescription: 'Segment response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}',
    tags: ['Segments'],
    summary: 'Get segment',
    description:
      'Get a single segment by key.<br/><br/>Segments can be rule-based, list-based, or synced. Big segments include larger list-based segments and synced segments. Some fields in the response only apply to big segments.',
    successDescription: 'Segment response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
    }),
  )
  .output(UserSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}',
    tags: ['Segments'],
    summary: 'Delete segment',
    description: 'Delete a segment.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}',
    tags: ['Segments'],
    summary: 'Patch segment',
    description:
      'Update a segment. The request body must be a valid semantic patch, JSON patch, or JSON merge patch. To learn more the different formats, read [Updates](https://launchdarkly.com/docs/api#updates).\n\n### Using semantic patches on a segment\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nThe body of a semantic patch request for updating segments requires an `environmentKey` in addition to `instructions` and an optional `comment`. The body of the request takes the following properties:\n\n* `comment` (string): (Optional) A description of the update.\n* `environmentKey` (string): (Required) The key of the LaunchDarkly environment.\n* `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating segments.\n\n<details>\n<summary>Click to expand instructions for <strong>updating segment details and settings</strong></summary>\n\n#### addTags\n\nAdds tags to the segment.\n\n##### Parameters\n\n- `values`: A list of tags to add.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addTags",\n    "values": ["tag1", "tag2"]\n  }]\n}\n```\n\n#### removeTags\n\nRemoves tags from the segment.\n\n##### Parameters\n\n- `values`: A list of tags to remove.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeTags",\n    "values": ["tag1", "tag2"]\n  }]\n}\n```\n\n#### updateName\n\nUpdates the name of the segment.\n\n##### Parameters\n\n- `value`: Name of the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Updated segment name"\n  }]\n}\n```\n\n</details>\n\n<details>\n<summary>Click to expand instructions for <strong>updating segment individual targets</strong></summary>\n\n#### addExcludedTargets\n\nAdds context keys to the individual context targets excluded from the segment for the specified `contextKind`. Returns an error if this causes the same context key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be added to.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExcludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### addExcludedUsers\n\nAdds user keys to the individual user targets excluded from the segment. Returns an error if this causes the same user key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500. If you are working with contexts, use `addExcludedTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExcludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n#### addIncludedTargets\n\nAdds context keys to the individual context targets included in the segment for the specified `contextKind`. Returns an error if this causes the same context key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be added to.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addIncludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### addIncludedUsers\n\nAdds user keys to the individual user targets included in the segment. Returns an error if this causes the same user key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500. If you are working with contexts, use `addIncludedTargets` instead of this instruction.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addIncludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n#### removeExcludedTargets\n\nRemoves context keys from the individual context targets excluded from the segment for the specified `contextKind`. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be removed from.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExcludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### removeExcludedUsers\n\nRemoves user keys from the individual user targets excluded from the segment. If you are working with contexts, use `removeExcludedTargets` instead of this instruction. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExcludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n#### removeIncludedTargets\n\nRemoves context keys from the individual context targets included in the segment for the specified `contextKind`. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `contextKind`: The context kind the targets should be removed from.\n- `values`: List of keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeIncludedTargets",\n    "contextKind": "org",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### removeIncludedUsers\n\nRemoves user keys from the individual user targets included in the segment. If you are working with contexts, use `removeIncludedTargets` instead of this instruction. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.\n\n##### Parameters\n\n- `values`: List of user keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeIncludedUsers",\n    "values": [ "user-key-123abc", "user-key-456def" ]\n  }]\n}\n```\n\n</details>\n\n<details>\n<summary>Click to expand instructions for <strong>updating segment targeting rules</strong></summary>\n\n#### addClauses\n\nAdds the given clauses to the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `ruleId`: ID of a rule in the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addClauses",\n    "clauses": [\n      {\n        "attribute": "email",\n        "negate": false,\n        "op": "contains",\n        "values": ["value1"]\n      }\n    ],\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  }]\n}\n```\n\n#### addRule\n\nAdds a new targeting rule to the segment. The rule may contain `clauses`.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `description`: A description of the rule.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addRule",\n    "clauses": [\n      {\n        "attribute": "email",\n        "op": "contains",\n        "negate": false,\n        "values": ["@launchdarkly.com"]\n      }\n    ],\n    "description": "Targeting rule for LaunchDarkly employees",\n  }]\n}\n```\n\n#### addValuesToClause\n\nAdds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addValuesToClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n    "values": ["beta_testers"]\n  }]\n}\n```\n\n#### removeClauses\n\nRemoves the clauses specified by `clauseIds` from the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseIds`: Array of IDs of clauses in the rule.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeClauses",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]\n  }]\n}\n```\n\n#### removeRule\n\nRemoves the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeRule",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n  }]\n}\n```\n\n#### removeValuesFromClause\n\nRemoves `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeValuesFromClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n    "values": ["beta_testers"]\n  }]\n}\n```\n\n#### reorderRules\n\nRearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules in the segment.\n\n##### Parameters\n\n- `ruleIds`: Array of IDs of all targeting rules in the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "reorderRules",\n    "ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]\n  }]\n}\n```\n\n#### updateClause\n\nReplaces the clause indicated by `ruleId` and `clauseId` with `clause`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the segment.\n- `clauseId`: ID of a clause in that rule.\n- `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateClause",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",\n    "clause": {\n      "contextKind": "user",\n      "attribute": "country",\n      "op": "in",\n      "negate": false,\n      "values": ["Mexico", "Canada"]\n    }\n  }]\n}\n```\n\n#### updateRuleDescription\n\nUpdates the description of the segment targeting rule.\n\n##### Parameters\n\n- `description`: The new human-readable description for this rule.\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the segment.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateRuleDescription",\n    "description": "New rule description",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n  }]\n}\n```\n\n#### updateRuleRolloutAndContextKind\n\nFor a rule that includes a percentage of targets, updates the percentage and the context kind of the targets to include.\n\n##### Parameters\n\n- `ruleId`: The ID of a targeting rule in the segment that includes a percentage of targets.\n- `weight`: The weight, in thousandths of a percent (0-100000).\n- `contextKind`: The context kind.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "reorderRules",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "weight": "20000",\n    "contextKind": "device"\n  }]\n}\n```\n\n</details>\n\n<details>\n<summary>Click to expand instructions for <strong>working with Big Segments</strong></summary>\n\nA "big segment" is a segment that is either a synced segment, or a list-based segment with more than 15,000 entries that includes only one targeted context kind. LaunchDarkly uses different implementations for different types of segments so that all of your segments have good performance.\n\nThe following semantic patch instructions apply only to these [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments).\n\n#### addBigSegmentExcludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Adds context keys to the context targets excluded from the segment. Returns an error if this causes the same context key to be both included and excluded.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addBigSegmentExcludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### addBigSegmentIncludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Adds context keys to the context targets included in the segment. Returns an error if this causes the same context key to be both included and excluded.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addBigSegmentIncludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### processBigSegmentImport\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Processes a segment import.\n\n##### Parameters\n\n- `importId`: The ID of the import. The import ID is returned in the `Location` header as part of the [Create big segment import](https://launchdarkly.com/docs/api/segments/create-big-segment-import) request.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "processBigSegmentImport",\n    "importId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n  }]\n}\n```\n\n\n#### removeBigSegmentExcludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Removes context keys from the context targets excluded from the segment.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeBigSegmentExcludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n#### removeBigSegmentIncludedTargets\n\nFor use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Removes context keys from the context targets included in the segment.\n\n##### Parameters\n\n- `values`: List of context keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeBigSegmentIncludedTargets",\n    "values": [ "org-key-123abc", "org-key-456def" ]\n  }]\n}\n```\n\n</details>\n\n### Using JSON patches on a segment\n\nIf you do not include the header described above, you can use a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes.\n\nFor example, to update the description for a segment with a JSON patch, use the following request body:\n\n```json\n{\n  "patch": [\n    {\n      "op": "replace",\n      "path": "/description",\n      "value": "new description"\n    }\n  ]\n}\n```\n\nTo update fields in the segment that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add the new entry to the beginning of the array. Use `/-` to add the new entry to the end of the array.\n\nFor example, to add a rule to a segment, use the following request body:\n\n```json\n{\n  "patch":[\n    {\n      "op": "add",\n      "path": "/rules/0",\n      "value": {\n        "clauses": [{ "contextKind": "user", "attribute": "email", "op": "endsWith", "values": [".edu"], "negate": false }]\n      }\n    }\n  ]\n}\n```\n\nTo add or remove targets from segments, we recommend using semantic patch. Semantic patch for segments includes specific instructions for adding and removing both included and excluded targets.\n',
    successDescription: 'Segment response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      dryRun: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
          ),
        ),
      ),
      patch: JSONPatchSchema,
      comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
    }),
  )
  .output(UserSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContexts = os
  .route({
    method: 'POST',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/contexts',
    tags: ['Segments'],
    summary: 'Update context targets on a big segment',
    description:
      'Update context targets included or excluded in a big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      included: v.optional(SegmentUserListSchema),
      excluded: v.optional(SegmentUserListSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyContextsContextKey = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/contexts/{contextKey}',
    tags: ['Segments'],
    summary: 'Get big segment membership for context',
    description:
      'Get the membership status (included/excluded) for a given context in this big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.',
    successDescription: 'Segment membership for context response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      contextKey: v.pipe(v.string(), v.description('The context key')),
    }),
  )
  .output(BigSegmentTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExports = os
  .route({
    method: 'POST',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/exports',
    tags: ['Segments'],
    summary: 'Create big segment export',
    description:
      'Starts a new export process for a big segment. This is an export for a synced segment or a list-based segment that can include more than 15,000 entries.',
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyExportsExportID = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/exports/{exportID}',
    tags: ['Segments'],
    summary: 'Get big segment export',
    description:
      'Returns information about a big segment export process. This is an export for a synced segment or a list-based segment that can include more than 15,000 entries.',
    successDescription: 'Segment export response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      exportID: v.pipe(v.string(), v.description('The export ID')),
    }),
  )
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImports = os
  .route({
    method: 'POST',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/imports',
    tags: ['Segments'],
    summary: 'Create big segment import',
    description:
      'Start a new import process for a big segment. This is an import for a list-based segment that can include more than 15,000 entries.',
    successStatus: 204,
    successDescription: 'Import request submitted successfully',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyImportsImportID = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/imports/{importID}',
    tags: ['Segments'],
    summary: 'Get big segment import',
    description:
      'Returns information about a big segment import process. This is the import of a list-based segment that can include more than 15,000 entries.',
    successDescription: 'Segment import response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      importID: v.pipe(v.string(), v.description('The import ID')),
    }),
  )
  .output(ImportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsers = os
  .route({
    method: 'POST',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/users',
    tags: ['Segments'],
    summary: 'Update user context targets on a big segment',
    description:
      'Update user context targets included or excluded in a big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      included: v.optional(SegmentUserListSchema),
      excluded: v.optional(SegmentUserListSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyUsersUserKey = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/users/{userKey}',
    tags: ['Segments'],
    summary: 'Get big segment membership for user',
    description:
      '> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring targets for segment](https://launchdarkly.com/docs/api/segments/get-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nGet the membership status (included/excluded) for a given user in this big segment. This operation does not support standard segments.\n',
    successDescription: 'Segment membership for user response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
      userKey: v.pipe(v.string(), v.description('The user key')),
    }),
  )
  .output(BigSegmentTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{segmentKey}/expiring-targets/{environmentKey}',
    tags: ['Segments'],
    summary: 'Get expiring targets for segment',
    description: "Get a list of a segment's context targets that are scheduled for removal.",
    successDescription: 'Expiring context target response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
    }),
  )
  .output(ExpiringTargetGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2SegmentsProjectKeySegmentKeyExpiringTargetsEnvironmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/segments/{projectKey}/{segmentKey}/expiring-targets/{environmentKey}',
    tags: ['Segments'],
    summary: 'Update expiring targets for segment',
    description:
      '\nUpdate expiring context targets for a segment. Updating a context target expiration uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nIf the request is well-formed but any of its instructions failed to process, this operation returns status code `200`. In this case, the response `errors` array will be non-empty.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring context targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring context targets</strong></summary>\n\n#### addExpiringTarget\n\nSchedules a date and time when LaunchDarkly will remove a context from segment targeting. The segment must already have the context as an individual target.\n\n##### Parameters\n\n- `targetType`: The type of individual target for this context. Must be either `included` or `excluded`.\n- `contextKey`: The context key.\n- `contextKind`: The kind of context being targeted.\n- `value`: The date when the context should expire from the segment targeting, in Unix milliseconds.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addExpiringTarget",\n    "targetType": "included",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user",\n    "value": 1754092860000\n  }]\n}\n```\n\n#### updateExpiringTarget\n\nUpdates the date and time when LaunchDarkly will remove a context from segment targeting.\n\n##### Parameters\n\n- `targetType`: The type of individual target for this context. Must be either `included` or `excluded`.\n- `contextKey`: The context key.\n- `contextKind`: The kind of context being targeted.\n- `value`: The new date when the context should expire from the segment targeting, in Unix milliseconds.\n- `version`: (Optional) The version of the expiring target to update. If included, update will fail if version doesn\'t match current version of the expiring target.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateExpiringTarget",\n    "targetType": "included",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user",\n    "value": 1754179260000\n  }]\n}\n```\n\n#### removeExpiringTarget\n\nRemoves the scheduled expiration for the context in the segment.\n\n##### Parameters\n\n- `targetType`: The type of individual target for this context. Must be either `included` or `excluded`.\n- `contextKey`: The context key.\n- `contextKind`: The kind of context being targeted.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeExpiringTarget",\n    "targetType": "included",\n    "contextKey": "user-key-123abc",\n    "contextKind": "user",\n  }]\n}\n```\n\n</details>\n',
    successDescription: 'Expiring  target response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{segmentKey}/expiring-user-targets/{environmentKey}',
    tags: ['Segments'],
    summary: 'Get expiring user targets for segment',
    description:
      "> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring targets for segment](https://launchdarkly.com/docs/api/segments/get-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nGet a list of a segment's user targets that are scheduled for removal.\n",
    successDescription: 'Expiring user target response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      segmentKey: v.pipe(v.string(), v.description('The segment key')),
    }),
  )
  .output(ExpiringUserTargetGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2SegmentsProjectKeySegmentKeyExpiringUserTargetsEnvironmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/segments/{projectKey}/{segmentKey}/expiring-user-targets/{environmentKey}',
    tags: ['Segments'],
    summary: 'Update expiring user targets for segment',
    description:
      "\n> ### Contexts are now available\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Update expiring targets for segment](https://launchdarkly.com/docs/api/segments/patch-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).\n\nUpdate expiring user targets for a segment. Updating a user target expiration uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nIf the request is well-formed but any of its instructions failed to process, this operation returns status code `200`. In this case, the response `errors` array will be non-empty.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring user targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>\n\n#### addExpireUserTargetDate\n\nSchedules a date and time when LaunchDarkly will remove a user from segment targeting.\n\n##### Parameters\n\n- `targetType`: A segment's target type, must be either `included` or `excluded`.\n- `userKey`: The user key.\n- `value`: The date when the user should expire from the segment targeting, in Unix milliseconds.\n\n#### updateExpireUserTargetDate\n\nUpdates the date and time when LaunchDarkly will remove a user from segment targeting.\n\n##### Parameters\n\n- `targetType`: A segment's target type, must be either `included` or `excluded`.\n- `userKey`: The user key.\n- `value`: The new date when the user should expire from the segment targeting, in Unix milliseconds.\n- `version`: The segment version.\n\n#### removeExpireUserTargetDate\n\nRemoves the scheduled expiration for the user in the segment.\n\n##### Parameters\n\n- `targetType`: A segment's target type, must be either `included` or `excluded`.\n- `userKey`: The user key.\n\n</details>\n",
    successDescription: 'Expiring user target response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Teams = os
  .route({
    method: 'GET',
    path: '/api/v2/teams',
    tags: ['Teams'],
    summary: 'List teams',
    description:
      'Return a list of teams.\n\nBy default, this returns the first 20 teams. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don\'t exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.\n\n### Filtering teams\n\nLaunchDarkly supports the following fields for filters:\n\n- `query` is a string that matches against the teams\' names and keys. It is not case-sensitive.\n  - A request with `query:abc` returns teams with the string `abc` in their name or key.\n- `nomembers` is a boolean that filters the list of teams who have 0 members\n  - A request with `nomembers:true` returns teams that have 0 members\n  - A request with `nomembers:false` returns teams that have 1 or more members\n\n### Sorting teams\n\nLaunchDarkly supports the following fields for sorting:\n\n- `name` sorts by team name. It is not case-sensitive.\n- `memberCount` sorts by the number of members on the team.\n\nBy default, the sort is in ascending order. Use `-` to sort in descending order. For example, `?sort=name` sorts the response by team name in ascending order, and `?sort=-memberCount` sorts by member count from largest to smallest. Combine fields with a comma to break ties, for example `?sort=-memberCount,name`.\n\n### Expanding the teams response\nLaunchDarkly supports expanding several fields in the "List teams" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,maintainers` includes the `members` and `maintainers` fields in the response.\n',
    successDescription: 'Teams collection response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of teams to return in the response. Defaults to 20.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
          ),
        ),
      ),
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
  .output(TeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Teams = os
  .route({
    method: 'POST',
    path: '/api/v2/teams',
    tags: ['Teams'],
    summary: 'Create team',
    description:
      'Create a team. To learn more, read [Creating a team](https://launchdarkly.com/docs/home/account/create-teams).\n\n### Expanding the teams response\nLaunchDarkly supports four fields for expanding the "Create team" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,roles` includes the `members` and `roles` fields in the response.\n',
    successStatus: 201,
    successDescription: 'Teams response',
  })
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
      roleAttributes: v.optional(RoleAttributeMapSchema),
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2Teams = os
  .route({
    method: 'PATCH',
    path: '/api/v2/teams',
    tags: ['Teams (beta)'],
    summary: 'Update teams',
    description:
      'Perform a partial update to multiple teams. Updating teams uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating teams.\n\n<details>\n<summary>Click to expand instructions for <strong>updating teams</strong></summary>\n\n#### addMembersToTeams\n\nAdd the members to teams.\n\n##### Parameters\n\n- `memberIDs`: List of member IDs to add.\n- `teamKeys`: List of teams to update.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addMembersToTeams",\n    "memberIDs": [\n      "1234a56b7c89d012345e678f"\n    ],\n    "teamKeys": [\n      "example-team-1",\n      "example-team-2"\n    ]\n  }]\n}\n```\n\n#### addAllMembersToTeams\n\nAdd all members to the team. Members that match any of the filters are **excluded** from the update.\n\n##### Parameters\n\n- `teamKeys`: List of teams to update.\n- `filterLastSeen`: (Optional) A JSON object with one of the following formats:\n  - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.\n  - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.\n  - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds.\n- `filterQuery`: (Optional) A string that matches against the members\' emails and names. It is not case sensitive.\n- `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`.\n- `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive.\n- `ignoredMemberIDs`: (Optional) A list of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addAllMembersToTeams",\n    "teamKeys": [\n      "example-team-1",\n      "example-team-2"\n    ],\n    "filterLastSeen": { "never": true }\n  }]\n}\n```\n\n</details>\n',
    successDescription: 'Teams response',
  })
  .input(TeamsPatchInputSchema)
  .output(BulkEditTeamsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TeamsTeamKey = os
  .route({
    method: 'GET',
    path: '/api/v2/teams/{teamKey}',
    tags: ['Teams'],
    summary: 'Get team',
    description:
      'Fetch a team by key.\n\n### Expanding the teams response\nLaunchDarkly supports several fields for expanding the "Get team" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `roleAttributes` includes a list of the role attributes that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,roles` includes the `members` and `roles` fields in the response.\n',
    successDescription: 'Teams response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TeamsTeamKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/teams/{teamKey}',
    tags: ['Teams'],
    summary: 'Delete team',
    description:
      'Delete a team by key. To learn more, read [Deleting teams](https://launchdarkly.com/docs/home/account/delete-teams).',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2TeamsTeamKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/teams/{teamKey}',
    tags: ['Teams'],
    summary: 'Update team',
    description:
      'Perform a partial update to a team. Updating a team uses the semantic patch format.\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating teams. Several of the instructions require one or more member IDs as parameters. The member ID is returned as part of the [List account members](https://launchdarkly.com/docs/api/account-members/get-members) response. It is the `_id` field of each element in the `items` array.\n\n\n<details>\n<summary>Click to expand instructions for <strong>updating teams</strong></summary>\n\n#### addCustomRoles\n\nAdds custom roles to the team. Team members will have these custom roles granted to them.\n\n##### Parameters\n\n- `values`: List of custom role keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addCustomRoles",\n    "values": [ "example-custom-role" ]\n  }]\n}\n```\n\n#### addMembers\n\nAdds members to the team.\n\n##### Parameters\n\n- `values`: List of member IDs to add.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addMembers",\n    "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### addPermissionGrants\n\nAdds permission grants to members for the team. For example, a permission grant could allow a member to act as a team maintainer. A permission grant may have either an `actionSet` or a list of `actions` but not both at the same time. The members do not have to be team members to have a permission grant for the team.\n\n##### Parameters\n\n- `actionSet`: Name of the action set.\n- `actions`: List of actions.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "addPermissionGrants",\n    "actions": [ "updateTeamName", "updateTeamDescription" ],\n    "memberIDs": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### addRoleAttribute\n\nAdds a role attribute to a team. Team members will have these role attribute values scoped for all custom roles granted to them.\n\n##### Parameters\n\n- `key`: The role attribute key to add.\n- `values`: List of role attribute values for that key.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [\n    {\n      "kind": "addRoleAttribute",\n      "key": "testAttribute",\n      "values": ["someNewValue", "someOtherNewValue"]\n    }\n  ]\n}\n```\n\n#### removeCustomRoles\n\nRemoves custom roles from the team. The app will no longer grant these custom roles to the team members.\n\n##### Parameters\n\n- `values`: List of custom role keys.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeCustomRoles",\n    "values": [ "example-custom-role" ]\n  }]\n}\n```\n\n#### removeMembers\n\nRemoves members from the team.\n\n##### Parameters\n\n- `values`: List of member IDs to remove.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removeMembers",\n    "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### removePermissionGrants\n\nRemoves permission grants from members for the team. A permission grant may have either an `actionSet` or a list of `actions` but not both at the same time. The `actionSet` and `actions` must match an existing permission grant.\n\n##### Parameters\n\n- `actionSet`: Name of the action set.\n- `actions`: List of actions.\n- `memberIDs`: List of member IDs.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "removePermissionGrants",\n    "actions": [ "updateTeamName", "updateTeamDescription" ],\n    "memberIDs": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### removeRoleAttribute\n\nRemoves a role attribute from the team.\n\n##### Parameters\n\n- `key`: The role attribute key to remove.\n\nHere\'s an example:\n```json\n{\n  "instructions": [\n    {\n      "kind": "removeRoleAttribute",\n      "key": "testAttribute"\n    }\n  ]\n}\n```\n\n#### replaceMembers\n\nReplaces the existing members of the team with the new members.\n\n##### Parameters\n\n- `values`: List of member IDs of the new members.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceMembers",\n    "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]\n  }]\n}\n```\n\n#### replaceRoleAttributes\n\nReplaces the existing role attributes for the team with new role attributes.\n\n##### Parameters\n\n- `value`: A map of role attribute keys to lists of role attribute values\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "replaceRoleAttributes",\n    "value": {\n      "testAttribute": [ "someNewValue", "someOtherNewValue" ],\n      "projectRoleAttribute": [ "project1", "project2"]\n    }\n  }]\n}\n```\n\n#### updateDescription\n\nUpdates the description of the team.\n\n##### Parameters\n\n- `value`: The new description.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateDescription",\n    "value": "Updated team description"\n  }]\n}\n```\n\n#### updateName\n\nUpdates the name of the team.\n\n##### Parameters\n\n- `value`: The new name.\n\nHere\'s an example:\n\n```json\n{\n  "instructions": [{\n    "kind": "updateName",\n    "value": "Updated team name"\n  }]\n}\n```\n\n#### updateRoleAttribute\n\nUpdates a role attribute on the team. Any existing values for the given key will be replaced with the new values. Team members will have these role attribute values scoped for all custom roles granted to them.\n\n##### Parameters\n\n- `key`: The role attribute key to update.\n- `values`: List of role attribute values for that key.\n\nHere\'s an example:\n```json\n{\n  "instructions": [\n    {\n      "kind": "updateRoleAttribute",\n      "key": "testAttribute",\n      "values": ["someNewValue", "someOtherNewValue"]\n    }\n  ]\n}\n```\n\n</details>\n\n### Expanding the teams response\nLaunchDarkly supports four fields for expanding the "Update team" response. By default, these fields are **not** included in the response.\n\nTo expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:\n\n* `members` includes the total count of members that belong to the team.\n* `roles` includes a paginated list of the custom roles that you have assigned to the team.\n* `projects` includes a paginated list of the projects that the team has any write access to.\n* `maintainers` includes a paginated list of the maintainers that you have assigned to the team.\n\nFor example, `expand=members,roles` includes the `members` and `roles` fields in the response.\n',
    successDescription: 'Teams response',
  })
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
      instructions: InstructionsSchema,
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TeamsTeamKeyMaintainers = os
  .route({
    method: 'GET',
    path: '/api/v2/teams/{teamKey}/maintainers',
    tags: ['Teams'],
    summary: 'Get team maintainers',
    description:
      'Fetch the maintainers that have been assigned to the team. To learn more, read [Managing team maintainers](https://launchdarkly.com/docs/home/account/team-maintainers).',
    successDescription: 'Team maintainers response',
  })
  .input(
    v.object({
      teamKey: v.pipe(v.string(), v.description('The team key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TeamsTeamKeyMembers = os
  .route({
    method: 'POST',
    path: '/api/v2/teams/{teamKey}/members',
    tags: ['Teams'],
    summary: 'Add multiple members to team',
    description:
      'Add multiple members to an existing team by uploading a CSV file of member email addresses. Your CSV file must include email addresses in the first column. You can include data in additional columns, but LaunchDarkly ignores all data outside the first column. Headers are optional. To learn more, read [Manage team members](https://launchdarkly.com/docs/home/account/manage-teams#manage-team-members).\n\n**Members are only added on a `201` response.** A `207` indicates the CSV file contains a combination of valid and invalid entries. A `207` results in no members being added to the team.\n\nOn a `207` response, if an entry contains bad input, the `message` field contains the row number as well as the reason for the error. The `message` field is omitted if the entry is valid.\n\nExample `207` response:\n```json\n{\n  "items": [\n    {\n      "status": "success",\n      "value": "new-team-member@acme.com"\n    },\n    {\n      "message": "Line 2: empty row",\n      "status": "error",\n      "value": ""\n    },\n    {\n      "message": "Line 3: email already exists in the specified team",\n      "status": "error",\n      "value": "existing-team-member@acme.com"\n    },\n    {\n      "message": "Line 4: invalid email formatting",\n      "status": "error",\n      "value": "invalid email format"\n    }\n  ]\n}\n```\n\nMessage | Resolution\n--- | ---\nEmpty row | This line is blank. Add an email address and try again.\nDuplicate entry | This email address appears in the file twice. Remove the email from the file and try again.\nEmail already exists in the specified team | This member is already on your team. Remove the email from the file and try again.\nInvalid formatting | This email address is not formatted correctly. Fix the formatting and try again.\nEmail does not belong to a LaunchDarkly member | The email address doesn\'t belong to a LaunchDarkly account member. Invite them to LaunchDarkly, then re-add them to the team.\n\nOn a `400` response, the `message` field may contain errors specific to this endpoint.\n\nExample `400` response:\n```json\n{\n  "code": "invalid_request",\n  "message": "Unable to process file"\n}\n```\n\nMessage | Resolution\n--- | ---\nUnable to process file | LaunchDarkly could not process the file for an unspecified reason. Review your file for errors and try again.\nFile exceeds 25mb | Break up your file into multiple files of less than 25mbs each.\nAll emails have invalid formatting | None of the email addresses in the file are in the correct format. Fix the formatting and try again.\nAll emails belong to existing team members | All listed members are already on this team. Populate the file with member emails that do not belong to the team and try again.\nFile is empty | The CSV file does not contain any email addresses. Populate the file and try again.\nNo emails belong to members of your LaunchDarkly organization | None of the email addresses belong to members of your LaunchDarkly account. Invite these members to LaunchDarkly, then re-add them to the team.\n',
    successStatus: 201,
    successDescription: 'Team member imports response',
  })
  .input(v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) }))
  .output(TeamImportsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TeamsTeamKeyRoles = os
  .route({
    method: 'GET',
    path: '/api/v2/teams/{teamKey}/roles',
    tags: ['Teams'],
    summary: 'Get team custom roles',
    description:
      'Fetch the custom roles that have been assigned to the team. To learn more, read [Managing team permissions](https://launchdarkly.com/docs/home/account/team-permissions).',
    successDescription: 'Team roles response',
  })
  .input(
    v.object({
      teamKey: v.pipe(v.string(), v.description('The team key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Templates = os
  .route({
    method: 'GET',
    path: '/api/v2/templates',
    tags: ['Workflow templates'],
    summary: 'Get workflow templates',
    description:
      'Get workflow templates belonging to an account, or can optionally return templates_endpoints.workflowTemplateSummariesListingOutputRep when summary query param is true',
    successDescription: 'Workflow templates list response JSON',
  })
  .input(
    v.object({
      summary: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether the entire template object or just a summary should be returned'),
        ),
      ),
      search: v.optional(
        v.pipe(
          v.string(),
          v.description('The substring in either the name or description of a template'),
        ),
      ),
    }),
  )
  .output(WorkflowTemplatesListingOutputRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Templates = os
  .route({
    method: 'POST',
    path: '/api/v2/templates',
    tags: ['Workflow templates'],
    summary: 'Create workflow template',
    description:
      '> ### Workflows are in maintenance mode\n>\n> The workflows feature is in maintenance mode, and is planned for future deprecation at a date not yet specified. We will work with existing customers using workflows to migrate to a replacement solution when deprecation occurs.\n\nCreate a template for a feature flag workflow.\n',
    successStatus: 201,
    successDescription: 'Workflow template response JSON',
  })
  .input(CreateWorkflowTemplateInputSchema)
  .output(WorkflowTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TemplatesTemplateKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/templates/{templateKey}',
    tags: ['Workflow templates'],
    summary: 'Delete workflow template',
    description: 'Delete a workflow template',
    successStatus: 204,
    successDescription: 'Action completed successfully',
  })
  .input(v.object({ templateKey: v.pipe(v.string(), v.description('The template key')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Tokens = os
  .route({
    method: 'GET',
    path: '/api/v2/tokens',
    tags: ['Access tokens'],
    summary: 'List access tokens',
    description: 'Fetch a list of all access tokens.',
    successDescription: 'Access tokens collection response',
  })
  .input(
    v.object({
      showAll: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of access tokens to return in the response. Defaults to 25.'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .output(TokensSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Tokens = os
  .route({
    method: 'POST',
    path: '/api/v2/tokens',
    tags: ['Access tokens'],
    summary: 'Create access token',
    description: 'Create a new access token.',
    successStatus: 201,
    successDescription: 'Access token response',
  })
  .input(AccessTokenPostSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TokensId = os
  .route({
    method: 'GET',
    path: '/api/v2/tokens/{id}',
    tags: ['Access tokens'],
    summary: 'Get access token',
    description: 'Get a single access token by ID.',
    successDescription: 'Access token response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the access token')) }))
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TokensId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/tokens/{id}',
    tags: ['Access tokens'],
    summary: 'Delete access token',
    description: 'Delete an access token by ID.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({ id: v.pipe(v.string(), v.description('The ID of the access token to update')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2TokensId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/tokens/{id}',
    tags: ['Access tokens'],
    summary: 'Patch access token',
    description:
      "Update an access token's settings. Updating an access token uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).",
    successDescription: 'Access token response',
  })
  .input(
    v.object({ id: v.pipe(v.string(), v.description('The ID of the access token to update')) }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TokensIdReset = os
  .route({
    method: 'POST',
    path: '/api/v2/tokens/{id}/reset',
    tags: ['Access tokens'],
    summary: 'Reset access token (legacy)',
    description:
      "Reset an access token's secret key with an optional expiry time for the old key. Use of this legacy handler is discouraged. Patch the `expiry` field on the token directly instead.",
    deprecated: true,
    successDescription: 'Access token response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the access token to update')),
      expiry: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageAiRuns = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/ai-runs',
    tags: ['Account usage (beta)'],
    summary: 'Get AI runs usage',
    description:
      'Get a time series array showing the number of AI runs recorded for your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          ),
        ),
      ),
      sdkType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageClientsideContexts = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/clientside-contexts',
    tags: ['Account usage (beta)'],
    summary: 'Get contexts clientside usage',
    description:
      'Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints. The counts reflect data reported by client-side SDKs.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      contextKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageClientsideMau = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/clientside-mau',
    tags: ['Account usage (beta)'],
    summary: 'Get MAU clientside usage',
    description:
      'Get a time series of the number of context key usages observed by LaunchDarkly in your account, for the primary context kind only. The counts reflect data reported from client-side SDKs.<br/><br/>For past months, the primary context kind is fixed and reflects the last known primary kind for that month. For the current month, it may vary as new primary context kinds are observed.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageDataExportEvents = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/data-export-events',
    tags: ['Account usage (beta)'],
    summary: 'Get data export events usage',
    description:
      "Get a time series array showing the number of data export events from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days. `groupBy=projectId` resolves legacy rows through the account's current environment-to-project mapping and returns `409` instead of a partial series when any successful row remains unattributed. Plain project filtering keeps its current-environment compatibility behavior.",
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      eventKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          ),
        ),
      ),
      destinationKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          ),
        ),
      ),
    }),
  )
  .output(DataExportSeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageEvaluationsProjectKeyEnvironmentKeyFeatureFlagKey = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/evaluations/{projectKey}/{environmentKey}/{featureFlagKey}',
    tags: ['Account usage (beta)'],
    summary: 'Get evaluations usage',
    description:
      'Get time-series arrays of the number of times a flag is evaluated, broken down by the variation that resulted from that evaluation. The granularity of the returned data depends on the length of the requested time range: ranges shorter than two hours return minutely data, ranges shorter than two days return hourly data, and ranges of two days or longer return daily data. Minutely data is retained for 70 days; a range shorter than two hours that starts before then is returned at hourly granularity instead, with the start of the range widened to the containing hour. Ranges that predate available data return an empty series list. If a flag has served many distinct variation values in the requested range, the least recently seen values may be aggregated into a single additional series labeled "Other Variations".',
    successDescription: 'Usage response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageEventsType = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/events/{type}',
    tags: ['Account usage (beta)'],
    summary: 'Get events usage',
    description:
      'Get time-series arrays of the number of times a flag is evaluated, broken down by the variation that resulted from that evaluation. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.',
    successDescription: 'Usage response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageExperimentationEvents = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/experimentation-events',
    tags: ['Account usage (beta)'],
    summary: 'Get experimentation events usage',
    description:
      'Get a time series array showing the number of experimentation events from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      eventKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
          ),
        ),
      ),
      eventKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageExperimentationKeys = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/experimentation-keys',
    tags: ['Account usage (beta)'],
    summary: 'Get experimentation keys usage',
    description:
      'Get a time series array showing the number of experimentation keys from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      experimentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageMau = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/mau',
    tags: ['Account usage (beta)'],
    summary: 'Get MAU usage',
    description:
      'Get a time-series array of the number of monthly active users (MAU) seen by LaunchDarkly from your account. The granularity is always daily.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).',
    deprecated: true,
    successDescription: 'Usage response',
  })
  .input(
    v.object({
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
      project: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
          ),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
          ),
        ),
      ),
      sdktype: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
          ),
        ),
      ),
      sdk: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
          ),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.string(),
          v.description('If specified, filters results to either anonymous or nonanonymous users.'),
        ),
      ),
      groupby: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
          ),
        ),
      ),
      contextKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageMauBycategory = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/mau/bycategory',
    tags: ['Account usage (beta)'],
    summary: 'Get MAU usage by category',
    description:
      'Get time-series arrays of the number of monthly active users (MAU) seen by LaunchDarkly from your account, broken down by the category of users. The category is either `browser`, `mobile`, or `backend`.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).',
    deprecated: true,
    successDescription: 'Usage response',
  })
  .input(
    v.object({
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
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageMauSdks = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/mau/sdks',
    tags: ['Account usage (beta)'],
    summary: 'Get MAU SDKs by type',
    description:
      'Get a list of SDKs. These are all of the SDKs that have connected to LaunchDarkly by monthly active users (MAU) in the requested time period.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).',
    successDescription: 'MAU SDKs response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
          ),
        ),
      ),
      sdktype: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
          ),
        ),
      ),
    }),
  )
  .output(SdkListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageObservabilityErrors = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/observability/errors',
    tags: ['Account usage (beta)'],
    summary: 'Get observability errors usage',
    description:
      'Get time-series arrays of the number of observability errors. Supports `daily` and `monthly` granularity.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageObservabilityLogs = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/observability/logs',
    tags: ['Account usage (beta)'],
    summary: 'Get observability logs usage',
    description:
      'Get time-series arrays of the number of observability logs. Supports `daily` and `monthly` granularity.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageObservabilityMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/observability/metrics',
    tags: ['Account usage (beta)'],
    summary: 'Get observability metrics usage',
    description:
      'Get time-series arrays of the number of observability metrics. Supports `hourly`, `daily`, and `monthly` granularity.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageObservabilitySessions = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/observability/sessions',
    tags: ['Account usage (beta)'],
    summary: 'Get observability sessions usage',
    description:
      'Get time-series arrays of the number of observability sessions. Supports `daily` and `monthly` granularity.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageObservabilityTraces = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/observability/traces',
    tags: ['Account usage (beta)'],
    summary: 'Get observability traces usage',
    description:
      'Get time-series arrays of the number of observability traces. Supports `daily` and `monthly` granularity.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageSdkVersionsAll = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/sdk-versions/all',
    tags: ['Account usage (beta)'],
    summary: 'Get usage details for all SDK versions',
    description:
      'Get detailed SDK version usage data for all versions observed in the last 24 hours in your account. Unlike the `/details` endpoint which returns only the max version per SDK, this endpoint returns all SDK versions for the specified filters. This data is refreshed hourly.<br/><br/>All query parameters are optional, allowing you to filter results as broadly or narrowly as needed.',
    successDescription: 'SDK versions usage response',
  })
  .input(
    v.object({
      environmentId: v.optional(
        v.pipe(v.string(), v.description('Filter to a specific environment ID.')),
      ),
      projectId: v.optional(v.pipe(v.string(), v.description('Filter to a specific project ID.'))),
      sdkName: v.optional(v.pipe(v.string(), v.description('Filter to a specific SDK name.'))),
      sdkType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
          ),
        ),
      ),
      sdkAppId: v.optional(
        v.pipe(v.string(), v.description('Filter to a specific SDK application ID.')),
      ),
      connectionType: v.optional(
        v.pipe(
          v.string(),
          v.description("Filter to a specific connection type (for example, 'direct', 'proxy')."),
        ),
      ),
    }),
  )
  .output(v.array(SdkVersionDetailsRepSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageSdkVersionsDetails = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/sdk-versions/details',
    tags: ['Account usage (beta)'],
    summary: 'Get SDK versions usage details',
    description:
      'Get detailed SDK version usage data for your account, including version information, EOL status, and relay proxy metadata. Refreshed hourly, returns the max version for each SDK observed in the last 24 hours, including those without EOL metadata available.<br/><br/>This endpoint provides comprehensive information about SDK versions in use across your projects and environments.',
    successDescription: 'SDK versions usage response',
  })
  .output(v.array(SdkVersionDetailsRepSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageServersideContexts = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/serverside-contexts',
    tags: ['Account usage (beta)'],
    summary: 'Get contexts serverside usage',
    description:
      'Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints. The counts reflect data reported by server-side SDKs.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      contextKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageServiceConnections = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/service-connections',
    tags: ['Account usage (beta)'],
    summary: 'Get service connections usage',
    description:
      'Get a time series array showing the number of service connection minutes from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      connectionType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
          ),
        ),
      ),
      relayVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          ),
        ),
      ),
      sdkType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
          ),
        ),
      ),
      sdkAppId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepFloatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageStreamsSource = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/streams/{source}',
    tags: ['Account usage (beta)'],
    summary: 'Get stream usage',
    description:
      'Get a time-series array of the number of streaming connections to LaunchDarkly in each time period. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.',
    successDescription: 'Usage response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageStreamsSourceBysdkversion = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/streams/{source}/bysdkversion',
    tags: ['Account usage (beta)'],
    summary: 'Get stream usage by SDK version',
    description:
      'Get multiple series of the number of streaming connections to LaunchDarkly in each time period, separated by SDK type and version. Information about each series is in the metadata array. The granularity of the data depends on the age of the data requested. If the requested range is within the past 2 hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.',
    successDescription: 'Usage response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageStreamsSourceSdkversions = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/streams/{source}/sdkversions',
    tags: ['Account usage (beta)'],
    summary: 'Get stream usage SDK versions',
    description:
      'Get a list of SDK version objects, which contain an SDK name and version. These are all of the SDKs that have connected to LaunchDarkly from your account in the past 60 days.',
    successDescription: 'SDK Versions response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageTotalContexts = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/total-contexts',
    tags: ['Account usage (beta)'],
    summary: 'Get contexts total usage',
    description:
      'Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      contextKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      sdkType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          ),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageTotalMau = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/total-mau',
    tags: ['Account usage (beta)'],
    summary: 'Get MAU total usage',
    description:
      'Get a time series of the number of context key usages observed by LaunchDarkly in your account, for the primary context kind only.<br/><br/>For past months, this reflects the context kind that was most recently marked as primary for that month. For the current month, the context kind may vary as new primary kinds are observed.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      sdkName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          ),
        ),
      ),
      sdkType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          ),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageVegaAi = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/vega-ai',
    tags: ['Account usage (beta)'],
    summary: 'Get Vega AI usage',
    description:
      'Get time-series arrays of the number of Vega AI usage. Supports `daily` and `monthly` granularity.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          ),
        ),
      ),
    }),
  )
  .output(SeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageWarehouseExport = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/warehouse-export',
    tags: ['Account usage (beta)'],
    summary: 'Get warehouse Data Export usage',
    description:
      'Get a time series array showing the number of rows exported to your warehouse Data Export destinations. The supported granularity varies by aggregation type. The maximum time range is 365 days.',
    successDescription: 'Usage response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          ),
        ),
      ),
      projectKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          ),
        ),
      ),
      environmentKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          ),
        ),
      ),
      destinationKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
          ),
        ),
      ),
      destination: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
          ),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
          ),
        ),
      ),
      aggregationType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          ),
        ),
      ),
      granularity: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          ),
        ),
      ),
    }),
  )
  .output(DataExportSeriesListRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserSearchProjectKeyEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/user-search/{projectKey}/{environmentKey}',
    tags: ['Users'],
    summary: 'Find users',
    description:
      '> ### Use contexts instead\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Search for contexts](https://launchdarkly.com/docs/api/contexts/search-contexts) instead of this endpoint.\n\nSearch users in LaunchDarkly based on their last active date, a user attribute filter set, or a search query.\n\nAn example user attribute filter set is `filter=firstName:Anna,activeTrial:false`. This matches users that have the user attribute `firstName` set to `Anna`, that also have the attribute `activeTrial` set to `false`.\n\nTo paginate through results, follow the `next` link in the `_links` object. To learn more, read [Representations](https://launchdarkly.com/docs/api#representations).\n',
    deprecated: true,
    successDescription: 'Users collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersProjectKeyEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{projectKey}/{environmentKey}',
    tags: ['Users'],
    summary: 'List users',
    description:
      '> ### Use contexts instead\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Search for contexts](https://launchdarkly.com/docs/api/contexts/search-contexts) instead of this endpoint.\n\nList all users in the environment. Includes the total count of users. This is useful for exporting all users in the system for further analysis.\n\nEach page displays users up to a set `limit`. The default is 20. To page through, follow the `next` link in the `_links` object. To learn more, read [Representations](https://launchdarkly.com/docs/api#representations).\n',
    deprecated: true,
    successDescription: 'Users collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersProjectKeyEnvironmentKeyUserKey = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{projectKey}/{environmentKey}/{userKey}',
    tags: ['Users'],
    summary: 'Get user',
    description:
      '> ### Use contexts instead\n>\n> After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get contexts](https://launchdarkly.com/docs/api/contexts/get-contexts) instead of this endpoint.\n\nGet a user by key. The `user` object contains all attributes sent in `variation` calls for that key.\n',
    deprecated: true,
    successDescription: 'User response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      userKey: v.pipe(v.string(), v.description('The user key')),
    }),
  )
  .output(UserRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlags = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{projectKey}/{environmentKey}/{userKey}/flags',
    tags: ['User settings'],
    summary: 'List flag settings for user',
    description:
      "Get the current flag settings for a given user. <br /><br />The `_value` is the flag variation that the user receives. The `setting` indicates whether you've explicitly targeted a user to receive a particular variation. For example, if you have turned off a feature flag for a user, this setting will be `false`. The example response indicates that the user `Abbie_Braun` has the `sort.order` flag enabled and the `alternate.page` flag disabled, and that the user has not been explicitly targeted to receive a particular variation.",
    deprecated: true,
    successDescription: 'User flag settings collection response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      userKey: v.pipe(v.string(), v.description('The user key')),
    }),
  )
  .output(UserFlagSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{projectKey}/{environmentKey}/{userKey}/flags/{featureFlagKey}',
    tags: ['User settings'],
    summary: 'Get flag setting for user',
    description:
      "Get a single flag setting for a user by flag key. <br /><br />The `_value` is the flag variation that the user receives. The `setting` indicates whether you've explicitly targeted a user to receive a particular variation. For example, if you have turned off a feature flag for a user, this setting will be `false`. The example response indicates that the user `Abbie_Braun` has the `sort.order` flag enabled.",
    deprecated: true,
    successDescription: 'User flag settings response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      userKey: v.pipe(v.string(), v.description('The user key')),
      featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
    }),
  )
  .output(UserFlagSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersProjectKeyEnvironmentKeyUserKeyFlagsFeatureFlagKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{projectKey}/{environmentKey}/{userKey}/flags/{featureFlagKey}',
    tags: ['User settings'],
    summary: 'Update flag settings for user',
    description:
      "Enable or disable a feature flag for a user based on their key.\n\nOmitting the `setting` attribute from the request body, or including a `setting` of `null`, erases the current setting for a user.\n\nIf you previously patched the flag, and the patch included the user's data, LaunchDarkly continues to use that data. If LaunchDarkly has never encountered the user's key before, it calculates the flag values based on the user key alone.\n",
    deprecated: true,
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{projectKey}/{userKey}/expiring-user-targets/{environmentKey}',
    tags: ['User settings'],
    summary: 'Get expiring dates on flags for user',
    description: 'Get a list of flags for which the given user is scheduled for removal.',
    deprecated: true,
    successDescription: 'Expiring user target response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      userKey: v.pipe(v.string(), v.description('The user key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
    }),
  )
  .output(ExpiringUserTargetGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2UsersProjectKeyUserKeyExpiringUserTargetsEnvironmentKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/users/{projectKey}/{userKey}/expiring-user-targets/{environmentKey}',
    tags: ['User settings'],
    summary: 'Update expiring user target for flags',
    description:
      "Schedule the specified user for removal from individual targeting on one or more flags. The user must already be individually targeted for each flag.\n\nYou can add, update, or remove a scheduled removal date. You can only schedule a user for removal on a single variation per flag.\n\nUpdating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating expiring user targets.\n\n<details>\n<summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>\n\n#### addExpireUserTargetDate\n\nAdds a date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `flagKey`: The flag key\n* `variationId`: ID of a variation on the flag\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag.\n\n#### updateExpireUserTargetDate\n\nUpdates the date and time that LaunchDarkly will remove the user from the flag's individual targeting.\n\n##### Parameters\n\n* `flagKey`: The flag key\n* `variationId`: ID of a variation on the flag\n* `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag.\n* `version`: The version of the expiring user target to update. If included, update will fail if version doesn't match current version of the expiring user target.\n\n#### removeExpireUserTargetDate\n\nRemoves the scheduled removal of the user from the flag's individual targeting. The user will remain part of the flag's individual targeting until explicitly removed, or until another removal is scheduled.\n\n##### Parameters\n\n* `flagKey`: The flag key\n* `variationId`: ID of a variation on the flag\n\n</details>\n",
    deprecated: true,
    successDescription: 'Expiring user target response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Versions = os
  .route({
    method: 'GET',
    path: '/api/v2/versions',
    tags: ['Other'],
    summary: 'Get version information',
    description:
      'Get the latest API version, the list of valid API versions in ascending order, and the version being used for this request. These are all in the external, date-based format.',
    successDescription: 'Versions information response',
  })
  .output(VersionsRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Webhooks = os
  .route({
    method: 'GET',
    path: '/api/v2/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
    description: 'Fetch a list of all webhooks.',
    successDescription: 'Webhooks response',
  })
  .output(WebhooksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Webhooks = os
  .route({
    method: 'POST',
    path: '/api/v2/webhooks',
    tags: ['Webhooks'],
    summary: 'Creates a webhook',
    description: 'Create a new webhook.',
    successDescription: 'Webhook response',
  })
  .input(WebhookPostSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2WebhooksId = os
  .route({
    method: 'GET',
    path: '/api/v2/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get webhook',
    description: 'Get a single webhook by ID.',
    successDescription: 'Webhook response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook')) }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete webhook',
    description: 'Delete a webhook by ID.',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook to delete')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2WebhooksId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update webhook',
    description:
      "Update a webhook's settings. Updating webhook settings uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).",
    successDescription: 'Webhook response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook to update')) }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Tags = os
  .route({
    method: 'GET',
    path: '/api/v2/tags',
    tags: ['Tags'],
    summary: 'List tags',
    description: 'Get a list of tags.',
    successDescription: 'Tag collection response',
  })
  .input(
    v.object({
      kind: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      pre: v.optional(v.string()),
      archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      asOf: v.optional(v.string()),
    }),
  )
  .output(TagsCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsageDataExportEventsProjectsRanking = os
  .route({
    method: 'GET',
    path: '/api/v2/usage/data-export-events/projects/ranking',
    tags: ['Account usage (beta)'],
    summary: 'Rank Streaming usage by project',
    description:
      "Rank projects with usage in the requested range by successful Streaming transfers. Legacy rows are attributed through the account's complete current environment-to-project mapping. If any successful row remains unattributed after resolution, the operation returns `409` instead of a partial ranking. The result limit does not cap the account-wide project universe or environment mapping. This source-specific operation does not provide Combined or Warehouse ranking.",
    successDescription: 'Bounded project ranking',
  })
  .input(
    v.object({
      from: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      source: v.optional(v.optional(v.string(), 'streaming')),
      dimension: v.optional(v.optional(v.string(), 'project')),
      projectKey: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      search: v.optional(v.string()),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
    }),
  )
  .output(DataExportProjectRankingRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/targeting',
    tags: ['AgentControl'],
    summary: "Show an agent config's targeting",
    description: "Retrieves a specific agent config's targeting by its key",
    successDescription: 'Successful response',
  })
  .input(v.object({ projectKey: v.string(), configKey: v.string() }))
  .output(AIConfigTargetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiConfigsConfigKeyTargeting = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/targeting',
    tags: ['AgentControl'],
    summary: 'Update agent config targeting',
    description:
      'Perform a partial update to an agent config\'s targeting. The request body must be a valid semantic patch.\n\n### Using semantic patches on an agent config\n\nTo make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).\n\nThe body of a semantic patch request for updating an agent config\'s targeting takes the following properties:\n\n* `comment` (string): (Optional) A description of the update.\n* `environmentKey` (string): The key of the LaunchDarkly environment.\n* `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object. The body of a single semantic patch can contain many different instructions.\n\n### Instructions\n\nSemantic patch requests support the following `kind` instructions for updating agent configs.\n\n<details>\n<summary>Click to expand instructions for <strong>working with targeting and variations</strong> for agent configs</summary>\n\n#### addClauses\n\nAdds the given clauses to the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the agent config.\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n  "environmentKey": "environment-key-123abc",\n  "instructions": [{\n    "kind": "addClauses",\n    "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n    "clauses": [{\n      "contextKind": "user",\n      "attribute": "country",\n      "op": "in",\n      "negate": false,\n      "values": ["USA", "Canada"]\n    }]\n  }]\n}\n```\n\n#### addRule\n\nAdds a new targeting rule to the agent config. The rule may contain `clauses` and serve the variation that `variationId` indicates, or serve a percentage rollout that `rolloutWeights`, `rolloutBucketBy`, and `rolloutContextKind` indicate.\n\nIf you set `beforeRuleId`, this adds the new rule before the indicated rule. Otherwise, adds the new rule to the end of the list.\n\n##### Parameters\n\n- `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n- `beforeRuleId`: (Optional) ID of a rule.\n- Either\n- `variationId`: ID of a variation.\n\nor\n\n- `rolloutWeights`: (Optional) Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addRule",\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n  "clauses": [{\n    "contextKind": "organization",\n    "attribute": "located_in",\n    "op": "in",\n    "negate": false,\n    "values": ["Sweden", "Norway"]\n  }]\n}]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addRule",\n  "clauses": [{\n    "contextKind": "organization",\n    "attribute": "located_in",\n    "op": "in",\n    "negate": false,\n    "values": ["Sweden", "Norway"]\n  }],\n  "rolloutContextKind": "organization",\n  "rolloutWeights": {\n    "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n    "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n  }\n}]\n}\n```\n\n#### addTargets\n\nAdds context keys to the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Returns an error if this causes the agent config to target the same context key in multiple variations.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addTargets",\n  "values": ["context-key-123abc", "context-key-456def"],\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\n#### addValuesToClause\n\nAdds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule in the agent config.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "addValuesToClause",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n  "values": ["beta_testers"]\n}]\n}\n```\n\n#### clearTargets\n\nRemoves all individual targets from the variation that `variationId` specifies. This includes both user and non-user targets.\n\n##### Parameters\n\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "clearTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### removeClauses\n\nRemoves the clauses specified by `clauseIds` from the rule indicated by `ruleId`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `clauseIds`: Array of IDs of clauses in the rule.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "removeClauses",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]\n}]\n}\n```\n\n#### removeRule\n\nRemoves the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "removeRule", "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" } ]\n}\n```\n\n#### removeTargets\n\nRemoves context keys from the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Does nothing if the flag does not target the context keys.\n\n##### Parameters\n\n- `values`: List of context keys.\n- `contextKind`: (Optional) Context kind to target, defaults to `user`\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "removeTargets",\n  "values": ["context-key-123abc", "context-key-456def"],\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\n#### removeValuesFromClause\n\nRemoves `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `clauseId`: ID of a clause in that rule.\n- `values`: Array of strings, case sensitive.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "removeValuesFromClause",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",\n  "values": ["beta_testers"]\n}]\n}\n```\n\n#### reorderRules\n\nRearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules on the agent config.\n\n##### Parameters\n\n- `ruleIds`: Array of IDs of all rules.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "reorderRules",\n  "ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]\n}]\n}\n```\n\n#### replaceRules\n\nRemoves all targeting rules for the agent config and replaces them with the list you provide.\n\n##### Parameters\n\n- `rules`: A list of rules.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [\n  {\n    "kind": "replaceRules",\n    "rules": [\n      {\n        "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n        "description": "My new rule",\n        "clauses": [\n          {\n            "contextKind": "user",\n            "attribute": "segmentMatch",\n            "op": "segmentMatch",\n            "values": ["test"]\n          }\n        ]\n      }\n    ]\n  }\n]\n}\n```\n\n#### replaceTargets\n\nRemoves all existing targeting and replaces it with the list of targets you provide.\n\n##### Parameters\n\n- `targets`: A list of context targeting. Each item in the list includes an optional `contextKind` that defaults to `user`, a required `variationId`, and a required list of `values`.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [\n  {\n    "kind": "replaceTargets",\n    "targets": [\n      {\n        "contextKind": "user",\n        "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",\n        "values": ["user-key-123abc"]\n      },\n      {\n        "contextKind": "device",\n        "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",\n        "values": ["device-key-456def"]\n      }\n    ]\n  }\n]\n}\n```\n\n#### updateClause\n\nReplaces the clause indicated by `ruleId` and `clauseId` with `clause`.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `clauseId`: ID of a clause in that rule.\n- `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateClause",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",\n  "clause": {\n    "contextKind": "user",\n    "attribute": "country",\n    "op": "in",\n    "negate": false,\n    "values": ["Mexico", "Canada"]\n  }\n}]\n}\n```\n\n#### updateDefaultVariation\n\nUpdates the default on or off variation of the agent config.\n\n##### Parameters\n\n- `onVariationValue`: (Optional) The value of the variation of the new on variation.\n- `offVariationValue`: (Optional) The value of the variation of the new off variation\n\nHere\'s an example:\n\n```json\n{\n"instructions": [ { "kind": "updateDefaultVariation", "OnVariationValue": true, "OffVariationValue": false } ]\n}\n```\n\n#### updateFallthroughVariationOrRollout\n\nUpdates the default or "fallthrough" rule for the agent config, which the agent config serves when a context matches none of the targeting rules. The rule can serve either the variation that `variationId` indicates, or a percentage rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `variationId`: ID of a variation.\n\nor\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example that uses a `variationId`:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateFallthroughVariationOrRollout",\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\nHere\'s an example that uses a percentage rollout:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateFallthroughVariationOrRollout",\n  "rolloutContextKind": "user",\n  "rolloutWeights": {\n    "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation\n    "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation\n  }\n}]\n}\n```\n\n#### updateOffVariation\n\nUpdates the default off variation to `variationId`. The agent config serves the default off variation when the agent config\'s targeting is **Off**.\n\n##### Parameters\n\n- `variationId`: ID of a variation.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "updateOffVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ]\n}\n```\n\n#### updateRuleDescription\n\nUpdates the description of the targeting rule.\n\n##### Parameters\n\n- `description`: The new human-readable description for this rule.\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the agent config.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateRuleDescription",\n  "description": "New rule description",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"\n}]\n}\n```\n\n#### updateRuleTrackEvents\n\nUpdates whether or not LaunchDarkly tracks events for the agent config associated with this rule.\n\n##### Parameters\n\n- `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the agent config.\n- `trackEvents`: Whether or not events are tracked.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateRuleTrackEvents",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "trackEvents": true\n}]\n}\n```\n\n#### updateRuleVariationOrRollout\n\nUpdates what `ruleId` serves when its clauses evaluate to true. The rule can serve either the variation that `variationId` indicates, or a percent rollout that `rolloutWeights` and `rolloutBucketBy` indicate.\n\n##### Parameters\n\n- `ruleId`: ID of a rule.\n- `variationId`: ID of a variation.\n\nor\n\n- `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000).\n- `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.\n- `rolloutContextKind`: (Optional) Context kind, defaults to `user`\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [{\n  "kind": "updateRuleVariationOrRollout",\n  "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",\n  "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00"\n}]\n}\n```\n\n#### updateTrackEvents\n\nUpdates whether or not LaunchDarkly tracks events for the agent config, for all rules.\n\n##### Parameters\n\n- `trackEvents`: Whether or not events are tracked.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "updateTrackEvents", "trackEvents": true } ]\n}\n```\n\n#### updateTrackEventsFallthrough\n\nUpdates whether or not LaunchDarkly tracks events for the agent config, for the default rule.\n\n##### Parameters\n\n- `trackEvents`: Whether or not events are tracked.\n\nHere\'s an example:\n\n```json\n{\n"environmentKey": "environment-key-123abc",\n"instructions": [ { "kind": "updateTrackEventsFallthrough", "trackEvents": true } ]\n}\n```\n</details>\n',
    successDescription: 'Agent config targeting updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigs = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs',
    tags: ['AgentControl'],
    summary: 'List agent configs',
    description: 'Get a list of all agent configs in the given project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      sort: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
    }),
  )
  .output(AIConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiConfigs = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-configs',
    tags: ['AgentControl'],
    summary: 'Create new agent config',
    description: 'Create a new agent config within the given project.',
    successStatus: 201,
    successDescription: 'Agent config created',
  })
  .input(
    v.object({
      projectKey: v.string(),
      description: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('A description of the agent config')),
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
      mode: v.optional(
        v.pipe(
          v.optional(v.picklist(['agent', 'completion', 'judge']), 'completion'),
          v.description('The agent config mode'),
        ),
      ),
      name: v.pipe(v.string(), v.description('A human-readable name for the agent config')),
      tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for this resource'))),
      viewKeys: v.optional(
        v.pipe(v.array(v.string()), v.description('Keys of the views to add the agent config to')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsConfigKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}',
    tags: ['AgentControl'],
    summary: 'Get agent config',
    description: 'Retrieve a specific agent config by its key.',
    successDescription: 'Agent config found',
  })
  .input(v.object({ projectKey: v.string(), configKey: v.string() }))
  .output(AIConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiConfigsConfigKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}',
    tags: ['AgentControl'],
    summary: 'Delete agent config',
    description: 'Delete an existing agent config.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), configKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiConfigsConfigKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}',
    tags: ['AgentControl'],
    summary: 'Update agent config',
    description:
      'Edit an existing agent config.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nHere\'s an example:\n  ```\n    {\n      "description": "Example updated description",\n      "tags": ["new-tag"]\n    }\n  ```\n',
    successDescription: 'Agent config updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiConfigsConfigKeyVariations = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/variations',
    tags: ['AgentControl'],
    summary: 'Create agent config variation',
    description:
      'Create a new variation for a given agent config.\n\nThe <code>model</code> in the request body requires a <code>modelName</code> and <code>parameters</code>, for example:\n\n```\n  "model": {\n    "modelName": "claude-3-opus-20240229",\n    "parameters": {\n      "max_tokens": 1024\n    }\n  }\n```\n',
    successStatus: 201,
    successDescription: 'Agent config variation created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/variations/{variationKey}',
    tags: ['AgentControl'],
    summary: 'Get agent config variation',
    description:
      'Get an agent config variation by key. The response includes all variation versions for the given variation key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }))
  .output(AIConfigVariationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/variations/{variationKey}',
    tags: ['AgentControl'],
    summary: 'Delete agent config variation',
    description: 'Delete a specific variation of an agent config by config key and variation key.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiConfigsConfigKeyVariationsVariationKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/variations/{variationKey}',
    tags: ['AgentControl'],
    summary: 'Update agent config variation',
    description:
      'Edit an existing variation of an agent config. This creates a new version of the variation.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nIf the variation is in use in a project environment where approval settings require review for this agent config, this endpoint returns 403 and the change must be submitted through an approval request.\n\nHere\'s an example:\n```\n  {\n    "messages": [\n      {\n        "role": "system",\n        "content": "The new message"\n      }\n    ]\n  }\n```\n',
    successDescription: 'Agent config variation updated',
  })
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
        v.pipe(v.string(), v.description('Human-readable description of what this patch changes')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsQuickStats = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/quick-stats',
    tags: ['AgentControl'],
    summary: 'Get agent config quick stats',
    description: 'Retrieve aggregate quick stats for agent configs in a project.',
    successDescription: 'Quick stats computed',
  })
  .input(v.object({ projectKey: v.string(), env: v.string() }))
  .output(QuickStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/metrics',
    tags: ['AgentControl'],
    summary: 'Get agent config metrics',
    description: 'Retrieve usage metrics for an agent config by config key.',
    successDescription: 'Metrics computed',
  })
  .input(
    v.object({
      projectKey: v.string(),
      configKey: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      env: v.string(),
      contextKind: v.optional(v.string()),
      contextKey: v.optional(v.string()),
      includeShadow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(MetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsConfigKeyMetricsByVariation = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/{configKey}/metrics-by-variation',
    tags: ['AgentControl'],
    summary: 'Get agent config metrics by variation',
    description:
      'Retrieve usage metrics for an agent config by config key, with results split by variation.',
    successDescription: 'Metrics computed',
  })
  .input(
    v.object({
      projectKey: v.string(),
      configKey: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      env: v.string(),
      contextKind: v.optional(v.string()),
      contextKey: v.optional(v.string()),
      includeShadow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(MetricsByVariationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs/restricted',
    tags: ['AgentControl'],
    summary: 'Add AI models to the restricted list',
    description:
      'Add AI models, by key, to the restricted list. Keys are included in the response from the [List AI model configs](https://launchdarkly.com/docs/api/agent-control/list-model-configs) endpoint.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsRestricted = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs/restricted',
    tags: ['AgentControl'],
    summary: 'Remove AI models from the restricted list',
    description: 'Remove AI models, by key, from the restricted list.',
    successStatus: 204,
    successDescription: 'No content',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsModelConfigs = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs',
    tags: ['AgentControl'],
    summary: 'List AI model configs',
    description: 'Get all AI model configs for a project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      restricted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.string()),
      filter: v.optional(v.string()),
    }),
  )
  .output(v.array(ModelConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiConfigsModelConfigs = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs',
    tags: ['AgentControl'],
    summary: 'Create an AI model config',
    description:
      'Create an AI model config. You can use this in any variation for any config in your project.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs/{modelConfigKey}',
    tags: ['AgentControl'],
    summary: 'Get AI model config',
    description:
      'Get an AI model config by key. Specify a version to retrieve a historical custom model config version. Global model configs accept version 0 or 1 and return their current representation.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      modelConfigKey: v.string(),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(ModelConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs/{modelConfigKey}',
    tags: ['AgentControl'],
    summary: 'Delete an AI model config',
    description: 'Delete an AI model config.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), modelConfigKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs/{modelConfigKey}',
    tags: ['AgentControl'],
    summary: 'Update an AI model config',
    description: 'Update an AI model config.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsModelConfigsModelConfigKeyVersions = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/model-configs/{modelConfigKey}/versions',
    tags: ['AgentControl'],
    summary: 'List AI model config versions',
    description:
      'Get a paginated list of all available versions of an AI model config, ordered from newest to oldest. Global model configs return their single current representation.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      modelConfigKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ModelConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiTools = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-tools',
    tags: ['AgentControl'],
    summary: 'List AI tools',
    description: 'Get a list of all AI tools in the given project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      sort: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
    }),
  )
  .output(AIToolsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiTools = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-tools',
    tags: ['AgentControl'],
    summary: 'Create an AI tool',
    description: 'Create an AI tool',
    successStatus: 201,
    successDescription: 'AI tool created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiToolsToolKeyVersions = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-tools/{toolKey}/versions',
    tags: ['AgentControl'],
    summary: 'List AI tool versions',
    description: 'Get a list of all versions of an AI tool in the given project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      toolKey: v.string(),
      sort: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AIToolsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiToolsToolKeyReferences = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-tools/{toolKey}/references',
    tags: ['AgentControl'],
    summary: 'List AI tool references',
    description:
      'Get all AgentControl config variations that currently reference this tool, and every agent skill version that pins it. The same `limit` and `offset` apply to `items` and to `skills`, and each list is paged on its own. The pagination links follow whichever list has more entries, so keep requesting `next` until both lists are complete, or use `totalCount` and `skillsTotalCount`.',
    successDescription: 'AI tool references',
  })
  .input(
    v.object({
      projectKey: v.string(),
      toolKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ToolReferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiToolsToolKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-tools/{toolKey}',
    tags: ['AgentControl'],
    summary: 'Get AI tool',
    description: 'Retrieve a specific AI tool by its key.',
    successDescription: 'AI tool found',
  })
  .input(v.object({ projectKey: v.string(), toolKey: v.string() }))
  .output(AIToolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiToolsToolKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-tools/{toolKey}',
    tags: ['AgentControl'],
    summary: 'Delete AI tool',
    description: 'Delete an existing AI tool.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), toolKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiToolsToolKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-tools/{toolKey}',
    tags: ['AgentControl'],
    summary: 'Update AI tool',
    description: 'Edit an existing AI tool.',
    successDescription: 'AI tool updated',
  })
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
          v.description('Replaces the tags on the tool. Tags can be used in custom role policies.'),
          v.metadata({ examples: [['support']] }),
        ),
      ),
    }),
  )
  .output(AIToolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippets = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets',
    tags: ['AgentControl'],
    summary: 'List prompt snippets',
    description: 'Get a list of all prompt snippets in the given project.',
    successDescription: 'Prompt snippets list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
    }),
  )
  .output(PromptSnippetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiConfigsPromptSnippets = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets',
    tags: ['AgentControl'],
    summary: 'Create a prompt snippet',
    description: 'Create a new prompt snippet within the given project.',
    successStatus: 201,
    successDescription: 'Prompt snippet created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets/{snippetKey}',
    tags: ['AgentControl'],
    summary: 'Get a prompt snippet',
    description: 'Retrieve a specific prompt snippet by its key.',
    successDescription: 'Prompt snippet found',
  })
  .input(v.object({ projectKey: v.string(), snippetKey: v.string() }))
  .output(PromptSnippetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets/{snippetKey}',
    tags: ['AgentControl'],
    summary: 'Delete a prompt snippet',
    description: 'Delete an existing prompt snippet.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), snippetKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets/{snippetKey}',
    tags: ['AgentControl'],
    summary: 'Update a prompt snippet',
    description: 'Update an existing prompt snippet. Creates a new version of the snippet.',
    successDescription: 'Prompt snippet updated',
  })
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
      text: v.optional(v.pipe(v.string(), v.description('The text content of the prompt snippet'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyReferences = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets/{snippetKey}/references',
    tags: ['AgentControl'],
    summary: 'List prompt snippet references',
    description: 'Get all config variations that currently reference this prompt snippet.',
    successDescription: 'Prompt snippet references',
  })
  .input(
    v.object({
      projectKey: v.string(),
      snippetKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SnippetReferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsPromptSnippetsSnippetKeyVersions = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/prompt-snippets/{snippetKey}/versions',
    tags: ['AgentControl'],
    summary: 'List prompt snippet versions',
    description:
      'Get all versions of a prompt snippet in the given project, ordered by version descending.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      snippetKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PromptSnippetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsSkills = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills',
    tags: ['AgentControl'],
    summary: 'List agent skills',
    description: 'Get a list of all agent skills in the given project.',
    successDescription: 'Agent skills list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(AgentSkillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAiConfigsSkills = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills',
    tags: ['AgentControl'],
    summary: 'Create an agent skill',
    description: 'Create a new agent skill within the given project.',
    successStatus: 201,
    successDescription: 'Agent skill created',
  })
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
          v.metadata({ examples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]] }),
        ),
      ),
    }),
  )
  .output(AgentSkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills/{skillKey}',
    tags: ['AgentControl'],
    summary: 'Get an agent skill',
    description: 'Retrieve a specific agent skill by its key.',
    successDescription: 'Agent skill found',
  })
  .input(v.object({ projectKey: v.string(), skillKey: v.string() }))
  .output(AgentSkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills/{skillKey}',
    tags: ['AgentControl'],
    summary: 'Delete an agent skill',
    description: 'Delete an agent skill, including all of its versions.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), skillKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAiConfigsSkillsSkillKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills/{skillKey}',
    tags: ['AgentControl'],
    summary: 'Update an agent skill',
    description: 'Update an existing agent skill. Creates a new version of the skill.',
    successDescription: 'Agent skill updated',
  })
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
          v.metadata({ examples: [[{ key: 'get-weather', version: 1 }, { key: 'search-docs' }]] }),
        ),
      ),
    }),
  )
  .output(AgentSkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyReferences = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills/{skillKey}/references',
    tags: ['AgentControl'],
    summary: 'List agent skill references',
    description: 'Get all config variations that currently reference this agent skill.',
    successDescription: 'Agent skill references',
  })
  .input(
    v.object({
      projectKey: v.string(),
      skillKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AgentSkillReferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAiConfigsSkillsSkillKeyVersions = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/ai-configs/skills/{skillKey}/versions',
    tags: ['AgentControl'],
    summary: 'List agent skill versions',
    description:
      'Get all versions of an agent skill in the given project, ordered by version descending.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      skillKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AgentSkillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentGraphs = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-graphs',
    tags: ['AgentControl'],
    summary: 'List agent graphs',
    description:
      'Get a list of all agent graphs in the given project. Returns metadata only, without edge data.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
    }),
  )
  .output(AgentGraphsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAgentGraphs = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/agent-graphs',
    tags: ['AgentControl'],
    summary: 'Create new agent graph',
    description: 'Create a new agent graph within the given project.',
    successStatus: 201,
    successDescription: 'Agent graph created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentGraphsGraphKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-graphs/{graphKey}',
    tags: ['AgentControl'],
    summary: 'Get agent graph',
    description: 'Retrieve a specific agent graph by its key, including its edges.',
    successDescription: 'Agent graph found',
  })
  .input(v.object({ projectKey: v.string(), graphKey: v.string() }))
  .output(AgentGraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAgentGraphsGraphKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/agent-graphs/{graphKey}',
    tags: ['AgentControl'],
    summary: 'Delete agent graph',
    description: 'Delete an existing agent graph and all of its edges.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), graphKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAgentGraphsGraphKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/agent-graphs/{graphKey}',
    tags: ['AgentControl'],
    summary: 'Update agent graph',
    description:
      'Edit an existing agent graph.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nIf the update includes `rootConfigKey` or `edges`, both must be present and will be treated as full replacements.\n',
    successDescription: 'Agent graph updated',
  })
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
          v.description('The config key of the root node. If present, edges must also be present.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentOptimizations = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-optimizations',
    tags: ['AgentControl'],
    summary: 'List agent optimizations',
    description:
      'Get a list of all agent optimizations in the given project.\n\n### Filtering optimizations\n\nThe `filter` parameter supports the following fields and operators:\n\n- `query` with the `equals` operator: case-insensitive substring match on the optimization key, label, or AgentControl config key.\n- `aiConfigKey` with the `equals` operator: exact match on the key of the AgentControl config being optimized.\n\nSeparate multiple fields with a comma, for example `filter=aiConfigKey equals "my-agent",query equals "tone"`.\n',
    successDescription: 'Agent optimizations list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
    }),
  )
  .output(AgentOptimizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAgentOptimizations = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/agent-optimizations',
    tags: ['AgentControl'],
    summary: 'Create agent optimization',
    description: 'Create a new agent optimization within the given project.',
    successStatus: 201,
    successDescription: 'Agent optimization created',
  })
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
      metricKey: v.optional(v.pipe(v.string(), v.description('The key of the metric to optimize'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}',
    tags: ['AgentControl'],
    summary: 'Get an agent optimization',
    description: 'Retrieve a specific agent optimization by its key.',
    successDescription: 'Agent optimization found',
  })
  .input(v.object({ projectKey: v.string(), optimizationKey: v.string() }))
  .output(AgentOptimizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}',
    tags: ['AgentControl'],
    summary: 'Delete an agent optimization',
    description: 'Delete an existing agent optimization.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), optimizationKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}',
    tags: ['AgentControl'],
    summary: 'Update an agent optimization',
    description:
      'Update an existing agent optimization. Creates a new version of the optimization.',
    successDescription: 'Agent optimization updated',
  })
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
      metricKey: v.optional(v.pipe(v.string(), v.description('The key of the metric to optimize'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/results',
    tags: ['AgentControl'],
    summary: 'List latest agent optimization result per run',
    description: 'Get the most recent result for each unique run of an agent optimization.',
    successDescription: 'Agent optimization results list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      optimizationKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AgentOptimizationResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResults = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/results',
    tags: ['AgentControl'],
    summary: 'Create agent optimization result',
    description: 'Create a new result for an agent optimization run.',
    successStatus: 201,
    successDescription: 'Agent optimization result created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyAllResults = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/all-results',
    tags: ['AgentControl'],
    summary: 'List all agent optimization results across versions',
    description: 'Get all results across all versions of an agent optimization.',
    successDescription: 'Agent optimization results list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      optimizationKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AgentOptimizationResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRuns = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/runs',
    tags: ['AgentControl'],
    summary: 'List agent optimization runs',
    description:
      'Get one run summary per distinct run_id across all versions of an agent optimization config, ordered by created_at DESC.',
    successDescription: 'Agent optimization run list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      optimizationKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AgentOptimizationRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/runs/{runId}',
    tags: ['AgentControl'],
    summary: 'Delete an agent optimization run',
    description:
      'Delete all results for a specific run of an agent optimization. Returns a 404 if the optimization does not exist or if the run has no results. A run whose results have already been deleted is indistinguishable from a run that never existed, so repeating this request also returns a 404.',
    successStatus: 204,
    successDescription: 'No content',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyRunsRunIdResults = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/runs/{runId}/results',
    tags: ['AgentControl'],
    summary: 'List agent optimization results for a run',
    description:
      'Get all results for a specific run of an agent optimization, sorted by iteration descending.',
    successDescription: 'Agent optimization results for run',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyAgentOptimizationsOptimizationKeyResultsResultId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/agent-optimizations/{optimizationKey}/results/{resultId}',
    tags: ['AgentControl'],
    summary: 'Update an agent optimization result',
    description:
      'Update status, activity, and AI request metadata fields on an agent optimization result.',
    successDescription: 'Agent optimization result updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Announcements = os
  .route({
    method: 'GET',
    path: '/api/v2/announcements',
    tags: ['Announcements'],
    summary: 'Get announcements',
    description: 'Get announcements',
    successDescription: 'Announcement response',
  })
  .input(
    v.object({
      status: v.optional(v.picklist(['active', 'inactive', 'scheduled'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(GetAnnouncementsPublic200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Announcements = os
  .route({
    method: 'POST',
    path: '/api/v2/announcements',
    tags: ['Announcements'],
    summary: 'Create an announcement',
    description: 'Create an announcement',
    successStatus: 201,
    successDescription: 'Created announcement',
  })
  .input(CreateAnnouncementBodySchema)
  .output(AnnouncementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AnnouncementsAnnouncementId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/announcements/{announcementId}',
    tags: ['Announcements'],
    summary: 'Delete an announcement',
    description: 'Delete an announcement',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ announcementId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2AnnouncementsAnnouncementId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/announcements/{announcementId}',
    tags: ['Announcements'],
    summary: 'Update an announcement',
    description: 'Update an announcement',
    successDescription: 'Updated announcement',
  })
  .input(v.object({ announcementId: v.string() }))
  .output(AnnouncementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApprovalRequestsProjectsProjectKeySettings = os
  .route({
    method: 'GET',
    path: '/api/v2/approval-requests/projects/{projectKey}/settings',
    tags: ['Approvals (beta)'],
    summary: 'Get approval request settings',
    description:
      'Get the approval request settings for the given project, optionally filtered by environment and resource kind.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.optional(v.string()),
      resourceKind: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(ApprovalRequestSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ApprovalRequestsProjectsProjectKeySettings = os
  .route({
    method: 'PATCH',
    path: '/api/v2/approval-requests/projects/{projectKey}/settings',
    tags: ['Approvals (beta)'],
    summary: 'Update approval request settings',
    description: 'Perform a partial update to approval request settings',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyViews = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/views',
    tags: ['Views'],
    summary: 'List views',
    description: 'Get a list of all views in the given project.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      sort: v.optional(v.picklist(['key', 'name', 'updatedAt'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(ViewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyViews = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/views',
    tags: ['Views'],
    summary: 'Create view',
    description: 'Create a new view in the given project.',
    successDescription: 'Successful response',
  })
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
      description: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description('Optional detailed description of the view'),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyViewsViewKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/views/{viewKey}',
    tags: ['Views'],
    summary: 'Get view',
    description: 'Retrieve a specific view by its key.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      viewKey: v.string(),
      sort: v.optional(v.picklist(['key', 'name', 'updatedAt'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filter: v.optional(v.string()),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyViewsViewKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/views/{viewKey}',
    tags: ['Views'],
    summary: 'Delete view',
    description: 'Delete a specific view by its key.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ projectKey: v.string(), viewKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyViewsViewKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/views/{viewKey}',
    tags: ['Views'],
    summary: 'Update view',
    description:
      'Edit an existing view.\n\nThe request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.\n\nHere\'s an example:\n  ```\n    {\n      "description": "Example updated description",\n      "tags": ["new-tag"]\n    }\n  ```\n',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/views/{viewKey}/link/{resourceType}',
    tags: ['Views'],
    summary: 'Link resource',
    description:
      'Link one or multiple resources to a view by keys, filters, or both:\n- Link flags using flag keys or filters (maintainerId, maintainerTeamKey, tags, state, query)\n- Link segments using segment IDs or filters (tags, query, unbounded)\n- Link AI configs using config keys\n\nWhen both keys and filters are provided, resources matching either condition are linked (union).\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      viewKey: v.string(),
      resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
    }),
  )
  .output(LinkResourceSuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyViewsViewKeyLinkResourceType = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/views/{viewKey}/link/{resourceType}',
    tags: ['Views'],
    summary: 'Unlink resource',
    description:
      'Unlink one or multiple resources from a view:\n- Unlink flags using flag keys\n- Unlink segments using segment IDs\n- Unlink AI configs using config keys\n',
    successDescription: 'Successful response with unlink details',
  })
  .input(
    v.object({
      projectKey: v.string(),
      viewKey: v.string(),
      resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
    }),
  )
  .output(UnlinkResourceSuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyViewsViewKeyLinkedResourceType = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/views/{viewKey}/linked/{resourceType}',
    tags: ['Views'],
    summary: 'Get linked resources',
    description: 'Get a list of all linked resources for a given view.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      viewKey: v.string(),
      resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['linkedAt', 'name']), 'linkedAt')),
      query: v.optional(v.string()),
      filter: v.optional(v.string()),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['maintainer', 'resourceDetails'])),
        ),
      ),
    }),
  )
  .output(ViewLinkedResourcesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyViewAssociationsResourceTypeResourceKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/view-associations/{resourceType}/{resourceKey}',
    tags: ['Views'],
    summary: 'Get linked views for a given resource',
    description:
      'Get a list of all linked views for a resource. Flags and AI configs are identified by key. Segments are identified by segment ID.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
      resourceKey: v.string(),
      environmentId: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ViewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flags/{flagKey}/environments/{environmentKey}/releases',
    tags: ['Environment releases (beta)'],
    summary: 'List environment releases',
    description:
      'Returns the environment releases for the flag in the environment, newest first.\nEach release includes its phases in phase-index order.\nMetric definitions are not included. To get them, call\n`getEnvironmentRelease` with `expand=metrics`.\nReturns an empty `items` array when the flag has no releases in the environment,\nor when no release matches the `filter`.\nReleases that ended more than 90 days ago are not returned.\n\nResults are paginated. By default, the first 25 releases are returned. Use\n`limit` and `offset` to page through the rest, and `totalCount` to learn how\nmany releases match in total. The `_links` object includes `first`, `prev`,\n`next`, and `last` links where they apply.\n',
    successDescription: 'Environment releases.',
  })
  .input(
    v.object({
      projectKey: v.string(),
      flagKey: v.string(),
      environmentKey: v.string(),
      filter: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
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
      _snapshot: v.optional(v.string()),
    }),
  )
  .output(EnvironmentReleaseCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleases = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/flags/{flagKey}/environments/{environmentKey}/releases',
    tags: ['Environment releases (beta)'],
    summary: 'Start an environment release',
    description:
      'Creates and starts a release on a flag in an environment, either from\ninline configuration or from an environment release plan. A release\nhas one or more phases. Each phase is an audience, targeted by one\nflag rule, and has its own steps: the schedule of allocations at\nwhich that rule serves the target variation. After all of a phase\'s\nsteps complete, the phase serves the target variation to 100% of its\ncontexts.\n\n**Inline configuration.** Each entry in `phases` must specify exactly\none targeting mode:\n\n- **Existing rule**: set `ruleId`. The rule must be enabled. Only a\n  single-phase release can use an existing rule.\n- **New rule**: set `clauses`, with an optional `description`. New\n  rules are appended to the end of the flag\'s rule list. To insert\n  them before an existing rule instead, set the top-level\n  `beforeRuleId`, which applies to every phase.\n\nEvery phase\'s rule, including an existing rule passed by `ruleId`,\nmust include\n`{"contextKind": "<randomizationUnit>", "attribute": "kind", "op": "in", "values": ["<randomizationUnit>"]}`,\nnot negated and with no other values, so the release only reaches\ncontexts of the `randomizationUnit` kind, or multi-contexts\ncontaining the `randomizationUnit` kind. An existing rule needs the\nclause even if its other clauses only match that context kind. A\nphase without it returns `400`.\n\nFor multiple phases, set `phases` with at least two entries. Each phase\ncreates a rule. The first rule is enabled and starts immediately.\nSubsequent rules stay disabled until the release advances to them:\nautomatically when `advancementMode` is `automatic`, or by an explicit\nadvance when it is `manual`. `advancementMode` is required for a\nmulti-phase release.\n\nReleases on the flag\'s default rule are not supported. A phase that\nomits both targeting modes is rejected.\n\nThe flag must be on in the environment, or the request returns\n`409`. The release only reaches contexts that match a phase\'s rule.\nOther contexts keep getting the flag\'s default rule, which may\nalready serve the target variation.\n\nThe release type is inferred from `metrics`: an omitted or empty array\ncreates a progressive release; one or more metrics creates a guarded\nrelease. Metrics must be listed individually; metric groups are not\naccepted.\n\nEvery start runs release health checks, described in\n`ReleaseHealthCheckKind`. A flag that hasn\'t recently been\nevaluated for contexts of the `randomizationUnit` kind fails\n`flag_evaluations_with_context`, and one with no recent evaluations\nat all also fails `flag_evaluations_any`. Guarded releases also\ncheck that each metric receives events. A failing\ncheck returns `400` with code `health_checks_failed`. To start the\nrelease anyway, list the failing kinds in `bypassHealthChecks`.\n\n**From a release plan.** Set `releasePlanKey` to start from a plan in\nthis environment instead of configuring the release inline; a request\nthat also sets fields the plan supplies is rejected. The plan\'s current\nversion runs as stored, with metric groups expanded into their members.\nHealth checks run against the plan\'s randomization unit and metrics.\nReturns `400` if the plan is missing or incomplete, and `422` until\nenvironment release plans are available for the account.\n\nRequires the `updateRules` action on the flag in this environment, plus\n`updateFallthrough` when `cleanupBehavior` is\n`remove_rules_and_update_default_rule`. A release started from a plan\nrequires both. The start is recorded in the flag\'s audit log as a\ntargeting change that carries `comment`.\n\nIn an environment that requires approvals, this endpoint fails with\n`405`. Tokens granted the `bypassRequiredApproval` action can still\ncall it to start the release directly.\n\nThis operation is not idempotent. Retrying a request that already\nstarted a release returns `409` with code `release_already_active`.\nThe earlier request may have succeeded; call `listEnvironmentReleases`\nto confirm the running release is yours.\n',
    successStatus: 201,
    successDescription: 'Environment release created and started.',
  })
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
          v.description('Ordered phases of the release. Required unless `releasePlanKey` is set.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseId = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flags/{flagKey}/environments/{environmentKey}/releases/{releaseId}',
    tags: ['Environment releases (beta)'],
    summary: 'Get an environment release',
    description:
      "Returns an environment release and all its phases in phase-index order.\nThe release ID must belong to the flag and environment in the path.\nReturns `404` for a release that ended more than 90 days ago.\nPass `expand=metrics` to attach each metric's definition to the top-level\n`metrics` array. Analysis settings come from the version pinned when the\nrelease started (`metricVersionId`); name, description, tags, maintainer,\nand archive state reflect the current metric and may change afterwards.\n",
    successDescription: 'Environment release.',
  })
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('metrics')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(EnvironmentReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyFlagsFlagKeyEnvironmentsEnvironmentKeyReleasesReleaseIdStop =
  os
    .route({
      method: 'PUT',
      path: '/api/v2/projects/{projectKey}/flags/{flagKey}/environments/{environmentKey}/releases/{releaseId}/stop',
      tags: ['Environment releases (beta)'],
      summary: 'Stop an environment release',
      description:
        "Stops a release and resolves its phases according to the `resolution`\nyou specify. To learn how each resolution treats completed and pending\nphases, read the `resolution` schema.\n\nRequires the `updateRules` action on the flag in this environment, or\n`updateFallthrough` for a historical release that ran on the default\nrule. The stop is recorded in the flag's audit log as a targeting\nchange that names the resolution and carries `comment`.\n\nIn an environment that requires approvals, this endpoint fails with\n`405`. Tokens granted the `bypassRequiredApproval` action can still\ncall it to stop the release directly.\n\nStopping a release that has already completed or been stopped returns\n`200` and makes no changes. Returns `404` for a release that ended more\nthan 90 days ago.\n",
      successDescription: 'Environment release stopped, or already in a terminal status.',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/release-plans',
    tags: ['Environment release plans (beta)'],
    summary: 'List release plans',
    description: "Get the environment's release plans, ordered by creation time.",
    successDescription: 'Release plan collection response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      filter: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(EnvironmentReleasePlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlans = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/release-plans',
    tags: ['Environment release plans (beta)'],
    summary: 'Create a release plan',
    description: 'Create a new release plan for the specified environment.',
    successStatus: 201,
    successDescription: 'Release plan created successfully',
  })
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
      releaseMethod: v.optional(
        v.pipe(
          v.optional(v.literal('progressive_release'), 'progressive_release'),
          v.description('Discriminates which nested config object is required'),
        ),
      ),
      progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
    }),
  )
  .output(EnvironmentReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/release-plans/{releasePlanKey}',
    tags: ['Environment release plans (beta)'],
    summary: 'Get a release plan',
    description: 'Get a single release plan by its key.',
    successDescription: 'Release plan response',
  })
  .input(
    v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
  )
  .output(EnvironmentReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/release-plans/{releasePlanKey}',
    tags: ['Environment release plans (beta)'],
    summary: 'Update a release plan',
    description:
      "Replace a release plan's configuration. This is a full replace, not a merge: the plan's phases, steps, clauses, and metrics become exactly what the request specifies, and anything omitted is removed. The plan's key and environment are immutable, and its version increments by 1 on every successful update. The request's version is an optional optimistic lock: when present it must match the plan's current version, and on mismatch the request is rejected with 409 and no changes are applied, meaning the plan was edited since it was read; get the plan again and retry with its current version. When omitted the update applies unconditionally to the plan currently holding the key. A release already started from the plan is not affected.",
    successDescription: 'Release plan updated successfully',
  })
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
      releaseMethod: v.optional(
        v.pipe(
          v.optional(v.literal('progressive_release'), 'progressive_release'),
          v.description('Discriminates which nested config object is required'),
        ),
      ),
      progressiveRelease: EnvironmentReleasePlanProgressiveReleaseSchema,
    }),
  )
  .output(EnvironmentReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyReleasePlansReleasePlanKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/release-plans/{releasePlanKey}',
    tags: ['Environment release plans (beta)'],
    summary: 'Delete a release plan',
    description:
      'Delete a release plan by its key. The plan no longer appears in reads, and its key becomes available for reuse by a new plan. Returns 409 while a flag release plan still uses the release plan; remove it from those flag release plans first.',
    successStatus: 204,
    successDescription: 'Release plan deleted successfully',
  })
  .input(
    v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/default-release-plan',
    tags: ['Environment release plans (beta)'],
    summary: 'Get the default release plan',
    description:
      "Get the environment's default release plan — the plan consumers preselect when starting a release. Returns `204 No Content` when the environment has no default.",
    successDescription: 'Default release plan response',
  })
  .input(v.object({ projectKey: v.string(), environmentKey: v.string() }))
  .output(EnvironmentReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/default-release-plan',
    tags: ['Environment release plans (beta)'],
    summary: 'Set the default release plan',
    description:
      "Set the plan with the given key as the environment's default, atomically replacing whatever was default before. Each plan whose default flag changes has its version incremented by 1. Idempotent: setting the current default again changes nothing. Rejects a key that is not an active plan in the environment, or a plan that has no randomization unit.",
    successDescription: 'The now-default release plan',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyDefaultReleasePlan = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/default-release-plan',
    tags: ['Environment release plans (beta)'],
    summary: 'Clear the default release plan',
    description:
      "Clear the environment's default release plan, incrementing the formerly-default plan's version by 1; the environment then has none. Idempotent: returns `204` whether or not a default was set.",
    successStatus: 204,
    successDescription: 'The environment no longer has a default release plan',
  })
  .input(v.object({ projectKey: v.string(), environmentKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagReleasePlans = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flag-release-plans',
    tags: ['Flag release plans (beta)'],
    summary: "List a project's flag release plans",
    description: "List a project's flag release plans, in creation order.",
    successDescription: 'Flag release plans found.',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.minCodePoints(1)),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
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
    }),
  )
  .output(ListFlagReleasePlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyFlagReleasePlans = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/flag-release-plans',
    tags: ['Flag release plans (beta)'],
    summary: 'Create a flag release plan for a project',
    description:
      "Creates a flag release plan. The key must not be in use by another\nactive plan in the project, or the request is rejected with 409.\nThe request is rejected with 400 when an environment isn't in the\nproject, the maintainer isn't in the account, an environment release\nplan doesn't exist, is incomplete, or is in another environment,\n`default` is set while the project already has a default plan, or the\nproject already has the maximum number of plans. To make a new plan\nthe project's default, create it, then update it with `default` set,\nwhich demotes the current default.\n",
    successStatus: 201,
    successDescription: 'Flag release plan created.',
  })
  .input(v.object({ projectKey: v.pipe(v.string(), v.minCodePoints(1)) }))
  .output(FlagReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyFlagReleasePlansPlanKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/flag-release-plans/{planKey}',
    tags: ['Flag release plans (beta)'],
    summary: 'Get a flag release plan in a project by plan key',
    description: 'Get a flag release plan in a project by plan key.',
    successDescription: 'Flag release plan found.',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.minCodePoints(1)),
      planKey: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(FlagReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyFlagReleasePlansPlanKey = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/flag-release-plans/{planKey}',
    tags: ['Flag release plans (beta)'],
    summary: 'Replace a flag release plan configuration in a project',
    description:
      "Replace a flag release plan configuration in a project. This is a\nfull replace, not a merge, and anything omitted is overwritten.\nOmitting `default` clears it, so a request without it demotes the\nproject's default plan. The flag release plan's key is immutable, and\nits version increments by 1 on every successful update. The request's\nversion is an optional optimistic lock: when present it must match the\nplan's current version, and on mismatch the request is rejected with\n409 and no changes are applied, meaning the plan was edited since it\nwas read; get the plan again and retry with its current version. When\nomitted the update applies unconditionally to the plan currently\nholding the key. A flag release already started from the plan is not\naffected.\n",
    successDescription: 'Flag release plan updated.',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.minCodePoints(1)),
      planKey: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(FlagReleasePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyFlagReleasePlansPlanKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/flag-release-plans/{planKey}',
    tags: ['Flag release plans (beta)'],
    summary: 'Delete a flag release plan in a project',
    description: 'Delete a flag release plan in a project.',
    successStatus: 204,
    successDescription: 'Flag release plan deleted.',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.minCodePoints(1)),
      planKey: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/scheduled-changes',
    tags: ['Segments'],
    summary: 'List scheduled changes for a segment',
    description:
      "Get every scheduled change for a segment that has not been applied yet, plus any that failed to apply, soonest first. Use the `status` of each change to tell them apart.\n\nThe caller must be allowed to view the segment's project.\n",
    successDescription: 'Scheduled changes for the segment',
  })
  .input(v.object({ projectKey: v.string(), environmentKey: v.string(), segmentKey: v.string() }))
  .output(SegmentScheduledChangesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChanges = os
  .route({
    method: 'POST',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/scheduled-changes',
    tags: ['Segments'],
    summary: 'Create a scheduled change for a segment',
    description:
      "Schedule semantic patch instructions to be applied to a segment at a future time.\n\nEach instruction uses the same format as an instruction in a semantic patch request to update a segment. Send between 1 and 100 instructions. LaunchDarkly rejects the request with a 400 if an instruction has an unknown `kind` or is malformed.\n\nThe caller must be allowed to update scheduled changes on the segment, and must also be allowed to make each instruction's change directly. If the segment requires approvals for an instruction, the caller must also be allowed to bypass them. Otherwise, request the change through an approval request instead. To learn more about semantic patches, read [Updates](/reference#updates-using-semantic-patch).\n",
    successStatus: 201,
    successDescription: 'Scheduled change created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId = os
  .route({
    method: 'GET',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/scheduled-changes/{id}',
    tags: ['Segments'],
    summary: 'Get a scheduled change for a segment',
    description:
      "Get one scheduled change that has not been applied yet, or that failed to apply. Returns 404 if the ID is not a scheduled change for the segment in the path.\n\nThe caller must be allowed to view the segment's project.\n",
    successDescription: 'The scheduled change',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      segmentKey: v.string(),
      id: v.string(),
    }),
  )
  .output(SegmentScheduledChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/scheduled-changes/{id}',
    tags: ['Segments'],
    summary: 'Delete a scheduled change for a segment',
    description:
      "Delete a scheduled change before its execution date, so that its instructions are never applied to the segment.\n\nDeleting a change with a `failed` status removes it from the segment's scheduled changes. Its instructions were not applied.\n\nThe caller must be allowed to update scheduled changes on the segment.\n\nIf an approval request scheduled the change, deleting the change also terminates that request, so it cannot be applied again. Declining the request is only an option while it is still awaiting review. Once it is applied, its instructions belong to a scheduled change, and this endpoint is how to stop them.\n\nReturns 409 if the scheduled change is already being applied or has already run.\n",
    successStatus: 204,
    successDescription: 'Scheduled change deleted',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      segmentKey: v.string(),
      id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2SegmentsProjectKeyEnvironmentKeySegmentKeyScheduledChangesId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/segments/{projectKey}/{environmentKey}/{segmentKey}/scheduled-changes/{id}',
    tags: ['Segments'],
    summary: 'Update a scheduled change for a segment',
    description:
      "Edit the execution date and/or the comment of a scheduled change that has not been applied yet. A field you leave out is unchanged, and an empty comment clears the comment.\n\nThe caller must be allowed to update scheduled changes on the segment, and must also be allowed to make the change's instructions directly. If the segment requires approvals, the caller must also be allowed to bypass them.\n\nReturns 409 if the scheduled change is already being applied or was changed by someone else in the meantime.\n",
    successDescription: 'The updated scheduled change',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountIpAllowlist = os
  .route({
    method: 'GET',
    path: '/api/v2/account/ip-allowlist',
    tags: ['IP Allowlist (beta)'],
    summary: 'Get IP Allowlist',
    description: 'Get the current IP allowlist configuration and entries.',
    successDescription: 'IP allowlist configuration and entries',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(IpAllowlistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AccountIpAllowlist = os
  .route({
    method: 'POST',
    path: '/api/v2/account/ip-allowlist',
    tags: ['IP Allowlist (beta)'],
    summary: 'Create IP Allowlist Entry',
    description: 'Create a new IP allowlist entry.',
    successStatus: 201,
    successDescription: 'IP allowlist entry created',
  })
  .input(CreateIpAllowlistEntryRequestSchema)
  .output(IpAllowlistEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2AccountIpAllowlist = os
  .route({
    method: 'PATCH',
    path: '/api/v2/account/ip-allowlist',
    tags: ['IP Allowlist (beta)'],
    summary: 'Update IP Allowlist Configuration',
    description: 'Update sessionAllowlistEnabled and apiTokenAllowlistEnabled settings.',
    successDescription: 'Updated IP allowlist configuration and entries',
  })
  .input(PatchIpAllowlistConfigRequestSchema)
  .output(IpAllowlistResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AccountIpAllowlistId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/account/ip-allowlist/{id}',
    tags: ['IP Allowlist (beta)'],
    summary: 'Delete IP Allowlist Entry',
    description: 'Delete an IP allowlist entry by id.',
    successStatus: 204,
    successDescription: 'IP allowlist entry deleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2AccountIpAllowlistId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/account/ip-allowlist/{id}',
    tags: ['IP Allowlist (beta)'],
    summary: 'Update IP Allowlist Entry Description',
    description: 'Update the description of an IP allowlist entry.',
    successDescription: 'Updated IP allowlist entry',
  })
  .input(
    v.object({
      id: v.string(),
      description: v.pipe(v.string(), v.metadata({ examples: ['Updated description'] })),
    }),
  )
  .output(IpAllowlistEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeySdkKeys = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/sdk-keys',
    tags: ['SDK Keys (beta)'],
    summary: 'Get all project SDK keys',
    description: 'Get all SDK keys for a given project across environments.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      filter: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      expand: v.optional(v.string()),
      sort: v.optional(v.picklist(['createdAt', '-createdAt', 'environmentKey'])),
    }),
  )
  .output(SdkKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/sdk-keys',
    tags: ['SDK Keys (beta)'],
    summary: 'Get all environment SDK keys',
    description: 'Get all SDK keys for a given project and environment. Can filter by kind.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      filter: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.picklist(['createdAt', '-createdAt'])),
    }),
  )
  .output(SdkKeysForGetSdkKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeys = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/sdk-keys',
    tags: ['SDK Keys (beta)'],
    summary: 'Create SDK key',
    description:
      'Create a new server-side or mobile SDK key.\n\nDeleted SDK keys are retained for 180 days. During that period you cannot reuse the `key` of a deleted SDK key, even though the deleted key no longer appears in the list of SDK keys for the environment.',
    successStatus: 201,
    successDescription: 'SDK key created',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      kind: v.optional(
        v.pipe(
          v.optional(v.picklist(['sdk', 'mobile']), 'sdk'),
          v.description(
            'The kind of SDK key. Can be either "sdk" (server-side) or "mobile" (mobile). Defaults to "sdk" when not explicitly defined.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/sdk-keys/{sdkKeyKey}',
    tags: ['SDK Keys (beta)'],
    summary: 'Get SDK key',
    description: 'Get a specific SDK key by its key.',
    successDescription: 'Successful response',
  })
  .input(v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }))
  .output(SdkKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/sdk-keys/{sdkKeyKey}',
    tags: ['SDK Keys (beta)'],
    summary: 'Delete SDK key',
    description: 'Delete a specific SDK key by its key.',
    successStatus: 204,
    successDescription: 'SDK key deleted',
  })
  .input(v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/sdk-keys/{sdkKeyKey}',
    tags: ['SDK Keys (beta)'],
    summary: 'Update SDK key',
    description: 'Update a an existing SDK key by its identifying key.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      sdkKeyKey: v.string(),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeySdkKeysSdkKeyKeyViews = os
  .route({
    method: 'PUT',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/sdk-keys/{sdkKeyKey}/views',
    tags: ['SDK Keys (beta)'],
    summary: 'Replace SDK key views',
    description:
      'Replace the set of views associated with an SDK key. The `viewKeys` field is required. To remove all views from the SDK key, pass an empty `viewKeys` array.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers',
    tags: ['Adaptive triggers'],
    summary: 'List adaptive triggers',
    description: 'List all adaptive triggers for a resource.',
    successDescription: 'Adaptive Triggers list',
  })
  .input(
    v.object({
      projectKey: v.string(),
      environmentKey: v.string(),
      resourceKind: AdaptiveTriggerResourceKindSchema,
      resourceKey: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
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
    }),
  )
  .output(AdaptiveTriggersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggers = os
  .route({
    method: 'POST',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers',
    tags: ['Adaptive triggers'],
    summary: 'Create an adaptive trigger',
    description: 'Create a new adaptive trigger for a resource.',
    successStatus: 201,
    successDescription: 'Adaptive Trigger created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID = os
  .route({
    method: 'GET',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers/{triggerID}',
    tags: ['Adaptive triggers'],
    summary: 'Get an adaptive trigger',
    description: 'Get a single adaptive trigger.',
    successDescription: 'Trigger',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers/{triggerID}',
    tags: ['Adaptive triggers'],
    summary: 'Delete an adaptive trigger',
    description: 'Delete a single adaptive trigger.',
    successStatus: 204,
    successDescription: 'No content',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerID = os
  .route({
    method: 'PATCH',
    path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers/{triggerID}',
    tags: ['Adaptive triggers'],
    summary: 'Update an adaptive trigger',
    description: 'Update a single adaptive trigger.',
    successDescription: 'Adaptive Trigger updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDEnable =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers/{triggerID}/enable',
      tags: ['Adaptive triggers'],
      summary: 'Enable an adaptive trigger',
      description: 'Enable an adaptive trigger.',
      successStatus: 204,
      successDescription: 'No content',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProjectsProjectKeyEnvironmentsEnvironmentKeyAdaptiveTriggersTriggerIDDisable =
  os
    .route({
      method: 'POST',
      path: '/api/v2/projects/{projectKey}/environments/{environmentKey}/adaptive-triggers/{triggerID}/disable',
      tags: ['Adaptive triggers'],
      summary: 'Disable an adaptive trigger',
      description: 'Disable an adaptive trigger.',
      successStatus: 204,
      successDescription: 'No content',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsChartsDeploymentsFrequency = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/charts/deployments/frequency',
    tags: ['Insights charts (beta)'],
    summary: 'Get deployment frequency chart data',
    description:
      'Get deployment frequency chart data. Engineering insights displays deployment frequency data in the [deployment frequency metric view](https://launchdarkly.com/docs/home/observability/deployments).\n\n### Expanding the chart response\n\nLaunchDarkly supports expanding the chart response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `metrics` includes details on the metrics related to deployment frequency\n\nFor example, use `?expand=metrics` to include the `metrics` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Chart response',
  })
  .input(
    v.object({
      projectKey: v.optional(v.pipe(v.string(), v.description('The project key'))),
      environmentKey: v.optional(v.pipe(v.string(), v.description('The environment key'))),
      applicationKey: v.optional(
        v.pipe(v.string(), v.description('Comma separated list of application keys')),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        ),
      ),
      groupBy: v.optional(v.pipe(v.string(), v.description('Options: `application`, `kind`'))),
      expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`'))),
    }),
  )
  .output(InsightsChartSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsChartsFlagsStale = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/charts/flags/stale',
    tags: ['Insights charts (beta)'],
    summary: 'Get stale flags chart data',
    description:
      'Get stale flags chart data. Engineering insights displays stale flags data in the [flag health metric view](https://launchdarkly.com/docs/home/observability/flag-health).\n\n### Expanding the chart response\n\nLaunchDarkly supports expanding the chart response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `metrics` includes details on the metrics related to stale flags\n\nFor example, use `?expand=metrics` to include the `metrics` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Chart response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsChartsFlagsStatus = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/charts/flags/status',
    tags: ['Insights charts (beta)'],
    summary: 'Get flag status chart data',
    description:
      'Get flag status chart data. To learn more, read [Flag statuses](https://launchdarkly.com/docs/home/observability/flag-health#flag-statuses).',
    successDescription: 'Chart response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsChartsLeadTime = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/charts/lead-time',
    tags: ['Insights charts (beta)'],
    summary: 'Get lead time chart data',
    description:
      'Get lead time chart data. The engineering insights UI displays lead time data in the [lead time metric view](https://launchdarkly.com/docs/home/observability/lead-time).',
    successDescription: 'Chart response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsChartsReleasesFrequency = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/charts/releases/frequency',
    tags: ['Insights charts (beta)'],
    summary: 'Get release frequency chart data',
    description:
      'Get release frequency chart data. Engineering insights displays release frequency data in the [release frequency metric view](https://launchdarkly.com/docs/home/observability/releases).',
    successDescription: 'Chart response',
  })
  .input(
    v.object({
      projectKey: v.pipe(v.string(), v.description('The project key')),
      environmentKey: v.pipe(v.string(), v.description('The environment key')),
      applicationKey: v.optional(
        v.pipe(v.string(), v.description('Comma separated list of application keys')),
      ),
      hasExperiments: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2EngineeringInsightsDeploymentEvents = os
  .route({
    method: 'POST',
    path: '/api/v2/engineering-insights/deployment-events',
    tags: ['Insights deployments (beta)'],
    summary: 'Create deployment event',
    description: 'Create deployment event',
    successStatus: 201,
  })
  .input(PostDeploymentEventInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsDeployments = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/deployments',
    tags: ['Insights deployments (beta)'],
    summary: 'List deployments',
    description:
      'Get a list of deployments\n\n### Expanding the deployment collection response\n\nLaunchDarkly supports expanding the deployment collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `pullRequests` includes details on all of the pull requests associated with each deployment\n* `flagReferences` includes details on all of the references to flags in each deployment\n\nFor example, use `?expand=pullRequests` to include the `pullRequests` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Deployment collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
          v.description('Expand properties in response. Options: `pullRequests`, `flagReferences`'),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsDeploymentsDeploymentID = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/deployments/{deploymentID}',
    tags: ['Insights deployments (beta)'],
    summary: 'Get deployment',
    description:
      'Get a deployment by ID.\n\nThe deployment ID is returned as part of the [List deployments](https://launchdarkly.com/docs/api/insights-deployments-beta/get-deployments) response. It is the `id` field of each element in the `items` array.\n\n### Expanding the deployment response\n\nLaunchDarkly supports expanding the deployment response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `pullRequests` includes details on all of the pull requests associated with each deployment\n* `flagReferences` includes details on all of the references to flags in each deployment\n\nFor example, use `?expand=pullRequests` to include the `pullRequests` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Deployment response',
  })
  .input(
    v.object({
      deploymentID: v.pipe(v.string(), v.description('The deployment ID')),
      expand: v.optional(
        v.pipe(
          v.string(),
          v.description('Expand properties in response. Options: `pullRequests`, `flagReferences`'),
        ),
      ),
    }),
  )
  .output(DeploymentRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2EngineeringInsightsDeploymentsDeploymentID = os
  .route({
    method: 'PATCH',
    path: '/api/v2/engineering-insights/deployments/{deploymentID}',
    tags: ['Insights deployments (beta)'],
    summary: 'Update deployment',
    description:
      'Update a deployment by ID. Updating a deployment uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>The deployment ID is returned as part of the [List deployments](https://launchdarkly.com/docs/api/insights-deployments-beta/get-deployments) response. It is the `id` field of each element in the `items` array.',
    successDescription: 'Deployment response',
  })
  .input(v.object({ deploymentID: v.pipe(v.string(), v.description('The deployment ID')) }))
  .output(DeploymentRepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsFlagEvents = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/flag-events',
    tags: ['Insights flag events (beta)'],
    summary: 'List flag events',
    description:
      'Get a list of flag events\n\n### Expanding the flag event collection response\n\nLaunchDarkly supports expanding the flag event collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `experiments` includes details on all of the experiments run on each flag\n\nFor example, use `?expand=experiments` to include the `experiments` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Flag event collection response',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
        v.pipe(v.string(), v.description('Expand properties in response. Options: `experiments`')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2EngineeringInsightsInsightsGroup = os
  .route({
    method: 'POST',
    path: '/api/v2/engineering-insights/insights/group',
    tags: ['Insights scores (beta)'],
    summary: 'Create insight group',
    description: 'Create insight group',
    successStatus: 201,
  })
  .input(PostInsightGroupParamsSchema)
  .output(InsightGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsInsightsGroups = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/insights/groups',
    tags: ['Insights scores (beta)'],
    summary: 'List insight groups',
    description:
      'List groups for which you are collecting insights\n\n### Expanding the insight groups collection response\n\nLaunchDarkly supports expanding the insight groups collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `scores` includes details on all of the scores used in the engineering insights metrics views for each group\n* `environment` includes details on each environment associated with each group\n* `metadata` includes counts of the number of insight groups with particular indicators, such as "excellent," "good," "fair," and so on.\n\nFor example, use `?expand=scores` to include the `scores` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Insight groups collection response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
            'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('Filter list of insights groups by name.')),
      ),
      expand: v.optional(
        v.pipe(v.string(), v.description('Options: `scores`, `environment`, `metadata`')),
      ),
    }),
  )
  .output(InsightGroupCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsInsightsGroupsInsightGroupKey = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/insights/groups/{insightGroupKey}',
    tags: ['Insights scores (beta)'],
    summary: 'Get insight group',
    description:
      'Get insight group\n\n### Expanding the insight group response\n\nLaunchDarkly supports expanding the insight group response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `scores` includes details on all of the scores used in the engineering insights metrics views for this group\n* `environment` includes details on each environment associated with this group\n\nFor example, use `?expand=scores` to include the `scores` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Insight group response',
  })
  .input(
    v.object({
      insightGroupKey: v.pipe(v.string(), v.description('The insight group key')),
      expand: v.optional(v.pipe(v.string(), v.description('Options: `scores`, `environment`'))),
    }),
  )
  .output(InsightGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2EngineeringInsightsInsightsGroupsInsightGroupKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/engineering-insights/insights/groups/{insightGroupKey}',
    tags: ['Insights scores (beta)'],
    summary: 'Delete insight group',
    description: 'Delete insight group',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(v.object({ insightGroupKey: v.pipe(v.string(), v.description('The insight group key')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2EngineeringInsightsInsightsGroupsInsightGroupKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/engineering-insights/insights/groups/{insightGroupKey}',
    tags: ['Insights scores (beta)'],
    summary: 'Patch insight group',
    description:
      'Update an insight group. Updating an insight group uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).',
    successDescription: 'Insight group response',
  })
  .input(v.object({ insightGroupKey: v.pipe(v.string(), v.description('The insight group key')) }))
  .output(InsightGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsInsightsScores = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/insights/scores',
    tags: ['Insights scores (beta)'],
    summary: 'Get insight scores',
    description:
      'Return insights scores, based on the given parameters. This data is also used in engineering insights metrics views.',
    successDescription: 'Insight score response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsPullRequests = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/pull-requests',
    tags: ['Insights pull requests (beta)'],
    summary: 'List pull requests',
    description:
      'Get a list of pull requests\n\n### Expanding the pull request collection response\n\nLaunchDarkly supports expanding the pull request collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `deployments` includes details on all of the deployments associated with each pull request\n* `flagReferences` includes details on all of the references to flags in each pull request\n* `leadTime` includes details about the lead time of the pull request for each stage\n\nFor example, use `?expand=deployments` to include the `deployments` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Pull request collection response',
  })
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
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EngineeringInsightsRepositories = os
  .route({
    method: 'GET',
    path: '/api/v2/engineering-insights/repositories',
    tags: ['Insights repositories (beta)'],
    summary: 'List repositories',
    description:
      'Get a list of repositories\n\n### Expanding the repository collection response\n\nLaunchDarkly supports expanding the repository collection response to include additional fields.\n\nTo expand the response, append the `expand` query parameter and include the following:\n\n* `projects` includes details on all of the LaunchDarkly projects associated with each repository\n\nFor example, use `?expand=projects` to include the `projects` field in the response. By default, this field is **not** included in the response.\n',
    successDescription: 'Repository collection response',
  })
  .input(
    v.object({
      expand: v.optional(
        v.pipe(v.string(), v.description('Expand properties in response. Options: `projects`')),
      ),
    }),
  )
  .output(InsightsRepositoryCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2EngineeringInsightsRepositoriesProjects = os
  .route({
    method: 'PUT',
    path: '/api/v2/engineering-insights/repositories/projects',
    tags: ['Insights repositories (beta)'],
    summary: 'Associate repositories with projects',
    description: 'Associate repositories with projects',
    successDescription: 'Repositories projects response',
  })
  .input(InsightsRepositoryProjectMappingsSchema)
  .output(InsightsRepositoryProjectCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2EngineeringInsightsRepositoriesRepositoryKeyProjectsProjectKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/engineering-insights/repositories/{repositoryKey}/projects/{projectKey}',
    tags: ['Insights repositories (beta)'],
    summary: 'Remove repository project association',
    description: 'Remove repository project association',
    successStatus: 204,
    successDescription: 'Action succeeded',
  })
  .input(
    v.object({
      repositoryKey: v.pipe(v.string(), v.description('The repository key')),
      projectKey: v.pipe(v.string(), v.description('The project key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
