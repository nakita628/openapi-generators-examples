import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded annotation config ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of configs to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnnotationConfigsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AnnotationConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnnotationConfigDataSchema))
    .output(Schema.toStandardSchemaV1(CreateAnnotationConfigResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnnotationConfigsConfigIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_identifier: Schema.String.annotate({
            description: 'ID or name of the annotation configuration',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnnotationConfigResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AnnotationConfigsConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_id: Schema.String.annotate({ description: 'ID of the annotation configuration' }),
          body: CreateAnnotationConfigDataSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAnnotationConfigResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AnnotationConfigsConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_id: Schema.String.annotate({ description: 'ID of the annotation configuration' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAnnotationConfigResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierAnnotationConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded annotation config ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of configs to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectAnnotationConfigsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifierAnnotationConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          annotation_config_ids: Schema.Array(Schema.String).annotate({
            description:
              'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetProjectAnnotationConfigsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          config_identifier: Schema.String.annotate({
            description: 'The annotation configuration identifier: either ID or name.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignAnnotationConfigToProjectResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          config_identifier: Schema.String.annotate({
            description: 'The annotation configuration identifier: either ID or name.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpanAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          span_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
            }),
          ),
          include_annotation_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            }),
          ),
          exclude_annotation_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Optional list of annotation names to exclude from results.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(10000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description: 'The maximum number of annotations to return in a single request',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpanAnnotationsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierSpanAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            }),
          ),
          annotator_kind: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            }),
          ),
          delete_all: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierTraceAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          trace_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
            }),
          ),
          include_annotation_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            }),
          ),
          exclude_annotation_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Optional list of annotation names to exclude from results.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(10000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description: 'The maximum number of annotations to return in a single request',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TraceAnnotationsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierTraceAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            }),
          ),
          annotator_kind: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            }),
          ),
          delete_all: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSessionAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          session_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
            }),
          ),
          include_annotation_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            }),
          ),
          exclude_annotation_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Optional list of annotation names to exclude from results.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(10000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description: 'The maximum number of annotations to return in a single request',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionAnnotationsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierSessionAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            }),
          ),
          annotator_kind: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
              Schema.Null,
            ]).annotate({
              description:
                'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            }),
          ),
          delete_all: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (a dataset label GlobalID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of dataset labels to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDatasetLabelsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetLabels: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetLabelRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateDatasetLabelResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_id: Schema.String.annotate({ description: 'The ID of the dataset label' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDatasetLabelResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_id: Schema.String.annotate({ description: 'The ID of the dataset label' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatasetLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_id: Schema.String.annotate({ description: 'The ID of the dataset label' }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'New name for the label (null is rejected; name is required)',
            }),
          ),
          color: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^#([0-9a-f]{6})$/)).annotate({
                description: "A lowercase six-digit hex color code (e.g. '#00cc88')",
              }),
              Schema.Null,
            ]).annotate({
              description: 'New lowercase hex color code for the label (null is rejected)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New description for the label (null clears the description)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDatasetLabelResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdentifierLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetLabelsForDatasetResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DatasetsDatasetIdentifierLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
          dataset_label_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetDatasetLabelsForDatasetResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DatasetsDatasetIdentifierLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
          label_id: Schema.String.annotate({ description: 'The ID of the dataset label to apply' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddDatasetLabelToDatasetResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsDatasetIdentifierLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
          label_id: Schema.String.annotate({
            description: 'The ID of the dataset label to remove',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Datasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'An optional dataset name to filter by',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'The max number of datasets to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the dataset' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDatasetResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset to delete.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'The max number of dataset versions to return at a time' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetVersionsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If true, fulfill request synchronously and return JSON containing dataset_id.',
          }),
          action: Schema.optionalKey(Schema.Literals(['create', 'append', 'update'])),
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          inputs: Schema.Array(Schema.Struct({})),
          outputs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          metadata: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          splits: Schema.optionalKey(
            Schema.Array(
              Schema.Union([Schema.String, Schema.Array(Schema.String), Schema.Null]),
            ).annotate({ description: 'Split per example: string, string array, or null' }),
          ),
          span_ids: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.String, Schema.Null])).annotate({
              description: 'Span IDs to link examples back to spans',
            }),
          ),
          example_ids: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.String, Schema.Null])).annotate({
              description:
                "Optional example ID per example. If provided, it is used as the example's stable public ID.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([UploadDatasetResponseBodySchema, Schema.Null])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
          split: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetExamplesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsIdExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          example_ids: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdentifierSplits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'The max number of dataset splits to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetSplitsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsDatasetIdentifierSplits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
          name: Schema.String.annotate({ description: 'A unique name for the split.' }),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'An optional description of the split.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'An optional hex color for the split (e.g. #33c5e8). Omit for a default.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Arbitrary JSON metadata for the split.' }),
          ),
          example_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDatasetSplitResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsDatasetIdentifierSplitsSplitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
          split_id: Schema.String.annotate({
            description: 'The ID (GlobalID) of the dataset split.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatasetsDatasetIdentifierSplitsSplitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_identifier: Schema.String.annotate({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
          split_id: Schema.String.annotate({
            description: 'The ID (GlobalID) of the dataset split.',
          }),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A new unique name for the split.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A new description, or null to clear it.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A new hex color for the split.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description: 'New JSON metadata that replaces the existing metadata.',
            }),
          ),
          add_example_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
            }),
          ),
          remove_example_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDatasetSplitResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonlOpenaiFt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonlOpenaiEvals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the dataset' }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String,
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded experiment ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'The max number of experiments to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExperimentsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsDatasetIdExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Name of the experiment (if omitted, a random name will be generated)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'An optional description of the experiment',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description: 'Metadata for the experiment',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'ID of the dataset version over which the experiment will be run (if omitted, the latest version will be used)',
            }),
          ),
          splits: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
            }),
          ),
          repetitions: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description: 'Number of times the experiment should be repeated for each example',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateExperimentResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetExperimentResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ExperimentsExperimentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String,
          delete_project: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ExperimentsExperimentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New name for the experiment (null is rejected; name is required)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New description for the experiment (null clears the description)',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description:
                'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateExperimentResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdIncompleteRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String,
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of examples with incomplete runs to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIncompleteExperimentRunsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdCsv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ experiment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExperimentTagsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentsExperimentIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
          name: IdentifierSchema.annotate({
            description:
              "The name of the tag to assign, e.g. 'baseline'. If another experiment on the same dataset already owns this tag, the tag is moved to this experiment.",
          }),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'An optional description of the tag (replaces any existing description)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetExperimentTagResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ExperimentsExperimentIdTagsTagIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String.annotate({ description: 'The ID of the experiment' }),
          tag_identifier: Schema.String.annotate({
            description: 'The node ID or name of the tag to remove',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String,
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded experiment run ID)',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
              Schema.Null,
            ]).annotate({
              description:
                'The max number of experiment runs to return at a time. If not specified, returns all results.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExperimentRunsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentsExperimentIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String,
          dataset_example_id: Schema.String.annotate({
            description: 'The ID of the dataset example used in the experiment run',
          }),
          output: Schema.Unknown.annotate({ description: 'The output of the experiment task' }),
          repetition_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
            description: 'The repetition number of the experiment run',
          }),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The start time of the experiment run' }),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The end time of the experiment run' }),
          trace_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the corresponding trace (if one exists)',
            }),
          ),
          error: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Optional error message if the experiment run encountered an error',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateExperimentRunResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdIncompleteEvaluations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_id: Schema.String,
          evaluation_name: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Evaluation names to check' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({
              description: 'Maximum number of runs with incomplete evaluations to return',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIncompleteEvaluationsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentEvaluations: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertExperimentEvaluationRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UpsertExperimentEvaluationResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Inclusive lower bound on trace start time (ISO 8601)' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Exclusive upper bound on trace start time (ISO 8601)' }),
          ),
          sort: Schema.Literals(['start_time', 'latency_ms'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('start_time')))
            .annotate({ description: 'Sort field' }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of traces to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Pagination cursor returned by a previous request',
            }),
          ),
          include_spans: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
          }),
          session_identifier: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
            }),
          ),
          error: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
              jsonSchemaDeprecated: true,
            }),
          ),
          min_latency_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              Schema.Null,
            ]).annotate({
              description:
                'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
              jsonSchemaDeprecated: true,
            }),
          ),
          max_latency_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              Schema.Null,
            ]).annotate({
              description:
                'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
              jsonSchemaDeprecated: true,
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTracesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Required inclusive lower bound on trace start time (ISO 8601).',
          }),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Required exclusive upper bound on trace start time (ISO 8601).',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TraceAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If true, fulfill request synchronously.',
          }),
          data: Schema.Array(TraceAnnotationDataSchema).annotate({
            description: 'The trace annotations to be upserted',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotateTracesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TraceNotes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTraceNoteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateTraceNoteResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TracesTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(TransferTracesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(TransferTracesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TracesTraceIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trace_identifier: Schema.String.annotate({
            description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpansOtlpv1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Pagination cursor: the next_cursor of a previous response with the same sort',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of spans to return' }),
          sort: Schema.Literals([
            'id',
            'start_time',
            'end_time',
            'latency_ms',
            'name',
            'cumulative_llm_token_count_total',
            'status_code',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('id')))
            .annotate({
              description:
                "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
            }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Inclusive lower bound time' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Exclusive upper bound time' }),
          ),
          trace_id: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by one or more trace IDs',
            }),
          ),
          span_id: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by one or more span IDs',
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by parent span ID. Use "null" to get root spans only.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by span name(s)',
            }),
          ),
          status_code: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by status code(s). Values: OK, ERROR, UNSET',
            }),
          ),
          attribute: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OtlpSpansResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Pagination cursor: the next_cursor of a previous response with the same sort',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of spans to return' }),
          sort: Schema.Literals([
            'id',
            'start_time',
            'end_time',
            'latency_ms',
            'name',
            'cumulative_llm_token_count_total',
            'status_code',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('id')))
            .annotate({
              description:
                "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
            }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Inclusive lower bound time' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Exclusive upper bound time' }),
          ),
          trace_id: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by one or more trace IDs',
            }),
          ),
          span_id: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by one or more span IDs',
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by parent span ID. Use "null" to get root spans only.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by span name(s)',
            }),
          ),
          span_kind: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
            }),
          ),
          status_code: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by status code(s). Values: OK, ERROR, UNSET',
            }),
          ),
          attribute: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpansResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdentifierSpans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          data: Schema.Array(SpanSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSpansResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpanAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If true, fulfill request synchronously.',
          }),
          data: Schema.Array(SpanAnnotationDataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotateSpansResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpanNotes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSpanNoteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateSpanNoteResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpansSpanIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          span_identifier: Schema.String.annotate({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpanResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpansSpanIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          span_identifier: Schema.String.annotate({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Prompts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded prompt ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of prompts to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPromptsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Prompts: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePromptRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreatePromptResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_identifier: Schema.String.annotate({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded promptVersion ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of prompt versions to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPromptVersionsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromptsPromptIdentifierVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_identifier: Schema.String.annotate({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
          version: PromptVersionDataSchema,
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(PromptVersionTagDataSchema), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePromptVersionResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptVersionsPromptVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_version_id: Schema.String.annotate({
            description: 'The ID of the prompt version.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPromptResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierTagsTagName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_identifier: Schema.String.annotate({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
          tag_name: Schema.String.annotate({ description: 'The tag of the prompt version' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPromptResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_identifier: Schema.String.annotate({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPromptResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptVersionsPromptVersionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_version_id: Schema.String.annotate({
            description: 'The ID of the prompt version.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (base64-encoded promptVersionTag ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of tags to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPromptVersionTagsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromptVersionsPromptVersionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_version_id: Schema.String.annotate({
            description: 'The ID of the prompt version.',
          }),
          name: IdentifierSchema,
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PromptVersionsPromptVersionIdTagsTagName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_version_id: Schema.String.annotate({
            description: 'The ID of the prompt version.',
          }),
          tag_name: Schema.String.annotate({ description: 'The name of the tag to delete.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PromptsPromptIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_identifier: Schema.String.annotate({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PromptsPromptIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_identifier: Schema.String.annotate({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New description for the prompt (null clears the description)',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'New metadata object for the prompt (replaces the existing metadata as a whole)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatchPromptResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (project ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of projects to return at a time.' }),
          include_experiment_projects: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Include experiment projects in the response. Experiment projects are created from running experiments.',
          }),
          include_dataset_evaluator_projects: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
          }),
          name_contains: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Return only projects whose name contains this substring (case-insensitive).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateProjectResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProjectResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdentifierRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          policy_id: Schema.Union([Schema.String, Schema.Null]).annotate({
            description:
              'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetProjectRetentionPolicyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelProviders: t.procedure
    .output(Schema.toStandardSchemaV1(GetModelProvidersResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomModelProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (custom provider ID)',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'The max number of custom providers to return at a time (at most 1000).',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomModelProvidersResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionsSessionIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_identifier: Schema.String.annotate({
            description:
              'The session identifier: either a GlobalID or user-provided session_id string.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSessionResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SessionsSessionIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_identifier: Schema.String.annotate({
            description:
              'The session identifier: either a GlobalID or user-provided session_id string.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSessionsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_identifier: Schema.String.annotate({
            description: 'The project identifier: either project ID or project name.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (session ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of sessions to return at a time.' }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({
              description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending).",
            }),
          filter: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSessionsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If true, fulfill request synchronously.',
          }),
          data: Schema.Array(SessionAnnotationDataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotateSessionsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionNotes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSessionNoteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateSessionNoteResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If set to true, the annotations are inserted synchronously.',
          }),
          data: Schema.Array(SpanDocumentAnnotationDataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotateSpanDocumentsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure
    .output(Schema.toStandardSchemaV1(GetViewerResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor for pagination (base64-encoded user ID)',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The max number of users to return at a time.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Users: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateUserResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({
            description: "The GlobalID of the user (e.g. 'VXNlcjox').",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Secrets: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertOrDeleteSecretsRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseBodyUpsertOrDeleteSecretsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserApiKeys: t.procedure
    .output(Schema.toStandardSchemaV1(GetApiKeysResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiKeyRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateApiKeyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination (a UserApiKey GlobalID).',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'The maximum number of API keys to return (at most 1000).' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAllUserApiKeysResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.annotate({ description: 'The GlobalID of the API key.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SystemApiKeys: t.procedure
    .output(Schema.toStandardSchemaV1(GetApiKeysResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SystemApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiKeyRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateApiKeyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SystemApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.annotate({
            description: 'The GlobalID of the system API key.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateChatCompletionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ChatCompletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Opaque pagination cursor.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAgentSessionsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgentSessionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateAgentSessionResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAgentSessionResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'New title for the session' }),
          ),
          model: Schema.optionalKey(
            AgentModelSelectionSchema.annotate({
              description: 'New model selection for the session',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatchAgentSessionResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessionsSessionIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Opaque pagination cursor.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAgentSessionMessagesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdCompact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          model: AgentModelSelectionSchema.annotate({
            description:
              "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompactAgentSessionResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdToolOutputs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          toolOutputs: Schema.Array(
            Schema.Union([
              PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
              PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
            ]),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Client tool results for pending calls on the trailing assistant message, matched by ``toolCallId``. Resending a persisted output verbatim is a no-op; an output that differs from the persisted result or matches no call is rejected with HTTP 409 and code ``agent_session_tool_outputs_conflict``.',
            }),
          lastMessageId: Schema.String.annotate({
            description:
              "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubmitAgentSessionToolOutputsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdToolApprovals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          toolApprovals: Schema.Array(ToolApprovalSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Answers to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Resending a persisted answer is a no-op; an answer that reverses one, or that matches no call awaiting approval, is rejected with HTTP 409 and code ``agent_session_tool_approvals_conflict``.',
            }),
          lastMessageId: Schema.String.annotate({
            description:
              "The trailing assistant message's id. On mismatch the submission is rejected with HTTP 409 and code ``agent_session_messages_stale``.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubmitAgentSessionToolApprovalsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String,
          headless: Schema.Boolean.annotate({
            description:
              'Whether a headless client (terminal or scripted) is driving the turn, as opposed to the browser assistant. Selects the agent configuration the turn runs on.',
          }),
          contexts: Schema.optionalKey(Schema.Array(ChatContextSchema)),
          editPermission: Schema.Literals(['manual', 'bypass']).pipe(
            Schema.withDecodingDefault(Effect.succeed('manual')),
          ),
          requestedSkills: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Skills the user explicitly requested via the prompt's slash-command affordance. The server force-loads each available skill by injecting a synthetic load_skill tool call/result at the tail of the message history. Unknown or context-unavailable names are ignored.",
            }),
          ),
          model: AgentModelSelectionSchema.annotate({
            description:
              "The model the client believes the session is set to. This is a precondition, not an instruction: the turn always runs on the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale`` rather than silently running on — or switching to — an unexpected model. Change the session's model with ``PATCH .../agent_sessions/{session_id}``.",
          }),
          trigger: Schema.Literal('submit-message').pipe(
            Schema.withDecodingDefault(Effect.succeed('submit-message')),
          ),
          id: Schema.String,
          message: Schema.optionalKey(
            Schema.Union([PhoenixUIMessageSchema, Schema.Null]).annotate({
              description:
                "The turn's new user message to append. May be omitted for client-tool continuation, where ``toolOutputs`` resolve the trailing assistant message's pending tool calls instead.",
            }),
          ),
          toolOutputs: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
                PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
              ]),
            ).annotate({
              description:
                "Client-executed tool results for pending tool calls on the transcript's trailing assistant message, matched by ``toolCallId``. Submitted alone they continue the assistant turn; submitted with ``message`` they resolve dangling tool calls before the new user turn runs.",
            }),
          ),
          toolApprovals: Schema.optionalKey(
            Schema.Array(ToolApprovalSchema).annotate({
              description:
                'Responses to tool calls awaiting approval on the trailing assistant message, matched by ``toolCallId``. Cannot be combined with ``message``.',
            }),
          ),
          lastMessageId: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The id of the last transcript message the client has rendered, used for optimistic concurrency. Omit when the session has no messages; required (and validated against the persisted transcript) once it does. On mismatch the server rejects the send with HTTP 409 and code ``agent_session_messages_stale`` — the client should refetch the session before retrying.',
            }),
          ),
          credentials: Schema.optionalKey(
            Schema.Array(ChatRequestCredentialSchema).annotate({
              description:
                "Client-held credentials for optional integrations (e.g. the user's own GitHub personal access token under the key ``GITHUB_PERSONAL_ACCESS_TOKEN``), used only for the duration of the turn and never persisted. Unknown keys are rejected.",
            }),
          ),
          recordLocalTraces: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exportRemoteTraces: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          instrumentUserId: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
