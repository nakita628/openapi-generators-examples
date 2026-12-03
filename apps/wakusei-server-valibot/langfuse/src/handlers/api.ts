import { os } from '@orpc/server'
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
  UpsertLlmConnectionRequestSchema,
  UpsertOrganizationModelRequestSchema,
} from '../components'

export const getApiPublicAnnotationQueues = os
  .route({
    method: 'GET',
    path: '/api/public/annotation-queues',
    tags: ['AnnotationQueues'],
    description: 'Get all annotation queues',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedAnnotationQueuesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicAnnotationQueues = os
  .route({
    method: 'POST',
    path: '/api/public/annotation-queues',
    tags: ['AnnotationQueues'],
    description: 'Create an annotation queue',
  })
  .input(CreateAnnotationQueueRequestSchema)
  .output(AnnotationQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicAnnotationQueuesQueueId = os
  .route({
    method: 'GET',
    path: '/api/public/annotation-queues/{queueId}',
    tags: ['AnnotationQueues'],
    description: 'Get an annotation queue by ID',
  })
  .input(v.object({ queueId: v.string() }))
  .output(AnnotationQueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicAnnotationQueuesQueueIdItems = os
  .route({
    method: 'GET',
    path: '/api/public/annotation-queues/{queueId}/items',
    tags: ['AnnotationQueues'],
    description: 'Get items for a specific annotation queue',
  })
  .input(
    v.object({
      queueId: v.string(),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(AnnotationQueueStatusSchema),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedAnnotationQueueItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicAnnotationQueuesQueueIdItems = os
  .route({
    method: 'POST',
    path: '/api/public/annotation-queues/{queueId}/items',
    tags: ['AnnotationQueues'],
    description: 'Add an item to an annotation queue',
  })
  .input(
    v.object({
      queueId: v.string(),
      objectId: v.string(),
      objectType: AnnotationQueueObjectTypeSchema,
      status: v.optional(AnnotationQueueStatusSchema),
    }),
  )
  .output(AnnotationQueueItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicAnnotationQueuesQueueIdItemsItemId = os
  .route({
    method: 'GET',
    path: '/api/public/annotation-queues/{queueId}/items/{itemId}',
    tags: ['AnnotationQueues'],
    description: 'Get a specific item from an annotation queue',
  })
  .input(v.object({ queueId: v.string(), itemId: v.string() }))
  .output(AnnotationQueueItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicAnnotationQueuesQueueIdItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/api/public/annotation-queues/{queueId}/items/{itemId}',
    tags: ['AnnotationQueues'],
    description: 'Remove an item from an annotation queue',
  })
  .input(v.object({ queueId: v.string(), itemId: v.string() }))
  .output(DeleteAnnotationQueueItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicAnnotationQueuesQueueIdItemsItemId = os
  .route({
    method: 'PATCH',
    path: '/api/public/annotation-queues/{queueId}/items/{itemId}',
    tags: ['AnnotationQueues'],
    description: 'Update an annotation queue item',
  })
  .input(
    v.object({
      queueId: v.string(),
      itemId: v.string(),
      status: v.optional(AnnotationQueueStatusSchema),
    }),
  )
  .output(AnnotationQueueItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicAnnotationQueuesQueueIdAssignments = os
  .route({
    method: 'POST',
    path: '/api/public/annotation-queues/{queueId}/assignments',
    tags: ['AnnotationQueues'],
    description: 'Create an assignment for a user to an annotation queue',
  })
  .input(v.object({ queueId: v.string(), userId: v.string() }))
  .output(CreateAnnotationQueueAssignmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicAnnotationQueuesQueueIdAssignments = os
  .route({
    method: 'DELETE',
    path: '/api/public/annotation-queues/{queueId}/assignments',
    tags: ['AnnotationQueues'],
    description: 'Delete an assignment for a user to an annotation queue',
  })
  .input(v.object({ queueId: v.string(), userId: v.string() }))
  .output(DeleteAnnotationQueueAssignmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicIntegrationsBlobStorage = os
  .route({
    method: 'GET',
    path: '/api/public/integrations/blob-storage',
    tags: ['BlobStorageIntegrations'],
    description:
      'Get all blob storage integrations for the organization (requires organization-scoped API key)',
  })
  .output(BlobStorageIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicIntegrationsBlobStorage = os
  .route({
    method: 'PUT',
    path: '/api/public/integrations/blob-storage',
    tags: ['BlobStorageIntegrations'],
    description:
      'Create or update a blob storage integration for a specific project (requires organization-scoped API key). The configuration is validated by performing a test upload to the bucket.',
  })
  .input(CreateBlobStorageIntegrationRequestSchema)
  .output(BlobStorageIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicIntegrationsBlobStorageId = os
  .route({
    method: 'GET',
    path: '/api/public/integrations/blob-storage/{id}',
    tags: ['BlobStorageIntegrations'],
    description:
      'Get the sync status of a blob storage integration by integration ID (requires organization-scoped API key)',
  })
  .input(v.object({ id: v.string() }))
  .output(BlobStorageIntegrationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicIntegrationsBlobStorageId = os
  .route({
    method: 'DELETE',
    path: '/api/public/integrations/blob-storage/{id}',
    tags: ['BlobStorageIntegrations'],
    description: 'Delete a blob storage integration by ID (requires organization-scoped API key)',
  })
  .input(v.object({ id: v.string() }))
  .output(BlobStorageIntegrationDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicComments = os
  .route({
    method: 'GET',
    path: '/api/public/comments',
    tags: ['Comments'],
    description: 'Get all comments',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      objectType: v.optional(v.nullable(v.string())),
      objectId: v.optional(v.nullable(v.string())),
      authorUserId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(GetCommentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicComments = os
  .route({
    method: 'POST',
    path: '/api/public/comments',
    tags: ['Comments'],
    description:
      'Create a comment. Comments may be attached to different object types (trace, observation, session, prompt).',
  })
  .input(CreateCommentRequestSchema)
  .output(CreateCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/api/public/comments/{commentId}',
    tags: ['Comments'],
    description: 'Get a comment by id',
  })
  .input(v.object({ commentId: v.string() }))
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicDatasetItems = os
  .route({
    method: 'GET',
    path: '/api/public/dataset-items',
    tags: ['DatasetItems'],
    description:
      'Get dataset items. Optionally specify a version to get the items as they existed at that point in time.\nNote: If version parameter is provided, datasetName must also be provided.',
  })
  .input(
    v.object({
      datasetName: v.optional(v.nullable(v.string())),
      sourceTraceId: v.optional(v.nullable(v.string())),
      sourceObservationId: v.optional(v.nullable(v.string())),
      version: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedDatasetItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicDatasetItems = os
  .route({
    method: 'POST',
    path: '/api/public/dataset-items',
    tags: ['DatasetItems'],
    description: 'Create a dataset item',
  })
  .input(CreateDatasetItemRequestSchema)
  .output(DatasetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicDatasetItemsId = os
  .route({
    method: 'GET',
    path: '/api/public/dataset-items/{id}',
    tags: ['DatasetItems'],
    description: 'Get a dataset item',
  })
  .input(v.object({ id: v.string() }))
  .output(DatasetItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicDatasetItemsId = os
  .route({
    method: 'DELETE',
    path: '/api/public/dataset-items/{id}',
    tags: ['DatasetItems'],
    description: 'Delete a dataset item and all its run items. This action is irreversible.',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteDatasetItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2Datasets = os
  .route({
    method: 'GET',
    path: '/api/public/v2/datasets',
    tags: ['Datasets'],
    description: 'Get all datasets',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedDatasetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicV2Datasets = os
  .route({
    method: 'POST',
    path: '/api/public/v2/datasets',
    tags: ['Datasets'],
    description: 'Create a dataset',
  })
  .input(CreateDatasetRequestSchema)
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2DatasetsDatasetName = os
  .route({
    method: 'GET',
    path: '/api/public/v2/datasets/{datasetName}',
    tags: ['Datasets'],
    description: 'Get a dataset',
  })
  .input(v.object({ datasetName: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2EvaluationRules = os
  .route({
    method: 'GET',
    path: '/api/public/v2/evaluation-rules',
    tags: ['EvaluationRules'],
    description:
      'List evaluation rules in newest-first creation order.\n\nThis includes legacy trace and dataset rules so they can be inspected and migrated. Treat the cursor as opaque and return it unchanged.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
    }),
  )
  .output(EvaluationRulesPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicV2EvaluationRules = os
  .route({
    method: 'POST',
    path: '/api/public/v2/evaluation-rules',
    tags: ['EvaluationRules'],
    description:
      'Create an evaluation rule using stable evaluator identifiers.\n\nAn evaluation rule defines **which** incoming observations should be evaluated and how prompt variables should be populated.\n\nKey behavior:\n- rule names are not identifiers and do not need to be unique\n- rules always use the latest version of each associated evaluator\n- an enabled rule requires at least one evaluator assignment\n- omit `sampling` to evaluate every matching observation\n- omit `filter` to match every incoming observation\n- `datasetId` is the public filter name for selecting experiment datasets',
    successStatus: 201,
  })
  .input(CreateEvaluationRuleRequestSchema)
  .output(EvaluationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2EvaluationRulesEvaluationRuleId = os
  .route({
    method: 'GET',
    path: '/api/public/v2/evaluation-rules/{evaluationRuleId}',
    tags: ['EvaluationRules'],
    description:
      'Get one evaluation rule, including a legacy trace or dataset rule, by its stable identifier.',
  })
  .input(v.object({ evaluationRuleId: v.string() }))
  .output(EvaluationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicV2EvaluationRulesEvaluationRuleId = os
  .route({
    method: 'DELETE',
    path: '/api/public/v2/evaluation-rules/{evaluationRuleId}',
    tags: ['EvaluationRules'],
    description:
      'Delete an evaluation rule.\n\nThis removes the live-ingestion rule only. It does not delete associated evaluators or scores already produced by them.\n\nLegacy trace and dataset rules can also be deleted. Their evaluators and previously produced scores are preserved.',
  })
  .input(v.object({ evaluationRuleId: v.string() }))
  .output(DeletedEvaluationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicV2EvaluationRulesEvaluationRuleId = os
  .route({
    method: 'PATCH',
    path: '/api/public/v2/evaluation-rules/{evaluationRuleId}',
    tags: ['EvaluationRules'],
    description:
      'Update an evaluation rule by its stable identifier.\n\nProvide only the fields to change. Providing `evaluatorAssignments` replaces the complete assignment list. Replacing the list with an empty array disables the rule. Setting `enabled=true` is rejected when the resulting assignment list is empty, including when both fields are sent in the same request.\n\nLegacy trace and dataset rules follow the existing lifecycle restrictions: they can be deactivated with `enabled=false`, but their name, filters, sampling, and evaluator assignments cannot be changed.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2Evaluators = os
  .route({
    method: 'GET',
    path: '/api/public/v2/evaluators',
    tags: ['Evaluators'],
    description:
      'List evaluators in newest-first creation order.\n\nEvery evaluator includes its latest definition and version metadata flattened into the evaluator object, plus associated evaluation rules. Treat the cursor as opaque and return it unchanged.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
    }),
  )
  .output(EvaluatorsPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicV2Evaluators = os
  .route({
    method: 'POST',
    path: '/api/public/v2/evaluators',
    tags: ['Evaluators'],
    description:
      'Create an evaluator in the authenticated project.\n\nAn evaluator defines **how** Langfuse should score data. LLM-as-a-judge evaluators define a prompt, expected structured output, and optional model configuration. Code evaluators define source code and a runtime language. Decision-model evaluators define typed questions, a decision-model configuration, and a mapping from observation data to state keys.\n\nThis always creates a new evaluator with version `1`. Names are not identifiers and do not need to be unique.',
    successStatus: 201,
  })
  .input(CreateEvaluatorRequestSchema)
  .output(EvaluatorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2EvaluatorsEvaluatorId = os
  .route({
    method: 'GET',
    path: '/api/public/v2/evaluators/{evaluatorId}',
    tags: ['Evaluators'],
    description:
      "Get one evaluator by its stable identifier.\n\nThe response includes the evaluator's latest definition and version metadata flattened into the evaluator object, plus associated evaluation rules. Use the version-history endpoint when older definitions are needed.",
  })
  .input(v.object({ evaluatorId: v.string() }))
  .output(EvaluatorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicV2EvaluatorsEvaluatorId = os
  .route({
    method: 'DELETE',
    path: '/api/public/v2/evaluators/{evaluatorId}',
    tags: ['Evaluators'],
    description:
      'Delete an evaluator and all of its stored versions.\n\nAssociated evaluation-rule assignments are also removed. Scores already produced by the evaluator are preserved.',
  })
  .input(v.object({ evaluatorId: v.string() }))
  .output(DeletedEvaluatorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicV2EvaluatorsEvaluatorId = os
  .route({
    method: 'PATCH',
    path: '/api/public/v2/evaluators/{evaluatorId}',
    tags: ['Evaluators'],
    description:
      "Update an evaluator by its stable identifier.\n\nProvide only the top-level fields to change. Metadata-only changes do not create a version. Evaluator type cannot change.\n\nDefinition fields are flattened into the request. To replace a definition, include `type` and every definition field for that type. Definition fields are replaced as a complete unit rather than merged. For LLM-as-a-judge evaluators, omitting or setting `modelConfig` to `null` selects the project's default evaluation model. Decision-model evaluators always require `modelConfig`.\n\nReplacing a definition automatically returns an evaluator paused by an invalid or missing model configuration to `active`, while preserving its id and evaluation-rule assignments. Pauses caused by provider authentication, billing, connectivity, account state, or an unknown legacy reason remain paused until the explicit reactivation check succeeds.",
  })
  .input(v.object({ evaluatorId: v.string() }))
  .output(EvaluatorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2EvaluatorsEvaluatorIdVersions = os
  .route({
    method: 'GET',
    path: '/api/public/v2/evaluators/{evaluatorId}/versions',
    tags: ['Evaluators'],
    description:
      "List an evaluator's version history in newest-first order.\n\nThis endpoint is intended for history and audit use cases. Ordinary clients can use the flattened `version` and definition fields on the evaluator response.",
  })
  .input(
    v.object({
      evaluatorId: v.string(),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
    }),
  )
  .output(EvaluatorVersionsPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicExperiments = os
  .route({
    method: 'GET',
    path: '/api/public/experiments',
    tags: ['Experiments'],
    description:
      'List experiments with cursor-based pagination. Results are ordered by\nlatest experiment activity descending.',
  })
  .input(
    v.object({
      fields: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      scoreLimit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicExperimentItems = os
  .route({
    method: 'GET',
    path: '/api/public/experiment-items',
    tags: ['Experiments'],
    description:
      'List experiment items with cursor-based pagination. Use this endpoint\nto export experiment item inputs, outputs, expected outputs, metadata,\nand optionally item/trace scores. Results are ordered by time\ndescending.',
  })
  .input(
    v.object({
      fields: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      scoreLimit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicFeedback = os
  .route({
    method: 'POST',
    path: '/api/public/feedback',
    tags: ['Feedback'],
    description:
      'Submit explicit user-approved feedback about Langfuse skills, MCP tools, CLI, docs, or public API. Do not include secrets, credentials, customer data, trace payloads, or unrelated use-case details.\n\nNot available in the HIPAA cloud region.',
    successStatus: 201,
  })
  .input(SubmitFeedbackRequestSchema)
  .output(SubmitFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicHealth = os
  .route({
    method: 'GET',
    path: '/api/public/health',
    tags: ['Health'],
    description: 'Check health of API and database',
  })
  .output(HealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicLlmConnections = os
  .route({
    method: 'GET',
    path: '/api/public/llm-connections',
    tags: ['LlmConnections'],
    description: 'Get all LLM connections in a project',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedLlmConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicLlmConnections = os
  .route({
    method: 'PUT',
    path: '/api/public/llm-connections',
    tags: ['LlmConnections'],
    description: 'Create or update an LLM connection. The connection is upserted on provider.',
  })
  .input(UpsertLlmConnectionRequestSchema)
  .output(LlmConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicLlmConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/api/public/llm-connections/{id}',
    tags: ['LlmConnections'],
    description:
      'Delete an LLM connection by id. Evaluators that depend on the deleted connection are automatically paused.',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteLlmConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicOrganizationsLlmConnections = os
  .route({
    method: 'GET',
    path: '/api/public/organizations/llm-connections',
    tags: ['LlmConnections'],
    description:
      'Get all organization-level LLM connections. Requires an organization-scoped API key.',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedLlmConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicOrganizationsLlmConnections = os
  .route({
    method: 'PUT',
    path: '/api/public/organizations/llm-connections',
    tags: ['LlmConnections'],
    description:
      'Create or update an organization-level LLM connection. The connection is upserted on provider and inherited by projects without a provider override. Requires an organization-scoped API key.',
  })
  .input(UpsertLlmConnectionRequestSchema)
  .output(LlmConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicOrganizationsLlmConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/api/public/organizations/llm-connections/{id}',
    tags: ['LlmConnections'],
    description:
      'Delete an organization-level LLM connection by id. Evaluators in projects without an override for the provider are automatically paused. Requires an organization-scoped API key.',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteLlmConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicMediaMediaId = os
  .route({
    method: 'GET',
    path: '/api/public/media/{mediaId}',
    tags: ['Media'],
    description: 'Get a media record',
  })
  .input(v.object({ mediaId: v.string() }))
  .output(GetMediaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicMediaMediaId = os
  .route({
    method: 'PATCH',
    path: '/api/public/media/{mediaId}',
    tags: ['Media'],
    description: 'Patch a media record',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicMedia = os
  .route({
    method: 'POST',
    path: '/api/public/media',
    tags: ['Media'],
    description: 'Get a presigned upload URL for a media record',
  })
  .input(GetMediaUploadUrlRequestSchema)
  .output(GetMediaUploadUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2Metrics = os
  .route({
    method: 'GET',
    path: '/api/public/v2/metrics',
    tags: ['Metrics'],
    description:
      "Get metrics from the Langfuse project using a query object. V2 endpoint with optimized performance.\n\nTogether with OpenTelemetry ingestion and Observations API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.\n\n## V2 Differences\n- Supports `observations`, `scores-numeric`, `scores-boolean`, `scores-categorical`, and `billable-units` views only (traces view not supported)\n- Direct access to tags and release fields on observations\n- Semantic-root filtering and grouping through the v2-only `isRootObservation` dimension\n- Backwards-compatible: traceName, traceRelease, traceVersion dimensions are still available on observations view\n- High cardinality dimensions are not supported and will return a 400 error (see below)\n\nFor more details, see the [Metrics API documentation](https://langfuse.com/docs/metrics/features/metrics-api).\n\n## Available Views\n\n### observations\nQuery observation-level data (spans, generations, events).\n\n**Dimensions:**\n- `environment` - Deployment environment (e.g., production, staging)\n- `type` - Type of observation (SPAN, GENERATION, EVENT)\n- `name` - Name of the observation\n- `level` - Logging level of the observation\n- `version` - Version of the observation\n- `tags` - User-defined tags\n- `release` - Release version\n- `traceName` - Name of the parent trace (backwards-compatible)\n- `traceRelease` - Release version of the parent trace (backwards-compatible, maps to release)\n- `traceVersion` - Version of the parent trace (backwards-compatible, maps to version)\n- `providedModelName` - Name of the model used\n- `promptName` - Name of the prompt used\n- `promptVersion` - Version of the prompt used\n- `isRootObservation` - Boolean semantic-root status. `true` includes physical roots and app roots whose SDK parent is external (so `parentObservationId` may be non-null).\n- `startTimeMonth` - Month of start_time in YYYY-MM format\n\n**Measures:**\n- `count` - Total number of observations\n- `latency` - Observation latency (milliseconds)\n- `streamingLatency` - Generation latency from completion start to end (milliseconds)\n- `inputTokens` - Sum of input tokens consumed\n- `outputTokens` - Sum of output tokens produced\n- `totalTokens` - Sum of all tokens consumed\n- `outputTokensPerSecond` - Output tokens per second\n- `tokensPerSecond` - Total tokens per second\n- `inputCost` - Input cost (USD)\n- `outputCost` - Output cost (USD)\n- `totalCost` - Total cost (USD)\n- `timeToFirstToken` - Time to first token (milliseconds)\n- `countScores` - Number of scores attached to the observation\n\n### scores-numeric\nQuery numeric and boolean score data.\n\n**Dimensions:**\n- `environment` - Deployment environment\n- `name` - Name of the score (e.g., accuracy, toxicity)\n- `source` - Origin of the score (API, ANNOTATION, EVAL)\n- `dataType` - Data type (NUMERIC, BOOLEAN)\n- `configId` - Identifier of the score config\n- `timestampMonth` - Month in YYYY-MM format\n- `timestampDay` - Day in YYYY-MM-DD format\n- `value` - Numeric value of the score\n- `traceName` - Name of the parent trace\n- `tags` - Tags\n- `traceRelease` - Release version\n- `traceVersion` - Version\n- `observationName` - Name of the associated observation\n- `observationModelName` - Model name of the associated observation\n- `observationPromptName` - Prompt name of the associated observation\n- `observationPromptVersion` - Prompt version of the associated observation\n\n**Trace dimensions** (`traceName`, `tags`, `userId`, `traceRelease`, `traceVersion`) describe the score's whole trace, across all of its observations in the query time range:\n- `tags` is the union of the tags on every observation of the trace. `traceName`, `userId`, `traceRelease` and `traceVersion` take the most recent non-empty value.\n- A `tags` filter matches if any observation of the trace carries the tag; `none of` matches only when no observation does.\n- Filters on the other trace dimensions compare the trace-level value; `is null` matches when no observation has a value.\n- Filters and groupings read the same trace-level values, so they agree within one query.\n\n**Measures:**\n- `count` - Total number of scores\n- `value` - Score value (for aggregations)\n\n### scores-boolean\nQuery boolean score data. It has the same score and parent trace/observation dimensions as scores-numeric, plus:\n\n**Dimensions:**\n- `booleanValue` - Boolean value for true/false grouping and filtering\n\n**Measures:**\n- `count` - Total number of boolean scores\n- `value` - Numeric 0/1 score value; `avg` returns the true-rate\n\n### scores-categorical\nQuery categorical score data. Same dimensions as scores-numeric except uses `stringValue` instead of `value`.\n\n**Measures:**\n- `count` - Total number of scores\n\n### billable-units\nQuery billable units (traces, observations, scores and topic facet summaries) from the billing ledger.\nUnits are counted by ingestion time (`ingested_at`), and deleting data or data retention does not lower them.\nEach unit counts once per time bucket it appears in, so long-running traces that receive data in several buckets count in each.\nInvoices instead count a unit once unless it was already ingested in the previous 24 hours, so totals can differ slightly from invoiced usage.\nThe ledger is not backfilled: there is no usage before it started recording.\n\n**Dimensions:**\n- `unitType` - Kind of unit: `trace`, `observation`, `score` or `topic_facet_summary`\n- `environment` - Environment the unit was ingested into\n\n**Measures:**\n- `count` - Distinct billable units. `count` and `uniq` aggregations return the same value.\n\nFilters are limited to `unitType`, `environment` and `ingested_at`.\n\n## High Cardinality Dimensions\nThe following dimensions cannot be used as grouping dimensions in v2 metrics API as they can cause performance issues.\nUse them in filters instead.\n\n**observations view:**\n- `id` - Use traceId filter to narrow down results\n- `traceId` - Use traceId filter instead\n- `userId` - Use userId filter instead\n- `sessionId` - Use sessionId filter instead\n- `parentObservationId` - Use parentObservationId filter instead\n\n**scores-numeric / scores-boolean / scores-categorical views:**\n- `id` - Use specific filters to narrow down results\n- `traceId` - Use traceId filter instead\n- `userId` - Use userId filter instead\n- `sessionId` - Use sessionId filter instead\n- `observationId` - Use observationId filter instead\n\n## Aggregations\nAvailable aggregation functions: `sum`, `avg`, `count`, `max`, `min`, `p50`, `p75`, `p90`, `p95`, `p99`, `histogram`\n\n## Time Granularities\nAvailable granularities for timeDimension: `auto`, `minute`, `hour`, `day`, `week`, `month`\n- `auto` bins the data into approximately 50 buckets based on the time range",
  })
  .input(v.object({ query: v.string() }))
  .output(MetricsV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicModels = os
  .route({
    method: 'GET',
    path: '/api/public/models',
    tags: ['Models'],
    description: 'Get all models',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedModelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicModels = os
  .route({
    method: 'POST',
    path: '/api/public/models',
    tags: ['Models'],
    description: 'Create a model',
  })
  .input(CreateModelRequestSchema)
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicModelsId = os
  .route({
    method: 'GET',
    path: '/api/public/models/{id}',
    tags: ['Models'],
    description: 'Get a model',
  })
  .input(v.object({ id: v.string() }))
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicModelsId = os
  .route({
    method: 'PUT',
    path: '/api/public/models/{id}',
    tags: ['Models'],
    description:
      'Create or replace a project-owned model using its id. Organization and built-in models cannot be modified; targeting an organization model returns 403.',
  })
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
      unit: ModelUsageUnitSchema,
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
      tokenizerId: v.optional(ModelTokenizerIdSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicModelsId = os
  .route({
    method: 'DELETE',
    path: '/api/public/models/{id}',
    tags: ['Models'],
    description:
      'Delete a project-owned model. Cannot delete organization models (returns 403) or models managed by Langfuse. You can create your own definition with the same modelName to override the definition though.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2Observations = os
  .route({
    method: 'GET',
    path: '/api/public/v2/observations',
    tags: ['Observations'],
    description:
      'Get a list of observations with cursor-based pagination and flexible field selection.\n\nTogether with OpenTelemetry ingestion and Metrics API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.\n\n## Cursor-based Pagination\nThis endpoint uses cursor-based pagination for efficient traversal of large datasets.\nThe cursor is returned in the response metadata and should be passed in subsequent requests\nto retrieve the next page of results. The `limit` parameter is a maximum: a page may contain\nfewer items than the requested limit, including zero items, while `meta.cursor` is present.\nContinue requesting pages until `meta.cursor` is absent.\nRequests without a lower start-time bound may search only from January 1, 2020.\n\n## Field Selection\nUse the `fields` parameter to control which observation fields are returned:\n- `core` - Always included: id, traceId, startTime, endTime, projectId, parentObservationId, type\n- `basic` - name, level, statusMessage, version, environment, bookmarked, public, userId, sessionId, isRootObservation\n- `time` - completionStartTime, createdAt, updatedAt\n- `io` - input, output\n- `metadata` - metadata (truncated to 200 chars by default, use `expandMetadata` to get full values)\n- `model` - model, internalModelId, modelParameters\n- `usage` - usageDetails, costDetails, totalCost, usagePricingTierName\n- `prompt` - promptId, promptName, promptVersion\n- `metrics` - latency, timeToFirstToken\n- `trace_context` - tags, release, traceName\n\nIf not specified, `core` and `basic` field groups are returned.\n\n## Filters\nMultiple filtering options are available via query parameters or the structured `filter` parameter.\nA condition in the `filter` parameter replaces the query parameter for the same field. Query parameters for other fields still apply. A `startTime` condition replaces both `fromStartTime` and `toStartTime`.',
  })
  .input(
    v.object({
      fields: v.optional(v.nullable(v.string())),
      expandMetadata: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      parseIoAsJson: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      userId: v.optional(v.nullable(v.string())),
      sessionId: v.optional(v.nullable(v.string())),
      type: v.optional(v.nullable(v.string())),
      traceId: v.optional(v.nullable(v.string())),
      level: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(ObservationLevelSchema),
        ),
      ),
      parentObservationId: v.optional(v.nullable(v.string())),
      isRootObservation: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.nullable(v.string())),
        ),
      ),
      fromStartTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
      version: v.optional(v.nullable(v.string())),
      filter: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ObservationsV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicOtelV1Traces = os
  .route({
    method: 'POST',
    path: '/api/public/otel/v1/traces',
    tags: ['Opentelemetry'],
    description:
      '**OpenTelemetry Traces Ingestion Endpoint**\n\nThis endpoint implements the OTLP/HTTP specification for trace ingestion, providing native OpenTelemetry integration for Langfuse Observability.\n\nTogether with Observations API v2 and Metrics API v2, this is the only real-time write path. Other public API endpoints can delay data by about 10 minutes. Direct exporters must send `x-langfuse-ingestion-version: 4`; current Python and JS SDKs already do.\n\n**Supported Formats:**\n- Binary Protobuf: `Content-Type: application/x-protobuf`\n- JSON Protobuf: `Content-Type: application/json`\n- Supports gzip compression via `Content-Encoding: gzip` header\n\n**Specification Compliance:**\n- Conforms to [OTLP/HTTP Trace Export](https://opentelemetry.io/docs/specs/otlp/#otlphttp)\n- Implements `ExportTraceServiceRequest` message format\n\n**Documentation:**\n- Integration guide: https://langfuse.com/integrations/native/opentelemetry\n- Data model: https://langfuse.com/docs/observability/data-model',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicOrganizationsModels = os
  .route({
    method: 'GET',
    path: '/api/public/organizations/models',
    tags: ['OrganizationModels'],
    description:
      "List the model definitions of the organization. Requires an organization-scoped API key.\n\nReturns the organization's own models by default. Pass `scope=LANGFUSE` for the read-only definitions Langfuse maintains, or `scope=ALL` for both. Results are ordered by scope (organization first), then `modelName`.",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(OrganizationModelScopeFilterSchema),
        ),
      ),
      search: v.optional(v.nullable(v.string())),
    }),
  )
  .output(PaginatedOrganizationModelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicOrganizationsModels = os
  .route({
    method: 'PUT',
    path: '/api/public/organizations/models',
    tags: ['OrganizationModels'],
    description:
      "Create the organization's model with this `modelName`, or fully replace it. Requires an organization-scoped API key.\n\nReturns `201` with the created model when no organization model has this `modelName`, and `200` with the replaced model otherwise; the id stays the same across replaces. A tokenizer set on the model in the organization settings is kept. Organization models apply to every project of the organization that has no project model matching the same observation. Using the `modelName` of a Langfuse model overrides it.\n\nChanges apply to observations ingested after the write, typically within about 10 seconds. Costs of earlier observations are not recalculated. Pricing tier ids change on every write.\n\nOrganization API keys currently allow every organization action, not only model management.",
  })
  .input(UpsertOrganizationModelRequestSchema)
  .output(OrganizationModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicOrganizationsModelsId = os
  .route({
    method: 'GET',
    path: '/api/public/organizations/models/{id}',
    tags: ['OrganizationModels'],
    description:
      'Get one model definition of the organization, or one maintained by Langfuse. Requires an organization-scoped API key.',
  })
  .input(v.object({ id: v.string() }))
  .output(OrganizationModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicOrganizationsModelsId = os
  .route({
    method: 'DELETE',
    path: '/api/public/organizations/models/{id}',
    tags: ['OrganizationModels'],
    description:
      "Delete a model definition of the organization. Requires an organization-scoped API key.\n\nModels maintained by Langfuse cannot be deleted; override one by creating an organization model with the same `modelName`. A deleted model's id does not come back if you create the name again, so observations that referenced the old id no longer resolve to a model.",
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteOrganizationModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicOrganizationsMemberships = os
  .route({
    method: 'GET',
    path: '/api/public/organizations/memberships',
    tags: ['Organizations'],
    description:
      'Get all memberships for the organization associated with the API key (requires organization-scoped API key)',
  })
  .output(MembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicOrganizationsMemberships = os
  .route({
    method: 'PUT',
    path: '/api/public/organizations/memberships',
    tags: ['Organizations'],
    description:
      'Create or update a membership for the organization associated with the API key (requires organization-scoped API key)',
  })
  .input(MembershipRequestSchema)
  .output(MembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicOrganizationsMemberships = os
  .route({
    method: 'DELETE',
    path: '/api/public/organizations/memberships',
    tags: ['Organizations'],
    description:
      'Delete a membership from the organization associated with the API key (requires organization-scoped API key)',
  })
  .input(DeleteMembershipRequestSchema)
  .output(MembershipDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicProjectsProjectIdMemberships = os
  .route({
    method: 'GET',
    path: '/api/public/projects/{projectId}/memberships',
    tags: ['Organizations'],
    description:
      'Get all memberships for a specific project (requires organization-scoped API key)',
  })
  .input(v.object({ projectId: v.string() }))
  .output(MembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicProjectsProjectIdMemberships = os
  .route({
    method: 'PUT',
    path: '/api/public/projects/{projectId}/memberships',
    tags: ['Organizations'],
    description:
      'Create or update a membership for a specific project (requires organization-scoped API key). The user must already be a member of the organization.',
  })
  .input(v.object({ projectId: v.string(), userId: v.string(), role: MembershipRoleSchema }))
  .output(MembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicProjectsProjectIdMemberships = os
  .route({
    method: 'DELETE',
    path: '/api/public/projects/{projectId}/memberships',
    tags: ['Organizations'],
    description:
      'Delete a membership from a specific project (requires organization-scoped API key). The user must be a member of the organization.',
  })
  .input(v.object({ projectId: v.string(), userId: v.string() }))
  .output(MembershipDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicOrganizationsProjects = os
  .route({
    method: 'GET',
    path: '/api/public/organizations/projects',
    tags: ['Organizations'],
    description:
      'Get all projects for the organization associated with the API key (requires organization-scoped API key)',
  })
  .output(OrganizationProjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicOrganizationsApiKeys = os
  .route({
    method: 'GET',
    path: '/api/public/organizations/apiKeys',
    tags: ['Organizations'],
    description:
      'Get all API keys for the organization associated with the API key (requires organization-scoped API key)',
  })
  .output(OrganizationApiKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicProjects = os
  .route({
    method: 'GET',
    path: '/api/public/projects',
    tags: ['Projects'],
    description:
      'Get Project associated with API key (requires project-scoped API key). You can use GET /api/public/organizations/projects to get all projects with an organization-scoped key.',
  })
  .output(ProjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicProjects = os
  .route({
    method: 'POST',
    path: '/api/public/projects',
    tags: ['Projects'],
    description: 'Create a new project (requires organization-scoped API key)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPublicProjectsProjectId = os
  .route({
    method: 'PUT',
    path: '/api/public/projects/{projectId}',
    tags: ['Projects'],
    description: 'Update a project by ID (requires organization-scoped API key).',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/api/public/projects/{projectId}',
    tags: ['Projects'],
    description:
      'Delete a project by ID (requires organization-scoped API key). Project deletion is processed asynchronously. Deleting the AI Gateway ingestion project turns off the AI Gateway for the organization until another ingestion project is selected.',
    successStatus: 202,
  })
  .input(v.object({ projectId: v.string() }))
  .output(ProjectDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicProjectsProjectIdApiKeys = os
  .route({
    method: 'GET',
    path: '/api/public/projects/{projectId}/apiKeys',
    tags: ['Projects'],
    description: 'Get all API keys for a project (requires organization-scoped API key)',
  })
  .input(v.object({ projectId: v.string() }))
  .output(ApiKeyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicProjectsProjectIdApiKeys = os
  .route({
    method: 'POST',
    path: '/api/public/projects/{projectId}/apiKeys',
    tags: ['Projects'],
    description: 'Create a new API key for a project (requires organization-scoped API key)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicProjectsProjectIdApiKeysApiKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/public/projects/{projectId}/apiKeys/{apiKeyId}',
    tags: ['Projects'],
    description: 'Delete an API key for a project (requires organization-scoped API key)',
  })
  .input(v.object({ projectId: v.string(), apiKeyId: v.string() }))
  .output(ApiKeyDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicV2PromptsNameVersionsVersion = os
  .route({
    method: 'PATCH',
    path: '/api/public/v2/prompts/{name}/versions/{version}',
    tags: ['PromptVersion'],
    description: 'Update labels for a specific prompt version',
  })
  .input(
    v.object({
      name: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2PromptsPromptName = os
  .route({
    method: 'GET',
    path: '/api/public/v2/prompts/{promptName}',
    tags: ['Prompts'],
    description: 'Get a prompt',
  })
  .input(
    v.object({
      promptName: v.string(),
      version: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      label: v.optional(v.nullable(v.string())),
      resolve: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicV2PromptsPromptName = os
  .route({
    method: 'DELETE',
    path: '/api/public/v2/prompts/{promptName}',
    tags: ['Prompts'],
    description:
      'Delete prompt versions. If neither version nor label is specified, all versions of the prompt are deleted.',
    successStatus: 204,
  })
  .input(
    v.object({
      promptName: v.string(),
      label: v.optional(v.nullable(v.string())),
      version: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV3Prompts = os
  .route({
    method: 'GET',
    path: '/api/public/v3/prompts',
    tags: ['Prompts'],
    description:
      'Get a list of prompts with their latest version, production version and shared tags.',
  })
  .input(
    v.object({
      name: v.optional(v.nullable(v.string())),
      label: v.optional(v.nullable(v.string())),
      tag: v.optional(v.nullable(v.string())),
      version: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      fromUpdatedAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      toUpdatedAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      filter: v.optional(v.nullable(v.string())),
    }),
  )
  .output(PromptMetaListV3ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV2Prompts = os
  .route({
    method: 'GET',
    path: '/api/public/v2/prompts',
    tags: ['Prompts'],
    description:
      '**Deprecated:** This endpoint will be removed in the next major Langfuse version. Use `GET /api/public/v3/prompts` instead.\n\nGet a list of prompt names with versions and labels',
    deprecated: true,
  })
  .input(
    v.object({
      name: v.optional(v.nullable(v.string())),
      label: v.optional(v.nullable(v.string())),
      tag: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      fromUpdatedAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      toUpdatedAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      filter: v.optional(v.nullable(v.string())),
    }),
  )
  .output(PromptMetaListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicV2Prompts = os
  .route({
    method: 'POST',
    path: '/api/public/v2/prompts',
    tags: ['Prompts'],
    description: 'Create a new version for the prompt with the given `name`',
  })
  .input(CreatePromptRequestSchema)
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScimServiceProviderConfig = os
  .route({
    method: 'GET',
    path: '/api/public/scim/ServiceProviderConfig',
    tags: ['Scim'],
    description: 'Get SCIM Service Provider Configuration (requires organization-scoped API key)',
  })
  .output(ServiceProviderConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScimResourceTypes = os
  .route({
    method: 'GET',
    path: '/api/public/scim/ResourceTypes',
    tags: ['Scim'],
    description: 'Get SCIM Resource Types (requires organization-scoped API key)',
  })
  .output(ResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScimSchemas = os
  .route({
    method: 'GET',
    path: '/api/public/scim/Schemas',
    tags: ['Scim'],
    description: 'Get SCIM Schemas (requires organization-scoped API key)',
  })
  .output(SchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScimUsers = os
  .route({
    method: 'GET',
    path: '/api/public/scim/Users',
    tags: ['Scim'],
    description: 'List users in the organization (requires organization-scoped API key)',
  })
  .input(
    v.object({
      filter: v.optional(v.nullable(v.string())),
      startIndex: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(ScimUsersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicScimUsers = os
  .route({
    method: 'POST',
    path: '/api/public/scim/Users',
    tags: ['Scim'],
    description: 'Create a new user in the organization (requires organization-scoped API key)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScimUsersUserId = os
  .route({
    method: 'GET',
    path: '/api/public/scim/Users/{userId}',
    tags: ['Scim'],
    description: 'Get a specific user by ID (requires organization-scoped API key)',
  })
  .input(v.object({ userId: v.string() }))
  .output(ScimUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicScimUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/public/scim/Users/{userId}',
    tags: ['Scim'],
    description:
      'Remove a user from the organization (requires organization-scoped API key). Note that this only removes the user from the organization but does not delete the user entity itself.',
  })
  .input(v.object({ userId: v.string() }))
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScoreConfigs = os
  .route({
    method: 'GET',
    path: '/api/public/score-configs',
    tags: ['ScoreConfigs'],
    description: 'Get all score configs',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(ScoreConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicScoreConfigs = os
  .route({
    method: 'POST',
    path: '/api/public/score-configs',
    tags: ['ScoreConfigs'],
    description:
      'Create a score configuration (config). Score configs are used to define the structure of scores',
  })
  .input(CreateScoreConfigRequestSchema)
  .output(ScoreConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicScoreConfigsConfigId = os
  .route({
    method: 'GET',
    path: '/api/public/score-configs/{configId}',
    tags: ['ScoreConfigs'],
    description: 'Get a score config',
  })
  .input(v.object({ configId: v.string() }))
  .output(ScoreConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicScoreConfigsConfigId = os
  .route({
    method: 'PATCH',
    path: '/api/public/score-configs/{configId}',
    tags: ['ScoreConfigs'],
    description: 'Update a score config',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicScores = os
  .route({
    method: 'POST',
    path: '/api/public/scores',
    tags: ['Scores'],
    description:
      'Create scores asynchronously from a list of scores. Returns 202 if all scores are accepted, or 207 with accepted/rejected counts and error messages. Do not automatically retry a 207 batch. The generated reference shows only 200; the endpoint returns 202 or 207.',
  })
  .input(CreateScoresRequestSchema)
  .output(CreateScoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicScoresScoreId = os
  .route({
    method: 'DELETE',
    path: '/api/public/scores/{scoreId}',
    tags: ['Scores'],
    description: 'Delete a score (supports both trace and session scores)',
    successStatus: 204,
  })
  .input(v.object({ scoreId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicV3Scores = os
  .route({
    method: 'GET',
    path: '/api/public/v3/scores',
    tags: ['Scores'],
    description:
      'Get a list of scores with a polymorphic `value` field (v3).\n\nThe `value` field type depends on `dataType`:\n- `NUMERIC` → number\n- `BOOLEAN` → boolean\n- `CATEGORICAL`, `TEXT`, `CORRECTION` → string\n\nThe response always includes the core fields: id, projectId, name,\nvalue, dataType, source, timestamp, environment, createdAt, updatedAt.\n\nAdditional field groups can be requested via the `fields` parameter:\n- `details` — adds comment, configId, metadata\n- `subject` — adds the subject object describing the entity the score\n  is attached to: kind (trace, observation, session, or experiment),\n  id, and traceId for observation-level scores\n- `annotation` — adds authorUserId, queueId\n\nUnknown group names return HTTP 400.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      fields: v.optional(v.nullable(v.string())),
      id: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      source: v.optional(v.nullable(v.string())),
      dataType: v.optional(v.nullable(v.string())),
      environment: v.optional(v.nullable(v.string())),
      configId: v.optional(v.nullable(v.string())),
      queueId: v.optional(v.nullable(v.string())),
      authorUserId: v.optional(v.nullable(v.string())),
      value: v.optional(v.nullable(v.string())),
      valueMin: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
      valueMax: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
      traceId: v.optional(v.nullable(v.string())),
      sessionId: v.optional(v.nullable(v.string())),
      observationId: v.optional(v.nullable(v.string())),
      experimentId: v.optional(v.nullable(v.string())),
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
  .output(GetScoresV3ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicSkills = os
  .route({
    method: 'GET',
    path: '/api/public/skills',
    tags: ['Skills'],
    description:
      'List skills with metadata and timestamps from their latest version, shared tags, and the version assigned to production when present.',
  })
  .input(
    v.object({
      name: v.optional(v.nullable(v.string())),
      search: v.optional(v.nullable(v.string())),
      tag: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      fromUpdatedAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      toUpdatedAt: v.optional(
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
  .output(SkillMetaListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicSkills = os
  .route({
    method: 'POST',
    path: '/api/public/skills',
    tags: ['Skills'],
    description: 'Create skill version',
    successStatus: 201,
  })
  .input(CreateSkillVersionRequestSchema)
  .output(SkillVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicSkillsSkillName = os
  .route({
    method: 'GET',
    path: '/api/public/skills/{skillName}',
    tags: ['Skills'],
    description:
      "Resolve a skill's metadata and file manifest by version or label. Defaults to the production label. Set includeContent to return file contents inline, or use each file's sha256Hash with getFileContents.",
  })
  .input(
    v.object({
      skillName: v.string(),
      version: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      label: v.optional(v.nullable(v.string())),
      includeContent: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
    }),
  )
  .output(SkillVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicSkillsSkillName = os
  .route({
    method: 'PATCH',
    path: '/api/public/skills/{skillName}',
    tags: ['Skills'],
    description:
      'Replace the shared tags across all versions of a skill. An empty tags list clears all tags. Returns the latest skill version with the updated tags.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicSkillsFilesContent = os
  .route({
    method: 'GET',
    path: '/api/public/skills/files/content',
    tags: ['Skills'],
    description: 'Read a batch of text contents by canonical base64-encoded SHA-256 hashes.',
  })
  .input(v.object({ sha256Hashes: v.string() }))
  .output(SkillFileContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicSkillsSkillNameVersionsSkillVersion = os
  .route({
    method: 'DELETE',
    path: '/api/public/skills/{skillName}/versions/{skillVersion}',
    tags: ['Skills'],
    description:
      'Delete one immutable skill version. Unreferenced blobs are retained for asynchronous cleanup.',
  })
  .input(
    v.object({
      skillName: v.string(),
      skillVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeleteSkillVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicSkillsSkillNameVersionsSkillVersion = os
  .route({
    method: 'PATCH',
    path: '/api/public/skills/{skillName}/versions/{skillVersion}',
    tags: ['Skills'],
    description:
      'Replace the labels on a skill version and atomically move them from other versions.',
  })
  .input(
    v.object({
      skillName: v.string(),
      skillVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      labels: v.array(v.string()),
    }),
  )
  .output(SkillVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicTracesTraceId = os
  .route({
    method: 'DELETE',
    path: '/api/public/traces/{traceId}',
    tags: ['Trace'],
    description: 'Delete a specific trace',
  })
  .input(v.object({ traceId: v.string() }))
  .output(DeleteTraceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicTraces = os
  .route({
    method: 'DELETE',
    path: '/api/public/traces',
    tags: ['Trace'],
    description: 'Delete multiple traces',
  })
  .input(
    v.object({
      traceIds: v.pipe(v.array(v.string()), v.description('List of trace IDs to delete')),
    }),
  )
  .output(DeleteTraceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableOrganizationsBillableUnits = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/organizations/billable-units',
    tags: ['UnstableBillableUnits'],
    description:
      "Unstable: the shape may change without notice.\n\nBillable units of the organization's projects, per UTC time bucket and\nproject. These are the numbers of the organization's Usage settings\ntab. Requires an organization-scoped API key.\n\nUnits are counted by ingestion time in `[fromTimestamp, toTimestamp)`\nas approximate distinct units per bucket (about 0.3% error on large\ncounts, small counts are exact). A unit counts once in every bucket it\nappears in, so the counts stay close to, but are not exactly, what is\nbilled. Deployments still in the v3 `legacy` write mode count the rows\nof the traces, observations and scores tables instead.\n\nBuckets start at UTC hour, day, Monday or month boundaries. The first\nand last bucket cover only the part inside the range, and a\n`toTimestamp` in the future is cut off at now. Buckets and projects\nwithout usage are left out, and so are deleted projects.",
  })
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
      granularity: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(UnstableBillableUnitsGranularitySchema),
        ),
      ),
    }),
  )
  .output(UnstableBillableUnitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableDashboardWidgets = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/dashboard-widgets',
    tags: ['UnstableDashboardWidgets'],
    description:
      'List dashboard widgets in the project, ordered by most recently\nupdated first.\n\nResponses may include legacy `traces` widgets created before this\nAPI existed. New widgets cannot be created with `view: traces`.',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(UnstableDashboardWidgetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicUnstableDashboardWidgets = os
  .route({
    method: 'POST',
    path: '/api/public/unstable/dashboard-widgets',
    tags: ['UnstableDashboardWidgets'],
    description:
      'Create a dashboard widget (a standalone chart definition you place on\nany dashboard).\n\nThis endpoint creates the widget only; place it on a dashboard via\n`POST /dashboards/{dashboardId}/placements`.\n\nSupported views are `observations`, `scores-numeric`, `scores-boolean`, `scores-categorical`, and `billable-units`.\nThe legacy `traces` view is not supported by this unstable API.\nWidgets are created as v2 internally.\n\n`chartConfig` is optional and defaults to the plain config for\n`chartType`; when `chartConfig.type` is given it must match\n`chartType`.\n\nUnstable API note:\n- This surface may evolve while dashboard/widget APIs are being finalized.',
  })
  .input(UnstableCreateDashboardWidgetRequestSchema)
  .output(UnstableDashboardWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableDashboardWidgetsWidgetId = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/dashboard-widgets/{widgetId}',
    tags: ['UnstableDashboardWidgets'],
    description:
      'Get a dashboard widget by id.\n\nThe response may use `view: traces` for legacy widgets.',
  })
  .input(v.object({ widgetId: v.string() }))
  .output(UnstableDashboardWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicUnstableDashboardWidgetsWidgetId = os
  .route({
    method: 'DELETE',
    path: '/api/public/unstable/dashboard-widgets/{widgetId}',
    tags: ['UnstableDashboardWidgets'],
    description:
      'Delete a dashboard widget.\n\nThe API returns `409` while the widget is still placed on a dashboard.\nRemove those placements first.',
  })
  .input(v.object({ widgetId: v.string() }))
  .output(UnstableDeleteDashboardWidgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicUnstableDashboardWidgetsWidgetId = os
  .route({
    method: 'PATCH',
    path: '/api/public/unstable/dashboard-widgets/{widgetId}',
    tags: ['UnstableDashboardWidgets'],
    description:
      "Update a dashboard widget.\n\nAll fields are optional; at least one field is required.\nChanging `chartType` without sending `chartConfig` resets the config\nto the new chart type's defaults. When `chartConfig.type` is given\nit must match the widget's (possibly updated) `chartType`.\n\n`view` cannot be changed to the legacy `traces` value. Existing\n`traces` widgets may be updated on other fields.",
  })
  .input(
    v.object({
      widgetId: v.string(),
      name: v.optional(v.nullable(v.string())),
      description: v.optional(v.nullable(v.string())),
      view: v.optional(UnstableDashboardWidgetViewSchema),
      dimensions: v.optional(v.nullable(v.array(UnstableDashboardWidgetDimensionSchema))),
      metrics: v.optional(v.nullable(v.array(UnstableDashboardWidgetMetricSchema))),
      filters: v.optional(v.nullable(v.array(UnstableDashboardWidgetFilterSchema))),
      chartType: v.optional(UnstableDashboardWidgetChartTypeSchema),
      chartConfig: v.optional(UnstableDashboardWidgetChartConfigInputSchema),
    }),
  )
  .output(UnstableDashboardWidgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableDashboards = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/dashboards',
    tags: ['UnstableDashboards'],
    description: 'List dashboards in the project, ordered by most recently updated\nfirst.',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(UnstableDashboardListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicUnstableDashboards = os
  .route({
    method: 'POST',
    path: '/api/public/unstable/dashboards',
    tags: ['UnstableDashboards'],
    description: 'Create a dashboard.',
  })
  .input(UnstableCreateDashboardRequestSchema)
  .output(UnstableDashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableDashboardsDashboardId = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/dashboards/{dashboardId}',
    tags: ['UnstableDashboards'],
    description: 'Get a dashboard by id.',
  })
  .input(v.object({ dashboardId: v.string() }))
  .output(UnstableDashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicUnstableDashboardsDashboardId = os
  .route({
    method: 'DELETE',
    path: '/api/public/unstable/dashboards/{dashboardId}',
    tags: ['UnstableDashboards'],
    description: 'Delete a dashboard.',
  })
  .input(v.object({ dashboardId: v.string() }))
  .output(UnstableDeleteDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicUnstableDashboardsDashboardId = os
  .route({
    method: 'PATCH',
    path: '/api/public/unstable/dashboards/{dashboardId}',
    tags: ['UnstableDashboards'],
    description: "Update a dashboard's name, description, definition, or filters.",
  })
  .input(
    v.object({
      dashboardId: v.string(),
      name: v.optional(v.nullable(v.string())),
      description: v.optional(v.nullable(v.string())),
      definition: v.optional(UnstableDashboardDefinitionSchema),
      filters: v.optional(v.nullable(v.array(UnstableDashboardWidgetFilterSchema))),
    }),
  )
  .output(UnstableDashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPublicUnstableDashboardsDashboardIdPlacements = os
  .route({
    method: 'POST',
    path: '/api/public/unstable/dashboards/{dashboardId}/placements',
    tags: ['UnstableDashboards'],
    description:
      'Add a placement to a dashboard grid (see `DashboardPlacement` for\ngrid semantics).\n\n`id` and the position fields are optional: when omitted, the\nplacement gets a server-generated id and is appended below all\nexisting tiles as a 6x6 tile. Returns the created placement.\n\nThe referenced widget must exist in the same project or be a\nLangfuse-managed widget. The API returns `409` if a placement with\nthe same `id` already exists on the dashboard.',
  })
  .input(v.object({ dashboardId: v.string() }))
  .output(UnstableDashboardPlacementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId = os
  .route({
    method: 'DELETE',
    path: '/api/public/unstable/dashboards/{dashboardId}/placements/{placementId}',
    tags: ['UnstableDashboards'],
    description: 'Remove a placement from a dashboard grid without deleting the referenced widget.',
  })
  .input(v.object({ dashboardId: v.string(), placementId: v.string() }))
  .output(UnstableDeleteDashboardPlacementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId = os
  .route({
    method: 'PATCH',
    path: '/api/public/unstable/dashboards/{dashboardId}/placements/{placementId}',
    tags: ['UnstableDashboards'],
    description:
      "Move or resize a placement. All fields are optional; at least one is\nrequired. Omitted fields keep their current value. The placement's\ncontent (widget/preset reference) and id cannot change — delete and\nre-add the placement to swap content. Returns the updated placement.",
  })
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
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Height in grid rows.')),
      ),
    }),
  )
  .output(UnstableDashboardPlacementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicFacets = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topic-facets',
    tags: ['UnstableTopics'],
    description:
      "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the project's Topics facets. Only active facets (run by a Topics\nrule, or all facets if the project has no rule) are returned unless\n`filter` contains an `active` condition.\n\n`filter` is a JSON array of filter conditions combined with AND.\nString matching is case-insensitive. Columns: `id` (stringOptions),\n`name` (string, stringOptions), `description` (string), `isBuiltIn`\n(boolean), `active` (boolean).",
  })
  .input(
    v.object({
      filter: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(UnstableTopicFacetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicFacetsFacetId = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topic-facets/{facetId}',
    tags: ['UnstableTopics'],
    description:
      'Unstable: Topics is in public beta. The shape may change without notice.\n\nGet one Topics facet by id, including inactive facets.',
  })
  .input(v.object({ facetId: v.string() }))
  .output(UnstableTopicFacetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopics = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topics',
    tags: ['UnstableTopics'],
    description:
      "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the topics of each active facet's live map, with\nthe number of traces currently assigned to each topic in the window.\nRetired topics are not listed. `facets` holds per-facet trace counts\nby topic status.\n\nThe window applies to the trace start time. It defaults to the last\n7 days and can span at most 93 days.\n\n`filter` is a JSON array of filter conditions combined with AND.\nString matching is case-insensitive. Columns: `facetId`\n(stringOptions), `facetName` (string, stringOptions), `ruleId`\n(stringOptions), `stableId` (stringOptions), `name` (string, stringOptions).\nFacet and rule conditions also restrict `facets`.",
  })
  .input(
    v.object({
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
      filter: v.optional(v.nullable(v.string())),
      orderBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(UnstableTopicsOrderBySchema),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(UnstableTopicListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicsTopicStableId = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topics/{topicStableId}',
    tags: ['UnstableTopics'],
    description:
      "Unstable: Topics is in public beta. The shape may change without notice.\n\nGet one topic of a facet's current map by its stable id. Retired\ntopics are not found.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicRules = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topic-rules',
    tags: ['UnstableTopics'],
    description:
      "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the project's Topics rules. A rule selects traces with an\nobservation filter and a sampling rate, runs the facets in `facetIds`\nand keeps its own live topic map.\n\n`filter` is a JSON array of filter conditions combined with AND.\nString matching is case-insensitive. Columns: `id` (stringOptions),\n`name` (string, stringOptions).",
  })
  .input(
    v.object({
      filter: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(UnstableTopicRuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicRulesRuleId = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topic-rules/{ruleId}',
    tags: ['UnstableTopics'],
    description:
      'Unstable: Topics is in public beta. The shape may change without notice.\n\nGet one Topics rule by id.',
  })
  .input(v.object({ ruleId: v.string() }))
  .output(UnstableTopicRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicSummaries = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topic-summaries',
    tags: ['UnstableTopics'],
    description:
      'Unstable: Topics is in public beta. The shape may change without notice.\n\nList the current Topics summary per trace and facet: what the trace\nis about from the facet\'s perspective. Summaries are shared by all\nrules. A trace that was re-summarized lists only its latest summary.\n\nThe window applies to the trace start time. It defaults to the last\n7 days and can span at most 30 days, starting no earlier than the\nplan\'s data access window. Without `fromTimestamp` and `toTimestamp`,\na `traceId` `any of` filter reads the listed traces at their own start\ntime within the last 93 days. Rows are ordered by trace start time.\n\nEach request scans a bounded number of candidate rows. A page shorter\nthan `limit` (even an empty one) with a `meta.cursor` does not\nindicate completion; continue with the cursor until it is null.\n\nOnly active facets (attached to a Topics rule, or all facets if the\nproject has no rule) are read. Traces Topics never processed are not\nlisted.\n\n`filter` is a JSON array of filter conditions combined with AND, with\nat most 100 `traceId` values. Columns: `traceId`, `facetId`, `facetName`, `ruleId`, `environment`\n(stringOptions), `timestamp`, `createdAt` (datetime), `state`,\n`topicStableId`, `topicName` (stringOptions), `assignmentStatus`\n(stringOptions, `any of` only). An unknown `topicName` matches nothing under `any of`\nand is ignored under `none of`.\n\n`state` values: `complete` (summarized), `not_applicable` (the facet\ndoes not apply to the trace), `insufficient_input` (too little input\nto summarize), `empty_input` (no usable text in the trace),\n`input_too_large` (trace text exceeded the Topics input limit).\n`assignmentStatus` values: `assigned`, `outlier` (no\ntopic fits), `awaiting_map` (summarized, not yet assigned).\n\nCommon questions:\n- Summaries of specific traces: `traceId` `any of` the trace ids.\n- Summaries of a topic\'s traces: `topicStableId` or `topicName`.\n- Traces without a topic yet: `assignmentStatus` `any of` `["awaiting_map", "outlier"]`.',
  })
  .input(
    v.object({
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
      filter: v.optional(v.nullable(v.string())),
      truncateSummaries: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
      orderBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(UnstableTopicResultsOrderBySchema),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
    }),
  )
  .output(UnstableTopicSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicUnstableTopicAssignments = os
  .route({
    method: 'GET',
    path: '/api/public/unstable/topic-assignments',
    tags: ['UnstableTopics'],
    description:
      "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the current topic per trace, facet and rule on each rule's live\nmap: `assigned` with its topic, or `outlier` when no topic fits.\nSummarized traces that are not assigned yet are not listed; find\nthem through `GET /topic-summaries` with `assignmentStatus`.\n\nThe window applies to the trace start time. It defaults to the last\n7 days and can span at most 30 days, starting no earlier than the\nplan's data access window. Without `fromTimestamp` and `toTimestamp`,\na `traceId` `any of` filter reads the listed traces at their own start\ntime within the last 93 days. Rows are ordered by trace start time.\n\nEach request scans a bounded number of candidate rows. A page shorter\nthan `limit` (even an empty one) with a `meta.cursor` does not\nindicate completion; continue with the cursor until it is null.\n\nOnly active facets (attached to a Topics rule, or all facets if the\nproject has no rule) are read. Traces Topics never processed are not\nlisted.\n\n`filter` is a JSON array of filter conditions combined with AND, with\nat most 100 `traceId` values. Columns: `traceId`, `facetId`, `facetName`, `ruleId`, `environment`,\n`topicStableId`, `topicName` (stringOptions), `status` (stringOptions,\n`any of` only: `assigned`, `outlier`), `timestamp`, `createdAt` (datetime). An\nunknown `topicName` matches nothing under `any of` and is ignored\nunder `none of`.\n\nCommon questions:\n- Topics of specific traces: `traceId` `any of` the trace ids.\n- Traces in a topic: `topicStableId` or `topicName`.",
  })
  .input(
    v.object({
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
      filter: v.optional(v.nullable(v.string())),
      orderBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(UnstableTopicResultsOrderBySchema),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
    }),
  )
  .output(UnstableTopicAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
