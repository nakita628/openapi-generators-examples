import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddDatasetLabelToDatasetResponseBodySchema,
  AgentModelSelectionSchema,
  AnnotateSessionsResponseBodySchema,
  AnnotateSpanDocumentsResponseBodySchema,
  AnnotateSpansResponseBodySchema,
  AnnotateTracesResponseBodySchema,
  AssignAnnotationConfigToProjectResponseBodySchema,
  ChatCompletionSchema,
  ChatContextSchema,
  ChatRequestCredentialSchema,
  CompactAgentSessionResponseBodySchema,
  CreateAgentSessionRequestBodySchema,
  CreateAgentSessionResponseBodySchema,
  CreateAnnotationConfigDataSchema,
  CreateAnnotationConfigResponseBodySchema,
  CreateApiKeyRequestBodySchema,
  CreateApiKeyResponseBodySchema,
  CreateChatCompletionRequestBodySchema,
  CreateDatasetLabelRequestBodySchema,
  CreateDatasetLabelResponseBodySchema,
  CreateDatasetSplitResponseBodySchema,
  CreateExperimentResponseBodySchema,
  CreateExperimentRunResponseBodySchema,
  CreateProjectRequestBodySchema,
  CreateProjectResponseBodySchema,
  CreatePromptRequestBodySchema,
  CreatePromptResponseBodySchema,
  CreatePromptVersionResponseBodySchema,
  CreateSessionNoteRequestBodySchema,
  CreateSessionNoteResponseBodySchema,
  CreateSpanNoteRequestBodySchema,
  CreateSpanNoteResponseBodySchema,
  CreateSpansResponseBodySchema,
  CreateTraceNoteRequestBodySchema,
  CreateTraceNoteResponseBodySchema,
  CreateUserRequestBodySchema,
  CreateUserResponseBodySchema,
  DeleteAnnotationConfigResponseBodySchema,
  DeleteSessionsRequestBodySchema,
  GetAgentSessionResponseBodySchema,
  GetAllUserApiKeysResponseBodySchema,
  GetAnnotationConfigResponseBodySchema,
  GetAnnotationConfigsResponseBodySchema,
  GetApiKeysResponseBodySchema,
  GetCustomModelProvidersResponseBodySchema,
  GetDatasetLabelResponseBodySchema,
  GetDatasetLabelsResponseBodySchema,
  GetDatasetResponseBodySchema,
  GetExperimentResponseBodySchema,
  GetIncompleteEvaluationsResponseBodySchema,
  GetIncompleteExperimentRunsResponseBodySchema,
  GetModelProvidersResponseBodySchema,
  GetProjectAnnotationConfigsResponseBodySchema,
  GetProjectResponseBodySchema,
  GetProjectsResponseBodySchema,
  GetPromptResponseBodySchema,
  GetPromptVersionTagsResponseBodySchema,
  GetPromptVersionsResponseBodySchema,
  GetPromptsResponseBodySchema,
  GetSessionResponseBodySchema,
  GetSessionsResponseBodySchema,
  GetSpanResponseBodySchema,
  GetTracesResponseBodySchema,
  GetUsersResponseBodySchema,
  GetViewerResponseBodySchema,
  IdentifierSchema,
  ListAgentSessionMessagesResponseBodySchema,
  ListAgentSessionsResponseBodySchema,
  ListDatasetExamplesResponseBodySchema,
  ListDatasetLabelsForDatasetResponseBodySchema,
  ListDatasetSplitsResponseBodySchema,
  ListDatasetVersionsResponseBodySchema,
  ListDatasetsResponseBodySchema,
  ListExperimentRunsResponseBodySchema,
  ListExperimentTagsResponseBodySchema,
  ListExperimentsResponseBodySchema,
  OtlpSpansResponseBodySchema,
  PatchAgentSessionResponseBodySchema,
  PatchPromptResponseBodySchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
  PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
  PhoenixUIMessageSchema,
  PromptVersionDataSchema,
  PromptVersionTagDataSchema,
  ResponseBodyUpsertOrDeleteSecretsResultSchema,
  SessionAnnotationDataSchema,
  SessionAnnotationsResponseBodySchema,
  SetDatasetLabelsForDatasetResponseBodySchema,
  SetExperimentTagResponseBodySchema,
  SetProjectAnnotationConfigsResponseBodySchema,
  SetProjectRetentionPolicyResponseBodySchema,
  SpanAnnotationDataSchema,
  SpanAnnotationsResponseBodySchema,
  SpanDocumentAnnotationDataSchema,
  SpanSchema,
  SpansResponseBodySchema,
  SubmitAgentSessionToolApprovalsResponseBodySchema,
  SubmitAgentSessionToolOutputsResponseBodySchema,
  ToolApprovalSchema,
  TraceAnnotationDataSchema,
  TraceAnnotationsResponseBodySchema,
  TransferTracesRequestBodySchema,
  TransferTracesResponseBodySchema,
  UpdateAnnotationConfigResponseBodySchema,
  UpdateDatasetLabelResponseBodySchema,
  UpdateDatasetSplitResponseBodySchema,
  UpdateExperimentResponseBodySchema,
  UpdateProjectResponseBodySchema,
  UploadDatasetResponseBodySchema,
  UpsertExperimentEvaluationRequestBodySchema,
  UpsertExperimentEvaluationResponseBodySchema,
  UpsertOrDeleteSecretsRequestSchema,
} from './components'

