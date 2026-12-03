import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnnotationQueueItemSchema,
  AnnotationQueueObjectTypeSchema,
  AnnotationQueueSchema,
  AnnotationQueueStatusSchema,
  ApiKeyDeletionResponseSchema,
  ApiKeyListSchema,
  ApiKeyResponseSchema,
  BlobStorageIntegrationDeletionResponseSchema,
  BlobStorageIntegrationResponseSchema,
  BlobStorageIntegrationStatusResponseSchema,
  BlobStorageIntegrationsResponseSchema,
  CommentSchema,
  ConfigCategorySchema,
  CreateAnnotationQueueAssignmentResponseSchema,
  CreateAnnotationQueueRequestSchema,
  CreateBlobStorageIntegrationRequestSchema,
  CreateCommentRequestSchema,
  CreateCommentResponseSchema,
  CreateDatasetItemRequestSchema,
  CreateDatasetRequestSchema,
  CreateEvaluationRuleRequestSchema,
  CreateEvaluatorRequestSchema,
  CreateModelRequestSchema,
  CreatePromptRequestSchema,
  CreateScoreConfigRequestSchema,
  CreateScoresRequestSchema,
  CreateScoresResponseSchema,
  CreateSkillVersionRequestSchema,
  DatasetItemSchema,
  DatasetSchema,
  DeleteAnnotationQueueAssignmentResponseSchema,
  DeleteAnnotationQueueItemResponseSchema,
  DeleteDatasetItemResponseSchema,
  DeleteLlmConnectionResponseSchema,
  DeleteMembershipRequestSchema,
  DeleteOrganizationModelResponseSchema,
  DeleteSkillVersionResponseSchema,
  DeleteTraceResponseSchema,
  DeletedEvaluationRuleSchema,
  DeletedEvaluatorSchema,
  EmptyResponseSchema,
  EvaluationRuleEvaluatorAssignmentInputSchema,
  EvaluationRuleFilterSchema,
  EvaluationRuleSchema,
  EvaluationRulesPageSchema,
  EvaluatorSchema,
  EvaluatorVersionsPageSchema,
  EvaluatorsPageSchema,
  ExperimentItemsResponseSchema,
  ExperimentsResponseSchema,
  GetCommentsResponseSchema,
  GetMediaResponseSchema,
  GetMediaUploadUrlRequestSchema,
  GetMediaUploadUrlResponseSchema,
  GetScoresV3ResponseSchema,
  HealthResponseSchema,
  LlmConnectionSchema,
  MembershipDeletionResponseSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  MembershipRoleSchema,
  MembershipsResponseSchema,
  MetricsV2ResponseSchema,
  ModelSchema,
  ModelTokenizerIdSchema,
  ModelUsageUnitSchema,
  ObservationLevelSchema,
  ObservationsV2ResponseSchema,
  OrganizationApiKeysResponseSchema,
  OrganizationModelSchema,
  OrganizationModelScopeFilterSchema,
  OrganizationProjectsResponseSchema,
  OtelResourceSpanSchema,
  OtelTraceResponseSchema,
  PaginatedAnnotationQueueItemsSchema,
  PaginatedAnnotationQueuesSchema,
  PaginatedDatasetItemsSchema,
  PaginatedDatasetsSchema,
  PaginatedLlmConnectionsSchema,
  PaginatedModelsSchema,
  PaginatedOrganizationModelsSchema,
  PricingTierInputSchema,
  ProjectDeletionResponseSchema,
  ProjectSchema,
  ProjectsSchema,
  PromptMetaListResponseSchema,
  PromptMetaListV3ResponseSchema,
  PromptSchema,
  ResourceTypesResponseSchema,
  SchemasResponseSchema,
  ScimEmailSchema,
  ScimNameSchema,
  ScimUserSchema,
  ScimUsersListResponseSchema,
  ScoreConfigSchema,
  ScoreConfigsSchema,
  ServiceProviderConfigSchema,
  SkillFileContentsResponseSchema,
  SkillMetaListResponseSchema,
  SkillVersionSchema,
  SubmitFeedbackRequestSchema,
  SubmitFeedbackResponseSchema,
  UnstableBillableUnitsGranularitySchema,
  UnstableBillableUnitsResponseSchema,
  UnstableCreateDashboardPlacementRequestSchema,
  UnstableCreateDashboardRequestSchema,
  UnstableCreateDashboardWidgetRequestSchema,
  UnstableDashboardDefinitionSchema,
  UnstableDashboardListSchema,
  UnstableDashboardPlacementSchema,
  UnstableDashboardSchema,
  UnstableDashboardWidgetChartConfigInputSchema,
  UnstableDashboardWidgetChartTypeSchema,
  UnstableDashboardWidgetDimensionSchema,
  UnstableDashboardWidgetFilterSchema,
  UnstableDashboardWidgetListSchema,
  UnstableDashboardWidgetMetricSchema,
  UnstableDashboardWidgetSchema,
  UnstableDashboardWidgetViewSchema,
  UnstableDeleteDashboardPlacementResponseSchema,
  UnstableDeleteDashboardResponseSchema,
  UnstableDeleteDashboardWidgetResponseSchema,
  UnstableTopicAssignmentListSchema,
  UnstableTopicFacetListSchema,
  UnstableTopicFacetSchema,
  UnstableTopicListSchema,
  UnstableTopicResultsOrderBySchema,
  UnstableTopicRuleListSchema,
  UnstableTopicRuleSchema,
  UnstableTopicSummaryListSchema,
  UnstableTopicWithStatusSchema,
  UnstableTopicsOrderBySchema,
  UpdateEvaluatorRequestSchema,
  UpsertLlmConnectionRequestSchema,
  UpsertOrganizationModelRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPublicAnnotationQueues: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedAnnotationQueuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueues: t.procedure
    .input(CreateAnnotationQueueRequestSchema)
    .output(AnnotationQueueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueId: t.procedure
    .input(z.object({ queueId: z.string() }))
    .output(AnnotationQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      z.object({
        queueId: z.string(),
        status: AnnotationQueueStatusSchema.nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedAnnotationQueueItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      z.object({
        queueId: z.string(),
        objectId: z.string(),
        objectType: AnnotationQueueObjectTypeSchema,
        status: AnnotationQueueStatusSchema.nullable()
          .meta({ description: 'Defaults to PENDING for new queue items' })
          .exactOptional(),
      }),
    )
    .output(AnnotationQueueItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(z.object({ queueId: z.string(), itemId: z.string() }))
    .output(AnnotationQueueItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(z.object({ queueId: z.string(), itemId: z.string() }))
    .output(DeleteAnnotationQueueItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(
      z.object({
        queueId: z.string(),
        itemId: z.string(),
        status: AnnotationQueueStatusSchema.nullable().exactOptional(),
      }),
    )
    .output(AnnotationQueueItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(z.object({ queueId: z.string(), userId: z.string() }))
    .output(CreateAnnotationQueueAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(z.object({ queueId: z.string(), userId: z.string() }))
    .output(DeleteAnnotationQueueAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicIntegrationsBlobStorage: t.procedure
    .output(BlobStorageIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicIntegrationsBlobStorage: t.procedure
    .input(CreateBlobStorageIntegrationRequestSchema)
    .output(BlobStorageIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicIntegrationsBlobStorageId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BlobStorageIntegrationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicIntegrationsBlobStorageId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BlobStorageIntegrationDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicComments: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        objectType: z.string().nullable().exactOptional(),
        objectId: z.string().nullable().exactOptional(),
        authorUserId: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicComments: t.procedure
    .input(CreateCommentRequestSchema)
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.string() }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItems: t.procedure
    .input(
      z.object({
        datasetName: z.string().nullable().exactOptional(),
        sourceTraceId: z.string().nullable().exactOptional(),
        sourceObservationId: z.string().nullable().exactOptional(),
        version: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedDatasetItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicDatasetItems: t.procedure
    .input(CreateDatasetItemRequestSchema)
    .output(DatasetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItemsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DatasetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicDatasetItemsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteDatasetItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Datasets: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedDatasetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Datasets: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2DatasetsDatasetName: t.procedure
    .input(z.object({ datasetName: z.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRules: t.procedure
    .input(
      z.object({
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    )
    .output(EvaluationRulesPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2EvaluationRules: t.procedure
    .input(CreateEvaluationRuleRequestSchema)
    .output(EvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(z.object({ evaluationRuleId: z.string() }))
    .output(EvaluationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(z.object({ evaluationRuleId: z.string() }))
    .output(DeletedEvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(
      z.object({
        evaluationRuleId: z.string(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'New human-readable rule name.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'New desired live-execution state.' })
          .exactOptional(),
        sampling: z
          .number()
          .nullable()
          .meta({
            description:
              'New fraction of matching observations to evaluate. Omit to keep the current value.',
          })
          .exactOptional(),
        filter: z
          .array(EvaluationRuleFilterSchema)
          .nullable()
          .meta({
            description:
              'Complete replacement filter list. An empty list matches every incoming observation.',
          })
          .exactOptional(),
        evaluatorAssignments: z
          .array(EvaluationRuleEvaluatorAssignmentInputSchema)
          .nullable()
          .meta({
            description: 'Complete replacement assignment list. An empty list disables the rule.',
          })
          .exactOptional(),
      }),
    )
    .output(EvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Evaluators: t.procedure
    .input(
      z.object({
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    )
    .output(EvaluatorsPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Evaluators: t.procedure
    .input(CreateEvaluatorRequestSchema)
    .output(EvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(z.object({ evaluatorId: z.string() }))
    .output(EvaluatorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(z.object({ evaluatorId: z.string() }))
    .output(DeletedEvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(z.object({ evaluatorId: z.string(), body: UpdateEvaluatorRequestSchema }))
    .output(EvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorIdVersions: t.procedure
    .input(
      z.object({
        evaluatorId: z.string(),
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    )
    .output(EvaluatorVersionsPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperiments: t.procedure
    .input(
      z.object({
        fields: z.string().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        scoreLimit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        fromStartTime: z.iso.datetime({ offset: true }),
        toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        id: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        datasetId: z.string().nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    )
    .output(ExperimentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperimentItems: t.procedure
    .input(
      z.object({
        fields: z.string().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        scoreLimit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        fromStartTime: z.iso.datetime({ offset: true }),
        toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        experimentId: z.string().nullable().exactOptional(),
        experimentName: z.string().nullable().exactOptional(),
        experimentItemId: z.string().nullable().exactOptional(),
        datasetId: z.string().nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    )
    .output(ExperimentItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicFeedback: t.procedure
    .input(SubmitFeedbackRequestSchema)
    .output(SubmitFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicHealth: t.procedure.output(HealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicLlmConnections: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedLlmConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicLlmConnections: t.procedure
    .input(UpsertLlmConnectionRequestSchema)
    .output(LlmConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicLlmConnectionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteLlmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsLlmConnections: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedLlmConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsLlmConnections: t.procedure
    .input(UpsertLlmConnectionRequestSchema)
    .output(LlmConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsLlmConnectionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteLlmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicMediaMediaId: t.procedure
    .input(z.object({ mediaId: z.string() }))
    .output(GetMediaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicMediaMediaId: t.procedure
    .input(
      z.object({
        mediaId: z.string(),
        uploadedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date and time when the media record was uploaded' }),
        uploadHttpStatus: z.int().meta({ description: 'The HTTP status code of the upload' }),
        uploadHttpError: z
          .string()
          .nullable()
          .meta({ description: 'The HTTP error message of the upload' })
          .exactOptional(),
        uploadTimeMs: z
          .int()
          .nullable()
          .meta({ description: 'The time in milliseconds it took to upload the media record' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicMedia: t.procedure
    .input(GetMediaUploadUrlRequestSchema)
    .output(GetMediaUploadUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Metrics: t.procedure
    .input(z.object({ query: z.string() }))
    .output(MetricsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModels: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(PaginatedModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicModels: t.procedure
    .input(CreateModelRequestSchema)
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModelsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicModelsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        modelName: z
          .string()
          .meta({
            description:
              'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
          }),
        matchPattern: z
          .string()
          .meta({
            description:
              'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
          }),
        startDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Apply only to generations which are newer than this ISO date.' })
          .exactOptional(),
        unit: ModelUsageUnitSchema.meta({ description: 'Unit used by this model.' }),
        inputPrice: z
          .number()
          .nullable()
          .meta({
            description:
              "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
          })
          .exactOptional(),
        outputPrice: z
          .number()
          .nullable()
          .meta({
            description:
              "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
          })
          .exactOptional(),
        totalPrice: z
          .number()
          .nullable()
          .meta({
            description:
              "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
          })
          .exactOptional(),
        pricingTiers: z
          .array(PricingTierInputSchema)
          .nullable()
          .meta({
            description:
              'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
          })
          .exactOptional(),
        tokenizerId: ModelTokenizerIdSchema.nullable()
          .meta({
            description:
              'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
          })
          .exactOptional(),
        tokenizerConfig: z
          .any()
          .nullable()
          .meta({
            description:
              'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
          })
          .exactOptional(),
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicModelsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicV2Observations: t.procedure
    .input(
      z.object({
        fields: z.string().nullable().exactOptional(),
        expandMetadata: z.string().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        parseIoAsJson: z.boolean().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        userId: z.string().nullable().exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
        traceId: z.string().nullable().exactOptional(),
        level: ObservationLevelSchema.nullable().exactOptional(),
        parentObservationId: z.string().nullable().exactOptional(),
        isRootObservation: z.boolean().nullable().exactOptional(),
        environment: z.array(z.string().nullable()).exactOptional(),
        fromStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        version: z.string().nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    )
    .output(ObservationsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicOtelV1Traces: t.procedure
    .input(
      z.object({
        resourceSpans: z
          .array(OtelResourceSpanSchema)
          .meta({
            description:
              'Array of resource spans containing trace data as defined in the OTLP specification',
          }),
      }),
    )
    .output(OtelTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModels: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        scope: OrganizationModelScopeFilterSchema.nullable().exactOptional(),
        search: z.string().nullable().exactOptional(),
      }),
    )
    .output(PaginatedOrganizationModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsModels: t.procedure
    .input(UpsertOrganizationModelRequestSchema)
    .output(OrganizationModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModelsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OrganizationModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsModelsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteOrganizationModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsMemberships: t.procedure.output(MembershipsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPublicOrganizationsMemberships: t.procedure
    .input(MembershipRequestSchema)
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsMemberships: t.procedure
    .input(DeleteMembershipRequestSchema)
    .output(MembershipDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdMemberships: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(MembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectIdMemberships: t.procedure
    .input(z.object({ projectId: z.string(), userId: z.string(), role: MembershipRoleSchema }))
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdMemberships: t.procedure
    .input(z.object({ projectId: z.string(), userId: z.string() }))
    .output(MembershipDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsProjects: t.procedure
    .output(OrganizationProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsApiKeys: t.procedure
    .output(OrganizationApiKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjects: t.procedure.output(ProjectsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPublicProjects: t.procedure
    .input(
      z.object({
        name: z.string(),
        metadata: z
          .any()
          .nullable()
          .meta({ description: 'Optional metadata for the project' })
          .exactOptional(),
        retention: z
          .int()
          .meta({
            description:
              'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
          }),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        name: z.string(),
        metadata: z
          .any()
          .nullable()
          .meta({ description: 'Optional metadata for the project' })
          .exactOptional(),
        retention: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectId: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ApiKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
          })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description:
              'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
            deprecated: true,
          })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
          })
          .exactOptional(),
        publicKey: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
          })
          .exactOptional(),
        secretKey: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
          })
          .exactOptional(),
      }),
    )
    .output(ApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdApiKeysApiKeyId: t.procedure
    .input(z.object({ projectId: z.string(), apiKeyId: z.string() }))
    .output(ApiKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2PromptsNameVersionsVersion: t.procedure
    .input(
      z.object({
        name: z.string(),
        version: z.int(),
        newLabels: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
          })
          .exactOptional(),
        removeLabels: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
          })
          .exactOptional(),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2PromptsPromptName: t.procedure
    .input(
      z.object({
        promptName: z.string(),
        version: z.int().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        resolve: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2PromptsPromptName: t.procedure
    .input(
      z.object({
        promptName: z.string(),
        label: z.string().nullable().exactOptional(),
        version: z.int().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Prompts: t.procedure
    .input(
      z.object({
        name: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        tag: z.string().nullable().exactOptional(),
        version: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    )
    .output(PromptMetaListV3ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Prompts: t.procedure
    .input(
      z.object({
        name: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        tag: z.string().nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    )
    .output(PromptMetaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Prompts: t.procedure
    .input(CreatePromptRequestSchema)
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimServiceProviderConfig: t.procedure
    .output(ServiceProviderConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimResourceTypes: t.procedure.output(ResourceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicScimSchemas: t.procedure.output(SchemasResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicScimUsers: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        startIndex: z.int().nullable().exactOptional(),
        count: z.int().nullable().exactOptional(),
      }),
    )
    .output(ScimUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScimUsers: t.procedure
    .input(
      z.object({
        userName: z.string().meta({ description: "User's email address (required)" }),
        name: ScimNameSchema.meta({ description: "User's name information" }),
        emails: z
          .array(ScimEmailSchema)
          .nullable()
          .meta({ description: "User's email addresses" })
          .exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the user is active' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .output(ScimUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(ScimUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScimUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigs: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(ScoreConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScoreConfigs: t.procedure
    .input(CreateScoreConfigRequestSchema)
    .output(ScoreConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigsConfigId: t.procedure
    .input(z.object({ configId: z.string() }))
    .output(ScoreConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicScoreConfigsConfigId: t.procedure
    .input(
      z.object({
        configId: z.string(),
        isArchived: z
          .boolean()
          .nullable()
          .meta({ description: 'The status of the score config showing if it is archived or not' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
          })
          .exactOptional(),
        categories: z
          .array(ConfigCategorySchema)
          .nullable()
          .meta({
            description:
              'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
          })
          .exactOptional(),
        minValue: z
          .number()
          .nullable()
          .meta({
            description:
              'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
          })
          .exactOptional(),
        maxValue: z
          .number()
          .nullable()
          .meta({
            description:
              'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScores: t.procedure
    .input(CreateScoresRequestSchema)
    .output(CreateScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScoresScoreId: t.procedure
    .input(z.object({ scoreId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Scores: t.procedure
    .input(
      z.object({
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        fields: z.string().nullable().exactOptional(),
        id: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        source: z.string().nullable().exactOptional(),
        dataType: z.string().nullable().exactOptional(),
        environment: z.string().nullable().exactOptional(),
        configId: z.string().nullable().exactOptional(),
        queueId: z.string().nullable().exactOptional(),
        authorUserId: z.string().nullable().exactOptional(),
        value: z.string().nullable().exactOptional(),
        valueMin: z.number().nullable().exactOptional(),
        valueMax: z.number().nullable().exactOptional(),
        traceId: z.string().nullable().exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        observationId: z.string().nullable().exactOptional(),
        experimentId: z.string().nullable().exactOptional(),
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(GetScoresV3ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkills: t.procedure
    .input(
      z.object({
        name: z.string().nullable().exactOptional(),
        search: z.string().nullable().exactOptional(),
        tag: z.string().nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(SkillMetaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicSkills: t.procedure
    .input(CreateSkillVersionRequestSchema)
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsSkillName: t.procedure
    .input(
      z.object({
        skillName: z.string(),
        version: z.int().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        includeContent: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(SkillVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillName: t.procedure
    .input(
      z.object({
        skillName: z.string(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
          }),
      }),
    )
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsFilesContent: t.procedure
    .input(z.object({ sha256Hashes: z.string() }))
    .output(SkillFileContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(z.object({ skillName: z.string(), skillVersion: z.int() }))
    .output(DeleteSkillVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(z.object({ skillName: z.string(), skillVersion: z.int(), labels: z.array(z.string()) }))
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTracesTraceId: t.procedure
    .input(z.object({ traceId: z.string() }))
    .output(DeleteTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTraces: t.procedure
    .input(
      z.object({
        traceIds: z.array(z.string()).meta({ description: 'List of trace IDs to delete' }),
      }),
    )
    .output(DeleteTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableOrganizationsBillableUnits: t.procedure
    .input(
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }),
        toTimestamp: z.iso.datetime({ offset: true }),
        granularity: UnstableBillableUnitsGranularitySchema.nullable().exactOptional(),
      }),
    )
    .output(UnstableBillableUnitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgets: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(UnstableDashboardWidgetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardWidgets: t.procedure
    .input(UnstableCreateDashboardWidgetRequestSchema)
    .output(UnstableDashboardWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(z.object({ widgetId: z.string() }))
    .output(UnstableDashboardWidgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(z.object({ widgetId: z.string() }))
    .output(UnstableDeleteDashboardWidgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(
      z.object({
        widgetId: z.string(),
        name: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        view: UnstableDashboardWidgetViewSchema.nullable().exactOptional(),
        dimensions: z.array(UnstableDashboardWidgetDimensionSchema).nullable().exactOptional(),
        metrics: z.array(UnstableDashboardWidgetMetricSchema).nullable().exactOptional(),
        filters: z.array(UnstableDashboardWidgetFilterSchema).nullable().exactOptional(),
        chartType: UnstableDashboardWidgetChartTypeSchema.nullable().exactOptional(),
        chartConfig: UnstableDashboardWidgetChartConfigInputSchema.nullable().exactOptional(),
      }),
    )
    .output(UnstableDashboardWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboards: t.procedure
    .input(
      z.object({
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(UnstableDashboardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboards: t.procedure
    .input(UnstableCreateDashboardRequestSchema)
    .output(UnstableDashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(z.object({ dashboardId: z.string() }))
    .output(UnstableDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(z.object({ dashboardId: z.string() }))
    .output(UnstableDeleteDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(
      z.object({
        dashboardId: z.string(),
        name: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        definition: UnstableDashboardDefinitionSchema.nullable().exactOptional(),
        filters: z.array(UnstableDashboardWidgetFilterSchema).nullable().exactOptional(),
      }),
    )
    .output(UnstableDashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardsDashboardIdPlacements: t.procedure
    .input(
      z.object({ dashboardId: z.string(), body: UnstableCreateDashboardPlacementRequestSchema }),
    )
    .output(UnstableDashboardPlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(z.object({ dashboardId: z.string(), placementId: z.string() }))
    .output(UnstableDeleteDashboardPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(
      z.object({
        dashboardId: z.string(),
        placementId: z.string(),
        x: z
          .int()
          .nullable()
          .meta({ description: 'Grid column (12-column grid).' })
          .exactOptional(),
        y: z.int().nullable().meta({ description: 'Grid row.' }).exactOptional(),
        width: z.int().nullable().meta({ description: 'Width in grid columns.' }).exactOptional(),
        height: z.int().nullable().meta({ description: 'Height in grid rows.' }).exactOptional(),
      }),
    )
    .output(UnstableDashboardPlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacets: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(UnstableTopicFacetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacetsFacetId: t.procedure
    .input(z.object({ facetId: z.string() }))
    .output(UnstableTopicFacetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopics: t.procedure
    .input(
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
        orderBy: UnstableTopicsOrderBySchema.nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(UnstableTopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicsTopicStableId: t.procedure
    .input(
      z.object({
        topicStableId: z.string(),
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(UnstableTopicWithStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRules: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        page: z.int().nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
      }),
    )
    .output(UnstableTopicRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.string() }))
    .output(UnstableTopicRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicSummaries: t.procedure
    .input(
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
        truncateSummaries: z.boolean().nullable().exactOptional(),
        orderBy: UnstableTopicResultsOrderBySchema.nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    )
    .output(UnstableTopicSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicAssignments: t.procedure
    .input(
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
        orderBy: UnstableTopicResultsOrderBySchema.nullable().exactOptional(),
        limit: z.int().nullable().exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    )
    .output(UnstableTopicAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
