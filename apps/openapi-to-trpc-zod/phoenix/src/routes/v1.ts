import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AnnotationConfigs: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded annotation config ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'Maximum number of configs to return' })
          .exactOptional(),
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
      z.object({
        config_identifier: z
          .string()
          .meta({ description: 'ID or name of the annotation configuration' }),
      }),
    )
    .output(GetAnnotationConfigResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AnnotationConfigsConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string().meta({ description: 'ID of the annotation configuration' }),
        body: CreateAnnotationConfigDataSchema,
      }),
    )
    .output(UpdateAnnotationConfigResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AnnotationConfigsConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string().meta({ description: 'ID of the annotation configuration' }),
      }),
    )
    .output(DeleteAnnotationConfigResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierAnnotationConfigs: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded annotation config ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'Maximum number of configs to return' })
          .exactOptional(),
      }),
    )
    .output(GetProjectAnnotationConfigsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifierAnnotationConfigs: t.procedure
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
    .output(SetProjectAnnotationConfigsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: t.procedure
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
    .output(AssignAnnotationConfigToProjectResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpanAnnotations: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        span_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
          })
          .exactOptional(),
        identifier: z
          .union([z.array(z.string().min(1)), z.null()])
          .meta({
            description:
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
          })
          .exactOptional(),
        include_annotation_names: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
          })
          .exactOptional(),
        exclude_annotation_names: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Optional list of annotation names to exclude from results.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'A cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(10000)
          .default(10)
          .meta({ description: 'The maximum number of annotations to return in a single request' })
          .exactOptional(),
      }),
    )
    .output(SpanAnnotationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierSpanAnnotations: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        name: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          })
          .exactOptional(),
        identifier: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          })
          .exactOptional(),
        annotator_kind: z
          .union([z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']), z.null()])
          .meta({
            description:
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          })
          .exactOptional(),
        start_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        delete_all: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierTraceAnnotations: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        trace_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
          })
          .exactOptional(),
        identifier: z
          .union([z.array(z.string().min(1)), z.null()])
          .meta({
            description:
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
          })
          .exactOptional(),
        include_annotation_names: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
          })
          .exactOptional(),
        exclude_annotation_names: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Optional list of annotation names to exclude from results.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'A cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(10000)
          .default(10)
          .meta({ description: 'The maximum number of annotations to return in a single request' })
          .exactOptional(),
      }),
    )
    .output(TraceAnnotationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierTraceAnnotations: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        name: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          })
          .exactOptional(),
        identifier: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          })
          .exactOptional(),
        annotator_kind: z
          .union([z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']), z.null()])
          .meta({
            description:
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          })
          .exactOptional(),
        start_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        delete_all: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSessionAnnotations: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        session_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
          })
          .exactOptional(),
        identifier: z
          .union([z.array(z.string().min(1)), z.null()])
          .meta({
            description:
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
          })
          .exactOptional(),
        include_annotation_names: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
          })
          .exactOptional(),
        exclude_annotation_names: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Optional list of annotation names to exclude from results.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'A cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(10000)
          .default(10)
          .meta({ description: 'The maximum number of annotations to return in a single request' })
          .exactOptional(),
      }),
    )
    .output(SessionAnnotationsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierSessionAnnotations: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        name: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          })
          .exactOptional(),
        identifier: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          })
          .exactOptional(),
        annotator_kind: z
          .union([z.enum(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']), z.null()])
          .meta({
            description:
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          })
          .exactOptional(),
        start_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          })
          .exactOptional(),
        delete_all: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetLabels: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (a dataset label GlobalID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of dataset labels to return at a time.' })
          .exactOptional(),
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
    .input(z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) }))
    .output(GetDatasetLabelResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetLabelsLabelId: t.procedure
    .input(z.object({ label_id: z.string().meta({ description: 'The ID of the dataset label' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatasetLabelsLabelId: t.procedure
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
    .output(UpdateDatasetLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdentifierLabels: t.procedure
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
      }),
    )
    .output(ListDatasetLabelsForDatasetResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DatasetsDatasetIdentifierLabels: t.procedure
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
    .output(SetDatasetLabelsForDatasetResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DatasetsDatasetIdentifierLabelsLabelId: t.procedure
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
    .output(AddDatasetLabelToDatasetResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsDatasetIdentifierLabelsLabelId: t.procedure
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        label_id: z.string().meta({ description: 'The ID of the dataset label to remove' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Datasets: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'An optional dataset name to filter by' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(10)
          .meta({ description: 'The max number of datasets to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The ID of the dataset' }) }))
    .output(GetDatasetResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The ID of the dataset to delete.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdVersions: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(10)
          .meta({ description: 'The max number of dataset versions to return at a time' })
          .exactOptional(),
      }),
    )
    .output(ListDatasetVersionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsUpload: t.procedure
    .input(
      z.object({
        sync: z
          .boolean()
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
    .output(z.union([UploadDatasetResponseBodySchema, z.null()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdExamples: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
        split: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
          })
          .exactOptional(),
      }),
    )
    .output(ListDatasetExamplesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsIdExamples: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        example_ids: z
          .array(z.string())
          .max(100)
          .meta({
            description:
              'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdentifierSplits: t.procedure
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(1000)
          .default(10)
          .meta({ description: 'The max number of dataset splits to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(ListDatasetSplitsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsDatasetIdentifierSplits: t.procedure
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
    .output(CreateDatasetSplitResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsDatasetIdentifierSplitsSplitId: t.procedure
    .input(
      z.object({
        dataset_identifier: z
          .string()
          .meta({ description: 'The dataset identifier: either dataset ID or dataset name.' }),
        split_id: z.string().meta({ description: 'The ID (GlobalID) of the dataset split.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatasetsDatasetIdentifierSplitsSplitId: t.procedure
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
    .output(UpdateDatasetSplitResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdCsv: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonl: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonlOpenaiFt: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsIdJsonlOpenaiEvals: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The ID of the dataset' }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsDatasetIdExperiments: t.procedure
    .input(
      z.object({
        dataset_id: z.string(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded experiment ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(50)
          .meta({ description: 'The max number of experiments to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(ListExperimentsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatasetsDatasetIdExperiments: t.procedure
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
    .output(CreateExperimentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentId: t.procedure
    .input(z.object({ experiment_id: z.string() }))
    .output(GetExperimentResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ExperimentsExperimentId: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
        delete_project: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ExperimentsExperimentId: t.procedure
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
    .output(UpdateExperimentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdIncompleteRuns: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(50)
          .meta({ description: 'Maximum number of examples with incomplete runs to return' })
          .exactOptional(),
      }),
    )
    .output(GetIncompleteExperimentRunsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdJson: t.procedure
    .input(z.object({ experiment_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdCsv: t.procedure
    .input(z.object({ experiment_id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdTags: t.procedure
    .input(
      z.object({ experiment_id: z.string().meta({ description: 'The ID of the experiment' }) }),
    )
    .output(ListExperimentTagsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentsExperimentIdTags: t.procedure
    .input(
      z.object({
        experiment_id: z.string().meta({ description: 'The ID of the experiment' }),
        name: IdentifierSchema.meta({
          description:
            "The name of the tag to assign, e.g. 'baseline'. If another experiment on the same dataset already owns this tag, the tag is moved to this experiment.",
        }),
        description: z
          .union([z.string(), z.null()])
          .meta({
            description: 'An optional description of the tag (replaces any existing description)',
          })
          .exactOptional(),
      }),
    )
    .output(SetExperimentTagResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ExperimentsExperimentIdTagsTagIdentifier: t.procedure
    .input(
      z.object({
        experiment_id: z.string().meta({ description: 'The ID of the experiment' }),
        tag_identifier: z
          .string()
          .meta({ description: 'The node ID or name of the tag to remove' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdRuns: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded experiment run ID)' })
          .exactOptional(),
        limit: z
          .union([z.int().gt(0), z.null()])
          .meta({
            description:
              'The max number of experiment runs to return at a time. If not specified, returns all results.',
          })
          .exactOptional(),
      }),
    )
    .output(ListExperimentRunsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ExperimentsExperimentIdRuns: t.procedure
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
    .output(CreateExperimentRunResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExperimentsExperimentIdIncompleteEvaluations: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
        evaluation_name: z
          .array(z.string())
          .default([])
          .meta({ description: 'Evaluation names to check' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(50)
          .meta({ description: 'Maximum number of runs with incomplete evaluations to return' })
          .exactOptional(),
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
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        start_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Inclusive lower bound on trace start time (ISO 8601)' })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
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
          .int()
          .gt(0)
          .max(1000)
          .default(100)
          .meta({ description: 'Maximum number of traces to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Pagination cursor returned by a previous request' })
          .exactOptional(),
        include_spans: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
          })
          .exactOptional(),
        session_identifier: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
          })
          .exactOptional(),
        error: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
            deprecated: true,
          })
          .exactOptional(),
        min_latency_ms: z
          .union([z.number().min(0), z.null()])
          .meta({
            description:
              'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
            deprecated: true,
          })
          .exactOptional(),
        max_latency_ms: z
          .union([z.number().min(0), z.null()])
          .meta({
            description:
              'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
            deprecated: true,
          })
          .exactOptional(),
        filter: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
          })
          .exactOptional(),
      }),
    )
    .output(GetTracesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifierTraces: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TraceAnnotations: t.procedure
    .input(
      z.object({
        sync: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, fulfill request synchronously.' })
          .exactOptional(),
        data: z
          .array(TraceAnnotationDataSchema)
          .meta({ description: 'The trace annotations to be upserted' }),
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
      z.object({
        trace_identifier: z
          .string()
          .meta({
            description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpansOtlpv1: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Pagination cursor: the next_cursor of a previous response with the same sort',
          })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(1000)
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
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Inclusive lower bound time' })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Exclusive upper bound time' })
          .exactOptional(),
        trace_id: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by one or more trace IDs' })
          .exactOptional(),
        span_id: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by one or more span IDs' })
          .exactOptional(),
        parent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by parent span ID. Use "null" to get root spans only.' })
          .exactOptional(),
        name: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by span name(s)' })
          .exactOptional(),
        status_code: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' })
          .exactOptional(),
        attribute: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
          })
          .exactOptional(),
      }),
    )
    .output(OtlpSpansResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdentifierSpans: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Pagination cursor: the next_cursor of a previous response with the same sort',
          })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(1000)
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
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Inclusive lower bound time' })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Exclusive upper bound time' })
          .exactOptional(),
        trace_id: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by one or more trace IDs' })
          .exactOptional(),
        span_id: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by one or more span IDs' })
          .exactOptional(),
        parent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by parent span ID. Use "null" to get root spans only.' })
          .exactOptional(),
        name: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by span name(s)' })
          .exactOptional(),
        span_kind: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
          })
          .exactOptional(),
        status_code: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by status code(s). Values: OK, ERROR, UNSET' })
          .exactOptional(),
        attribute: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
          })
          .exactOptional(),
      }),
    )
    .output(SpansResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdentifierSpans: t.procedure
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
    .output(CreateSpansResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpanAnnotations: t.procedure
    .input(
      z.object({
        sync: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, fulfill request synchronously.' })
          .exactOptional(),
        data: z.array(SpanAnnotationDataSchema),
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
      z.object({
        span_identifier: z
          .string()
          .meta({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
      }),
    )
    .output(GetSpanResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpansSpanIdentifier: t.procedure
    .input(
      z.object({
        span_identifier: z
          .string()
          .meta({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Prompts: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded prompt ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of prompts to return at a time.' })
          .exactOptional(),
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
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded promptVersion ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of prompt versions to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetPromptVersionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromptsPromptIdentifierVersions: t.procedure
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        version: PromptVersionDataSchema,
        tags: z.union([z.array(PromptVersionTagDataSchema), z.null()]).exactOptional(),
      }),
    )
    .output(CreatePromptVersionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptVersionsPromptVersionId: t.procedure
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
      }),
    )
    .output(GetPromptResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierTagsTagName: t.procedure
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
        tag_name: z.string().meta({ description: 'The tag of the prompt version' }),
      }),
    )
    .output(GetPromptResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptsPromptIdentifierLatest: t.procedure
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
      }),
    )
    .output(GetPromptResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromptVersionsPromptVersionIdTags: t.procedure
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (base64-encoded promptVersionTag ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of tags to return at a time.' })
          .exactOptional(),
      }),
    )
    .output(GetPromptVersionTagsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromptVersionsPromptVersionIdTags: t.procedure
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
        name: IdentifierSchema,
        description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PromptVersionsPromptVersionIdTagsTagName: t.procedure
    .input(
      z.object({
        prompt_version_id: z.string().meta({ description: 'The ID of the prompt version.' }),
        tag_name: z.string().meta({ description: 'The name of the tag to delete.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PromptsPromptIdentifier: t.procedure
    .input(
      z.object({
        prompt_identifier: z
          .string()
          .meta({ description: 'The identifier of the prompt, i.e. name or ID.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PromptsPromptIdentifier: t.procedure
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
    .output(PatchPromptResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (project ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of projects to return at a time.' })
          .exactOptional(),
        include_experiment_projects: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Include experiment projects in the response. Experiment projects are created from running experiments.',
          })
          .exactOptional(),
        include_dataset_evaluator_projects: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
          })
          .exactOptional(),
        name_contains: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Return only projects whose name contains this substring (case-insensitive).',
          })
          .exactOptional(),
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
      z.object({
        project_identifier: z
          .string()
          .meta({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
      }),
    )
    .output(GetProjectResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdentifier: t.procedure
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
    .output(UpdateProjectResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdentifierRetention: t.procedure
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
    .output(SetProjectRetentionPolicyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelProviders: t.procedure.output(GetModelProvidersResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CustomModelProviders: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (custom provider ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(1000)
          .default(100)
          .meta({
            description: 'The max number of custom providers to return at a time (at most 1000).',
          })
          .exactOptional(),
      }),
    )
    .output(GetCustomModelProvidersResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionsSessionIdentifier: t.procedure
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
    .output(GetSessionResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SessionsSessionIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionsDelete: t.procedure.input(DeleteSessionsRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsProjectIdentifierSessions: t.procedure
    .input(
      z.object({
        project_identifier: z
          .string()
          .meta({ description: 'The project identifier: either project ID or project name.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (session ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of sessions to return at a time.' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending)." })
          .exactOptional(),
        filter: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
          })
          .exactOptional(),
      }),
    )
    .output(GetSessionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionAnnotations: t.procedure
    .input(
      z.object({
        sync: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, fulfill request synchronously.' })
          .exactOptional(),
        data: z.array(SessionAnnotationDataSchema),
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
      z.object({
        sync: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to true, the annotations are inserted synchronously.' })
          .exactOptional(),
        data: z.array(SpanDocumentAnnotationDataSchema),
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
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor for pagination (base64-encoded user ID)' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .default(100)
          .meta({ description: 'The max number of users to return at a time.' })
          .exactOptional(),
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
      z.object({
        user_id: z.string().meta({ description: "The GlobalID of the user (e.g. 'VXNlcjox')." }),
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
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination (a UserApiKey GlobalID).' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(1000)
          .default(100)
          .meta({ description: 'The maximum number of API keys to return (at most 1000).' })
          .exactOptional(),
      }),
    )
    .output(GetAllUserApiKeysResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserApiKeysApiKeyId: t.procedure
    .input(
      z.object({ api_key_id: z.string().meta({ description: 'The GlobalID of the API key.' }) }),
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
      z.object({
        api_key_id: z.string().meta({ description: 'The GlobalID of the system API key.' }),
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
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Opaque pagination cursor.' })
          .exactOptional(),
        limit: z.int().gt(0).max(100).default(20).exactOptional(),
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
    .input(z.object({ session_id: z.string() }))
    .output(GetAgentSessionResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentSessionsSessionId: t.procedure
    .input(
      z.object({
        session_id: z.string(),
        title: z
          .string()
          .max(100)
          .meta({ description: 'New title for the session' })
          .exactOptional(),
        model: AgentModelSelectionSchema.meta({
          description: 'New model selection for the session',
        }).exactOptional(),
      }),
    )
    .output(PatchAgentSessionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentSessionsSessionIdMessages: t.procedure
    .input(
      z.object({
        session_id: z.string(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Opaque pagination cursor.' })
          .exactOptional(),
        limit: z.int().gt(0).max(1000).default(100).exactOptional(),
      }),
    )
    .output(ListAgentSessionMessagesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdCompact: t.procedure
    .input(
      z.object({
        session_id: z.string(),
        model: AgentModelSelectionSchema.meta({
          description:
            "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
        }),
      }),
    )
    .output(CompactAgentSessionResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdToolOutputs: t.procedure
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
    .output(SubmitAgentSessionToolOutputsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdToolApprovals: t.procedure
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
    .output(SubmitAgentSessionToolApprovalsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentSessionsSessionIdChat: t.procedure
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
        model: AgentModelSelectionSchema.meta({
          description:
            "The model the client believes the session is set to. This is a precondition, not an instruction: the turn always runs on the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale`` rather than silently running on — or switching to — an unexpected model. Change the session's model with ``PATCH .../agent_sessions/{session_id}``.",
        }),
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
