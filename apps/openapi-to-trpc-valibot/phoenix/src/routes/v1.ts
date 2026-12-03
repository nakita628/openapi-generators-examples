import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AnnotationConfigs: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded annotation config ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('Maximum number of configs to return'),
        ),
      }),
    )
    .output(GetAnnotationConfigsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AnnotationConfigs: t.procedure
    .input(CreateAnnotationConfigDataSchema)
    .output(CreateAnnotationConfigResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnnotationConfigsConfigIdentifier: t.procedure
    .input(
      v.object({
        config_identifier: v.pipe(
          v.string(),
          v.description('ID or name of the annotation configuration'),
        ),
      }),
    )
    .output(GetAnnotationConfigResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AnnotationConfigsConfigId: t.procedure
    .input(
      v.object({
        config_id: v.pipe(v.string(), v.description('ID of the annotation configuration')),
        body: CreateAnnotationConfigDataSchema,
      }),
    )
    .output(UpdateAnnotationConfigResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AnnotationConfigsConfigId: t.procedure
    .input(
      v.object({
        config_id: v.pipe(v.string(), v.description('ID of the annotation configuration')),
      }),
    )
    .output(DeleteAnnotationConfigResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierAnnotationConfigs: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded annotation config ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('Maximum number of configs to return'),
        ),
      }),
    )
    .output(GetProjectAnnotationConfigsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifierAnnotationConfigs: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        annotation_config_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
          ),
        ),
      }),
    )
    .output(SetProjectAnnotationConfigsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        config_identifier: v.pipe(
          v.string(),
          v.description('The annotation configuration identifier: either ID or name.'),
        ),
      }),
    )
    .output(AssignAnnotationConfigToProjectResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        config_identifier: v.pipe(
          v.string(),
          v.description('The annotation configuration identifier: either ID or name.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpanAnnotations: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        span_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([v.array(v.pipe(v.string(), v.minCodePoints(1))), v.null()]),
            v.description(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
            ),
          ),
        ),
        include_annotation_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
          ),
        ),
        exclude_annotation_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Optional list of annotation names to exclude from results.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('A cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(10000)), 10),
          v.description('The maximum number of annotations to return in a single request'),
        ),
      }),
    )
    .output(SpanAnnotationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierSpanAnnotations: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            ),
          ),
        ),
        annotator_kind: v.optional(
          v.pipe(
            v.union([v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']), v.null()]),
            v.description(
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        delete_all: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierTraceAnnotations: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        trace_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([v.array(v.pipe(v.string(), v.minCodePoints(1))), v.null()]),
            v.description(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
            ),
          ),
        ),
        include_annotation_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
          ),
        ),
        exclude_annotation_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Optional list of annotation names to exclude from results.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('A cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(10000)), 10),
          v.description('The maximum number of annotations to return in a single request'),
        ),
      }),
    )
    .output(TraceAnnotationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierTraceAnnotations: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            ),
          ),
        ),
        annotator_kind: v.optional(
          v.pipe(
            v.union([v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']), v.null()]),
            v.description(
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        delete_all: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSessionAnnotations: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        session_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([v.array(v.pipe(v.string(), v.minCodePoints(1))), v.null()]),
            v.description(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
            ),
          ),
        ),
        include_annotation_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
          ),
        ),
        exclude_annotation_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Optional list of annotation names to exclude from results.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('A cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(10000)), 10),
          v.description('The maximum number of annotations to return in a single request'),
        ),
      }),
    )
    .output(SessionAnnotationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierSessionAnnotations: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            ),
          ),
        ),
        annotator_kind: v.optional(
          v.pipe(
            v.union([v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']), v.null()]),
            v.description(
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        delete_all: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetLabels: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (a dataset label GlobalID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of dataset labels to return at a time.'),
        ),
      }),
    )
    .output(GetDatasetLabelsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetLabels: t.procedure
    .input(CreateDatasetLabelRequestBodySchema)
    .output(CreateDatasetLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetLabelsLabelId: t.procedure
    .input(v.object({ label_id: v.pipe(v.string(), v.description('The ID of the dataset label')) }))
    .output(GetDatasetLabelResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetLabelsLabelId: t.procedure
    .input(v.object({ label_id: v.pipe(v.string(), v.description('The ID of the dataset label')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatasetLabelsLabelId: t.procedure
    .input(
      v.object({
        label_id: v.pipe(v.string(), v.description('The ID of the dataset label')),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description('New name for the label (null is rejected; name is required)'),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^#([0-9a-f]{6})$/)),
                v.description("A lowercase six-digit hex color code (e.g. '#00cc88')"),
              ),
              v.null(),
            ]),
            v.description('New lowercase hex color code for the label (null is rejected)'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('New description for the label (null clears the description)'),
          ),
        ),
      }),
    )
    .output(UpdateDatasetLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdentifierLabels: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
      }),
    )
    .output(ListDatasetLabelsForDatasetResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DatasetsDatasetIdentifierLabels: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
        dataset_label_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
            ),
          ),
        ),
      }),
    )
    .output(SetDatasetLabelsForDatasetResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DatasetsDatasetIdentifierLabelsLabelId: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
        label_id: v.pipe(v.string(), v.description('The ID of the dataset label to apply')),
      }),
    )
    .output(AddDatasetLabelToDatasetResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsDatasetIdentifierLabelsLabelId: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
        label_id: v.pipe(v.string(), v.description('The ID of the dataset label to remove')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Datasets: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination')),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('An optional dataset name to filter by'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10),
          v.description('The max number of datasets to return at a time.'),
        ),
      }),
    )
    .output(ListDatasetsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }))
    .output(GetDatasetResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset to delete.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdVersions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10),
          v.description('The max number of dataset versions to return at a time'),
        ),
      }),
    )
    .output(ListDatasetVersionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsUpload: t.procedure
    .input(
      v.object({
        sync: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, fulfill request synchronously and return JSON containing dataset_id.',
          ),
        ),
        action: v.optional(v.picklist(['create', 'append', 'update'])),
        name: v.string(),
        description: v.optional(v.string()),
        inputs: v.array(v.object({})),
        outputs: v.optional(v.array(v.object({}))),
        metadata: v.optional(v.array(v.object({}))),
        splits: v.optional(
          v.pipe(
            v.array(v.union([v.string(), v.array(v.string()), v.null()])),
            v.description('Split per example: string, string array, or null'),
          ),
        ),
        span_ids: v.optional(
          v.pipe(
            v.array(v.union([v.string(), v.null()])),
            v.description('Span IDs to link examples back to spans'),
          ),
        ),
        example_ids: v.optional(
          v.pipe(
            v.array(v.union([v.string(), v.null()])),
            v.description(
              "Optional example ID per example. If provided, it is used as the example's stable public ID.",
            ),
          ),
        ),
      }),
    )
    .output(v.union([UploadDatasetResponseBodySchema, v.null()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdExamples: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        ),
        split: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('List of dataset split identifiers (GlobalIDs or names) to filter by'),
          ),
        ),
      }),
    )
    .output(ListDatasetExamplesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsIdExamples: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        example_ids: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(100)),
          v.description(
            'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdentifierSplits: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 10),
          v.description('The max number of dataset splits to return at a time.'),
        ),
      }),
    )
    .output(ListDatasetSplitsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsDatasetIdentifierSplits: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
        name: v.pipe(v.string(), v.description('A unique name for the split.')),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('An optional description of the split.'),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(v.any(), v.description('Arbitrary JSON metadata for the split.')),
        ),
        example_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDatasetSplitResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsDatasetIdentifierSplitsSplitId: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
        split_id: v.pipe(v.string(), v.description('The ID (GlobalID) of the dataset split.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatasetsDatasetIdentifierSplitsSplitId: t.procedure
    .input(
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
        split_id: v.pipe(v.string(), v.description('The ID (GlobalID) of the dataset split.')),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('A new unique name for the split.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('A new description, or null to clear it.'),
          ),
        ),
        color: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('A new hex color for the split.')),
        ),
        metadata: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description('New JSON metadata that replaces the existing metadata.'),
          ),
        ),
        add_example_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
            ),
          ),
        ),
        remove_example_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDatasetSplitResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdCsv: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonl: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonlOpenaiFt: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonlOpenaiEvals: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the dataset')),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdExperiments: t.procedure
    .input(
      v.object({
        dataset_id: v.string(),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded experiment ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 50),
          v.description('The max number of experiments to return at a time.'),
        ),
      }),
    )
    .output(ListExperimentsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsDatasetIdExperiments: t.procedure
    .input(
      v.object({
        dataset_id: v.string(),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Name of the experiment (if omitted, a random name will be generated)'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('An optional description of the experiment'),
          ),
        ),
        metadata: v.optional(
          v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the experiment')),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
            ),
          ),
        ),
        splits: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('List of dataset split identifiers (GlobalIDs or names) to filter by'),
          ),
        ),
        repetitions: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('Number of times the experiment should be repeated for each example'),
        ),
      }),
    )
    .output(CreateExperimentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentId: t.procedure
    .input(v.object({ experiment_id: v.string() }))
    .output(GetExperimentResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ExperimentsExperimentId: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        delete_project: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ExperimentsExperimentId: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('New name for the experiment (null is rejected; name is required)'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('New description for the experiment (null clears the description)'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description(
              'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
            ),
          ),
        ),
      }),
    )
    .output(UpdateExperimentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdIncompleteRuns: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 50),
          v.description('Maximum number of examples with incomplete runs to return'),
        ),
      }),
    )
    .output(GetIncompleteExperimentRunsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdJson: t.procedure
    .input(v.object({ experiment_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdCsv: t.procedure
    .input(v.object({ experiment_id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdTags: t.procedure
    .input(
      v.object({ experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')) }),
    )
    .output(ListExperimentTagsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentsExperimentIdTags: t.procedure
    .input(
      v.object({
        experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')),
        name: v.pipe(
          IdentifierSchema,
          v.description(
            "The name of the tag to assign, e.g. 'baseline'. If another experiment on the same dataset already owns this tag, the tag is moved to this experiment.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('An optional description of the tag (replaces any existing description)'),
          ),
        ),
      }),
    )
    .output(SetExperimentTagResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ExperimentsExperimentIdTagsTagIdentifier: t.procedure
    .input(
      v.object({
        experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')),
        tag_identifier: v.pipe(
          v.string(),
          v.description('The node ID or name of the tag to remove'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdRuns: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded experiment run ID)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
            v.description(
              'The max number of experiment runs to return at a time. If not specified, returns all results.',
            ),
          ),
        ),
      }),
    )
    .output(ListExperimentRunsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentsExperimentIdRuns: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        dataset_example_id: v.pipe(
          v.string(),
          v.description('The ID of the dataset example used in the experiment run'),
        ),
        output: v.pipe(v.any(), v.description('The output of the experiment task')),
        repetition_number: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.description('The repetition number of the experiment run'),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start time of the experiment run'),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end time of the experiment run'),
        ),
        trace_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The ID of the corresponding trace (if one exists)'),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Optional error message if the experiment run encountered an error'),
          ),
        ),
      }),
    )
    .output(CreateExperimentRunResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdIncompleteEvaluations: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        evaluation_name: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Evaluation names to check'),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 50),
          v.description('Maximum number of runs with incomplete evaluations to return'),
        ),
      }),
    )
    .output(GetIncompleteEvaluationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentEvaluations: t.procedure
    .input(UpsertExperimentEvaluationRequestBodySchema)
    .output(UpsertExperimentEvaluationResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierTraces: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Inclusive lower bound on trace start time (ISO 8601)'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Exclusive upper bound on trace start time (ISO 8601)'),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['start_time', 'latency_ms']), 'start_time'),
          v.description('Sort field'),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 100),
          v.description('Maximum number of traces to return'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Pagination cursor returned by a previous request'),
          ),
        ),
        include_spans: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
          ),
        ),
        session_identifier: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
            ),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        min_latency_ms: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0)), v.null()]),
            v.description(
              'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        max_latency_ms: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0)), v.null()]),
            v.description(
              'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
            ),
          ),
        ),
      }),
    )
    .output(GetTracesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierTraces: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Required inclusive lower bound on trace start time (ISO 8601).'),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Required exclusive upper bound on trace start time (ISO 8601).'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TraceAnnotations: t.procedure
    .input(
      v.object({
        sync: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, fulfill request synchronously.'),
        ),
        data: v.pipe(
          v.array(TraceAnnotationDataSchema),
          v.description('The trace annotations to be upserted'),
        ),
      }),
    )
    .output(AnnotateTracesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TraceNotes: t.procedure
    .input(CreateTraceNoteRequestBodySchema)
    .output(CreateTraceNoteResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TracesTransfer: t.procedure
    .input(TransferTracesRequestBodySchema)
    .output(TransferTracesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TracesTraceIdentifier: t.procedure
    .input(
      v.object({
        trace_identifier: v.pipe(
          v.string(),
          v.description('The trace identifier: either a relay GlobalID or OpenTelemetry trace_id'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpansOtlpv1: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Pagination cursor: the next_cursor of a previous response with the same sort',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 100),
          v.description('Maximum number of spans to return'),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'id',
              'start_time',
              'end_time',
              'latency_ms',
              'name',
              'cumulative_llm_token_count_total',
              'status_code',
            ]),
            'id',
          ),
          v.description(
            "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Inclusive lower bound time'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Exclusive upper bound time'),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by one or more trace IDs'),
          ),
        ),
        span_id: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by one or more span IDs'),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by parent span ID. Use "null" to get root spans only.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.union([v.array(v.string()), v.null()]), v.description('Filter by span name(s)')),
        ),
        status_code: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by status code(s). Values: OK, ERROR, UNSET'),
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            ),
          ),
        ),
      }),
    )
    .output(OtlpSpansResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpans: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Pagination cursor: the next_cursor of a previous response with the same sort',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 100),
          v.description('Maximum number of spans to return'),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'id',
              'start_time',
              'end_time',
              'latency_ms',
              'name',
              'cumulative_llm_token_count_total',
              'status_code',
            ]),
            'id',
          ),
          v.description(
            "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Inclusive lower bound time'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Exclusive upper bound time'),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by one or more trace IDs'),
          ),
        ),
        span_id: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by one or more span IDs'),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by parent span ID. Use "null" to get root spans only.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.union([v.array(v.string()), v.null()]), v.description('Filter by span name(s)')),
        ),
        span_kind: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
            ),
          ),
        ),
        status_code: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by status code(s). Values: OK, ERROR, UNSET'),
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            ),
          ),
        ),
      }),
    )
    .output(SpansResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdentifierSpans: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        data: v.array(SpanSchema),
      }),
    )
    .output(CreateSpansResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpanAnnotations: t.procedure
    .input(
      v.object({
        sync: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, fulfill request synchronously.'),
        ),
        data: v.array(SpanAnnotationDataSchema),
      }),
    )
    .output(AnnotateSpansResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpanNotes: t.procedure
    .input(CreateSpanNoteRequestBodySchema)
    .output(CreateSpanNoteResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpansSpanIdentifier: t.procedure
    .input(
      v.object({
        span_identifier: v.pipe(
          v.string(),
          v.description('The span identifier: either a Global ID or OpenTelemetry span_id'),
        ),
      }),
    )
    .output(GetSpanResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpansSpanIdentifier: t.procedure
    .input(
      v.object({
        span_identifier: v.pipe(
          v.string(),
          v.description('The span identifier: either a Global ID or OpenTelemetry span_id'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Prompts: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded prompt ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of prompts to return at a time.'),
        ),
      }),
    )
    .output(GetPromptsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Prompts: t.procedure
    .input(CreatePromptRequestBodySchema)
    .output(CreatePromptResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierVersions: t.procedure
    .input(
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded promptVersion ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of prompt versions to return at a time.'),
        ),
      }),
    )
    .output(GetPromptVersionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromptsPromptIdentifierVersions: t.procedure
    .input(
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
        version: PromptVersionDataSchema,
        tags: v.optional(v.union([v.array(PromptVersionTagDataSchema), v.null()])),
      }),
    )
    .output(CreatePromptVersionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptVersionsPromptVersionId: t.procedure
    .input(
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
      }),
    )
    .output(GetPromptResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierTagsTagName: t.procedure
    .input(
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
        tag_name: v.pipe(v.string(), v.description('The tag of the prompt version')),
      }),
    )
    .output(GetPromptResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierLatest: t.procedure
    .input(
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    )
    .output(GetPromptResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptVersionsPromptVersionIdTags: t.procedure
    .input(
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (base64-encoded promptVersionTag ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of tags to return at a time.'),
        ),
      }),
    )
    .output(GetPromptVersionTagsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromptVersionsPromptVersionIdTags: t.procedure
    .input(
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
        name: IdentifierSchema,
        description: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PromptVersionsPromptVersionIdTagsTagName: t.procedure
    .input(
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
        tag_name: v.pipe(v.string(), v.description('The name of the tag to delete.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PromptsPromptIdentifier: t.procedure
    .input(
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PromptsPromptIdentifier: t.procedure
    .input(
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('New description for the prompt (null clears the description)'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'New metadata object for the prompt (replaces the existing metadata as a whole)',
            ),
          ),
        ),
      }),
    )
    .output(PatchPromptResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (project ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of projects to return at a time.'),
        ),
        include_experiment_projects: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Include experiment projects in the response. Experiment projects are created from running experiments.',
          ),
        ),
        include_dataset_evaluator_projects: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
          ),
        ),
        name_contains: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Return only projects whose name contains this substring (case-insensitive).',
            ),
          ),
        ),
      }),
    )
    .output(GetProjectsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
    .input(CreateProjectRequestBodySchema)
    .output(CreateProjectResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifier: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    )
    .output(GetProjectResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifier: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
        description: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(UpdateProjectResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifier: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdentifierRetention: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        policy_id: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
          ),
        ),
      }),
    )
    .output(SetProjectRetentionPolicyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelProviders: t.procedure.output(GetModelProvidersResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CustomModelProviders: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (custom provider ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 100),
          v.description('The max number of custom providers to return at a time (at most 1000).'),
        ),
      }),
    )
    .output(GetCustomModelProvidersResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionsSessionIdentifier: t.procedure
    .input(
      v.object({
        session_identifier: v.pipe(
          v.string(),
          v.description(
            'The session identifier: either a GlobalID or user-provided session_id string.',
          ),
        ),
      }),
    )
    .output(GetSessionResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SessionsSessionIdentifier: t.procedure
    .input(
      v.object({
        session_identifier: v.pipe(
          v.string(),
          v.description(
            'The session identifier: either a GlobalID or user-provided session_id string.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionsDelete: t.procedure.input(DeleteSessionsRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsProjectIdentifierSessions: t.procedure
    .input(
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (session ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of sessions to return at a time.'),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.description("Sort order by ID: 'asc' (ascending) or 'desc' (descending)."),
        ),
        filter: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
            ),
          ),
        ),
      }),
    )
    .output(GetSessionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionAnnotations: t.procedure
    .input(
      v.object({
        sync: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, fulfill request synchronously.'),
        ),
        data: v.array(SessionAnnotationDataSchema),
      }),
    )
    .output(AnnotateSessionsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionNotes: t.procedure
    .input(CreateSessionNoteRequestBodySchema)
    .output(CreateSessionNoteResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentAnnotations: t.procedure
    .input(
      v.object({
        sync: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to true, the annotations are inserted synchronously.'),
        ),
        data: v.array(SpanDocumentAnnotationDataSchema),
      }),
    )
    .output(AnnotateSpanDocumentsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure.output(GetViewerResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Users: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Cursor for pagination (base64-encoded user ID)')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 100),
          v.description('The max number of users to return at a time.'),
        ),
      }),
    )
    .output(GetUsersResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Users: t.procedure
    .input(CreateUserRequestBodySchema)
    .output(CreateUserResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description("The GlobalID of the user (e.g. 'VXNlcjox').")),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Secrets: t.procedure
    .input(UpsertOrDeleteSecretsRequestSchema)
    .output(ResponseBodyUpsertOrDeleteSecretsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserApiKeys: t.procedure.output(GetApiKeysResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1UserApiKeys: t.procedure
    .input(CreateApiKeyRequestBodySchema)
    .output(CreateApiKeyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersApiKeys: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for pagination (a UserApiKey GlobalID).'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 100),
          v.description('The maximum number of API keys to return (at most 1000).'),
        ),
      }),
    )
    .output(GetAllUserApiKeysResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserApiKeysApiKeyId: t.procedure
    .input(
      v.object({ api_key_id: v.pipe(v.string(), v.description('The GlobalID of the API key.')) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SystemApiKeys: t.procedure.output(GetApiKeysResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SystemApiKeys: t.procedure
    .input(CreateApiKeyRequestBodySchema)
    .output(CreateApiKeyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SystemApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        api_key_id: v.pipe(v.string(), v.description('The GlobalID of the system API key.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatCompletions: t.procedure
    .input(CreateChatCompletionRequestBodySchema)
    .output(ChatCompletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessions: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Opaque pagination cursor.')),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 20),
      }),
    )
    .output(ListAgentSessionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessions: t.procedure
    .input(CreateAgentSessionRequestBodySchema)
    .output(CreateAgentSessionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessionsSessionId: t.procedure
    .input(v.object({ session_id: v.string() }))
    .output(GetAgentSessionResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentSessionsSessionId: t.procedure
    .input(
      v.object({
        session_id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('New title for the session'),
          ),
        ),
        model: v.optional(
          v.pipe(AgentModelSelectionSchema, v.description('New model selection for the session')),
        ),
      }),
    )
    .output(PatchAgentSessionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessionsSessionIdMessages: t.procedure
    .input(
      v.object({
        session_id: v.string(),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Opaque pagination cursor.')),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 100),
      }),
    )
    .output(ListAgentSessionMessagesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdCompact: t.procedure
    .input(
      v.object({
        session_id: v.string(),
        model: v.pipe(
          AgentModelSelectionSchema,
          v.description(
            "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
          ),
        ),
      }),
    )
    .output(CompactAgentSessionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdToolOutputs: t.procedure
    .input(
      v.object({
        session_id: v.string(),
        toolOutputs: v.pipe(
          v.pipe(
            v.array(
              v.union([
                PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
              ]),
            ),
            v.minLength(1),
          ),
          v.description(
            'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
          ),
        ),
        lastMessageId: v.pipe(
          v.string(),
          v.description(
            "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
          ),
        ),
      }),
    )
    .output(SubmitAgentSessionToolOutputsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdToolApprovals: t.procedure
    .input(
      v.object({
        session_id: v.string(),
        toolApprovals: v.pipe(
          v.pipe(v.array(ToolApprovalSchema), v.minLength(1)),
          v.description(
            'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
          ),
        ),
        lastMessageId: v.pipe(
          v.string(),
          v.description(
            "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
          ),
        ),
      }),
    )
    .output(SubmitAgentSessionToolApprovalsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdChat: t.procedure
    .input(
      v.object({
        session_id: v.string(),
        headless: v.pipe(
          v.boolean(),
          v.description(
            'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
          ),
        ),
        contexts: v.optional(v.array(ChatContextSchema)),
        editPermission: v.optional(v.picklist(['manual', 'bypass']), 'manual'),
        requestedSkills: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
            ),
          ),
        ),
        model: v.pipe(
          AgentModelSelectionSchema,
          v.description(
            "The model the client believes the session is set to. This is a precondition, not an instruction: the turn always runs on the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale`` rather than silently running on — or switching to — an unexpected model. Change the session's model with ``PATCH .../agent_sessions/{session_id}``.",
          ),
        ),
        trigger: v.optional(v.literal('submit-message'), 'submit-message'),
        id: v.string(),
        message: v.optional(
          v.pipe(
            v.union([PhoenixUIMessageSchema, v.null()]),
            v.description(
              "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
            ),
          ),
        ),
        toolOutputs: v.optional(
          v.pipe(
            v.array(
              v.union([
                PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
              ]),
            ),
            v.description(
              "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
            ),
          ),
        ),
        toolApprovals: v.optional(
          v.pipe(
            v.array(ToolApprovalSchema),
            v.description(
              'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
            ),
          ),
        ),
        lastMessageId: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.array(ChatRequestCredentialSchema),
            v.description(
              "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
            ),
          ),
        ),
        recordLocalTraces: v.optional(v.boolean(), false),
        exportRemoteTraces: v.optional(v.boolean(), false),
        instrumentUserId: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
