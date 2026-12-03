import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ queueId: v.string() }))
    .output(AnnotationQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      v.object({
        queueId: v.string(),
        status: v.optional(v.nullable(AnnotationQueueStatusSchema)),
        page: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(PaginatedAnnotationQueueItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      v.object({
        queueId: v.string(),
        objectId: v.string(),
        objectType: AnnotationQueueObjectTypeSchema,
        status: v.optional(
          v.pipe(
            v.nullable(AnnotationQueueStatusSchema),
            v.description('Defaults to PENDING for new queue items'),
          ),
        ),
      }),
    )
    .output(AnnotationQueueItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(v.object({ queueId: v.string(), itemId: v.string() }))
    .output(AnnotationQueueItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(v.object({ queueId: v.string(), itemId: v.string() }))
    .output(DeleteAnnotationQueueItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(
      v.object({
        queueId: v.string(),
        itemId: v.string(),
        status: v.optional(v.nullable(AnnotationQueueStatusSchema)),
      }),
    )
    .output(AnnotationQueueItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(v.object({ queueId: v.string(), userId: v.string() }))
    .output(CreateAnnotationQueueAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(v.object({ queueId: v.string(), userId: v.string() }))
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
    .input(v.object({ id: v.string() }))
    .output(BlobStorageIntegrationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicIntegrationsBlobStorageId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BlobStorageIntegrationDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicComments: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          objectType: v.nullable(v.string()),
          objectId: v.nullable(v.string()),
          authorUserId: v.nullable(v.string()),
        }),
      ),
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
    .input(v.object({ commentId: v.string() }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItems: t.procedure
    .input(
      v.partial(
        v.object({
          datasetName: v.nullable(v.string()),
          sourceTraceId: v.nullable(v.string()),
          sourceObservationId: v.nullable(v.string()),
          version: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(DatasetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicDatasetItemsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteDatasetItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Datasets: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ datasetName: v.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRules: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
        }),
      ),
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
    .input(v.object({ evaluationRuleId: v.string() }))
    .output(EvaluationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(v.object({ evaluationRuleId: v.string() }))
    .output(DeletedEvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(
      v.object({
        evaluationRuleId: v.string(),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('New human-readable rule name.')),
        ),
        enabled: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('New desired live-execution state.')),
        ),
        sampling: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'New fraction of matching observations to evaluate. Omit to keep the current value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.nullable(v.array(EvaluationRuleFilterSchema)),
            v.description(
              'Complete replacement filter list. An empty list matches every incoming observation.',
            ),
          ),
        ),
        evaluatorAssignments: v.optional(
          v.pipe(
            v.nullable(v.array(EvaluationRuleEvaluatorAssignmentInputSchema)),
            v.description('Complete replacement assignment list. An empty list disables the rule.'),
          ),
        ),
      }),
    )
    .output(EvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Evaluators: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
        }),
      ),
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
    .input(v.object({ evaluatorId: v.string() }))
    .output(EvaluatorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(v.object({ evaluatorId: v.string() }))
    .output(DeletedEvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(v.object({ evaluatorId: v.string(), body: UpdateEvaluatorRequestSchema }))
    .output(EvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorIdVersions: t.procedure
    .input(
      v.object({
        evaluatorId: v.string(),
        limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        cursor: v.optional(v.nullable(v.string())),
      }),
    )
    .output(EvaluatorVersionsPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperiments: t.procedure
    .input(
      v.object({
        fields: v.optional(v.nullable(v.string())),
        limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        scoreLimit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        cursor: v.optional(v.nullable(v.string())),
        fromStartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toStartTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        id: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        datasetId: v.optional(v.nullable(v.string())),
        filter: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ExperimentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperimentItems: t.procedure
    .input(
      v.object({
        fields: v.optional(v.nullable(v.string())),
        limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        scoreLimit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        cursor: v.optional(v.nullable(v.string())),
        fromStartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toStartTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        experimentId: v.optional(v.nullable(v.string())),
        experimentName: v.optional(v.nullable(v.string())),
        experimentItemId: v.optional(v.nullable(v.string())),
        datasetId: v.optional(v.nullable(v.string())),
        filter: v.optional(v.nullable(v.string())),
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
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(DeleteLlmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsLlmConnections: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(DeleteLlmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicMediaMediaId: t.procedure
    .input(v.object({ mediaId: v.string() }))
    .output(GetMediaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicMediaMediaId: t.procedure
    .input(
      v.object({
        mediaId: v.string(),
        uploadedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the media record was uploaded'),
        ),
        uploadHttpStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The HTTP status code of the upload'),
        ),
        uploadHttpError: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The HTTP error message of the upload')),
        ),
        uploadTimeMs: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The time in milliseconds it took to upload the media record'),
          ),
        ),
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
    .input(v.object({ query: v.string() }))
    .output(MetricsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModels: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicModelsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        modelName: v.pipe(
          v.string(),
          v.description(
            'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
          ),
        ),
        matchPattern: v.pipe(
          v.string(),
          v.description(
            'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Apply only to generations which are newer than this ISO date.'),
          ),
        ),
        unit: v.pipe(ModelUsageUnitSchema, v.description('Unit used by this model.')),
        inputPrice: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
            ),
          ),
        ),
        outputPrice: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
            ),
          ),
        ),
        totalPrice: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
            ),
          ),
        ),
        pricingTiers: v.optional(
          v.pipe(
            v.nullable(v.array(PricingTierInputSchema)),
            v.description(
              'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
            ),
          ),
        ),
        tokenizerId: v.optional(
          v.pipe(
            v.nullable(ModelTokenizerIdSchema),
            v.description(
              'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
            ),
          ),
        ),
        tokenizerConfig: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
            ),
          ),
        ),
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicModelsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicV2Observations: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.nullable(v.string()),
          expandMetadata: v.nullable(v.string()),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
          parseIoAsJson: v.nullable(v.boolean()),
          name: v.nullable(v.string()),
          userId: v.nullable(v.string()),
          sessionId: v.nullable(v.string()),
          type: v.nullable(v.string()),
          traceId: v.nullable(v.string()),
          level: v.nullable(ObservationLevelSchema),
          parentObservationId: v.nullable(v.string()),
          isRootObservation: v.nullable(v.boolean()),
          environment: v.array(v.nullable(v.string())),
          fromStartTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toStartTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          version: v.nullable(v.string()),
          filter: v.nullable(v.string()),
        }),
      ),
    )
    .output(ObservationsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicOtelV1Traces: t.procedure
    .input(
      v.object({
        resourceSpans: v.pipe(
          v.array(OtelResourceSpanSchema),
          v.description(
            'Array of resource spans containing trace data as defined in the OTLP specification',
          ),
        ),
      }),
    )
    .output(OtelTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModels: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          scope: v.nullable(OrganizationModelScopeFilterSchema),
          search: v.nullable(v.string()),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(OrganizationModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsModelsId: t.procedure
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ projectId: v.string() }))
    .output(MembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectIdMemberships: t.procedure
    .input(v.object({ projectId: v.string(), userId: v.string(), role: MembershipRoleSchema }))
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdMemberships: t.procedure
    .input(v.object({ projectId: v.string(), userId: v.string() }))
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
      v.object({
        name: v.string(),
        metadata: v.optional(
          v.pipe(v.nullable(v.any()), v.description('Optional metadata for the project')),
        ),
        retention: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
          ),
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectId: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        name: v.string(),
        metadata: v.optional(
          v.pipe(v.nullable(v.any()), v.description('Optional metadata for the project')),
        ),
        retention: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectId: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ApiKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
            ),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        expiresAt: v.optional(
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
              'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
            ),
          ),
        ),
        publicKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
            ),
          ),
        ),
        secretKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
            ),
          ),
        ),
      }),
    )
    .output(ApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdApiKeysApiKeyId: t.procedure
    .input(v.object({ projectId: v.string(), apiKeyId: v.string() }))
    .output(ApiKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2PromptsNameVersionsVersion: t.procedure
    .input(
      v.object({
        name: v.string(),
        version: v.pipe(v.number(), v.integer()),
        newLabels: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
            ),
          ),
        ),
        removeLabels: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
            ),
          ),
        ),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2PromptsPromptName: t.procedure
    .input(
      v.object({
        promptName: v.string(),
        version: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        label: v.optional(v.nullable(v.string())),
        resolve: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2PromptsPromptName: t.procedure
    .input(
      v.object({
        promptName: v.string(),
        label: v.optional(v.nullable(v.string())),
        version: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Prompts: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.nullable(v.string()),
          label: v.nullable(v.string()),
          tag: v.nullable(v.string()),
          version: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          fromUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
        }),
      ),
    )
    .output(PromptMetaListV3ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Prompts: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.nullable(v.string()),
          label: v.nullable(v.string()),
          tag: v.nullable(v.string()),
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          fromUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
        }),
      ),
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
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          startIndex: v.nullable(v.pipe(v.number(), v.integer())),
          count: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(ScimUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScimUsers: t.procedure
    .input(
      v.object({
        userName: v.pipe(v.string(), v.description("User's email address (required)")),
        name: v.pipe(ScimNameSchema, v.description("User's name information")),
        emails: v.optional(
          v.pipe(v.nullable(v.array(ScimEmailSchema)), v.description("User's email addresses")),
        ),
        active: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether the user is active')),
        ),
        password: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(ScimUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(ScimUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScimUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ configId: v.string() }))
    .output(ScoreConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicScoreConfigsConfigId: t.procedure
    .input(
      v.object({
        configId: v.string(),
        isArchived: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The status of the score config showing if it is archived or not'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.nullable(v.array(ConfigCategorySchema)),
            v.description(
              'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
            ),
          ),
        ),
        minValue: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
            ),
          ),
        ),
        maxValue: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
            ),
          ),
        ),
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
    .input(v.object({ scoreId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Scores: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
          fields: v.nullable(v.string()),
          id: v.nullable(v.string()),
          name: v.nullable(v.string()),
          source: v.nullable(v.string()),
          dataType: v.nullable(v.string()),
          environment: v.nullable(v.string()),
          configId: v.nullable(v.string()),
          queueId: v.nullable(v.string()),
          authorUserId: v.nullable(v.string()),
          value: v.nullable(v.string()),
          valueMin: v.nullable(v.number()),
          valueMax: v.nullable(v.number()),
          traceId: v.nullable(v.string()),
          sessionId: v.nullable(v.string()),
          observationId: v.nullable(v.string()),
          experimentId: v.nullable(v.string()),
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(GetScoresV3ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkills: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.nullable(v.string()),
          search: v.nullable(v.string()),
          tag: v.nullable(v.string()),
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          fromUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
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
      v.object({
        skillName: v.string(),
        version: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        label: v.optional(v.nullable(v.string())),
        includeContent: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(SkillVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillName: t.procedure
    .input(
      v.object({
        skillName: v.string(),
        tags: v.pipe(
          v.array(v.string()),
          v.description(
            'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
          ),
        ),
      }),
    )
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsFilesContent: t.procedure
    .input(v.object({ sha256Hashes: v.string() }))
    .output(SkillFileContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(v.object({ skillName: v.string(), skillVersion: v.pipe(v.number(), v.integer()) }))
    .output(DeleteSkillVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(
      v.object({
        skillName: v.string(),
        skillVersion: v.pipe(v.number(), v.integer()),
        labels: v.array(v.string()),
      }),
    )
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTracesTraceId: t.procedure
    .input(v.object({ traceId: v.string() }))
    .output(DeleteTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTraces: t.procedure
    .input(
      v.object({
        traceIds: v.pipe(v.array(v.string()), v.description('List of trace IDs to delete')),
      }),
    )
    .output(DeleteTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableOrganizationsBillableUnits: t.procedure
    .input(
      v.object({
        fromTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: v.optional(v.nullable(UnstableBillableUnitsGranularitySchema)),
      }),
    )
    .output(UnstableBillableUnitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgets: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ widgetId: v.string() }))
    .output(UnstableDashboardWidgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(v.object({ widgetId: v.string() }))
    .output(UnstableDeleteDashboardWidgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(
      v.object({
        widgetId: v.string(),
        name: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        view: v.optional(v.nullable(UnstableDashboardWidgetViewSchema)),
        dimensions: v.optional(v.nullable(v.array(UnstableDashboardWidgetDimensionSchema))),
        metrics: v.optional(v.nullable(v.array(UnstableDashboardWidgetMetricSchema))),
        filters: v.optional(v.nullable(v.array(UnstableDashboardWidgetFilterSchema))),
        chartType: v.optional(v.nullable(UnstableDashboardWidgetChartTypeSchema)),
        chartConfig: v.optional(v.nullable(UnstableDashboardWidgetChartConfigInputSchema)),
      }),
    )
    .output(UnstableDashboardWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboards: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ dashboardId: v.string() }))
    .output(UnstableDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(v.object({ dashboardId: v.string() }))
    .output(UnstableDeleteDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(
      v.object({
        dashboardId: v.string(),
        name: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        definition: v.optional(v.nullable(UnstableDashboardDefinitionSchema)),
        filters: v.optional(v.nullable(v.array(UnstableDashboardWidgetFilterSchema))),
      }),
    )
    .output(UnstableDashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardsDashboardIdPlacements: t.procedure
    .input(
      v.object({ dashboardId: v.string(), body: UnstableCreateDashboardPlacementRequestSchema }),
    )
    .output(UnstableDashboardPlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(v.object({ dashboardId: v.string(), placementId: v.string() }))
    .output(UnstableDeleteDashboardPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(
      v.object({
        dashboardId: v.string(),
        placementId: v.string(),
        x: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Grid column (12-column grid).'),
          ),
        ),
        y: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Grid row.')),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Width in grid columns.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Height in grid rows.'),
          ),
        ),
      }),
    )
    .output(UnstableDashboardPlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacets: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(UnstableTopicFacetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacetsFacetId: t.procedure
    .input(v.object({ facetId: v.string() }))
    .output(UnstableTopicFacetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopics: t.procedure
    .input(
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
          orderBy: v.nullable(UnstableTopicsOrderBySchema),
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(UnstableTopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicsTopicStableId: t.procedure
    .input(
      v.object({
        topicStableId: v.string(),
        fromTimestamp: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        toTimestamp: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(UnstableTopicWithStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRules: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          page: v.nullable(v.pipe(v.number(), v.integer())),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(UnstableTopicRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRulesRuleId: t.procedure
    .input(v.object({ ruleId: v.string() }))
    .output(UnstableTopicRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
          truncateSummaries: v.nullable(v.boolean()),
          orderBy: v.nullable(UnstableTopicResultsOrderBySchema),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
        }),
      ),
    )
    .output(UnstableTopicSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicAssignments: t.procedure
    .input(
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
          orderBy: v.nullable(UnstableTopicResultsOrderBySchema),
          limit: v.nullable(v.pipe(v.number(), v.integer())),
          cursor: v.nullable(v.string()),
        }),
      ),
    )
    .output(UnstableTopicAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
