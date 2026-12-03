import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAnnotationQueuesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueues: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnnotationQueueRequestSchema))
    .output(Schema.toStandardSchemaV1(AnnotationQueueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnnotationQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String,
          status: Schema.optionalKey(Schema.NullOr(AnnotationQueueStatusSchema)),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAnnotationQueueItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String,
          objectId: Schema.String,
          objectType: AnnotationQueueObjectTypeSchema,
          status: Schema.optionalKey(
            Schema.NullOr(AnnotationQueueStatusSchema).annotate({
              description: 'Defaults to PENDING for new queue items',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationQueueItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AnnotationQueueItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DeleteAnnotationQueueItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String,
          itemId: Schema.String,
          status: Schema.optionalKey(Schema.NullOr(AnnotationQueueStatusSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationQueueItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CreateAnnotationQueueAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DeleteAnnotationQueueAssignmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicIntegrationsBlobStorage: t.procedure
    .output(Schema.toStandardSchemaV1(BlobStorageIntegrationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicIntegrationsBlobStorage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBlobStorageIntegrationRequestSchema))
    .output(Schema.toStandardSchemaV1(BlobStorageIntegrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicIntegrationsBlobStorageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BlobStorageIntegrationStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicIntegrationsBlobStorageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BlobStorageIntegrationDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          objectType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          objectId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorUserId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCommentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicComments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCommentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicCommentsCommentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sourceTraceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sourceObservationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          version: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDatasetItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicDatasetItems: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetItemRequestSchema))
    .output(Schema.toStandardSchemaV1(DatasetItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicDatasetItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteDatasetItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Datasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDatasetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Datasets: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetRequestSchema))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2DatasetsDatasetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluationRulesPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2EvaluationRules: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEvaluationRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(EvaluationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EvaluationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedEvaluationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          evaluationRuleId: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'New human-readable rule name.' }),
          ),
          enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'New desired live-execution state.',
            }),
          ),
          sampling: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'New fraction of matching observations to evaluate. Omit to keep the current value.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EvaluationRuleFilterSchema)).annotate({
              description:
                'Complete replacement filter list. An empty list matches every incoming observation.',
            }),
          ),
          evaluatorAssignments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EvaluationRuleEvaluatorAssignmentInputSchema)).annotate({
              description: 'Complete replacement assignment list. An empty list disables the rule.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Evaluators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluatorsPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Evaluators: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEvaluatorRequestSchema))
    .output(Schema.toStandardSchemaV1(EvaluatorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EvaluatorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedEvaluatorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ evaluatorId: Schema.String, body: UpdateEvaluatorRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluatorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          evaluatorId: Schema.String,
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluatorVersionsPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          scoreLimit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fromStartTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          datasetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperimentItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          scoreLimit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fromStartTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          experimentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          datasetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(SubmitFeedbackRequestSchema))
    .output(Schema.toStandardSchemaV1(SubmitFeedbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicHealth: t.procedure
    .output(Schema.toStandardSchemaV1(HealthResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicLlmConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLlmConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicLlmConnections: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertLlmConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(LlmConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicLlmConnectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteLlmConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsLlmConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLlmConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsLlmConnections: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertLlmConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(LlmConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsLlmConnectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteLlmConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicMediaMediaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetMediaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicMediaMediaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaId: Schema.String,
          uploadedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time when the media record was uploaded' }),
          uploadHttpStatus: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The HTTP status code of the upload',
          }),
          uploadHttpError: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The HTTP error message of the upload',
            }),
          ),
          uploadTimeMs: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The time in milliseconds it took to upload the media record',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicMedia: t.procedure
    .input(Schema.toStandardSchemaV1(GetMediaUploadUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMediaUploadUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Metrics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetricsV2ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedModelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicModels: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelRequestSchema))
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          modelName: Schema.String.annotate({
            description:
              'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
          }),
          matchPattern: Schema.String.annotate({
            description:
              'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
          }),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Apply only to generations which are newer than this ISO date.',
            }),
          ),
          unit: ModelUsageUnitSchema.annotate({ description: 'Unit used by this model.' }),
          inputPrice: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
            }),
          ),
          outputPrice: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
            }),
          ),
          totalPrice: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
            }),
          ),
          pricingTiers: Schema.optionalKey(
            Schema.NullOr(Schema.Array(PricingTierInputSchema)).annotate({
              description:
                'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
            }),
          ),
          tokenizerId: Schema.optionalKey(
            Schema.NullOr(ModelTokenizerIdSchema).annotate({
              description:
                'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
            }),
          ),
          tokenizerConfig: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Observations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          expandMetadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          parseIoAsJson: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          traceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          level: Schema.optionalKey(Schema.NullOr(ObservationLevelSchema)),
          parentObservationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          isRootObservation: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          environment: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          fromStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          version: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObservationsV2ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicOtelV1Traces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceSpans: Schema.Array(OtelResourceSpanSchema).annotate({
            description:
              'Array of resource spans containing trace data as defined in the OTLP specification',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OtelTraceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          scope: Schema.optionalKey(Schema.NullOr(OrganizationModelScopeFilterSchema)),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedOrganizationModelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsModels: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertOrganizationModelRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteOrganizationModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsMemberships: t.procedure
    .output(Schema.toStandardSchemaV1(MembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(MembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(MembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(MembershipDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          userId: Schema.String,
          role: MembershipRoleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(MembershipDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsProjects: t.procedure
    .output(Schema.toStandardSchemaV1(OrganizationProjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsApiKeys: t.procedure
    .output(Schema.toStandardSchemaV1(OrganizationApiKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjects: t.procedure.output(Schema.toStandardSchemaV1(ProjectsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPublicProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'Optional metadata for the project',
            }),
          ),
          retention: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.String,
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'Optional metadata for the project',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiKeyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
            }),
          ),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
              jsonSchemaDeprecated: true,
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
            }),
          ),
          publicKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
            }),
          ),
          secretKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, apiKeyId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2PromptsNameVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          version: Schema.Number.check(Schema.isInt()),
          newLabels: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
            }),
          ),
          removeLabels: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2PromptsPromptName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promptName: Schema.String,
          version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resolve: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2PromptsPromptName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promptName: Schema.String,
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Prompts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          fromUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptMetaListV3ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Prompts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          fromUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptMetaListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Prompts: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePromptRequestSchema))
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimServiceProviderConfig: t.procedure
    .output(Schema.toStandardSchemaV1(ServiceProviderConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimResourceTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ResourceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimSchemas: t.procedure
    .output(Schema.toStandardSchemaV1(SchemasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          startIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScimUsersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScimUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String.annotate({ description: "User's email address (required)" }),
          name: ScimNameSchema.annotate({ description: "User's name information" }),
          emails: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ScimEmailSchema)).annotate({
              description: "User's email addresses",
            }),
          ),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether the user is active' }),
          ),
          password: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScimUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScimUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScimUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScoreConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScoreConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(ScoreConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigsConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScoreConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicScoreConfigsConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configId: Schema.String,
          isArchived: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The status of the score config showing if it is archived or not',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
            }),
          ),
          categories: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ConfigCategorySchema)).annotate({
              description:
                'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
            }),
          ),
          minValue: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
            }),
          ),
          maxValue: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScores: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScoresRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateScoresResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScoresScoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scoreId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Scores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          source: Schema.optionalKey(Schema.NullOr(Schema.String)),
          dataType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          environment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          queueId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorUserId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          value: Schema.optionalKey(Schema.NullOr(Schema.String)),
          valueMin: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          valueMax: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          traceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          observationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetScoresV3ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          fromUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillMetaListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicSkills: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSkillVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(SkillVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsSkillName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skillName: Schema.String,
          version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          includeContent: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skillName: Schema.String,
          tags: Schema.Array(Schema.String).annotate({
            description:
              'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsFilesContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sha256Hashes: Schema.String })))
    .output(Schema.toStandardSchemaV1(SkillFileContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skillName: Schema.String,
          skillVersion: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSkillVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skillName: Schema.String,
          skillVersion: Schema.Number.check(Schema.isInt()),
          labels: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTracesTraceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ traceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteTraceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          traceIds: Schema.Array(Schema.String).annotate({
            description: 'List of trace IDs to delete',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTraceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableOrganizationsBillableUnits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.optionalKey(Schema.NullOr(UnstableBillableUnitsGranularitySchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableBillableUnitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDashboardWidgetListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardWidgets: t.procedure
    .input(Schema.toStandardSchemaV1(UnstableCreateDashboardWidgetRequestSchema))
    .output(Schema.toStandardSchemaV1(UnstableDashboardWidgetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnstableDashboardWidgetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnstableDeleteDashboardWidgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          widgetId: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          view: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetViewSchema)),
          dimensions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UnstableDashboardWidgetDimensionSchema)),
          ),
          metrics: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UnstableDashboardWidgetMetricSchema)),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UnstableDashboardWidgetFilterSchema)),
          ),
          chartType: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetChartTypeSchema)),
          chartConfig: Schema.optionalKey(
            Schema.NullOr(UnstableDashboardWidgetChartConfigInputSchema),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDashboardWidgetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDashboardListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboards: t.procedure
    .input(Schema.toStandardSchemaV1(UnstableCreateDashboardRequestSchema))
    .output(Schema.toStandardSchemaV1(UnstableDashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnstableDashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnstableDeleteDashboardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          definition: Schema.optionalKey(Schema.NullOr(UnstableDashboardDefinitionSchema)),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UnstableDashboardWidgetFilterSchema)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardsDashboardIdPlacements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          body: UnstableCreateDashboardPlacementRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDashboardPlacementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, placementId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDeleteDashboardPlacementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          placementId: Schema.String,
          x: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Grid column (12-column grid).',
            }),
          ),
          y: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Grid row.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Width in grid columns.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Height in grid rows.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableDashboardPlacementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableTopicFacetListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacetsFacetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ facetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnstableTopicFacetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.NullOr(UnstableTopicsOrderBySchema)),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableTopicListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicsTopicStableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicStableId: Schema.String,
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableTopicWithStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableTopicRuleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnstableTopicRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          truncateSummaries: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          orderBy: Schema.optionalKey(Schema.NullOr(UnstableTopicResultsOrderBySchema)),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableTopicSummaryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.NullOr(UnstableTopicResultsOrderBySchema)),
          limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnstableTopicAssignmentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