export const contract = {
  getV1AnnotationConfigs: oc
    .route({
      method: 'GET',
      path: '/v1/annotation_configs',
      tags: ['annotation_configs'],
      summary: 'List annotation configurations',
      description: 'Retrieve a paginated list of all annotation configurations in the system.',
      successDescription: 'A list of annotation configurations with pagination information',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded annotation config ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'Maximum number of configs to return' })
          .exactOptional(),
      }),
    )
    .output(GetAnnotationConfigsResponseBodySchema),
  postV1AnnotationConfigs: oc
    .route({
      method: 'POST',
      path: '/v1/annotation_configs',
      tags: ['annotation_configs'],
      summary: 'Create an annotation configuration',
      successDescription: 'Successful Response',
    })
    .input(CreateAnnotationConfigDataSchema)
    .output(CreateAnnotationConfigResponseBodySchema),
  getV1AnnotationConfigsConfigIdentifier: oc
    .route({
      method: 'GET',
      path: '/v1/annotation_configs/{config_identifier}',
      tags: ['annotation_configs'],
      summary: 'Get an annotation configuration by ID or name',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        config_identifier: z
          .string()
          .meta({ description: 'ID or name of the annotation configuration' }),
      }),
    )
    .output(GetAnnotationConfigResponseBodySchema),
  putV1AnnotationConfigsConfigId: oc
    .route({
      method: 'PUT',
      path: '/v1/annotation_configs/{config_id}',
      tags: ['annotation_configs'],
      summary: 'Update an annotation configuration',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        config_id: z.string().meta({ description: 'ID of the annotation configuration' }),
      }),
    )
    .output(UpdateAnnotationConfigResponseBodySchema),
  deleteV1AnnotationConfigsConfigId: oc
    .route({
      method: 'DELETE',
      path: '/v1/annotation_configs/{config_id}',
      tags: ['annotation_configs'],
      summary: 'Delete an annotation configuration',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        config_id: z.string().meta({ description: 'ID of the annotation configuration' }),
      }),
    )
    .output(DeleteAnnotationConfigResponseBodySchema),
  getV1ProjectsProjectIdentifierAnnotationConfigs: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/annotation_configs',
      tags: ['annotation_configs'],
      summary: 'List annotation configurations assigned to a project',
      description:
        'Retrieve a paginated list of the annotation configurations assigned to a project, identified by either project ID or project name.',
      successDescription:
        "A list of the project's annotation configurations with pagination information",
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded annotation config ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'Maximum number of configs to return' })
          .exactOptional(),
      }),
    )
    .output(GetProjectAnnotationConfigsResponseBodySchema),
  putV1ProjectsProjectIdentifierAnnotationConfigs: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_identifier}/annotation_configs',
      tags: ['annotation_configs'],
      summary: 'Replace the set of annotation configurations assigned to a project',
      description:
        "Replace the project's entire set of assigned annotation configurations with the provided set. The server diffs the desired set against the current set: configs in the body but not assigned are added, and configs assigned but not in the body are removed. An empty array clears all assignments.",
      successDescription: 'The resulting set of annotation configurations assigned to the project',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        annotation_config_ids: z
          .array(z.string())
          .meta({
            description:
              'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
          }),
      }),
    )
    .output(SetProjectAnnotationConfigsResponseBodySchema),
  putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_identifier}/annotation_configs/{config_identifier}',
      tags: ['annotation_configs'],
      summary: 'Assign an annotation configuration to a project',
      description:
        'Assign an annotation configuration to a project. This operation is idempotent: re-assigning a config that is already assigned is a no-op that returns the config. Both the project and the config are identified by either ID or name.',
      successDescription: 'The annotation configuration assigned to the project',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        config_identifier: z
          .string()
          .meta({ description: 'The annotation configuration identifier: either ID or name.' }),
      }),
    )
    .output(AssignAnnotationConfigToProjectResponseBodySchema),
  deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_identifier}/annotation_configs/{config_identifier}',
      tags: ['annotation_configs'],
      summary: 'Unassign an annotation configuration from a project',
      description:
        'Unassign an annotation configuration from a project. This operation is idempotent: unassigning a config that is not currently assigned is a no-op. The underlying annotation config is not deleted. Both the project and the config are identified by either ID or name.',
      successStatus: 204,
      successDescription: 'No content returned on successful unassignment',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        config_identifier: z
          .string()
          .meta({ description: 'The annotation configuration identifier: either ID or name.' }),
      }),
    ),
  getV1ProjectsProjectIdentifierSpanAnnotations: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/span_annotations',
      tags: ['annotations'],
      summary: 'Get span annotations filtered by span_ids and/or identifier.',
      description:
        'Return span annotations for a project, filtered by `span_ids`, `identifier`, or both. At least one of `span_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        span_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
              })
              .nullable(),
          )
          .exactOptional(),
        identifier: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1)),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
              })
              .nullable(),
          )
          .exactOptional(),
        include_annotation_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
              })
              .nullable(),
          )
          .exactOptional(),
        exclude_annotation_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Optional list of annotation names to exclude from results.' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'A cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(10000),
          )
          .default(10)
          .meta({ description: 'The maximum number of annotations to return in a single request' })
          .exactOptional(),
      }),
    )
    .output(SpanAnnotationsResponseBodySchema),
  deleteV1ProjectsProjectIdentifierSpanAnnotations: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_identifier}/span_annotations',
      tags: ['annotations'],
      summary: 'Delete span annotations in a project that match the supplied filter.',
      description:
        'Hard-delete span annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        name: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          })
          .exactOptional(),
        identifier: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          })
          .exactOptional(),
        annotator_kind: z
          .union([
            z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          })
          .exactOptional(),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        delete_all: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          })
          .exactOptional(),
      }),
    ),
  getV1ProjectsProjectIdentifierTraceAnnotations: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/trace_annotations',
      tags: ['annotations'],
      summary: 'Get trace annotations filtered by trace_ids and/or identifier.',
      description:
        'Return trace annotations for a project, filtered by `trace_ids`, `identifier`, or both. At least one of `trace_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        trace_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
              })
              .nullable(),
          )
          .exactOptional(),
        identifier: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1)),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
              })
              .nullable(),
          )
          .exactOptional(),
        include_annotation_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
              })
              .nullable(),
          )
          .exactOptional(),
        exclude_annotation_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Optional list of annotation names to exclude from results.' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'A cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(10000),
          )
          .default(10)
          .meta({ description: 'The maximum number of annotations to return in a single request' })
          .exactOptional(),
      }),
    )
    .output(TraceAnnotationsResponseBodySchema),
  deleteV1ProjectsProjectIdentifierTraceAnnotations: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_identifier}/trace_annotations',
      tags: ['annotations'],
      summary: 'Delete trace annotations in a project that match the supplied filter.',
      description:
        'Hard-delete trace annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        name: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          })
          .exactOptional(),
        identifier: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          })
          .exactOptional(),
        annotator_kind: z
          .union([
            z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          })
          .exactOptional(),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        delete_all: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          })
          .exactOptional(),
      }),
    ),
  getV1ProjectsProjectIdentifierSessionAnnotations: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/session_annotations',
      tags: ['annotations'],
      summary: 'Get session annotations filtered by session_ids and/or identifier.',
      description:
        'Return session annotations for a project, filtered by `session_ids`, `identifier`, or both. At least one of `session_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        session_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
              })
              .nullable(),
          )
          .exactOptional(),
        identifier: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1)),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
              })
              .nullable(),
          )
          .exactOptional(),
        include_annotation_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
              })
              .nullable(),
          )
          .exactOptional(),
        exclude_annotation_names: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Optional list of annotation names to exclude from results.' })
              .nullable(),
          )
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'A cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(10000),
          )
          .default(10)
          .meta({ description: 'The maximum number of annotations to return in a single request' })
          .exactOptional(),
      }),
    )
    .output(SessionAnnotationsResponseBodySchema),
  deleteV1ProjectsProjectIdentifierSessionAnnotations: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_identifier}/session_annotations',
      tags: ['annotations'],
      summary: 'Delete session annotations in a project that match the supplied filter.',
      description:
        'Hard-delete session annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        name: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          })
          .exactOptional(),
        identifier: z
          .union([
            z.string().min(1),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          })
          .exactOptional(),
        annotator_kind: z
          .union([
            z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          })
          .exactOptional(),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        delete_all: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          })
          .exactOptional(),
      }),
    ),
  getV1DatasetLabels: oc
    .route({
      method: 'GET',
      path: '/v1/dataset_labels',
      tags: ['datasets'],
      summary: 'List dataset labels',
      description: 'Retrieve a paginated list of all dataset labels in the system.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (a dataset label GlobalID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of dataset labels to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetDatasetLabelsResponseBodySchema),
  postV1DatasetLabels: oc
    .route({
      method: 'POST',
      path: '/v1/dataset_labels',
      tags: ['datasets'],
      summary: 'Create a dataset label',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(CreateDatasetLabelRequestBodySchema)
    .output(CreateDatasetLabelResponseBodySchema),
  getV1DatasetLabelsLabelId: oc
    .route({
      method: 'GET',
      path: '/v1/dataset_labels/{label_id}',
      tags: ['datasets'],
      summary: 'Get a dataset label by ID',
      successDescription: 'Successful Response',
    })
    .input(z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) }))
    .output(GetDatasetLabelResponseBodySchema),
  deleteV1DatasetLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/v1/dataset_labels/{label_id}',
      tags: ['datasets'],
      summary: 'Delete a dataset label by ID',
      description:
        'Delete a dataset label. This also removes the label from every dataset it is applied to.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) })),
  patchV1DatasetLabelsLabelId: oc
    .route({
      method: 'PATCH',
      path: '/v1/dataset_labels/{label_id}',
      tags: ['datasets'],
      summary: 'Update a dataset label by ID',
      description:
        "Partially update a dataset label's name, color, and/or description. Only the fields included in the request body are changed; omitted fields are left as-is.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        label_id: z.string().meta({ description: 'The ID of the dataset label' }),
        name: z
          .union([z.string().min(1), z.null()])
          .meta({ description: 'New name for the label (null is rejected; name is required)' })
          .exactOptional(),
        color: z
          .union([
            z
              .string()
              .regex(/^#([0-9a-f]{6})$/)
              .meta({ description: "A lowercase six-digit hex color code (e.g. '#00cc88')" }),
            z.null(),
          ])
          .meta({ description: 'New lowercase hex color code for the label (null is rejected)' })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'New description for the label (null clears the description)' })
          .exactOptional(),
      }),
    )
    .output(UpdateDatasetLabelResponseBodySchema),
  getV1DatasetsDatasetIdentifierLabels: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{dataset_identifier}/labels',
      tags: ['datasets'],
      summary: 'List the labels applied to a dataset',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
      }),
    )
    .output(ListDatasetLabelsForDatasetResponseBodySchema),
  putV1DatasetsDatasetIdentifierLabels: oc
    .route({
      method: 'PUT',
      path: '/v1/datasets/{dataset_identifier}/labels',
      tags: ['datasets'],
      summary: 'Replace the set of labels applied to a dataset',
      description:
        'Replace the entire set of labels applied to a dataset. Labels present in the request but not currently applied are added; labels currently applied but absent from the request are removed. An empty list removes all labels.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        dataset_label_ids: z
          .array(z.string())
          .meta({
            description:
              'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
          })
          .exactOptional(),
      }),
    )
    .output(SetDatasetLabelsForDatasetResponseBodySchema),
  putV1DatasetsDatasetIdentifierLabelsLabelId: oc
    .route({
      method: 'PUT',
      path: '/v1/datasets/{dataset_identifier}/labels/{label_id}',
      tags: ['datasets'],
      summary: 'Apply a label to a dataset',
      description:
        'Apply an existing label to a dataset. This operation is idempotent: applying a label that is already applied is a no-op that returns the label.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        label_id: z.string().meta({ description: 'The ID of the dataset label to apply' }),
      }),
    )
    .output(AddDatasetLabelToDatasetResponseBodySchema),
  deleteV1DatasetsDatasetIdentifierLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/v1/datasets/{dataset_identifier}/labels/{label_id}',
      tags: ['datasets'],
      summary: 'Remove a label from a dataset',
      description:
        'Remove a label from a dataset without deleting the label itself. This operation is idempotent: removing a label that is not applied is a no-op.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        label_id: z.string().meta({ description: 'The ID of the dataset label to remove' }),
      }),
    ),
  getV1Datasets: oc
    .route({
      method: 'GET',
      path: '/v1/datasets',
      tags: ['datasets'],
      summary: 'List datasets',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'An optional dataset name to filter by' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(10)
          .meta({ description: 'The max number of datasets to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseBodySchema),
  getV1DatasetsId: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}',
      tags: ['datasets'],
      summary: 'Get dataset by ID',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }))
    .output(GetDatasetResponseBodySchema),
  deleteV1DatasetsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/datasets/{id}',
      tags: ['datasets'],
      summary: 'Delete dataset by ID',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.string().meta({ description: 'The ID of the dataset to delete.' }) })),
  getV1DatasetsIdVersions: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}/versions',
      tags: ['datasets'],
      summary: 'List dataset versions',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(10)
          .meta({ description: 'The max number of dataset versions to return at a time' })
          .exactOptional(),
      }),
    )
    .output(ListDatasetVersionsResponseBodySchema),
  postV1DatasetsUpload: oc
    .route({
      method: 'POST',
      path: '/v1/datasets/upload',
      tags: ['datasets'],
      summary: 'Upload dataset from JSON, JSONL, CSV, or PyArrow',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        sync: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, fulfill request synchronously and return JSON containing dataset_id.',
          })
          .exactOptional(),
        action: z.enum(['create', 'append', 'update']).exactOptional(),
        name: z.string(),
        description: z.string().exactOptional(),
        inputs: z.array(z.object({})),
        outputs: z.array(z.object({})).exactOptional(),
        metadata: z.array(z.object({})).exactOptional(),
        splits: z
          .array(z.xor([z.string(), z.array(z.string()), z.null()]))
          .meta({ description: 'Split per example: string, string array, or null' })
          .exactOptional(),
        span_ids: z
          .array(z.xor([z.string(), z.null()]))
          .meta({ description: 'Span IDs to link examples back to spans' })
          .exactOptional(),
        example_ids: z
          .array(z.xor([z.string(), z.null()]))
          .meta({
            description:
              "Optional example ID per example. If provided, it is used as the example's stable public ID.",
          })
          .exactOptional(),
      }),
    )
    .output(z.union([UploadDatasetResponseBodySchema, z.null()])),
  getV1DatasetsIdExamples: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}/examples',
      tags: ['datasets'],
      summary: 'Get examples from a dataset',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
        split: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetExamplesResponseBodySchema),
  deleteV1DatasetsIdExamples: oc
    .route({
      method: 'DELETE',
      path: '/v1/datasets/{id}/examples',
      tags: ['datasets'],
      summary: 'Permanently delete examples from a dataset',
      description:
        'Permanently delete examples and all of their revisions from every version of the dataset. The experiment runs on these examples, their evaluations, their task and evaluator traces, and their experiment logs are deleted too. The dataset, its versions, its experiments, and its other examples are kept. This cannot be undone. Example IDs that are not in the dataset are skipped, so a repeated request succeeds. Wait for experiments on the dataset to finish first, because runs and traces that arrive after the request are kept.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        example_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .meta({
            description:
              'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
          }),
      }),
    ),
  getV1DatasetsDatasetIdentifierSplits: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{dataset_identifier}/splits',
      tags: ['datasets'],
      summary: 'List dataset splits',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(10)
          .meta({ description: 'The max number of dataset splits to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(ListDatasetSplitsResponseBodySchema),
  postV1DatasetsDatasetIdentifierSplits: oc
    .route({
      method: 'POST',
      path: '/v1/datasets/{dataset_identifier}/splits',
      tags: ['datasets'],
      summary: 'Create a dataset split',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
        name: z.string().meta({ description: 'A unique name for the split.' }),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'An optional description of the split.' })
          .exactOptional(),
        color: z
          .union([z.string(), z.null()])
          .meta({
            description: 'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
          })
          .exactOptional(),
        metadata: z
          .any()
          .meta({ description: 'Arbitrary JSON metadata for the split.' })
          .exactOptional(),
        example_ids: z
          .array(z.string())
          .meta({
            description:
              'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDatasetSplitResponseBodySchema),
  deleteV1DatasetsDatasetIdentifierSplitsSplitId: oc
    .route({
      method: 'DELETE',
      path: '/v1/datasets/{dataset_identifier}/splits/{split_id}',
      tags: ['datasets'],
      summary: 'Delete a dataset split',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
        split_id: z.string().meta({ description: 'The ID (GlobalID) of the dataset split.' }),
      }),
    ),
  patchV1DatasetsDatasetIdentifierSplitsSplitId: oc
    .route({
      method: 'PATCH',
      path: '/v1/datasets/{dataset_identifier}/splits/{split_id}',
      tags: ['datasets'],
      summary: 'Update a dataset split',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
        split_id: z.string().meta({ description: 'The ID (GlobalID) of the dataset split.' }),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'A new unique name for the split.' })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'A new description, or null to clear it.' })
          .exactOptional(),
        color: z
          .union([z.string(), z.null()])
          .meta({ description: 'A new hex color for the split.' })
          .exactOptional(),
        metadata: z
          .union([z.any(), z.null()])
          .meta({ description: 'New JSON metadata that replaces the existing metadata.' })
          .exactOptional(),
        add_example_ids: z
          .array(z.string())
          .meta({
            description:
              'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
          })
          .exactOptional(),
        remove_example_ids: z
          .array(z.string())
          .meta({
            description:
              'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateDatasetSplitResponseBodySchema),
  getV1DatasetsIdCsv: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}/csv',
      tags: ['datasets'],
      summary: 'Download dataset examples as CSV file',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    ),
  getV1DatasetsIdJsonl: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}/jsonl',
      tags: ['datasets'],
      summary: 'Download dataset examples as JSONL file',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    ),
  getV1DatasetsIdJsonlOpenaiFt: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}/jsonl/openai_ft',
      tags: ['datasets'],
      summary: 'Download dataset examples as OpenAI fine-tuning JSONL file',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    ),
  getV1DatasetsIdJsonlOpenaiEvals: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}/jsonl/openai_evals',
      tags: ['datasets'],
      summary: 'Download dataset examples as OpenAI evals JSONL file',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    ),
  getV1DatasetsDatasetIdExperiments: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{dataset_id}/experiments',
      tags: ['experiments'],
      summary: 'List experiments by dataset',
      description: 'Retrieve a paginated list of experiments for the specified dataset.',
      successDescription: 'Paginated list of experiments for the dataset',
    })
    .input(
      z.object({
        dataset_id: z.string(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded experiment ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(50)
          .meta({ description: 'The max number of experiments to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(ListExperimentsResponseBodySchema),
  postV1DatasetsDatasetIdExperiments: oc
    .route({
      method: 'POST',
      path: '/v1/datasets/{dataset_id}/experiments',
      tags: ['experiments'],
      summary: 'Create experiment on a dataset',
      successDescription: 'Experiment retrieved successfully',
    })
    .input(
      z.object({
        dataset_id: z.string(),
        name: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Name of the experiment (if omitted, a random name will be generated)',
          })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'An optional description of the experiment' })
          .exactOptional(),
        metadata: z
          .union([z.any(), z.null()])
          .meta({ description: 'Metadata for the experiment' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
          })
          .exactOptional(),
        splits: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
          })
          .exactOptional(),
        repetitions: z
          .int()
          .default(1)
          .meta({
            description: 'Number of times the experiment should be repeated for each example',
          })
          .exactOptional(),
      }),
    )
    .output(CreateExperimentResponseBodySchema),
  getV1ExperimentsExperimentId: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}',
      tags: ['experiments'],
      summary: 'Get experiment by ID',
      successDescription: 'Experiment retrieved successfully',
    })
    .input(z.object({ experiment_id: z.string() }))
    .output(GetExperimentResponseBodySchema),
  deleteV1ExperimentsExperimentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/experiments/{experiment_id}',
      tags: ['experiments'],
      summary: 'Delete experiment by ID',
      successStatus: 204,
      successDescription: 'Experiment deleted successfully',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        delete_project: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
          })
          .exactOptional(),
      }),
    ),
  patchV1ExperimentsExperimentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/experiments/{experiment_id}',
      tags: ['experiments'],
      summary: 'Update an experiment by ID',
      description:
        "Partially update an experiment's name, description, and/or metadata. Only the fields included in the request body are changed; omitted fields are left as-is. Patching an ephemeral experiment refreshes its last-update timestamp, which extends the window before it is swept away.",
      successDescription: 'Experiment updated successfully',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'New name for the experiment (null is rejected; name is required)' })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'New description for the experiment (null clears the description)' })
          .exactOptional(),
        metadata: z
          .union([z.any(), z.null()])
          .meta({
            description:
              'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateExperimentResponseBodySchema),
  getV1ExperimentsExperimentIdIncompleteRuns: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}/incomplete-runs',
      tags: ['experiments'],
      summary: 'Get incomplete runs for an experiment',
      description:
        'Get runs that need to be completed for this experiment.\n\nReturns all incomplete runs, including both missing runs (not yet attempted)\nand failed runs (attempted but have errors).\n\nArgs:\n    experiment_id: The ID of the experiment\n    cursor: Cursor for pagination\n    limit: Maximum number of results to return\n\nReturns:\n    Paginated list of incomplete runs grouped by dataset example,\n    with repetition numbers that need to be run',
      successDescription: 'Incomplete runs retrieved successfully',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(50)
          .meta({ description: 'Maximum number of examples with incomplete runs to return' })
          .exactOptional(),
      }),
    )
    .output(GetIncompleteExperimentRunsResponseBodySchema),
  getV1ExperimentsExperimentIdJson: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}/json',
      tags: ['experiments'],
      summary: 'Download experiment runs as a JSON file',
      successDescription: 'Successful Response',
    })
    .input(z.object({ experiment_id: z.string() })),
  getV1ExperimentsExperimentIdCsv: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}/csv',
      tags: ['experiments'],
      summary: 'Download experiment runs as a CSV file',
      successDescription: 'Successful Response',
    })
    .input(z.object({ experiment_id: z.string() }))
    .output(z.any()),
  getV1ExperimentsExperimentIdTags: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}/tags',
      tags: ['experiments'],
      summary: 'List the tags applied to an experiment',
      description:
        "List the tags currently pointing at this experiment. Tags are scoped to the experiment's dataset, so a tag appears here only while this experiment owns it.",
      successDescription: 'The tags currently applied to the experiment',
    })
    .input(
      z.object({ experiment_id: z.string().meta({ description: 'The ID of the experiment' }) }),
    )
    .output(ListExperimentTagsResponseBodySchema),
  postV1ExperimentsExperimentIdTags: oc
    .route({
      method: 'POST',
      path: '/v1/experiments/{experiment_id}/tags',
      tags: ['experiments'],
      summary: 'Assign a tag to an experiment',
      description:
        "Assign a tag to an experiment. Tags are scoped to the experiment's dataset and each tag name points at a single experiment, so assigning a tag that another experiment on the same dataset owns atomically moves the tag to this experiment. Re-assigning a tag the experiment already owns is idempotent and replaces the description. Assigning the reserved 'baseline' tag makes this experiment the dataset's baseline; ephemeral experiments cannot become the baseline.",
      successDescription: 'The tag as it now applies to the experiment',
    })
    .input(
      z.object({
        experiment_id: z.string().meta({ description: 'The ID of the experiment' }),
        name: IdentifierSchema,
        description: z
          .union([z.string(), z.null()])
          .meta({
            description: 'An optional description of the tag (replaces any existing description)',
          })
          .exactOptional(),
      }),
    )
    .output(SetExperimentTagResponseBodySchema),
  deleteV1ExperimentsExperimentIdTagsTagIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/experiments/{experiment_id}/tags/{tag_identifier}',
      tags: ['experiments'],
      summary: 'Remove a tag from an experiment',
      description:
        'Remove a tag, identified by its node ID or name, from the experiment that owns it. This operation is idempotent and never steals a tag from another experiment: if the experiment does not currently own the tag, the request is a no-op.',
      successStatus: 204,
      successDescription: 'No content returned on successful tag removal',
    })
    .input(
      z.object({
        experiment_id: z.string().meta({ description: 'The ID of the experiment' }),
        tag_identifier: z
          .string()
          .meta({ description: 'The node ID or name of the tag to remove' }),
      }),
    ),
  getV1ExperimentsExperimentIdRuns: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}/runs',
      tags: ['experiments'],
      summary: 'List runs for an experiment',
      description: 'Retrieve a paginated list of runs for an experiment',
      successDescription: 'Experiment runs retrieved successfully',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded experiment run ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().gt(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'The max number of experiment runs to return at a time. If not specified, returns all results.',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(ListExperimentRunsResponseBodySchema),
  postV1ExperimentsExperimentIdRuns: oc
    .route({
      method: 'POST',
      path: '/v1/experiments/{experiment_id}/runs',
      tags: ['experiments'],
      summary: 'Create run for an experiment',
      successDescription: 'Experiment run created successfully',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        dataset_example_id: z
          .string()
          .meta({ description: 'The ID of the dataset example used in the experiment run' }),
        output: z.any().meta({ description: 'The output of the experiment task' }),
        repetition_number: z
          .int()
          .gt(0)
          .meta({ description: 'The repetition number of the experiment run' }),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start time of the experiment run' }),
        end_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end time of the experiment run' }),
        trace_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the corresponding trace (if one exists)' })
          .exactOptional(),
        error: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Optional error message if the experiment run encountered an error',
          })
          .exactOptional(),
      }),
    )
    .output(CreateExperimentRunResponseBodySchema),
  getV1ExperimentsExperimentIdIncompleteEvaluations: oc
    .route({
      method: 'GET',
      path: '/v1/experiments/{experiment_id}/incomplete-evaluations',
      tags: ['experiments'],
      summary: 'Get incomplete evaluations for an experiment',
      description:
        'Get experiment runs that have incomplete evaluations.\n\nReturns runs with:\n- Missing evaluations (evaluator has not been run)\n- Failed evaluations (evaluator ran but has errors)\n\nArgs:\n    experiment_id: The ID of the experiment\n    evaluation_name: List of evaluation names to check (required, at least one)\n    cursor: Cursor for pagination\n    limit: Maximum number of results to return\n\nReturns:\n    Paginated list of runs with incomplete evaluations',
      successDescription: 'Incomplete evaluations retrieved successfully',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        evaluation_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({ description: 'Evaluation names to check' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(50)
          .meta({ description: 'Maximum number of runs with incomplete evaluations to return' })
          .exactOptional(),
      }),
    )
    .output(GetIncompleteEvaluationsResponseBodySchema),
  postV1ExperimentEvaluations: oc
    .route({
      method: 'POST',
      path: '/v1/experiment_evaluations',
      tags: ['experiments'],
      summary: 'Create or update evaluation for an experiment run',
      successDescription: 'Successful Response',
    })
    .input(UpsertExperimentEvaluationRequestBodySchema)
    .output(UpsertExperimentEvaluationResponseBodySchema),
  getV1ProjectsProjectIdentifierTraces: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/traces',
      tags: ['traces'],
      summary: 'List traces for a project',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Inclusive lower bound on trace start time (ISO 8601)' })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Exclusive upper bound on trace start time (ISO 8601)' })
          .exactOptional(),
        sort: z
          .enum(['start_time', 'latency_ms'])
          .default('start_time')
          .meta({ description: 'Sort field' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(100)
          .meta({ description: 'Maximum number of traces to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Pagination cursor returned by a previous request' })
          .exactOptional(),
        include_spans: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
          })
          .exactOptional(),
        session_identifier: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
              })
              .nullable(),
          )
          .exactOptional(),
        error: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        min_latency_ms: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        max_latency_ms: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
        filter: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
          })
          .exactOptional(),
      }),
    )
    .output(GetTracesResponseBodySchema),
  deleteV1ProjectsProjectIdentifierTraces: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_identifier}/traces',
      tags: ['traces'],
      summary: 'Delete traces from a project',
      description:
        'Delete traces from a project without deleting the project or its configuration. Only traces whose start time is within the required `[start_time, end_time)` interval are deleted. Associated spans are cascade deleted, and project sessions left with no remaining traces are also deleted. Naive datetimes are interpreted as UTC.',
      successStatus: 204,
      successDescription: 'No content returned after the matching traces are deleted',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Required inclusive lower bound on trace start time (ISO 8601).' }),
        end_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Required exclusive upper bound on trace start time (ISO 8601).' }),
      }),
    ),
  postV1TraceAnnotations: oc
    .route({
      method: 'POST',
      path: '/v1/trace_annotations',
      tags: ['traces'],
      summary: 'Create trace annotations',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        sync: z
          .stringbool()
          .default(false)
          .meta({ description: 'If true, fulfill request synchronously.' })
          .exactOptional(),
        data: z
          .array(TraceAnnotationDataSchema)
          .meta({ description: 'The trace annotations to be upserted' }),
      }),
    )
    .output(AnnotateTracesResponseBodySchema),
  postV1TraceNotes: oc
    .route({
      method: 'POST',
      path: '/v1/trace_notes',
      tags: ['traces'],
      summary: 'Create a trace note',
      description:
        "Add a note annotation to a trace. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same trace. Callers may supply a non-empty `identifier` to upsert on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      successDescription: 'Trace note created successfully',
    })
    .input(CreateTraceNoteRequestBodySchema)
    .output(CreateTraceNoteResponseBodySchema),
  postV1TracesTransfer: oc
    .route({
      method: 'POST',
      path: '/v1/traces/transfer',
      tags: ['traces'],
      summary: 'Transfer traces to a project',
      description:
        'Move traces into a different project. This re-parents the traces rather than copying them, so they no longer appear under their original project. All traces must currently belong to the same source project.',
      successDescription: 'Successful Response',
    })
    .input(TransferTracesRequestBodySchema)
    .output(TransferTracesResponseBodySchema),
  deleteV1TracesTraceIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/traces/{trace_identifier}',
      tags: ['traces'],
      summary: 'Delete a trace by identifier',
      description:
        'Delete an entire trace by its identifier. The identifier can be either:\n1. A Relay node ID (base64-encoded)\n2. An OpenTelemetry trace_id (hex string)\n\nThis will permanently remove all spans in the trace and their associated data.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        trace_identifier: z
          .string()
          .meta({
            description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
          }),
      }),
    ),
  getV1ProjectsProjectIdentifierSpansOtlpv1: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/spans/otlpv1',
      tags: ['spans'],
      summary: 'Search spans with simple filters (no DSL)',
      description:
        'Return spans within a project filtered by time range. Supports cursor-based pagination.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Pagination cursor: the next_cursor of a previous response with the same sort',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(100)
          .meta({ description: 'Maximum number of spans to return' })
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'start_time',
            'end_time',
            'latency_ms',
            'name',
            'cumulative_llm_token_count_total',
            'status_code',
          ])
          .default('id')
          .meta({
            description:
              "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Inclusive lower bound time' })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Exclusive upper bound time' })
          .exactOptional(),
        trace_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by one or more trace IDs' })
              .nullable(),
          )
          .exactOptional(),
        span_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by one or more span IDs' })
              .nullable(),
          )
          .exactOptional(),
        parent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by parent span ID. Use "null" to get root spans only.' })
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by span name(s)' })
              .nullable(),
          )
          .exactOptional(),
        status_code: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' })
              .nullable(),
          )
          .exactOptional(),
        attribute: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(OtlpSpansResponseBodySchema),
  getV1ProjectsProjectIdentifierSpans: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/spans',
      tags: ['spans'],
      summary: 'List spans with simple filters (no DSL)',
      description:
        'Return spans within a project filtered by time range. Supports cursor-based pagination.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Pagination cursor: the next_cursor of a previous response with the same sort',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(100)
          .meta({ description: 'Maximum number of spans to return' })
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'start_time',
            'end_time',
            'latency_ms',
            'name',
            'cumulative_llm_token_count_total',
            'status_code',
          ])
          .default('id')
          .meta({
            description:
              "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Inclusive lower bound time' })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Exclusive upper bound time' })
          .exactOptional(),
        trace_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by one or more trace IDs' })
              .nullable(),
          )
          .exactOptional(),
        span_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by one or more span IDs' })
              .nullable(),
          )
          .exactOptional(),
        parent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by parent span ID. Use "null" to get root spans only.' })
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by span name(s)' })
              .nullable(),
          )
          .exactOptional(),
        span_kind: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
              })
              .nullable(),
          )
          .exactOptional(),
        status_code: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' })
              .nullable(),
          )
          .exactOptional(),
        attribute: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
              })
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(SpansResponseBodySchema),
  postV1ProjectsProjectIdentifierSpans: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_identifier}/spans',
      tags: ['spans'],
      summary: 'Create spans',
      description:
        'Submit spans to be inserted into a project. If any spans are invalid or duplicates, no spans will be inserted.',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        data: z.array(SpanSchema),
      }),
    )
    .output(CreateSpansResponseBodySchema),
  postV1SpanAnnotations: oc
    .route({
      method: 'POST',
      path: '/v1/span_annotations',
      tags: ['spans'],
      summary: 'Create span annotations',
      successDescription: 'Span annotations inserted successfully',
    })
    .input(
      z.object({
        sync: z
          .stringbool()
          .default(false)
          .meta({ description: 'If true, fulfill request synchronously.' })
          .exactOptional(),
        data: z.array(SpanAnnotationDataSchema),
      }),
    )
    .output(AnnotateSpansResponseBodySchema),
  postV1SpanNotes: oc
    .route({
      method: 'POST',
      path: '/v1/span_notes',
      tags: ['spans'],
      summary: 'Create a span note',
      description:
        "Add a note annotation to a span. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same span. Callers may supply a non-empty `identifier` to upsert on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      successDescription: 'Span note created successfully',
    })
    .input(CreateSpanNoteRequestBodySchema)
    .output(CreateSpanNoteResponseBodySchema),
  getV1SpansSpanIdentifier: oc
    .route({
      method: 'GET',
      path: '/v1/spans/{span_identifier}',
      tags: ['spans'],
      summary: 'Get a single span by span_identifier',
      description:
        'Fetch a single span by identifier. The identifier may be either a Global ID or an OpenTelemetry span_id. Returns the span in the same shape as the elements of the list-spans endpoint.',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        span_identifier: z
          .string()
          .meta({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
      }),
    )
    .output(GetSpanResponseBodySchema),
  deleteV1SpansSpanIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/spans/{span_identifier}',
      tags: ['spans'],
      summary: 'Delete a span by span_identifier',
      description:
        'Delete a single span by identifier.\n\n        **Important**: This operation deletes ONLY the specified span itself and does NOT\n        delete its descendants/children. All child spans will remain in the trace and\n        become orphaned (their parent_id will point to a non-existent span).\n\n        Behavior:\n        - Deletes only the target span (preserves all descendant spans)\n        - If this was the last span in the trace, the trace record is also deleted\n        - If the deleted span had a parent, its cumulative metrics (error count, token counts)\n          are subtracted from all ancestor spans in the chain\n\n        **Note**: This operation is irreversible and may create orphaned spans.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        span_identifier: z
          .string()
          .meta({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
      }),
    ),
  getV1Prompts: oc
    .route({
      method: 'GET',
      path: '/v1/prompts',
      tags: ['prompts'],
      summary: 'List all prompts',
      description:
        'Retrieve a paginated list of all prompts in the system. A prompt can have multiple versions.',
      successDescription: 'A list of prompts with pagination information',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded prompt ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of prompts to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetPromptsResponseBodySchema),
  postV1Prompts: oc
    .route({
      method: 'POST',
      path: '/v1/prompts',
      tags: ['prompts'],
      summary: 'Create a new prompt',
      description:
        'Create a new prompt and its initial version. A prompt can have multiple versions.',
      successDescription: 'The newly created prompt version',
    })
    .input(CreatePromptRequestBodySchema)
    .output(CreatePromptResponseBodySchema),
  getV1PromptsPromptIdentifierVersions: oc
    .route({
      method: 'GET',
      path: '/v1/prompts/{prompt_identifier}/versions',
      tags: ['prompts'],
      summary: 'List prompt versions',
      description:
        'Retrieve all versions of a specific prompt with pagination support. Each prompt can have multiple versions with different configurations.',
      successDescription: 'A list of prompt versions with pagination information',
    })
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded promptVersion ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of prompt versions to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetPromptVersionsResponseBodySchema),
  postV1PromptsPromptIdentifierVersions: oc
    .route({
      method: 'POST',
      path: '/v1/prompts/{prompt_identifier}/versions',
      tags: ['prompts'],
      summary: 'Create prompt version',
      description: 'Create a new version for an existing prompt by identifier.',
      successStatus: 201,
      successDescription: 'The created prompt version',
    })
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        version: PromptVersionDataSchema,
        tags: z.union([z.array(PromptVersionTagDataSchema), z.null()]).exactOptional(),
      }),
    )
    .output(CreatePromptVersionResponseBodySchema),
  getV1PromptVersionsPromptVersionId: oc
    .route({
      method: 'GET',
      path: '/v1/prompt_versions/{prompt_version_id}',
      tags: ['prompts'],
      summary: 'Get prompt version by ID',
      description:
        'Retrieve a specific prompt version using its unique identifier. A prompt version contains the actual template and configuration.',
      successDescription: 'The requested prompt version',
    })
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
      }),
    )
    .output(GetPromptResponseBodySchema),
  getV1PromptsPromptIdentifierTagsTagName: oc
    .route({
      method: 'GET',
      path: '/v1/prompts/{prompt_identifier}/tags/{tag_name}',
      tags: ['prompts'],
      summary: 'Get prompt version by tag',
      description:
        'Retrieve a specific prompt version using its tag name. Tags are used to identify specific versions of a prompt.',
      successDescription: 'The prompt version with the specified tag',
    })
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        tag_name: z.string().meta({ description: 'The tag of the prompt version' }),
      }),
    )
    .output(GetPromptResponseBodySchema),
  getV1PromptsPromptIdentifierLatest: oc
    .route({
      method: 'GET',
      path: '/v1/prompts/{prompt_identifier}/latest',
      tags: ['prompts'],
      summary: 'Get latest prompt version',
      description: 'Retrieve the most recent version of a specific prompt.',
      successDescription: 'The latest version of the specified prompt',
    })
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
      }),
    )
    .output(GetPromptResponseBodySchema),
  getV1PromptVersionsPromptVersionIdTags: oc
    .route({
      method: 'GET',
      path: '/v1/prompt_versions/{prompt_version_id}/tags',
      tags: ['prompts'],
      summary: 'List prompt version tags',
      description:
        'Retrieve all tags associated with a specific prompt version. Tags are used to identify and categorize different versions of a prompt.',
      successDescription: 'A list of tags associated with the prompt version',
    })
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (base64-encoded promptVersionTag ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of tags to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetPromptVersionTagsResponseBodySchema),
  postV1PromptVersionsPromptVersionIdTags: oc
    .route({
      method: 'POST',
      path: '/v1/prompt_versions/{prompt_version_id}/tags',
      tags: ['prompts'],
      summary: 'Add tag to prompt version',
      description:
        'Add a new tag to a specific prompt version. Tags help identify and categorize different versions of a prompt.',
      successStatus: 204,
      successDescription: 'No content returned on successful tag creation',
    })
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
        name: IdentifierSchema,
        description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
  deleteV1PromptVersionsPromptVersionIdTagsTagName: oc
    .route({
      method: 'DELETE',
      path: '/v1/prompt_versions/{prompt_version_id}/tags/{tag_name}',
      tags: ['prompts'],
      summary: 'Delete a tag from a prompt version',
      description:
        'Delete a tag from a specific prompt version by tag name. The tag is resolved within the scope of the prompt linked to the version.',
      successStatus: 204,
      successDescription: 'No content returned on successful tag deletion',
    })
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
        tag_name: z.string().meta({ description: 'The name of the tag to delete.' }),
      }),
    ),
  deleteV1PromptsPromptIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/prompts/{prompt_identifier}',
      tags: ['prompts'],
      summary: 'Delete a prompt',
      description:
        'Delete a prompt and all its versions, tags, and labels by identifier. Returns 409 if one or more LLM evaluators use the prompt.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
      }),
    ),
  patchV1PromptsPromptIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/v1/prompts/{prompt_identifier}',
      tags: ['prompts'],
      summary: 'Update prompt metadata',
      description: "Update a prompt's description and metadata by identifier.",
      successDescription: 'The updated prompt',
    })
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'New description for the prompt (null clears the description)' })
          .exactOptional(),
        metadata: z
          .any()
          .meta({
            description:
              'New metadata object for the prompt (replaces the existing metadata as a whole)',
          })
          .exactOptional(),
      }),
    )
    .output(PatchPromptResponseBodySchema),
  getV1Projects: oc
    .route({
      method: 'GET',
      path: '/v1/projects',
      tags: ['projects'],
      summary: 'List all projects',
      description: 'Retrieve a paginated list of all projects in the system.',
      successDescription: 'A list of projects with pagination information',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (project ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of projects to return at a time.' })
          .exactOptional(),
        include_experiment_projects: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Include experiment projects in the response. Experiment projects are created from running experiments.',
          })
          .exactOptional(),
        include_dataset_evaluator_projects: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
          })
          .exactOptional(),
        name_contains: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Return only projects whose name contains this substring (case-insensitive).',
          })
          .exactOptional(),
      }),
    )
    .output(GetProjectsResponseBodySchema),
  postV1Projects: oc
    .route({
      method: 'POST',
      path: '/v1/projects',
      tags: ['projects'],
      summary: 'Create a new project',
      description: 'Create a new project with the specified configuration.',
      successDescription: 'The newly created project',
    })
    .input(CreateProjectRequestBodySchema)
    .output(CreateProjectResponseBodySchema),
  getV1ProjectsProjectIdentifier: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}',
      tags: ['projects'],
      summary: 'Get project by ID or name',
      description:
        'Retrieve a specific project using its unique identifier: either project ID or project name. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      successDescription: 'The requested project',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
      }),
    )
    .output(GetProjectResponseBodySchema),
  putV1ProjectsProjectIdentifier: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_identifier}',
      tags: ['projects'],
      summary: 'Update a project by ID or name',
      description:
        'Update an existing project with new configuration. Project names cannot be changed. The project identifier is either project ID or project name. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      successDescription: 'The updated project',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(UpdateProjectResponseBodySchema),
  deleteV1ProjectsProjectIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_identifier}',
      tags: ['projects'],
      summary: 'Delete a project by ID or name',
      description:
        'Delete an existing project and all its associated data. The project identifier is either project ID or project name. The default project cannot be deleted. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      successStatus: 204,
      successDescription: 'No content returned on successful deletion',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
      }),
    ),
  patchV1ProjectsProjectIdentifierRetention: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project_identifier}/retention',
      tags: ['projects'],
      summary: "Set a project's trace retention policy",
      description:
        'Assign an existing trace retention policy to a project, or reset the project to the default policy with a null `policy_id`. Retention policies are standalone, reusable entities: this endpoint only changes which policy the project points at, and never creates, edits, or deletes a policy.',
      successDescription: "The project's retention policy assignment",
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        policy_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
          }),
      }),
    )
    .output(SetProjectRetentionPolicyResponseBodySchema),
  getV1ModelProviders: oc
    .route({
      method: 'GET',
      path: '/v1/model_providers',
      tags: ['model_providers'],
      summary: 'List built-in model provider families',
      description:
        'Retrieve the built-in model provider families available to this deployment. Built-in families are a fixed enum rather than stored records, so this list is not paginated; it is narrowed by the PHOENIX_ALLOWED_PROVIDERS environment variable when that is set. User-defined providers are listed separately by `GET /v1/custom_model_providers`.',
      successDescription: 'A list of built-in model provider families',
    })
    .output(GetModelProvidersResponseBodySchema),
  getV1CustomModelProviders: oc
    .route({
      method: 'GET',
      path: '/v1/custom_model_providers',
      tags: ['model_providers'],
      summary: 'List custom model providers',
      description:
        'Retrieve a paginated list of user-defined custom model providers. Encrypted provider credentials are never returned. Built-in provider families are listed separately by `GET /v1/model_providers`.',
      successDescription: 'A list of custom model providers with pagination information',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (custom provider ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(100)
          .meta({
            description: 'The max number of custom providers to return at a time (at most 1000).',
          })
          .exactOptional(),
      }),
    )
    .output(GetCustomModelProvidersResponseBodySchema),
  getV1SessionsSessionIdentifier: oc
    .route({
      method: 'GET',
      path: '/v1/sessions/{session_identifier}',
      tags: ['sessions'],
      summary: 'Get session by ID or session_id',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_identifier: z
          .string()
          .meta({
            description:
              'The session identifier: either a GlobalID or user-provided session_id string.',
          }),
      }),
    )
    .output(GetSessionResponseBodySchema),
  deleteV1SessionsSessionIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/v1/sessions/{session_identifier}',
      tags: ['sessions'],
      summary: 'Delete a session by identifier',
      description:
        'Delete a session by its identifier. The identifier can be either:\n1. A global ID (base64-encoded)\n2. A user-provided session_id string\n\nThis will permanently remove the session and all associated traces, spans, and annotations via cascade delete.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_identifier: z
          .string()
          .meta({
            description:
              'The session identifier: either a GlobalID or user-provided session_id string.',
          }),
      }),
    ),
  postV1SessionsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/sessions/delete',
      tags: ['sessions'],
      summary: 'Bulk delete sessions',
      description:
        'Delete multiple sessions by their identifiers (GlobalIDs or session_id strings). All identifiers in a single request must be the same type. Non-existent IDs are silently skipped. All associated traces, spans, and annotations are cascade deleted.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(DeleteSessionsRequestBodySchema),
  getV1ProjectsProjectIdentifierSessions: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_identifier}/sessions',
      tags: ['sessions'],
      summary: 'List sessions for a project',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (session ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of sessions to return at a time.' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending)." })
          .exactOptional(),
        filter: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
          })
          .exactOptional(),
      }),
    )
    .output(GetSessionsResponseBodySchema),
  postV1SessionAnnotations: oc
    .route({
      method: 'POST',
      path: '/v1/session_annotations',
      tags: ['sessions'],
      summary: 'Create session annotations',
      successDescription: 'Session annotations inserted successfully',
    })
    .input(
      z.object({
        sync: z
          .stringbool()
          .default(false)
          .meta({ description: 'If true, fulfill request synchronously.' })
          .exactOptional(),
        data: z.array(SessionAnnotationDataSchema),
      }),
    )
    .output(AnnotateSessionsResponseBodySchema),
  postV1SessionNotes: oc
    .route({
      method: 'POST',
      path: '/v1/session_notes',
      tags: ['sessions'],
      summary: 'Create a session note',
      description:
        "Add a note annotation to a session. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same session. Callers may supply a non-empty `identifier` to upsert on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      successDescription: 'Session note created successfully',
    })
    .input(CreateSessionNoteRequestBodySchema)
    .output(CreateSessionNoteResponseBodySchema),
  postV1DocumentAnnotations: oc
    .route({
      method: 'POST',
      path: '/v1/document_annotations',
      tags: ['spans'],
      summary: 'Create span document annotations',
      successDescription: 'Span document annotation inserted successfully',
    })
    .input(
      z.object({
        sync: z
          .stringbool()
          .default(false)
          .meta({ description: 'If set to true, the annotations are inserted synchronously.' })
          .exactOptional(),
        data: z.array(SpanDocumentAnnotationDataSchema),
      }),
    )
    .output(AnnotateSpanDocumentsResponseBodySchema),
  getV1User: oc
    .route({
      method: 'GET',
      path: '/v1/user',
      tags: ['users'],
      summary: 'Get the authenticated user',
      description:
        'Returns the profile of the currently authenticated user. When authentication is disabled, returns an anonymous user representation.',
      successDescription: "The authenticated user's profile.",
    })
    .output(GetViewerResponseBodySchema),
  getV1Users: oc
    .route({
      method: 'GET',
      path: '/v1/users',
      tags: ['users'],
      summary: 'List all users',
      description: 'Retrieve a paginated list of all users in the system.',
      successDescription: 'A list of users.',
    })
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor for pagination (base64-encoded user ID)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(100)
          .meta({ description: 'The max number of users to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersResponseBodySchema),
  postV1Users: oc
    .route({
      method: 'POST',
      path: '/v1/users',
      tags: ['users'],
      summary: 'Create a new user',
      description: 'Create a new user with the specified configuration.',
      successStatus: 201,
      successDescription: 'The newly created user.',
    })
    .input(CreateUserRequestBodySchema)
    .output(CreateUserResponseBodySchema),
  deleteV1UsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/users/{user_id}',
      tags: ['users'],
      summary: 'Delete a user by ID',
      description: 'Delete an existing user by their unique GlobalID.',
      successStatus: 204,
      successDescription: 'No content returned on successful deletion.',
    })
    .input(
      z.object({
        user_id: z.string().meta({ description: "The GlobalID of the user (e.g. 'VXNlcjox')." }),
      }),
    ),
  putV1Secrets: oc
    .route({
      method: 'PUT',
      path: '/v1/secrets',
      tags: ['secrets'],
      summary: 'Upsert or delete secrets',
      description:
        'Atomically upsert or delete a batch of secrets. Entries with a non-null `value` are created or updated; entries with `value: null` are deleted. The `value` field is required for every entry, and omitting it returns 422. When the same key appears more than once, the last occurrence wins. Deleting a non-existent key succeeds silently. Secret values are never returned in the response.',
      successDescription: 'Successful Response',
    })
    .input(UpsertOrDeleteSecretsRequestSchema)
    .output(ResponseBodyUpsertOrDeleteSecretsResultSchema),
  getV1UserApiKeys: oc
    .route({
      method: 'GET',
      path: '/v1/user/api_keys',
      tags: ['api_keys'],
      summary: "List the authenticated user's API keys",
      description:
        'Retrieve the API keys belonging to the currently authenticated user. The keys themselves are not recoverable and are never included in the response.',
      successDescription: "The authenticated user's API keys.",
    })
    .output(GetApiKeysResponseBodySchema),
  postV1UserApiKeys: oc
    .route({
      method: 'POST',
      path: '/v1/user/api_keys',
      tags: ['api_keys'],
      summary: 'Create an API key for the authenticated user',
      description:
        "Create a personal API key for the currently authenticated user. The key inherits the user's role, so it grants no more access than the user already has. Creation requires an access-token session; API keys cannot mint replacement keys. The response contains the key itself, which is shown only once and cannot be retrieved afterwards.",
      successStatus: 201,
      successDescription: 'The newly created API key, including the key itself.',
    })
    .input(CreateApiKeyRequestBodySchema)
    .output(CreateApiKeyResponseBodySchema),
  getV1UsersApiKeys: oc
    .route({
      method: 'GET',
      path: '/v1/users/api_keys',
      tags: ['api_keys'],
      summary: 'List all user API keys',
      description:
        'Retrieve API keys belonging to human users across the organization. System API keys are excluded. Restricted to admins.',
      successDescription: 'A paginated list of user API keys and their owners.',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination (a UserApiKey GlobalID).' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(100)
          .meta({ description: 'The maximum number of API keys to return (at most 1000).' })
          .exactOptional(),
      }),
    )
    .output(GetAllUserApiKeysResponseBodySchema),
  deleteV1UserApiKeysApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/user/api_keys/{api_key_id}',
      tags: ['api_keys'],
      summary: 'Delete a user API key',
      description:
        'Permanently revoke a user API key. Users can revoke their own keys, and admins can revoke keys belonging to other users. The key stops working immediately.',
      successStatus: 204,
      successDescription: 'No content returned on successful deletion.',
    })
    .input(
      z.object({ api_key_id: z.string().meta({ description: 'The GlobalID of the API key.' }) }),
    ),
  getV1SystemApiKeys: oc
    .route({
      method: 'GET',
      path: '/v1/system/api_keys',
      tags: ['api_keys'],
      summary: 'List system API keys',
      description:
        'Retrieve all system API keys. System keys belong to the system user rather than to any human, so this endpoint is restricted to admins. The keys themselves are not recoverable and are never included in the response.',
      successDescription: 'The system API keys.',
    })
    .output(GetApiKeysResponseBodySchema),
  postV1SystemApiKeys: oc
    .route({
      method: 'POST',
      path: '/v1/system/api_keys',
      tags: ['api_keys'],
      summary: 'Create a system API key',
      description:
        'Create a system API key. System keys belong to the system user rather than to any human, so this endpoint is restricted to admins. Creation requires an admin access-token session or the configured admin secret; API keys cannot mint keys. The response contains the key itself, which is shown only once and cannot be retrieved afterwards.',
      successStatus: 201,
      successDescription: 'The newly created system API key, including the key itself.',
    })
    .input(CreateApiKeyRequestBodySchema)
    .output(CreateApiKeyResponseBodySchema),
  deleteV1SystemApiKeysApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/system/api_keys/{api_key_id}',
      tags: ['api_keys'],
      summary: 'Delete a system API key',
      description:
        'Permanently revoke a system API key. The key stops working immediately. Restricted to admins.',
      successStatus: 204,
      successDescription: 'No content returned on successful deletion.',
    })
    .input(
      z.object({
        api_key_id: z.string().meta({ description: 'The GlobalID of the system API key.' }),
      }),
    ),
  postV1ChatCompletions: oc
    .route({
      method: 'POST',
      path: '/v1/chat/completions',
      tags: ['chat_completions'],
      summary: 'OpenAI-compatible chat completions',
      description:
        "Creates a chat completion using the OpenAI wire format, proxying to the selected provider with credentials resolved on the server (secret store first, environment second) — callers never handle provider API keys. Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'. Set `stream: true` for server-sent events of `chat.completion.chunk` payloads terminated by `data: [DONE]`. Tool calling is not supported.\n\n**Phoenix is not an AI gateway.** The same server also takes on trace ingestion traffic, so routing production LLM calls through it competes with ingestion. Use this endpoint only to quickly try out different models in non-production environments.",
      successDescription: 'Successful Response',
    })
    .input(CreateChatCompletionRequestBodySchema)
    .output(ChatCompletionSchema),
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      summary: ' Login',
      description: 'Authenticate user via email/password and return access/refresh tokens.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getAuthLogout: oc
    .route({
      method: 'GET',
      path: '/auth/logout',
      summary: ' Logout',
      description:
        'Log out of every browser session by revoking its tokens, and clear the cookies.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/refresh',
      summary: ' Refresh Tokens',
      description: 'Refresh access and refresh tokens.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postAuthPasswordResetEmail: oc
    .route({
      method: 'POST',
      path: '/auth/password-reset-email',
      summary: ' Initiate Password Reset',
      description: 'Send password reset email to user.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postAuthPasswordReset: oc
    .route({
      method: 'POST',
      path: '/auth/password-reset',
      summary: ' Reset Password',
      description: 'Reset user password using a valid reset token.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  postAuthLdapLogin: oc
    .route({
      method: 'POST',
      path: '/auth/ldap/login',
      summary: ' Ldap Login',
      description: 'Authenticate user via LDAP and return access/refresh tokens.',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getOauth2IdpNameLogin: oc
    .route({
      method: 'GET',
      path: '/oauth2/{idp_name}/login',
      summary: 'Login',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
        returnUrl: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postOauth2IdpNameLogin: oc
    .route({
      method: 'POST',
      path: '/oauth2/{idp_name}/login',
      summary: 'Login',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
        returnUrl: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getOauth2IdpNameTokens: oc
    .route({
      method: 'GET',
      path: '/oauth2/{idp_name}/tokens',
      summary: 'Create Tokens',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
        state: z.string(),
        code: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        error: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        error_description: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postAgentsServerSessionsSessionIdChat: oc
    .route({
      method: 'POST',
      path: '/agents/server/sessions/{session_id}/chat',
      tags: ['chat'],
      summary: 'Run Headless Agent',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(z.object({ session_id: z.string() }))
    .output(z.any()),
  getV1AgentSessions: oc
    .route({
      method: 'GET',
      path: '/v1/agent_sessions',
      tags: ['chat'],
      summary: 'List Sessions',
      description: "List the viewer's persisted sessions, most recently active first.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Opaque pagination cursor.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(ListAgentSessionsResponseBodySchema),
  postV1AgentSessions: oc
    .route({
      method: 'POST',
      path: '/v1/agent_sessions',
      tags: ['chat'],
      summary: 'Create Session',
      description: 'Create a persisted agent session owned by the requesting user.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(CreateAgentSessionRequestBodySchema)
    .output(CreateAgentSessionResponseBodySchema),
  getV1AgentSessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/v1/agent_sessions/{session_id}',
      tags: ['chat'],
      summary: 'Get Session',
      description: "Retrieve an owned session's metadata.",
      successDescription: 'Successful Response',
    })
    .input(z.object({ session_id: z.string() }))
    .output(GetAgentSessionResponseBodySchema),
  patchV1AgentSessionsSessionId: oc
    .route({
      method: 'PATCH',
      path: '/v1/agent_sessions/{session_id}',
      tags: ['chat'],
      summary: 'Patch Session',
      description: "Update a persisted session's mutable fields.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_id: z.string(),
        title: z
          .string()
          .max(100)
          .meta({ description: 'New title for the session' })
          .exactOptional(),
        model: AgentModelSelectionSchema.exactOptional(),
      }),
    )
    .output(PatchAgentSessionResponseBodySchema),
  getV1AgentSessionsSessionIdMessages: oc
    .route({
      method: 'GET',
      path: '/v1/agent_sessions/{session_id}/messages',
      tags: ['chat'],
      summary: 'List Session Messages',
      description: "Page through an owned session's persisted transcript, oldest first.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_id: z.string(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Opaque pagination cursor.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(ListAgentSessionMessagesResponseBodySchema),
  postV1AgentSessionsSessionIdCompact: oc
    .route({
      method: 'POST',
      path: '/v1/agent_sessions/{session_id}/compact',
      tags: ['chat'],
      summary: 'Compact Agent Session',
      successDescription: 'Successful Response',
    })
    .input(z.object({ session_id: z.string(), model: AgentModelSelectionSchema }))
    .output(CompactAgentSessionResponseBodySchema),
  postV1AgentSessionsSessionIdToolOutputs: oc
    .route({
      method: 'POST',
      path: '/v1/agent_sessions/{session_id}/tool_outputs',
      tags: ['chat'],
      summary: 'Submit Agent Session Tool Outputs',
      description: "Persist resolved client tool outputs for the session's open turn.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_id: z.string(),
        toolOutputs: z
          .array(
            z.union([
              PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
            ]),
          )
          .min(1)
          .meta({
            description:
              'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
          }),
        lastMessageId: z
          .string()
          .meta({
            description:
              "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
          }),
      }),
    )
    .output(SubmitAgentSessionToolOutputsResponseBodySchema),
  postV1AgentSessionsSessionIdToolApprovals: oc
    .route({
      method: 'POST',
      path: '/v1/agent_sessions/{session_id}/tool_approvals',
      tags: ['chat'],
      summary: 'Submit Agent Session Tool Approvals',
      description: "Persist answered tool approvals for the session's open turn.",
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_id: z.string(),
        toolApprovals: z
          .array(ToolApprovalSchema)
          .min(1)
          .meta({
            description:
              'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
          }),
        lastMessageId: z
          .string()
          .meta({
            description:
              "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
          }),
      }),
    )
    .output(SubmitAgentSessionToolApprovalsResponseBodySchema),
  postV1AgentSessionsSessionIdChat: oc
    .route({
      method: 'POST',
      path: '/v1/agent_sessions/{session_id}/chat',
      tags: ['chat'],
      summary: 'Chat',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        session_id: z.string(),
        headless: z
          .boolean()
          .meta({
            description:
              'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
          }),
        contexts: z.array(ChatContextSchema).exactOptional(),
        editPermission: z.enum(['manual', 'bypass']).default('manual').exactOptional(),
        requestedSkills: z
          .array(z.string())
          .meta({
            description:
              "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
          })
          .exactOptional(),
        model: AgentModelSelectionSchema,
        trigger: z.literal('submit-message').default('submit-message').exactOptional(),
        id: z.string(),
        message: z
          .union([PhoenixUIMessageSchema, z.null()])
          .meta({
            description:
              "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
          })
          .exactOptional(),
        toolOutputs: z
          .array(
            z.union([
              PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
            ]),
          )
          .meta({
            description:
              "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
          })
          .exactOptional(),
        toolApprovals: z
          .array(ToolApprovalSchema)
          .meta({
            description:
              'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
          })
          .exactOptional(),
        lastMessageId: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
          })
          .exactOptional(),
        credentials: z
          .array(ChatRequestCredentialSchema)
          .meta({
            description:
              "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
          })
          .exactOptional(),
        recordLocalTraces: z.boolean().default(false).exactOptional(),
        exportRemoteTraces: z.boolean().default(false).exactOptional(),
        instrumentUserId: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  getArizePhoenixVersion: oc
    .route({
      method: 'GET',
      path: '/arize_phoenix_version',
      summary: 'Version',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getHealthz: oc
    .route({
      method: 'GET',
      path: '/healthz',
      summary: 'Check Healthz',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getReadyz: oc
    .route({
      method: 'GET',
      path: '/readyz',
      summary: 'Check Readyz',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
}
