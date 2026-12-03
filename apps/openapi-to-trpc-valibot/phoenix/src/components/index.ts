import * as v from 'valibot'

export const DatasetLabelSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  color: v.string(),
})

export type DatasetLabelSchema = v.InferOutput<typeof DatasetLabelSchema>

export const AddDatasetLabelToDatasetResponseBodySchema = v.object({ data: DatasetLabelSchema })

export type AddDatasetLabelToDatasetResponseBodySchema = v.InferOutput<
  typeof AddDatasetLabelToDatasetResponseBodySchema
>

export const CustomProviderModelSelectionSchema = v.pipe(
  v.object({ providerType: v.literal('custom'), providerId: v.string(), modelName: v.string() }),
  v.description('Chat against a stored custom provider record.'),
)

export type CustomProviderModelSelectionSchema = v.InferOutput<
  typeof CustomProviderModelSelectionSchema
>

export const ModelProviderSchema = v.picklist([
  'OPENAI',
  'AZURE_OPENAI',
  'ANTHROPIC',
  'GOOGLE',
  'DEEPSEEK',
  'XAI',
  'OLLAMA',
  'AWS',
  'CEREBRAS',
  'FIREWORKS',
  'GROQ',
  'MOONSHOT',
  'MINIMAX',
  'PERPLEXITY',
  'TOGETHER',
  'ZAI',
  'META',
])

export type ModelProviderSchema = v.InferOutput<typeof ModelProviderSchema>

export const BuiltInProviderModelSelectionSchema = v.pipe(
  v.object({
    providerType: v.literal('builtin'),
    provider: ModelProviderSchema,
    modelName: v.string(),
  }),
  v.description(
    'Chat against a Phoenix built-in provider.\n\nCredentials and connection details (base URL, Azure endpoint, AWS\nregion) are resolved from the secret store first and the process\nenvironment second.',
  ),
)

export type BuiltInProviderModelSelectionSchema = v.InferOutput<
  typeof BuiltInProviderModelSelectionSchema
>

export const AgentModelSelectionSchema = v.union([
  v.intersect([
    CustomProviderModelSelectionSchema,
    v.object({ providerType: v.literal('custom') }),
  ]),
  v.intersect([
    BuiltInProviderModelSelectionSchema,
    v.object({ providerType: v.literal('builtin') }),
  ]),
])

export type AgentModelSelectionSchema = v.InferOutput<typeof AgentModelSelectionSchema>

export const AgentSessionConflictErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.picklist([
        'agent_session_busy',
        'agent_session_model_stale',
        'agent_session_messages_stale',
        'agent_session_tool_outputs_conflict',
        'agent_session_tool_approvals_conflict',
        'agent_session_already_compact',
        'agent_session_compaction_conflict',
      ]),
      v.description('Machine-readable reason the request conflicted.'),
    ),
    message: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional human-readable elaboration on the conflict.'),
      ),
    ),
  }),
  v.description(
    "Body of every HTTP 409 returned by the agent session routes.\n\n- ``agent_session_busy``: another turn holds the session's turn lock.\n- ``agent_session_model_stale``: the request asserted a model the session\n  is no longer set to; refetch the session before retrying.\n- ``agent_session_messages_stale``: the send's ``lastMessageId`` no longer\n  matches the persisted transcript — another client appended; refetch the\n  transcript and retry.\n- ``agent_session_tool_outputs_conflict``: the submitted ``toolOutputs`` do\n  not match the transcript's trailing assistant message (no trailing\n  assistant message to continue, an unknown ``toolCallId``, or a tool-name\n  mismatch). Unlike ``agent_session_messages_stale`` this is not a\n  concurrent-writer race but an inconsistent request; fix the client\n  rather than retrying.\n- ``agent_session_tool_approvals_conflict``: the submitted ``toolApprovals``\n  do not match the transcript's trailing assistant message (no trailing\n  assistant message to answer, an unknown ``toolCallId``, a call that is\n  not awaiting approval, or a reversal of an already-persisted answer).\n  Like the tool-output conflict this is an inconsistent request rather than\n  a concurrent-writer race; fix the client rather than retrying.\n- ``agent_session_already_compact``: there are no complete turns to\n  compact — either nothing new has finished since the transcript's latest\n  checkpoint, or a concurrent request's checkpoint already covers them.\n  Not retryable; the conversation is as compact as it can get.\n- ``agent_session_compaction_conflict``: the conversation changed while it\n  was being compacted; retry.",
  ),
)

export type AgentSessionConflictErrorSchema = v.InferOutput<typeof AgentSessionConflictErrorSchema>

export const AgentSessionDataSchema = v.object({
  id: v.string(),
  title: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_ephemeral: v.boolean(),
  model: AgentModelSelectionSchema,
  is_active: v.pipe(
    v.boolean(),
    v.description(
      'Whether a response is currently streaming on this session, i.e. its lock has a live (non-stale) heartbeat.',
    ),
  ),
  last_message_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'The message ID of the most recently persisted transcript message, or null for an empty transcript.',
      ),
    ),
  ),
})

export type AgentSessionDataSchema = v.InferOutput<typeof AgentSessionDataSchema>

export const AgentSessionSummarySchema = v.object({
  id: v.string(),
  title: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_ephemeral: v.boolean(),
})

export type AgentSessionSummarySchema = v.InferOutput<typeof AgentSessionSummarySchema>

export const AnnotationResultSchema = v.partial(
  v.object({
    label: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The label assigned by the annotation'),
    ),
    score: v.pipe(
      v.union([v.number(), v.null()]),
      v.description('The score assigned by the annotation'),
    ),
    explanation: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Explanation of the annotation result'),
    ),
  }),
)

export type AnnotationResultSchema = v.InferOutput<typeof AnnotationResultSchema>

export const SessionAnnotationDataSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  session_id: v.pipe(v.string(), v.description('Session ID')),
})

export type SessionAnnotationDataSchema = v.InferOutput<typeof SessionAnnotationDataSchema>

export const AnnotateSessionsRequestBodySchema = v.object({
  data: v.array(SessionAnnotationDataSchema),
})

export type AnnotateSessionsRequestBodySchema = v.InferOutput<
  typeof AnnotateSessionsRequestBodySchema
>

export const InsertedSessionAnnotationSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the inserted session annotation')),
})

export type InsertedSessionAnnotationSchema = v.InferOutput<typeof InsertedSessionAnnotationSchema>

export const AnnotateSessionsResponseBodySchema = v.object({
  data: v.array(InsertedSessionAnnotationSchema),
})

export type AnnotateSessionsResponseBodySchema = v.InferOutput<
  typeof AnnotateSessionsResponseBodySchema
>

export const SpanDocumentAnnotationDataSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  span_id: v.pipe(v.string(), v.description('OpenTelemetry Span ID (hex format w/o 0x prefix)')),
  document_position: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('A 0 based index of the document. E.x. the first document during retrieval is 0'),
  ),
})

export type SpanDocumentAnnotationDataSchema = v.InferOutput<
  typeof SpanDocumentAnnotationDataSchema
>

export const AnnotateSpanDocumentsRequestBodySchema = v.object({
  data: v.array(SpanDocumentAnnotationDataSchema),
})

export type AnnotateSpanDocumentsRequestBodySchema = v.InferOutput<
  typeof AnnotateSpanDocumentsRequestBodySchema
>

export const InsertedSpanDocumentAnnotationSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the inserted span document annotation')),
})

export type InsertedSpanDocumentAnnotationSchema = v.InferOutput<
  typeof InsertedSpanDocumentAnnotationSchema
>

export const AnnotateSpanDocumentsResponseBodySchema = v.object({
  data: v.array(InsertedSpanDocumentAnnotationSchema),
})

export type AnnotateSpanDocumentsResponseBodySchema = v.InferOutput<
  typeof AnnotateSpanDocumentsResponseBodySchema
>

export const SpanAnnotationDataSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  span_id: v.pipe(v.string(), v.description('OpenTelemetry Span ID (hex format w/o 0x prefix)')),
})

export type SpanAnnotationDataSchema = v.InferOutput<typeof SpanAnnotationDataSchema>

export const AnnotateSpansRequestBodySchema = v.object({ data: v.array(SpanAnnotationDataSchema) })

export type AnnotateSpansRequestBodySchema = v.InferOutput<typeof AnnotateSpansRequestBodySchema>

export const InsertedSpanAnnotationSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the inserted span annotation')),
})

export type InsertedSpanAnnotationSchema = v.InferOutput<typeof InsertedSpanAnnotationSchema>

export const AnnotateSpansResponseBodySchema = v.object({
  data: v.array(InsertedSpanAnnotationSchema),
})

export type AnnotateSpansResponseBodySchema = v.InferOutput<typeof AnnotateSpansResponseBodySchema>

export const TraceAnnotationDataSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  trace_id: v.pipe(v.string(), v.description('OpenTelemetry Trace ID (hex format w/o 0x prefix)')),
})

export type TraceAnnotationDataSchema = v.InferOutput<typeof TraceAnnotationDataSchema>

export const AnnotateTracesRequestBodySchema = v.object({
  data: v.pipe(
    v.array(TraceAnnotationDataSchema),
    v.description('The trace annotations to be upserted'),
  ),
})

export type AnnotateTracesRequestBodySchema = v.InferOutput<typeof AnnotateTracesRequestBodySchema>

export const InsertedTraceAnnotationSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the inserted trace annotation')),
})

export type InsertedTraceAnnotationSchema = v.InferOutput<typeof InsertedTraceAnnotationSchema>

export const AnnotateTracesResponseBodySchema = v.object({
  data: v.array(InsertedTraceAnnotationSchema),
})

export type AnnotateTracesResponseBodySchema = v.InferOutput<
  typeof AnnotateTracesResponseBodySchema
>

export const AnonymousUserSchema = v.object({ auth_method: v.literal('ANONYMOUS') })

export type AnonymousUserSchema = v.InferOutput<typeof AnonymousUserSchema>

export const ApiKeySchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
})

export type ApiKeySchema = v.InferOutput<typeof ApiKeySchema>

export const ApiKeyDataSchema = v.object({
  name: v.pipe(v.string(), v.description('A human-readable name for the API key.')),
  description: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('An optional description of what the API key is for.'),
    ),
  ),
  expires_at: v.optional(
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
      v.description('When the API key expires. The key never expires when omitted.'),
    ),
  ),
})

export type ApiKeyDataSchema = v.InferOutput<typeof ApiKeyDataSchema>

export const ApiKeyUserSchema = v.object({
  id: v.string(),
  username: v.string(),
  email: v.union([v.string(), v.null()]),
})

export type ApiKeyUserSchema = v.InferOutput<typeof ApiKeyUserSchema>

export const AppContextSchema = v.pipe(
  v.strictObject({ type: v.literal('app'), currentDateTime: v.string(), timeZone: v.string() }),
  v.description('Per-turn browser clock context for resolving relative time requests.'),
)

export type AppContextSchema = v.InferOutput<typeof AppContextSchema>

export const OptimizationDirectionSchema = v.picklist(['MINIMIZE', 'MAXIMIZE', 'NONE'])

export type OptimizationDirectionSchema = v.InferOutput<typeof OptimizationDirectionSchema>

export const CategoricalAnnotationValueSchema = v.object({
  label: v.string(),
  score: v.optional(v.union([v.number(), v.null()])),
})

export type CategoricalAnnotationValueSchema = v.InferOutput<
  typeof CategoricalAnnotationValueSchema
>

export const CategoricalAnnotationConfigSchema = v.object({
  name: v.string(),
  type: v.literal('CATEGORICAL'),
  description: v.optional(v.union([v.string(), v.null()])),
  optimization_direction: OptimizationDirectionSchema,
  values: v.array(CategoricalAnnotationValueSchema),
  id: v.string(),
})

export type CategoricalAnnotationConfigSchema = v.InferOutput<
  typeof CategoricalAnnotationConfigSchema
>

export const ContinuousAnnotationConfigSchema = v.object({
  name: v.string(),
  type: v.literal('CONTINUOUS'),
  description: v.optional(v.union([v.string(), v.null()])),
  optimization_direction: OptimizationDirectionSchema,
  lower_bound: v.optional(v.union([v.number(), v.null()])),
  upper_bound: v.optional(v.union([v.number(), v.null()])),
  id: v.string(),
})

export type ContinuousAnnotationConfigSchema = v.InferOutput<
  typeof ContinuousAnnotationConfigSchema
>

export const FreeformAnnotationConfigSchema = v.object({
  name: v.string(),
  type: v.literal('FREEFORM'),
  description: v.optional(v.union([v.string(), v.null()])),
  optimization_direction: v.optional(v.union([OptimizationDirectionSchema, v.null()])),
  threshold: v.optional(v.union([v.number(), v.null()])),
  lower_bound: v.optional(v.union([v.number(), v.null()])),
  upper_bound: v.optional(v.union([v.number(), v.null()])),
  id: v.string(),
})

export type FreeformAnnotationConfigSchema = v.InferOutput<typeof FreeformAnnotationConfigSchema>

export const AssignAnnotationConfigToProjectResponseBodySchema = v.object({
  data: v.union([
    v.intersect([CategoricalAnnotationConfigSchema, v.object({ type: v.literal('CATEGORICAL') })]),
    v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
    v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
  ]),
})

export type AssignAnnotationConfigToProjectResponseBodySchema = v.InferOutput<
  typeof AssignAnnotationConfigToProjectResponseBodySchema
>

export const AssistantMessageMetadataUsageTokensSchema = v.strictObject({
  prompt: v.pipe(v.number(), v.integer()),
  completion: v.pipe(v.number(), v.integer()),
  total: v.pipe(v.number(), v.integer()),
})

export type AssistantMessageMetadataUsageTokensSchema = v.InferOutput<
  typeof AssistantMessageMetadataUsageTokensSchema
>

export const AssistantMessageMetadataUsageCacheTokenDetailsSchema = v.pipe(
  v.strictObject({
    cacheRead: v.pipe(v.number(), v.integer()),
    cacheWrite: v.pipe(v.number(), v.integer()),
  }),
  v.description(
    "Prompt-cache token counts, mounted as the usage payload's\n``prompt_details`` because cached tokens are a breakdown of the prompt.",
  ),
)

export type AssistantMessageMetadataUsageCacheTokenDetailsSchema = v.InferOutput<
  typeof AssistantMessageMetadataUsageCacheTokenDetailsSchema
>

export const AssistantMessageMetadataUsageSchema = v.strictObject({
  tokens: AssistantMessageMetadataUsageTokensSchema,
  promptDetails: v.optional(
    v.union([AssistantMessageMetadataUsageCacheTokenDetailsSchema, v.null()]),
  ),
})

export type AssistantMessageMetadataUsageSchema = v.InferOutput<
  typeof AssistantMessageMetadataUsageSchema
>

export const BuiltInModelProviderSchema = v.object({
  provider: v.pipe(
    ModelProviderSchema,
    v.description(
      "The provider family identifier, accepted wherever a built-in model provider is specified (e.g. 'OPENAI').",
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description("The human-readable name of the provider family (e.g. 'OpenAI')."),
  ),
})

export type BuiltInModelProviderSchema = v.InferOutput<typeof BuiltInModelProviderSchema>

export const CategoricalAnnotationConfigDataSchema = v.object({
  name: v.string(),
  type: v.literal('CATEGORICAL'),
  description: v.optional(v.union([v.string(), v.null()])),
  optimization_direction: OptimizationDirectionSchema,
  values: v.array(CategoricalAnnotationValueSchema),
})

export type CategoricalAnnotationConfigDataSchema = v.InferOutput<
  typeof CategoricalAnnotationConfigDataSchema
>

export const ChatCompletionMessageSchema = v.object({
  role: v.optional(v.literal('assistant'), 'assistant'),
  content: v.string(),
})

export type ChatCompletionMessageSchema = v.InferOutput<typeof ChatCompletionMessageSchema>

export const ChatCompletionChoiceSchema = v.object({
  index: v.optional(v.pipe(v.number(), v.integer()), 0),
  message: ChatCompletionMessageSchema,
  finish_reason: v.string(),
})

export type ChatCompletionChoiceSchema = v.InferOutput<typeof ChatCompletionChoiceSchema>

export const ChatCompletionUsagePromptTokensDetailsSchema = v.object({
  cached_tokens: v.pipe(v.number(), v.integer()),
})

export type ChatCompletionUsagePromptTokensDetailsSchema = v.InferOutput<
  typeof ChatCompletionUsagePromptTokensDetailsSchema
>

export const ChatCompletionUsageSchema = v.object({
  prompt_tokens: v.pipe(v.number(), v.integer()),
  completion_tokens: v.pipe(v.number(), v.integer()),
  total_tokens: v.pipe(v.number(), v.integer()),
  prompt_tokens_details: v.optional(
    v.union([ChatCompletionUsagePromptTokensDetailsSchema, v.null()]),
  ),
})

export type ChatCompletionUsageSchema = v.InferOutput<typeof ChatCompletionUsageSchema>

export const ChatCompletionSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('chat.completion'), 'chat.completion'),
  created: v.pipe(v.number(), v.integer()),
  model: v.string(),
  choices: v.array(ChatCompletionChoiceSchema),
  usage: ChatCompletionUsageSchema,
})

export type ChatCompletionSchema = v.InferOutput<typeof ChatCompletionSchema>

export const ChatCompletionErrorDetailSchema = v.object({
  message: v.string(),
  type: v.string(),
  param: v.optional(v.union([v.string(), v.null()])),
  code: v.optional(v.union([v.string(), v.null()])),
})

export type ChatCompletionErrorDetailSchema = v.InferOutput<typeof ChatCompletionErrorDetailSchema>

export const ChatCompletionErrorResponseSchema = v.object({
  error: ChatCompletionErrorDetailSchema,
})

export type ChatCompletionErrorResponseSchema = v.InferOutput<
  typeof ChatCompletionErrorResponseSchema
>

export const ChatCompletionTextPartSchema = v.object({ type: v.literal('text'), text: v.string() })

export type ChatCompletionTextPartSchema = v.InferOutput<typeof ChatCompletionTextPartSchema>

export const ChatCompletionRequestMessageSchema = v.object({
  role: v.picklist(['system', 'developer', 'user', 'assistant']),
  content: v.union([v.string(), v.array(ChatCompletionTextPartSchema)]),
})

export type ChatCompletionRequestMessageSchema = v.InferOutput<
  typeof ChatCompletionRequestMessageSchema
>

export const ChatCompletionStreamOptionsSchema = v.object({
  include_usage: v.optional(v.boolean(), false),
})

export type ChatCompletionStreamOptionsSchema = v.InferOutput<
  typeof ChatCompletionStreamOptionsSchema
>

export const ProjectUIContextSchema = v.strictObject({
  type: v.literal('project'),
  projectNodeId: v.string(),
  spanFilter: v.optional(v.union([v.string(), v.null()])),
})

export type ProjectUIContextSchema = v.InferOutput<typeof ProjectUIContextSchema>

export const TraceUIContextSchema = v.strictObject({
  type: v.literal('trace'),
  projectNodeId: v.string(),
  otelTraceId: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
})

export type TraceUIContextSchema = v.InferOutput<typeof TraceUIContextSchema>

export const SessionUIContextSchema = v.strictObject({
  type: v.literal('session'),
  projectNodeId: v.string(),
  sessionNodeId: v.string(),
})

export type SessionUIContextSchema = v.InferOutput<typeof SessionUIContextSchema>

export const PromptUIContextSchema = v.strictObject({
  type: v.literal('prompt'),
  promptNodeId: v.string(),
})

export type PromptUIContextSchema = v.InferOutput<typeof PromptUIContextSchema>

export const PromptVersionUIContextSchema = v.strictObject({
  type: v.literal('prompt_version'),
  promptNodeId: v.string(),
  promptVersionNodeId: v.string(),
})

export type PromptVersionUIContextSchema = v.InferOutput<typeof PromptVersionUIContextSchema>

export const SpanUIContextSchema = v.strictObject({
  type: v.literal('span'),
  projectNodeId: v.optional(v.union([v.string(), v.null()])),
  spanNodeId: v.optional(v.union([v.string(), v.null()])),
  otelSpanId: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)), v.null()])),
})

export type SpanUIContextSchema = v.InferOutput<typeof SpanUIContextSchema>

export const PlaygroundExperimentScaffoldUIContextSchema = v.strictObject({
  name: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  hasMetadata: v.optional(v.boolean(), false),
})

export type PlaygroundExperimentScaffoldUIContextSchema = v.InferOutput<
  typeof PlaygroundExperimentScaffoldUIContextSchema
>

export const PlaygroundBuiltinModelUIContextSchema = v.strictObject({
  type: v.optional(v.literal('builtin'), 'builtin'),
  provider: v.string(),
  modelName: v.string(),
})

export type PlaygroundBuiltinModelUIContextSchema = v.InferOutput<
  typeof PlaygroundBuiltinModelUIContextSchema
>

export const PlaygroundCustomProviderModelUIContextSchema = v.strictObject({
  type: v.optional(v.literal('custom'), 'custom'),
  customProviderId: v.string(),
  customProviderName: v.string(),
  provider: v.string(),
  modelName: v.string(),
})

export type PlaygroundCustomProviderModelUIContextSchema = v.InferOutput<
  typeof PlaygroundCustomProviderModelUIContextSchema
>

export const PlaygroundInstanceUIContextSchema = v.strictObject({
  instanceId: v.pipe(v.number(), v.integer()),
  model: v.optional(
    v.union([
      v.union([
        v.intersect([
          PlaygroundBuiltinModelUIContextSchema,
          v.object({ type: v.literal('builtin') }),
        ]),
        v.intersect([
          PlaygroundCustomProviderModelUIContextSchema,
          v.object({ type: v.literal('custom') }),
        ]),
      ]),
      v.null(),
    ]),
  ),
  experimentId: v.optional(v.union([v.string(), v.null()])),
})

export type PlaygroundInstanceUIContextSchema = v.InferOutput<
  typeof PlaygroundInstanceUIContextSchema
>

export const PlaygroundEvaluatorUIContextSchema = v.strictObject({
  datasetEvaluatorId: v.string(),
  name: v.string(),
  kind: v.picklist(['LLM', 'CODE', 'BUILTIN']),
  isBuiltin: v.boolean(),
  isApplied: v.boolean(),
})

export type PlaygroundEvaluatorUIContextSchema = v.InferOutput<
  typeof PlaygroundEvaluatorUIContextSchema
>

export const PlaygroundUIContextSchema = v.strictObject({
  type: v.literal('playground'),
  recordExperiments: v.optional(v.boolean(), true),
  repetitions: v.optional(v.pipe(v.number(), v.integer()), 1),
  nextExperimentScaffold: v.optional(
    v.union([PlaygroundExperimentScaffoldUIContextSchema, v.null()]),
  ),
  instances: v.optional(v.array(PlaygroundInstanceUIContextSchema)),
  evaluators: v.optional(v.array(PlaygroundEvaluatorUIContextSchema)),
})

export type PlaygroundUIContextSchema = v.InferOutput<typeof PlaygroundUIContextSchema>

export const CodeEvaluatorUIContextSchema = v.strictObject({
  type: v.literal('code_evaluator'),
  evaluatorNodeId: v.optional(v.union([v.string(), v.null()])),
})

export type CodeEvaluatorUIContextSchema = v.InferOutput<typeof CodeEvaluatorUIContextSchema>

export const LlmEvaluatorUIContextSchema = v.strictObject({
  type: v.literal('llm_evaluator'),
  evaluatorNodeId: v.optional(v.union([v.string(), v.null()])),
})

export type LlmEvaluatorUIContextSchema = v.InferOutput<typeof LlmEvaluatorUIContextSchema>

export const DatasetUIContextSchema = v.strictObject({
  type: v.literal('dataset'),
  datasetNodeId: v.string(),
  datasetVersionNodeId: v.optional(v.union([v.string(), v.null()])),
})

export type DatasetUIContextSchema = v.InferOutput<typeof DatasetUIContextSchema>

export const GraphQLContextSchema = v.pipe(
  v.strictObject({ type: v.literal('graphql'), mutationsEnabled: v.boolean() }),
  v.description('Deprecated GraphQL mutations opt-in.'),
  v.metadata({ deprecated: true }),
)

export type GraphQLContextSchema = v.InferOutput<typeof GraphQLContextSchema>

export const WebAccessContextSchema = v.pipe(
  v.strictObject({ type: v.literal('web_access'), enabled: v.boolean() }),
  v.description("User's per-turn request to expose web search / fetch tools."),
)

export type WebAccessContextSchema = v.InferOutput<typeof WebAccessContextSchema>

export const SubagentsContextSchema = v.pipe(
  v.strictObject({ type: v.literal('subagents'), enabled: v.boolean() }),
  v.description("User's per-turn request to expose the subagent-spawning tool."),
)

export type SubagentsContextSchema = v.InferOutput<typeof SubagentsContextSchema>

export const ChatContextSchema = v.pipe(
  v.union([
    v.intersect([AppContextSchema, v.object({ type: v.literal('app') })]),
    v.intersect([ProjectUIContextSchema, v.object({ type: v.literal('project') })]),
    v.intersect([TraceUIContextSchema, v.object({ type: v.literal('trace') })]),
    v.intersect([SessionUIContextSchema, v.object({ type: v.literal('session') })]),
    v.intersect([PromptUIContextSchema, v.object({ type: v.literal('prompt') })]),
    v.intersect([PromptVersionUIContextSchema, v.object({ type: v.literal('prompt_version') })]),
    v.intersect([SpanUIContextSchema, v.object({ type: v.literal('span') })]),
    v.intersect([PlaygroundUIContextSchema, v.object({ type: v.literal('playground') })]),
    v.intersect([CodeEvaluatorUIContextSchema, v.object({ type: v.literal('code_evaluator') })]),
    v.intersect([LlmEvaluatorUIContextSchema, v.object({ type: v.literal('llm_evaluator') })]),
    v.intersect([DatasetUIContextSchema, v.object({ type: v.literal('dataset') })]),
    v.intersect([GraphQLContextSchema, v.object({ type: v.literal('graphql') })]),
    v.intersect([WebAccessContextSchema, v.object({ type: v.literal('web_access') })]),
    v.intersect([SubagentsContextSchema, v.object({ type: v.literal('subagents') })]),
  ]),
  v.description('Discriminated union of every UI-state context the agent understands.'),
)

export type ChatContextSchema = v.InferOutput<typeof ChatContextSchema>

export const TurnTraceContextSchema = v.pipe(
  v.strictObject({
    traceId: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
    rootSpanId: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
    startedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description("The trace identity a turn's spans are parented to."),
)

export type TurnTraceContextSchema = v.InferOutput<typeof TurnTraceContextSchema>

export const PhoenixAssistantMessageMetadataSchema = v.pipe(
  v.strictObject({
    type: v.literal('assistant'),
    sessionId: v.string(),
    turnTraceContext: v.optional(v.union([TurnTraceContextSchema, v.null()])),
    usage: v.optional(v.union([AssistantMessageMetadataUsageSchema, v.null()])),
    interrupted: v.optional(v.boolean(), false),
  }),
  v.description('The ``phoenix`` metadata namespace of an assistant message.'),
)

export type PhoenixAssistantMessageMetadataSchema = v.InferOutput<
  typeof PhoenixAssistantMessageMetadataSchema
>

export const UIContextsSchema = v.partial(
  v.strictObject({
    project: v.union([ProjectUIContextSchema, v.null()]),
    trace: v.union([TraceUIContextSchema, v.null()]),
    session: v.union([SessionUIContextSchema, v.null()]),
    span: v.union([SpanUIContextSchema, v.null()]),
    prompt: v.union([PromptUIContextSchema, v.null()]),
    promptVersion: v.union([PromptVersionUIContextSchema, v.null()]),
    dataset: v.union([DatasetUIContextSchema, v.null()]),
    playground: v.union([PlaygroundUIContextSchema, v.null()]),
    codeEvaluator: v.union([CodeEvaluatorUIContextSchema, v.null()]),
    llmEvaluator: v.union([LlmEvaluatorUIContextSchema, v.null()]),
  }),
)

export type UIContextsSchema = v.InferOutput<typeof UIContextsSchema>

export const PhoenixUserMessageMetadataSchema = v.pipe(
  v.strictObject({
    type: v.literal('user'),
    currentDateTime: v.pipe(v.string(), v.maxCodePoints(128)),
    timeZone: v.pipe(v.string(), v.maxCodePoints(128)),
    isCompactionMessage: v.optional(v.boolean(), false),
    uiContexts: v.optional(v.union([UIContextsSchema, v.null()])),
    editPermission: v.optional(v.picklist(['manual', 'bypass']), 'manual'),
  }),
  v.description(
    'The ``phoenix`` metadata namespace the browser attaches to outgoing\nuser messages.',
  ),
)

export type PhoenixUserMessageMetadataSchema = v.InferOutput<
  typeof PhoenixUserMessageMetadataSchema
>

export const PydanticAIMessageMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      timestamp: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    }),
  ),
  v.description(
    "Local pin of pydantic-ai's message-level ``pydantic_ai`` metadata\nnamespace (its private ``_PydanticAIMessageMetadata``), merged into the\nassistant metadata by the stream's metadata chunk.",
  ),
)

export type PydanticAIMessageMetadataSchema = v.InferOutput<typeof PydanticAIMessageMetadataSchema>

export const MessageMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      phoenix: v.union([
        v.union([
          v.intersect([
            PhoenixAssistantMessageMetadataSchema,
            v.object({ type: v.literal('assistant') }),
          ]),
          v.intersect([PhoenixUserMessageMetadataSchema, v.object({ type: v.literal('user') })]),
        ]),
        v.null(),
      ]),
      pydantic_ai: v.union([PydanticAIMessageMetadataSchema, v.null()]),
    }),
  ),
  v.description('``UIMessage.metadata`` as a registry of namespaces.'),
)

export type MessageMetadataSchema = v.InferOutput<typeof MessageMetadataSchema>

export const TextUIPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('text'), 'text'),
    text: v.string(),
    state: v.optional(v.union([v.picklist(['streaming', 'done']), v.null()])),
    providerMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.description('A text part of a message.'),
)

export type TextUIPartSchema = v.InferOutput<typeof TextUIPartSchema>

export const ReasoningUIPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('reasoning'), 'reasoning'),
    id: v.optional(v.union([v.string(), v.null()])),
    text: v.string(),
    state: v.optional(v.union([v.picklist(['streaming', 'done']), v.null()])),
    providerMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.description('A reasoning part of a message.'),
)

export type ReasoningUIPartSchema = v.InferOutput<typeof ReasoningUIPartSchema>

export const ToolApprovalRequestedSchema = v.pipe(
  v.strictObject({ id: v.string() }),
  v.description('Tool approval in requested state (awaiting user response).'),
)

export type ToolApprovalRequestedSchema = v.InferOutput<typeof ToolApprovalRequestedSchema>

export const ToolApprovalRespondedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    approved: v.boolean(),
    reason: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description('Tool approval in responded state (user has approved or denied).'),
)

export type ToolApprovalRespondedSchema = v.InferOutput<typeof ToolApprovalRespondedSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('input-streaming'), 'input-streaming'),
    input: v.optional(v.union([v.any(), v.null()])),
    rawInput: v.optional(v.union([v.string(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in input-streaming state.'),
)

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema =
  v.InferOutput<typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema>

export const ToolInputAvailablePartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('input-available'), 'input-available'),
    input: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in input-available state.'),
)

export type ToolInputAvailablePartSchema = v.InferOutput<typeof ToolInputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-available'), 'output-available'),
    input: v.optional(v.union([v.any(), v.null()])),
    output: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    resultProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    preliminary: v.optional(v.union([v.boolean(), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in output-available state.'),
)

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema =
  v.InferOutput<typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-error'), 'output-error'),
    input: v.optional(v.union([v.any(), v.null()])),
    rawInput: v.optional(v.union([v.any(), v.null()])),
    errorText: v.string(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    resultProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in output-error state.'),
)

export type PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema = v.InferOutput<
  typeof PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema
>

export const ToolApprovalRequestedPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('approval-requested'), 'approval-requested'),
    input: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in approval-requested state (awaiting user decision).'),
)

export type ToolApprovalRequestedPartSchema = v.InferOutput<typeof ToolApprovalRequestedPartSchema>

export const ToolApprovalRespondedPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('approval-responded'), 'approval-responded'),
    input: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in approval-responded state (user approved/denied, execution pending).'),
)

export type ToolApprovalRespondedPartSchema = v.InferOutput<typeof ToolApprovalRespondedPartSchema>

export const ToolOutputDeniedPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-denied'), 'output-denied'),
    input: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in output-denied state (tool was denied, terminal state).'),
)

export type ToolOutputDeniedPartSchema = v.InferOutput<typeof ToolOutputDeniedPartSchema>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema =
  v.pipe(
    v.strictObject({
      type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
      toolName: v.string(),
      toolCallId: v.string(),
      title: v.optional(v.union([v.string(), v.null()])),
      state: v.optional(v.literal('input-streaming'), 'input-streaming'),
      input: v.optional(v.union([v.any(), v.null()])),
      rawInput: v.optional(v.union([v.string(), v.null()])),
      providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
      callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      approval: v.optional(
        v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
      ),
    }),
    v.description('Dynamic tool part in input-streaming state.'),
  )

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema =
  v.InferOutput<
    typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema
  >

export const DynamicToolInputAvailablePartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('input-available'), 'input-available'),
    input: v.any(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in input-available state.'),
)

export type DynamicToolInputAvailablePartSchema = v.InferOutput<
  typeof DynamicToolInputAvailablePartSchema
>

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema =
  v.pipe(
    v.strictObject({
      type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
      toolName: v.string(),
      toolCallId: v.string(),
      title: v.optional(v.union([v.string(), v.null()])),
      state: v.optional(v.literal('output-available'), 'output-available'),
      input: v.any(),
      output: v.any(),
      providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
      callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      resultProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      preliminary: v.optional(v.union([v.boolean(), v.null()])),
      approval: v.optional(
        v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
      ),
    }),
    v.description('Dynamic tool part in output-available state.'),
  )

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema =
  v.InferOutput<
    typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema
  >

export const PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-error'), 'output-error'),
    input: v.any(),
    errorText: v.string(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    resultProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in output-error state.'),
)

export type PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema =
  v.InferOutput<typeof PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema>

export const DynamicToolApprovalRequestedPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('approval-requested'), 'approval-requested'),
    input: v.any(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in approval-requested state (awaiting user decision).'),
)

export type DynamicToolApprovalRequestedPartSchema = v.InferOutput<
  typeof DynamicToolApprovalRequestedPartSchema
>

export const DynamicToolApprovalRespondedPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('approval-responded'), 'approval-responded'),
    input: v.any(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description(
    'Dynamic tool part in approval-responded state (user approved/denied, execution pending).',
  ),
)

export type DynamicToolApprovalRespondedPartSchema = v.InferOutput<
  typeof DynamicToolApprovalRespondedPartSchema
>

export const DynamicToolOutputDeniedPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-denied'), 'output-denied'),
    input: v.any(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in output-denied state (tool was denied, terminal state).'),
)

export type DynamicToolOutputDeniedPartSchema = v.InferOutput<
  typeof DynamicToolOutputDeniedPartSchema
>

export const SourceUrlUIPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('source-url'), 'source-url'),
    sourceId: v.string(),
    url: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    providerMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.description('A source part of a message.'),
)

export type SourceUrlUIPartSchema = v.InferOutput<typeof SourceUrlUIPartSchema>

export const SourceDocumentUIPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('source-document'), 'source-document'),
    sourceId: v.string(),
    mediaType: v.string(),
    title: v.string(),
    filename: v.optional(v.union([v.string(), v.null()])),
    providerMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.description('A document source part of a message.'),
)

export type SourceDocumentUIPartSchema = v.InferOutput<typeof SourceDocumentUIPartSchema>

export const FileUIPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('file'), 'file'),
    mediaType: v.string(),
    filename: v.optional(v.union([v.string(), v.null()])),
    url: v.string(),
    providerMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.description('A file part of a message.'),
)

export type FileUIPartSchema = v.InferOutput<typeof FileUIPartSchema>

export const DataUIPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^data-/)),
    id: v.optional(v.union([v.string(), v.null()])),
    data: v.any(),
  }),
  v.description('Data part with dynamic type based on data name.'),
)

export type DataUIPartSchema = v.InferOutput<typeof DataUIPartSchema>

export const StepStartUIPartSchema = v.pipe(
  v.strictObject({ type: v.optional(v.literal('step-start'), 'step-start') }),
  v.description('A step boundary part of a message.'),
)

export type StepStartUIPartSchema = v.InferOutput<typeof StepStartUIPartSchema>

export const PhoenixUIMessageSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    role: v.picklist(['system', 'user', 'assistant']),
    metadata: v.optional(v.union([MessageMetadataSchema, v.null()])),
    parts: v.array(
      v.union([
        TextUIPartSchema,
        ReasoningUIPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolInputStreamingPartSchema,
        ToolInputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesToolOutputErrorPartSchema,
        ToolApprovalRequestedPartSchema,
        ToolApprovalRespondedPartSchema,
        ToolOutputDeniedPartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolInputStreamingPartSchema,
        DynamicToolInputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputAvailablePartSchema,
        PhoenixDbTypesDataStreamProtocolRequestTypesDynamicToolOutputErrorPartSchema,
        DynamicToolApprovalRequestedPartSchema,
        DynamicToolApprovalRespondedPartSchema,
        DynamicToolOutputDeniedPartSchema,
        SourceUrlUIPartSchema,
        SourceDocumentUIPartSchema,
        FileUIPartSchema,
        DataUIPartSchema,
        StepStartUIPartSchema,
      ]),
    ),
  }),
  v.description('``UIMessage`` with metadata narrowed to the Phoenix wire shapes.'),
)

export type PhoenixUIMessageSchema = v.InferOutput<typeof PhoenixUIMessageSchema>

export const ToolApprovalSchema = v.pipe(
  v.object({
    toolCallId: v.string(),
    approved: v.pipe(v.boolean(), v.description('Whether the user approved the tool call.')),
  }),
  v.description("A user's response to a tool call awaiting approval."),
)

export type ToolApprovalSchema = v.InferOutput<typeof ToolApprovalSchema>

export const ChatRequestCredentialSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.literal('GITHUB_PERSONAL_ACCESS_TOKEN'),
      v.description("The credential's secret-key name."),
    ),
    value: v.pipe(v.string(), v.metadata({ writeOnly: true })),
  }),
  v.description(
    'One client-held credential riding the request for the duration of a turn.\n\nThe value is ephemeral: it is injected server-side as transport auth for\nthe matching integration and is never persisted, traced, or echoed. It is\ntop-level on the request body — never part of the message — so it cannot\nreach the session transcript.',
  ),
)

export type ChatRequestCredentialSchema = v.InferOutput<typeof ChatRequestCredentialSchema>

export const ChatRequestBodySchema = v.pipe(
  v.object({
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
  v.description('Assistant chat submit request payload.'),
)

export type ChatRequestBodySchema = v.InferOutput<typeof ChatRequestBodySchema>

export const CompactAgentSessionRequestBodySchema = v.pipe(
  v.object({
    model: v.pipe(
      AgentModelSelectionSchema,
      v.description(
        "The model the client believes the session is set to. As on the chat route this is a precondition: the summary is generated with the session's persisted selection, and a mismatch is rejected with HTTP 409 and code ``agent_session_model_stale``.",
      ),
    ),
  }),
  v.description('Request a model-generated checkpoint for a persisted conversation.'),
)

export type CompactAgentSessionRequestBodySchema = v.InferOutput<
  typeof CompactAgentSessionRequestBodySchema
>

export const CompactAgentSessionResponseBodySchema = v.pipe(
  v.object({ data: PhoenixUIMessageSchema }),
  v.description(
    "The checkpoint message this request created. A 200 always means a new\ncheckpoint was persisted; every other outcome is an HTTP 409 whose body's\n``code`` says why (see ``AgentSessionConflictError``).",
  ),
)

export type CompactAgentSessionResponseBodySchema = v.InferOutput<
  typeof CompactAgentSessionResponseBodySchema
>

export const ContinuousAnnotationConfigDataSchema = v.object({
  name: v.string(),
  type: v.literal('CONTINUOUS'),
  description: v.optional(v.union([v.string(), v.null()])),
  optimization_direction: OptimizationDirectionSchema,
  lower_bound: v.optional(v.union([v.number(), v.null()])),
  upper_bound: v.optional(v.union([v.number(), v.null()])),
})

export type ContinuousAnnotationConfigDataSchema = v.InferOutput<
  typeof ContinuousAnnotationConfigDataSchema
>

export const CreateAgentSessionRequestBodySchema = v.pipe(
  v.object({
    model: AgentModelSelectionSchema,
    title: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(100)), ''),
      v.description('Optional initial title.'),
    ),
    is_ephemeral: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the session should expire after a period of inactivity.'),
    ),
  }),
  v.description('Request body for creating a persisted agent session.'),
)

export type CreateAgentSessionRequestBodySchema = v.InferOutput<
  typeof CreateAgentSessionRequestBodySchema
>

export const CreatedAgentSessionSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description("The session's GlobalID — the ``session_id`` the chat route expects."),
  ),
})

export type CreatedAgentSessionSchema = v.InferOutput<typeof CreatedAgentSessionSchema>

export const CreateAgentSessionResponseBodySchema = v.object({ data: CreatedAgentSessionSchema })

export type CreateAgentSessionResponseBodySchema = v.InferOutput<
  typeof CreateAgentSessionResponseBodySchema
>

export const FreeformAnnotationConfigDataSchema = v.object({
  name: v.string(),
  type: v.literal('FREEFORM'),
  description: v.optional(v.union([v.string(), v.null()])),
  optimization_direction: v.optional(v.union([OptimizationDirectionSchema, v.null()])),
  threshold: v.optional(v.union([v.number(), v.null()])),
  lower_bound: v.optional(v.union([v.number(), v.null()])),
  upper_bound: v.optional(v.union([v.number(), v.null()])),
})

export type FreeformAnnotationConfigDataSchema = v.InferOutput<
  typeof FreeformAnnotationConfigDataSchema
>

export const CreateAnnotationConfigDataSchema = v.union([
  v.intersect([
    CategoricalAnnotationConfigDataSchema,
    v.object({ type: v.literal('CATEGORICAL') }),
  ]),
  v.intersect([ContinuousAnnotationConfigDataSchema, v.object({ type: v.literal('CONTINUOUS') })]),
  v.intersect([FreeformAnnotationConfigDataSchema, v.object({ type: v.literal('FREEFORM') })]),
])

export type CreateAnnotationConfigDataSchema = v.InferOutput<
  typeof CreateAnnotationConfigDataSchema
>

export const CreateAnnotationConfigResponseBodySchema = v.object({
  data: v.union([
    v.intersect([CategoricalAnnotationConfigSchema, v.object({ type: v.literal('CATEGORICAL') })]),
    v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
    v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
  ]),
})

export type CreateAnnotationConfigResponseBodySchema = v.InferOutput<
  typeof CreateAnnotationConfigResponseBodySchema
>

export const CreateApiKeyRequestBodySchema = v.object({ data: ApiKeyDataSchema })

export type CreateApiKeyRequestBodySchema = v.InferOutput<typeof CreateApiKeyRequestBodySchema>

export const CreatedApiKeySchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'The API key. This is the only time it is returned; it cannot be recovered from the listing endpoints.',
    ),
  ),
})

export type CreatedApiKeySchema = v.InferOutput<typeof CreatedApiKeySchema>

export const CreateApiKeyResponseBodySchema = v.object({ data: CreatedApiKeySchema })

export type CreateApiKeyResponseBodySchema = v.InferOutput<typeof CreateApiKeyResponseBodySchema>

export const CreateChatCompletionRequestBodySchema = v.pipe(
  v.object({
    model: v.pipe(
      v.string(),
      v.description(
        "Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'.",
      ),
    ),
    messages: v.pipe(v.array(ChatCompletionRequestMessageSchema), v.minLength(1)),
    stream: v.optional(v.boolean(), false),
    temperature: v.optional(v.union([v.number(), v.null()])),
    top_p: v.optional(v.union([v.number(), v.null()])),
    max_tokens: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    max_completion_tokens: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    stop: v.optional(v.union([v.string(), v.array(v.string()), v.null()])),
    frequency_penalty: v.optional(v.union([v.number(), v.null()])),
    presence_penalty: v.optional(v.union([v.number(), v.null()])),
    seed: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    n: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    stream_options: v.optional(v.union([ChatCompletionStreamOptionsSchema, v.null()])),
    tools: v.optional(v.union([v.array(v.any()), v.null()])),
    tool_choice: v.optional(v.union([v.any(), v.null()])),
    response_format: v.optional(v.union([v.any(), v.null()])),
  }),
  v.metadata({
    examples: [
      {
        messages: [
          { content: 'You are a helpful assistant.', role: 'system' },
          { content: 'Say hello.', role: 'user' },
        ],
        model: 'openai:gpt-4o',
      },
    ],
  }),
)

export type CreateChatCompletionRequestBodySchema = v.InferOutput<
  typeof CreateChatCompletionRequestBodySchema
>

export const CreateDatasetLabelRequestBodySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The name of the dataset label'),
  ),
  color: v.pipe(
    v.pipe(v.string(), v.regex(/^#([0-9a-f]{6})$/)),
    v.description("A lowercase hex color code (e.g. '#00cc88') used to display the label"),
  ),
  description: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('An optional description of the dataset label'),
    ),
  ),
})

export type CreateDatasetLabelRequestBodySchema = v.InferOutput<
  typeof CreateDatasetLabelRequestBodySchema
>

export const CreateDatasetLabelResponseBodySchema = v.object({ data: DatasetLabelSchema })

export type CreateDatasetLabelResponseBodySchema = v.InferOutput<
  typeof CreateDatasetLabelResponseBodySchema
>

export const CreateDatasetSplitRequestBodySchema = v.object({
  name: v.pipe(v.string(), v.description('A unique name for the split.')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('An optional description of the split.')),
  ),
  color: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('An optional hex color for the split (e.g. #33c5e8). Omit for a default.'),
    ),
  ),
  metadata: v.optional(v.pipe(v.any(), v.description('Arbitrary JSON metadata for the split.'))),
  example_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional dataset example identifiers (GlobalIDs or user-provided IDs) to seed the split with. Each example must belong to this dataset. Omit to create an empty split.',
      ),
    ),
  ),
})

export type CreateDatasetSplitRequestBodySchema = v.InferOutput<
  typeof CreateDatasetSplitRequestBodySchema
>

export const DatasetSplitSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  color: v.string(),
  metadata: v.any(),
  example_count: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DatasetSplitSchema = v.InferOutput<typeof DatasetSplitSchema>

export const CreateDatasetSplitResponseBodySchema = v.object({ data: DatasetSplitSchema })

export type CreateDatasetSplitResponseBodySchema = v.InferOutput<
  typeof CreateDatasetSplitResponseBodySchema
>

export const CreateExperimentRequestBodySchema = v.pipe(
  v.object({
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
  v.description('Details of the experiment to be created'),
)

export type CreateExperimentRequestBodySchema = v.InferOutput<
  typeof CreateExperimentRequestBodySchema
>

export const ExperimentSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the experiment')),
  dataset_id: v.pipe(
    v.string(),
    v.description('The ID of the dataset associated with the experiment'),
  ),
  dataset_version_id: v.pipe(
    v.string(),
    v.description('The ID of the dataset version associated with the experiment'),
  ),
  name: v.pipe(v.string(), v.description('The name of the experiment')),
  description: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('The description of the experiment'),
  ),
  repetitions: v.pipe(
    v.pipe(v.number(), v.integer(), v.gtValue(0)),
    v.description('Number of times the experiment is repeated'),
  ),
  metadata: v.pipe(v.any(), v.description('Metadata of the experiment')),
  project_name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('The name of the project associated with the experiment'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The creation timestamp of the experiment'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The last update timestamp of the experiment'),
  ),
  example_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of examples in the experiment'),
  ),
  successful_run_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of successful runs in the experiment'),
  ),
  failed_run_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of failed runs in the experiment'),
  ),
  missing_run_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of missing (not yet executed) runs in the experiment'),
  ),
})

export type ExperimentSchema = v.InferOutput<typeof ExperimentSchema>

export const CreateExperimentResponseBodySchema = v.object({ data: ExperimentSchema })

export type CreateExperimentResponseBodySchema = v.InferOutput<
  typeof CreateExperimentResponseBodySchema
>

export const CreateExperimentRunRequestBodySchema = v.object({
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
})

export type CreateExperimentRunRequestBodySchema = v.InferOutput<
  typeof CreateExperimentRunRequestBodySchema
>

export const CreateExperimentRunResponseBodyDataSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the newly created experiment run')),
})

export type CreateExperimentRunResponseBodyDataSchema = v.InferOutput<
  typeof CreateExperimentRunResponseBodyDataSchema
>

export const CreateExperimentRunResponseBodySchema = v.object({
  data: CreateExperimentRunResponseBodyDataSchema,
})

export type CreateExperimentRunResponseBodySchema = v.InferOutput<
  typeof CreateExperimentRunResponseBodySchema
>

export const CreateProjectRequestBodySchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(v.union([v.string(), v.null()])),
})

export type CreateProjectRequestBodySchema = v.InferOutput<typeof CreateProjectRequestBodySchema>

export const ProjectSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(v.union([v.string(), v.null()])),
  id: v.string(),
})

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const CreateProjectResponseBodySchema = v.object({ data: ProjectSchema })

export type CreateProjectResponseBodySchema = v.InferOutput<typeof CreateProjectResponseBodySchema>

export const IdentifierSchema = v.pipe(v.string(), v.regex(/^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$/))

export type IdentifierSchema = v.InferOutput<typeof IdentifierSchema>

export const PromptDataSchema = v.object({
  name: IdentifierSchema,
  description: v.optional(v.union([v.string(), v.null()])),
  source_prompt_id: v.optional(v.union([v.string(), v.null()])),
  metadata: v.optional(v.union([v.any(), v.null()])),
})

export type PromptDataSchema = v.InferOutput<typeof PromptDataSchema>

export const TextContentPartSchema = v.strictObject({ type: v.literal('text'), text: v.string() })

export type TextContentPartSchema = v.InferOutput<typeof TextContentPartSchema>

export const ToolCallFunctionSchema = v.strictObject({
  type: v.literal('function'),
  name: v.string(),
  arguments: v.string(),
})

export type ToolCallFunctionSchema = v.InferOutput<typeof ToolCallFunctionSchema>

export const ToolCallContentPartSchema = v.strictObject({
  type: v.literal('tool_call'),
  tool_call_id: v.string(),
  tool_call: v.union([
    v.intersect([ToolCallFunctionSchema, v.object({ type: v.literal('function') })]),
  ]),
})

export type ToolCallContentPartSchema = v.InferOutput<typeof ToolCallContentPartSchema>

export const ToolResultContentPartSchema = v.strictObject({
  type: v.literal('tool_result'),
  tool_call_id: v.string(),
  tool_result: v.union([
    v.boolean(),
    v.pipe(v.number(), v.integer()),
    v.number(),
    v.string(),
    v.any(),
    v.array(v.any()),
    v.null(),
  ]),
})

export type ToolResultContentPartSchema = v.InferOutput<typeof ToolResultContentPartSchema>

export const PromptMessageSchema = v.strictObject({
  role: v.picklist(['user', 'assistant', 'model', 'ai', 'tool', 'system', 'developer']),
  content: v.union([
    v.string(),
    v.pipe(
      v.array(
        v.union([
          v.intersect([TextContentPartSchema, v.object({ type: v.literal('text') })]),
          v.intersect([ToolCallContentPartSchema, v.object({ type: v.literal('tool_call') })]),
          v.intersect([ToolResultContentPartSchema, v.object({ type: v.literal('tool_result') })]),
        ]),
      ),
      v.minLength(1),
    ),
  ]),
})

export type PromptMessageSchema = v.InferOutput<typeof PromptMessageSchema>

export const PromptChatTemplateSchema = v.strictObject({
  type: v.literal('chat'),
  messages: v.array(PromptMessageSchema),
})

export type PromptChatTemplateSchema = v.InferOutput<typeof PromptChatTemplateSchema>

export const PromptStringTemplateSchema = v.strictObject({
  type: v.literal('string'),
  template: v.string(),
})

export type PromptStringTemplateSchema = v.InferOutput<typeof PromptStringTemplateSchema>

export const PromptTemplateTypeSchema = v.picklist(['STR', 'CHAT'])

export type PromptTemplateTypeSchema = v.InferOutput<typeof PromptTemplateTypeSchema>

export const PromptTemplateFormatSchema = v.picklist(['MUSTACHE', 'F_STRING', 'NONE'])

export type PromptTemplateFormatSchema = v.InferOutput<typeof PromptTemplateFormatSchema>

export const PromptOpenAIInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptOpenAIInvocationParametersContentSchema = v.InferOutput<
  typeof PromptOpenAIInvocationParametersContentSchema
>

export const PromptOpenAIInvocationParametersSchema = v.strictObject({
  type: v.literal('openai'),
  openai: PromptOpenAIInvocationParametersContentSchema,
})

export type PromptOpenAIInvocationParametersSchema = v.InferOutput<
  typeof PromptOpenAIInvocationParametersSchema
>

export const PromptAzureOpenAIInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptAzureOpenAIInvocationParametersContentSchema = v.InferOutput<
  typeof PromptAzureOpenAIInvocationParametersContentSchema
>

export const PromptAzureOpenAIInvocationParametersSchema = v.strictObject({
  type: v.literal('azure_openai'),
  azure_openai: PromptAzureOpenAIInvocationParametersContentSchema,
})

export type PromptAzureOpenAIInvocationParametersSchema = v.InferOutput<
  typeof PromptAzureOpenAIInvocationParametersSchema
>

export const PromptAnthropicOutputConfigSchema = v.partial(
  v.strictObject({ effort: v.picklist(['low', 'medium', 'high', 'xhigh', 'max']) }),
)

export type PromptAnthropicOutputConfigSchema = v.InferOutput<
  typeof PromptAnthropicOutputConfigSchema
>

export const PromptAnthropicThinkingConfigDisabledSchema = v.strictObject({
  type: v.literal('disabled'),
})

export type PromptAnthropicThinkingConfigDisabledSchema = v.InferOutput<
  typeof PromptAnthropicThinkingConfigDisabledSchema
>

export const PromptAnthropicThinkingConfigEnabledSchema = v.strictObject({
  type: v.literal('enabled'),
  budget_tokens: v.pipe(v.number(), v.integer(), v.minValue(1024)),
  display: v.optional(v.picklist(['summarized', 'omitted'])),
})

export type PromptAnthropicThinkingConfigEnabledSchema = v.InferOutput<
  typeof PromptAnthropicThinkingConfigEnabledSchema
>

export const PromptAnthropicThinkingConfigAdaptiveSchema = v.strictObject({
  type: v.literal('adaptive'),
  display: v.optional(v.picklist(['summarized', 'omitted'])),
})

export type PromptAnthropicThinkingConfigAdaptiveSchema = v.InferOutput<
  typeof PromptAnthropicThinkingConfigAdaptiveSchema
>

export const PromptAnthropicInvocationParametersContentSchema = v.strictObject({
  max_tokens: v.pipe(v.number(), v.integer()),
  temperature: v.optional(v.number()),
  top_p: v.optional(v.number()),
  stop_sequences: v.optional(v.array(v.string())),
  output_config: v.optional(PromptAnthropicOutputConfigSchema),
  thinking: v.optional(
    v.union([
      v.intersect([
        PromptAnthropicThinkingConfigDisabledSchema,
        v.object({ type: v.literal('disabled') }),
      ]),
      v.intersect([
        PromptAnthropicThinkingConfigEnabledSchema,
        v.object({ type: v.literal('enabled') }),
      ]),
      v.intersect([
        PromptAnthropicThinkingConfigAdaptiveSchema,
        v.object({ type: v.literal('adaptive') }),
      ]),
    ]),
  ),
  extra_body: v.optional(v.any()),
})

export type PromptAnthropicInvocationParametersContentSchema = v.InferOutput<
  typeof PromptAnthropicInvocationParametersContentSchema
>

export const PromptAnthropicInvocationParametersSchema = v.strictObject({
  type: v.literal('anthropic'),
  anthropic: PromptAnthropicInvocationParametersContentSchema,
})

export type PromptAnthropicInvocationParametersSchema = v.InferOutput<
  typeof PromptAnthropicInvocationParametersSchema
>

export const PromptGoogleThinkingConfigSchema = v.partial(
  v.strictObject({
    thinking_budget: v.pipe(v.number(), v.integer()),
    thinking_level: v.picklist(['minimal', 'low', 'medium', 'high']),
    include_thoughts: v.boolean(),
  }),
)

export type PromptGoogleThinkingConfigSchema = v.InferOutput<
  typeof PromptGoogleThinkingConfigSchema
>

export const PromptGoogleInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_output_tokens: v.pipe(v.number(), v.integer()),
    stop_sequences: v.array(v.string()),
    presence_penalty: v.number(),
    frequency_penalty: v.number(),
    top_p: v.number(),
    top_k: v.pipe(v.number(), v.integer()),
    thinking_config: PromptGoogleThinkingConfigSchema,
  }),
)

export type PromptGoogleInvocationParametersContentSchema = v.InferOutput<
  typeof PromptGoogleInvocationParametersContentSchema
>

export const PromptGoogleInvocationParametersSchema = v.strictObject({
  type: v.literal('google'),
  google: PromptGoogleInvocationParametersContentSchema,
})

export type PromptGoogleInvocationParametersSchema = v.InferOutput<
  typeof PromptGoogleInvocationParametersSchema
>

export const PromptDeepSeekInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptDeepSeekInvocationParametersContentSchema = v.InferOutput<
  typeof PromptDeepSeekInvocationParametersContentSchema
>

export const PromptDeepSeekInvocationParametersSchema = v.strictObject({
  type: v.literal('deepseek'),
  deepseek: PromptDeepSeekInvocationParametersContentSchema,
})

export type PromptDeepSeekInvocationParametersSchema = v.InferOutput<
  typeof PromptDeepSeekInvocationParametersSchema
>

export const PromptXAIInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptXAIInvocationParametersContentSchema = v.InferOutput<
  typeof PromptXAIInvocationParametersContentSchema
>

export const PromptXAIInvocationParametersSchema = v.strictObject({
  type: v.literal('xai'),
  xai: PromptXAIInvocationParametersContentSchema,
})

export type PromptXAIInvocationParametersSchema = v.InferOutput<
  typeof PromptXAIInvocationParametersSchema
>

export const PromptOllamaInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptOllamaInvocationParametersContentSchema = v.InferOutput<
  typeof PromptOllamaInvocationParametersContentSchema
>

export const PromptOllamaInvocationParametersSchema = v.strictObject({
  type: v.literal('ollama'),
  ollama: PromptOllamaInvocationParametersContentSchema,
})

export type PromptOllamaInvocationParametersSchema = v.InferOutput<
  typeof PromptOllamaInvocationParametersSchema
>

export const PromptAwsInvocationParametersContentSchema = v.partial(
  v.strictObject({
    max_tokens: v.pipe(v.number(), v.integer()),
    temperature: v.number(),
    top_p: v.number(),
    stop_sequences: v.array(v.string()),
  }),
)

export type PromptAwsInvocationParametersContentSchema = v.InferOutput<
  typeof PromptAwsInvocationParametersContentSchema
>

export const PromptAwsInvocationParametersSchema = v.strictObject({
  type: v.literal('aws'),
  aws: PromptAwsInvocationParametersContentSchema,
})

export type PromptAwsInvocationParametersSchema = v.InferOutput<
  typeof PromptAwsInvocationParametersSchema
>

export const PromptCerebrasInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptCerebrasInvocationParametersContentSchema = v.InferOutput<
  typeof PromptCerebrasInvocationParametersContentSchema
>

export const PromptCerebrasInvocationParametersSchema = v.strictObject({
  type: v.literal('cerebras'),
  cerebras: PromptCerebrasInvocationParametersContentSchema,
})

export type PromptCerebrasInvocationParametersSchema = v.InferOutput<
  typeof PromptCerebrasInvocationParametersSchema
>

export const PromptFireworksInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptFireworksInvocationParametersContentSchema = v.InferOutput<
  typeof PromptFireworksInvocationParametersContentSchema
>

export const PromptFireworksInvocationParametersSchema = v.strictObject({
  type: v.literal('fireworks'),
  fireworks: PromptFireworksInvocationParametersContentSchema,
})

export type PromptFireworksInvocationParametersSchema = v.InferOutput<
  typeof PromptFireworksInvocationParametersSchema
>

export const PromptGroqInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptGroqInvocationParametersContentSchema = v.InferOutput<
  typeof PromptGroqInvocationParametersContentSchema
>

export const PromptGroqInvocationParametersSchema = v.strictObject({
  type: v.literal('groq'),
  groq: PromptGroqInvocationParametersContentSchema,
})

export type PromptGroqInvocationParametersSchema = v.InferOutput<
  typeof PromptGroqInvocationParametersSchema
>

export const PromptMoonshotInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptMoonshotInvocationParametersContentSchema = v.InferOutput<
  typeof PromptMoonshotInvocationParametersContentSchema
>

export const PromptMoonshotInvocationParametersSchema = v.strictObject({
  type: v.literal('moonshot'),
  moonshot: PromptMoonshotInvocationParametersContentSchema,
})

export type PromptMoonshotInvocationParametersSchema = v.InferOutput<
  typeof PromptMoonshotInvocationParametersSchema
>

export const PromptPerplexityInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptPerplexityInvocationParametersContentSchema = v.InferOutput<
  typeof PromptPerplexityInvocationParametersContentSchema
>

export const PromptPerplexityInvocationParametersSchema = v.strictObject({
  type: v.literal('perplexity'),
  perplexity: PromptPerplexityInvocationParametersContentSchema,
})

export type PromptPerplexityInvocationParametersSchema = v.InferOutput<
  typeof PromptPerplexityInvocationParametersSchema
>

export const PromptTogetherInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptTogetherInvocationParametersContentSchema = v.InferOutput<
  typeof PromptTogetherInvocationParametersContentSchema
>

export const PromptTogetherInvocationParametersSchema = v.strictObject({
  type: v.literal('together'),
  together: PromptTogetherInvocationParametersContentSchema,
})

export type PromptTogetherInvocationParametersSchema = v.InferOutput<
  typeof PromptTogetherInvocationParametersSchema
>

export const PromptZAIInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptZAIInvocationParametersContentSchema = v.InferOutput<
  typeof PromptZAIInvocationParametersContentSchema
>

export const PromptZAIInvocationParametersSchema = v.strictObject({
  type: v.literal('zai'),
  zai: PromptZAIInvocationParametersContentSchema,
})

export type PromptZAIInvocationParametersSchema = v.InferOutput<
  typeof PromptZAIInvocationParametersSchema
>

export const PromptMetaInvocationParametersContentSchema = v.partial(
  v.strictObject({
    temperature: v.number(),
    max_tokens: v.pipe(v.number(), v.integer()),
    max_completion_tokens: v.pipe(v.number(), v.integer()),
    frequency_penalty: v.number(),
    presence_penalty: v.number(),
    top_p: v.number(),
    seed: v.pipe(v.number(), v.integer()),
    stop: v.array(v.string()),
    reasoning_effort: v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh']),
    extra_body: v.any(),
  }),
)

export type PromptMetaInvocationParametersContentSchema = v.InferOutput<
  typeof PromptMetaInvocationParametersContentSchema
>

export const PromptMetaInvocationParametersSchema = v.strictObject({
  type: v.literal('meta'),
  meta: PromptMetaInvocationParametersContentSchema,
})

export type PromptMetaInvocationParametersSchema = v.InferOutput<
  typeof PromptMetaInvocationParametersSchema
>

export const PromptToolFunctionDefinitionSchema = v.strictObject({
  name: v.string(),
  description: v.optional(v.string()),
  parameters: v.optional(v.any()),
  strict: v.optional(v.boolean()),
})

export type PromptToolFunctionDefinitionSchema = v.InferOutput<
  typeof PromptToolFunctionDefinitionSchema
>

export const PromptToolFunctionSchema = v.strictObject({
  type: v.literal('function'),
  function: PromptToolFunctionDefinitionSchema,
})

export type PromptToolFunctionSchema = v.InferOutput<typeof PromptToolFunctionSchema>

export const PromptToolRawSchema = v.strictObject({ type: v.literal('raw'), raw: v.any() })

export type PromptToolRawSchema = v.InferOutput<typeof PromptToolRawSchema>

export const PromptToolChoiceNoneSchema = v.strictObject({ type: v.literal('none') })

export type PromptToolChoiceNoneSchema = v.InferOutput<typeof PromptToolChoiceNoneSchema>

export const PromptToolChoiceZeroOrMoreSchema = v.strictObject({ type: v.literal('zero_or_more') })

export type PromptToolChoiceZeroOrMoreSchema = v.InferOutput<
  typeof PromptToolChoiceZeroOrMoreSchema
>

export const PromptToolChoiceOneOrMoreSchema = v.strictObject({ type: v.literal('one_or_more') })

export type PromptToolChoiceOneOrMoreSchema = v.InferOutput<typeof PromptToolChoiceOneOrMoreSchema>

export const PromptToolChoiceSpecificFunctionToolSchema = v.strictObject({
  type: v.literal('specific_function'),
  function_name: v.string(),
})

export type PromptToolChoiceSpecificFunctionToolSchema = v.InferOutput<
  typeof PromptToolChoiceSpecificFunctionToolSchema
>

export const PromptToolsSchema = v.strictObject({
  type: v.literal('tools'),
  tools: v.pipe(
    v.array(
      v.union([
        v.intersect([PromptToolFunctionSchema, v.object({ type: v.literal('function') })]),
        v.intersect([PromptToolRawSchema, v.object({ type: v.literal('raw') })]),
      ]),
    ),
    v.minLength(1),
  ),
  tool_choice: v.optional(
    v.union([
      v.intersect([PromptToolChoiceNoneSchema, v.object({ type: v.literal('none') })]),
      v.intersect([
        PromptToolChoiceZeroOrMoreSchema,
        v.object({ type: v.literal('zero_or_more') }),
      ]),
      v.intersect([PromptToolChoiceOneOrMoreSchema, v.object({ type: v.literal('one_or_more') })]),
      v.intersect([
        PromptToolChoiceSpecificFunctionToolSchema,
        v.object({ type: v.literal('specific_function') }),
      ]),
    ]),
  ),
  disable_parallel_tool_calls: v.optional(v.boolean()),
})

export type PromptToolsSchema = v.InferOutput<typeof PromptToolsSchema>

export const PromptResponseFormatJSONSchemaDefinitionSchema = v.strictObject({
  name: v.string(),
  description: v.optional(v.string()),
  schema: v.optional(v.any()),
  strict: v.optional(v.boolean()),
})

export type PromptResponseFormatJSONSchemaDefinitionSchema = v.InferOutput<
  typeof PromptResponseFormatJSONSchemaDefinitionSchema
>

export const PromptResponseFormatJSONSchemaSchema = v.strictObject({
  type: v.literal('json_schema'),
  json_schema: PromptResponseFormatJSONSchemaDefinitionSchema,
})

export type PromptResponseFormatJSONSchemaSchema = v.InferOutput<
  typeof PromptResponseFormatJSONSchemaSchema
>

export const PromptVersionDataSchema = v.object({
  description: v.optional(v.union([v.string(), v.null()])),
  metadata: v.optional(
    v.pipe(v.any(), v.description('Arbitrary JSON metadata for the prompt version.')),
  ),
  model_provider: ModelProviderSchema,
  model_name: v.string(),
  template: v.union([
    v.intersect([PromptChatTemplateSchema, v.object({ type: v.literal('chat') })]),
    v.intersect([PromptStringTemplateSchema, v.object({ type: v.literal('string') })]),
  ]),
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: v.union([
    v.intersect([PromptOpenAIInvocationParametersSchema, v.object({ type: v.literal('openai') })]),
    v.intersect([
      PromptAzureOpenAIInvocationParametersSchema,
      v.object({ type: v.literal('azure_openai') }),
    ]),
    v.intersect([
      PromptAnthropicInvocationParametersSchema,
      v.object({ type: v.literal('anthropic') }),
    ]),
    v.intersect([PromptGoogleInvocationParametersSchema, v.object({ type: v.literal('google') })]),
    v.intersect([
      PromptDeepSeekInvocationParametersSchema,
      v.object({ type: v.literal('deepseek') }),
    ]),
    v.intersect([PromptXAIInvocationParametersSchema, v.object({ type: v.literal('xai') })]),
    v.intersect([PromptOllamaInvocationParametersSchema, v.object({ type: v.literal('ollama') })]),
    v.intersect([PromptAwsInvocationParametersSchema, v.object({ type: v.literal('aws') })]),
    v.intersect([
      PromptCerebrasInvocationParametersSchema,
      v.object({ type: v.literal('cerebras') }),
    ]),
    v.intersect([
      PromptFireworksInvocationParametersSchema,
      v.object({ type: v.literal('fireworks') }),
    ]),
    v.intersect([PromptGroqInvocationParametersSchema, v.object({ type: v.literal('groq') })]),
    v.intersect([
      PromptMoonshotInvocationParametersSchema,
      v.object({ type: v.literal('moonshot') }),
    ]),
    v.intersect([
      PromptPerplexityInvocationParametersSchema,
      v.object({ type: v.literal('perplexity') }),
    ]),
    v.intersect([
      PromptTogetherInvocationParametersSchema,
      v.object({ type: v.literal('together') }),
    ]),
    v.intersect([PromptZAIInvocationParametersSchema, v.object({ type: v.literal('zai') })]),
    v.intersect([PromptMetaInvocationParametersSchema, v.object({ type: v.literal('meta') })]),
  ]),
  tools: v.optional(v.union([PromptToolsSchema, v.null()])),
  response_format: v.optional(
    v.union([
      v.union([
        v.intersect([
          PromptResponseFormatJSONSchemaSchema,
          v.object({ type: v.literal('json_schema') }),
        ]),
      ]),
      v.null(),
    ]),
  ),
})

export type PromptVersionDataSchema = v.InferOutput<typeof PromptVersionDataSchema>

export const CreatePromptRequestBodySchema = v.object({
  prompt: PromptDataSchema,
  version: PromptVersionDataSchema,
})

export type CreatePromptRequestBodySchema = v.InferOutput<typeof CreatePromptRequestBodySchema>

export const PromptVersionSchema = v.object({
  description: v.optional(v.union([v.string(), v.null()])),
  metadata: v.optional(
    v.pipe(v.any(), v.description('Arbitrary JSON metadata for the prompt version.')),
  ),
  model_provider: ModelProviderSchema,
  model_name: v.string(),
  template: v.union([
    v.intersect([PromptChatTemplateSchema, v.object({ type: v.literal('chat') })]),
    v.intersect([PromptStringTemplateSchema, v.object({ type: v.literal('string') })]),
  ]),
  template_type: PromptTemplateTypeSchema,
  template_format: PromptTemplateFormatSchema,
  invocation_parameters: v.union([
    v.intersect([PromptOpenAIInvocationParametersSchema, v.object({ type: v.literal('openai') })]),
    v.intersect([
      PromptAzureOpenAIInvocationParametersSchema,
      v.object({ type: v.literal('azure_openai') }),
    ]),
    v.intersect([
      PromptAnthropicInvocationParametersSchema,
      v.object({ type: v.literal('anthropic') }),
    ]),
    v.intersect([PromptGoogleInvocationParametersSchema, v.object({ type: v.literal('google') })]),
    v.intersect([
      PromptDeepSeekInvocationParametersSchema,
      v.object({ type: v.literal('deepseek') }),
    ]),
    v.intersect([PromptXAIInvocationParametersSchema, v.object({ type: v.literal('xai') })]),
    v.intersect([PromptOllamaInvocationParametersSchema, v.object({ type: v.literal('ollama') })]),
    v.intersect([PromptAwsInvocationParametersSchema, v.object({ type: v.literal('aws') })]),
    v.intersect([
      PromptCerebrasInvocationParametersSchema,
      v.object({ type: v.literal('cerebras') }),
    ]),
    v.intersect([
      PromptFireworksInvocationParametersSchema,
      v.object({ type: v.literal('fireworks') }),
    ]),
    v.intersect([PromptGroqInvocationParametersSchema, v.object({ type: v.literal('groq') })]),
    v.intersect([
      PromptMoonshotInvocationParametersSchema,
      v.object({ type: v.literal('moonshot') }),
    ]),
    v.intersect([
      PromptPerplexityInvocationParametersSchema,
      v.object({ type: v.literal('perplexity') }),
    ]),
    v.intersect([
      PromptTogetherInvocationParametersSchema,
      v.object({ type: v.literal('together') }),
    ]),
    v.intersect([PromptZAIInvocationParametersSchema, v.object({ type: v.literal('zai') })]),
    v.intersect([PromptMetaInvocationParametersSchema, v.object({ type: v.literal('meta') })]),
  ]),
  tools: v.optional(v.union([PromptToolsSchema, v.null()])),
  response_format: v.optional(
    v.union([
      v.union([
        v.intersect([
          PromptResponseFormatJSONSchemaSchema,
          v.object({ type: v.literal('json_schema') }),
        ]),
      ]),
      v.null(),
    ]),
  ),
  id: v.string(),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The creation timestamp of the prompt version.'),
  ),
})

export type PromptVersionSchema = v.InferOutput<typeof PromptVersionSchema>

export const CreatePromptResponseBodySchema = v.object({ data: PromptVersionSchema })

export type CreatePromptResponseBodySchema = v.InferOutput<typeof CreatePromptResponseBodySchema>

export const PromptVersionTagDataSchema = v.object({
  name: IdentifierSchema,
  description: v.optional(v.union([v.string(), v.null()])),
})

export type PromptVersionTagDataSchema = v.InferOutput<typeof PromptVersionTagDataSchema>

export const CreatePromptVersionRequestBodySchema = v.object({
  version: PromptVersionDataSchema,
  tags: v.optional(v.union([v.array(PromptVersionTagDataSchema), v.null()])),
})

export type CreatePromptVersionRequestBodySchema = v.InferOutput<
  typeof CreatePromptVersionRequestBodySchema
>

export const CreatePromptVersionResponseBodySchema = v.object({ data: PromptVersionSchema })

export type CreatePromptVersionResponseBodySchema = v.InferOutput<
  typeof CreatePromptVersionResponseBodySchema
>

export const SessionNoteDataSchema = v.object({
  session_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Session ID')),
  note: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The note text to add to the session'),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      "Optional caller-supplied identifier. When non-empty, the note is upserted on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-session-note:<uuid>' identifier so each call appends a new note.",
    ),
  ),
})

export type SessionNoteDataSchema = v.InferOutput<typeof SessionNoteDataSchema>

export const CreateSessionNoteRequestBodySchema = v.object({ data: SessionNoteDataSchema })

export type CreateSessionNoteRequestBodySchema = v.InferOutput<
  typeof CreateSessionNoteRequestBodySchema
>

export const CreateSessionNoteResponseBodySchema = v.object({
  data: InsertedSessionAnnotationSchema,
})

export type CreateSessionNoteResponseBodySchema = v.InferOutput<
  typeof CreateSessionNoteResponseBodySchema
>

export const SpanNoteDataSchema = v.object({
  span_id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('OpenTelemetry Span ID (hex format w/o 0x prefix)'),
  ),
  note: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The note text to add to the span'),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      "Optional caller-supplied identifier. When non-empty, the note is upserted on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-span-note:<uuid>' identifier so each call appends a new note.",
    ),
  ),
})

export type SpanNoteDataSchema = v.InferOutput<typeof SpanNoteDataSchema>

export const CreateSpanNoteRequestBodySchema = v.object({ data: SpanNoteDataSchema })

export type CreateSpanNoteRequestBodySchema = v.InferOutput<typeof CreateSpanNoteRequestBodySchema>

export const CreateSpanNoteResponseBodySchema = v.object({ data: InsertedSpanAnnotationSchema })

export type CreateSpanNoteResponseBodySchema = v.InferOutput<
  typeof CreateSpanNoteResponseBodySchema
>

export const SpanContextSchema = v.pipe(
  v.object({
    trace_id: v.pipe(v.string(), v.description('OpenTelemetry trace ID')),
    span_id: v.pipe(v.string(), v.description('OpenTelemetry span ID')),
  }),
  v.metadata({
    examples: [{ span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' }],
  }),
)

export type SpanContextSchema = v.InferOutput<typeof SpanContextSchema>

export const SpanEventSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the event')),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the event occurred (must be timezone-aware)'),
    ),
    attributes: v.optional(v.pipe(v.any(), v.description('Event attributes'))),
  }),
  v.metadata({
    examples: [
      {
        attributes: { 'exception.message': 'Connection refused' },
        name: 'exception',
        timestamp: '2024-01-01T12:00:00Z',
      },
    ],
  }),
)

export type SpanEventSchema = v.InferOutput<typeof SpanEventSchema>

export const SpanSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.optional(v.string(), ''),
      v.description('Span Global ID, distinct from the OpenTelemetry span ID'),
    ),
    name: v.pipe(v.string(), v.description('Name of the span operation')),
    context: v.pipe(
      SpanContextSchema,
      v.description('Span context containing trace_id and span_id'),
    ),
    span_kind: v.pipe(v.string(), v.description('Type of work that the span encapsulates')),
    parent_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('OpenTelemetry span ID of the parent span'),
      ),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start time of the span (must be timezone-aware)'),
    ),
    end_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('End time of the span (must be timezone-aware)'),
    ),
    status_code: v.pipe(v.string(), v.description('Status code of the span')),
    status_message: v.pipe(v.optional(v.string(), ''), v.description('Status message')),
    attributes: v.optional(v.pipe(v.any(), v.description('Span attributes'))),
    events: v.optional(v.pipe(v.array(SpanEventSchema), v.description('Span events'))),
  }),
  v.metadata({
    examples: [
      {
        attributes: {
          'llm.model_name': 'gpt-4',
          'llm.token_count.completion': 50,
          'llm.token_count.prompt': 100,
        },
        context: { span_id: '1a2b3c4d5e6f7a8b', trace_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4' },
        end_time: '2024-01-01T12:00:01Z',
        events: [],
        name: 'llm_call',
        span_kind: 'LLM',
        start_time: '2024-01-01T12:00:00Z',
        status_code: 'OK',
        status_message: '',
      },
    ],
  }),
)

export type SpanSchema = v.InferOutput<typeof SpanSchema>

export const CreateSpansRequestBodySchema = v.object({ data: v.array(SpanSchema) })

export type CreateSpansRequestBodySchema = v.InferOutput<typeof CreateSpansRequestBodySchema>

export const CreateSpansResponseBodySchema = v.object({
  total_received: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of spans received'),
  ),
  total_queued: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of spans successfully queued for insertion'),
  ),
})

export type CreateSpansResponseBodySchema = v.InferOutput<typeof CreateSpansResponseBodySchema>

export const TraceNoteDataSchema = v.object({
  trace_id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('OpenTelemetry Trace ID (hex format w/o 0x prefix)'),
  ),
  note: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The note text to add to the trace'),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      "Optional caller-supplied identifier. When non-empty, the note is upserted on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note. When omitted or empty, the server stamps a unique 'px-trace-note:<uuid>' identifier so each call appends a new note.",
    ),
  ),
})

export type TraceNoteDataSchema = v.InferOutput<typeof TraceNoteDataSchema>

export const CreateTraceNoteRequestBodySchema = v.object({ data: TraceNoteDataSchema })

export type CreateTraceNoteRequestBodySchema = v.InferOutput<
  typeof CreateTraceNoteRequestBodySchema
>

export const CreateTraceNoteResponseBodySchema = v.object({ data: InsertedTraceAnnotationSchema })

export type CreateTraceNoteResponseBodySchema = v.InferOutput<
  typeof CreateTraceNoteResponseBodySchema
>

export const LocalUserDataSchema = v.object({
  email: v.string(),
  username: v.string(),
  role: v.picklist(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: v.literal('LOCAL'),
  password: v.optional(v.string()),
})

export type LocalUserDataSchema = v.InferOutput<typeof LocalUserDataSchema>

export const OAuth2UserDataSchema = v.object({
  email: v.string(),
  username: v.string(),
  role: v.picklist(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: v.literal('OAUTH2'),
  oauth2_client_id: v.optional(v.string()),
  oauth2_user_id: v.optional(v.string()),
})

export type OAuth2UserDataSchema = v.InferOutput<typeof OAuth2UserDataSchema>

export const LDAPUserDataSchema = v.object({
  email: v.string(),
  username: v.string(),
  role: v.picklist(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: v.literal('LDAP'),
})

export type LDAPUserDataSchema = v.InferOutput<typeof LDAPUserDataSchema>

export const CreateUserRequestBodySchema = v.object({
  user: v.union([
    v.intersect([LocalUserDataSchema, v.object({ auth_method: v.literal('LOCAL') })]),
    v.intersect([OAuth2UserDataSchema, v.object({ auth_method: v.literal('OAUTH2') })]),
    v.intersect([LDAPUserDataSchema, v.object({ auth_method: v.literal('LDAP') })]),
  ]),
  send_welcome_email: v.optional(v.boolean(), true),
})

export type CreateUserRequestBodySchema = v.InferOutput<typeof CreateUserRequestBodySchema>

export const LocalUserSchema = v.object({
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: v.string(),
  username: v.string(),
  role: v.picklist(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: v.literal('LOCAL'),
  password: v.optional(v.string()),
  password_needs_reset: v.boolean(),
})

export type LocalUserSchema = v.InferOutput<typeof LocalUserSchema>

export const OAuth2UserSchema = v.object({
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: v.string(),
  username: v.string(),
  role: v.picklist(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: v.literal('OAUTH2'),
  oauth2_client_id: v.optional(v.string()),
  oauth2_user_id: v.optional(v.string()),
  profile_picture_url: v.optional(v.string()),
})

export type OAuth2UserSchema = v.InferOutput<typeof OAuth2UserSchema>

export const LDAPUserSchema = v.object({
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: v.string(),
  username: v.string(),
  role: v.picklist(['SYSTEM', 'ADMIN', 'MEMBER', 'VIEWER']),
  auth_method: v.literal('LDAP'),
})

export type LDAPUserSchema = v.InferOutput<typeof LDAPUserSchema>

export const CreateUserResponseBodySchema = v.object({
  data: v.union([
    v.intersect([LocalUserSchema, v.object({ auth_method: v.literal('LOCAL') })]),
    v.intersect([OAuth2UserSchema, v.object({ auth_method: v.literal('OAUTH2') })]),
    v.intersect([LDAPUserSchema, v.object({ auth_method: v.literal('LDAP') })]),
  ]),
})

export type CreateUserResponseBodySchema = v.InferOutput<typeof CreateUserResponseBodySchema>

export const CustomModelProviderSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the custom provider.')),
  name: v.pipe(v.string(), v.description('The unique name of the custom provider.')),
  description: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('An optional description of the custom provider.'),
    ),
  ),
  provider: v.pipe(
    v.string(),
    v.description(
      'The free-form provider label recorded on the custom provider. Unlike the `provider` of a built-in family, this is not drawn from a fixed set.',
    ),
  ),
  sdk: v.pipe(
    v.picklist(['openai', 'azure_openai', 'anthropic', 'google_genai', 'aws_bedrock']),
    v.description('The SDK used to communicate with the custom provider.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The time the custom provider was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The time the custom provider was last updated.'),
  ),
})

export type CustomModelProviderSchema = v.InferOutput<typeof CustomModelProviderSchema>

export const DatasetSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  metadata: v.any(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  example_count: v.pipe(v.number(), v.integer()),
})

export type DatasetSchema = v.InferOutput<typeof DatasetSchema>

export const DatasetExampleSourceSchema = v.object({
  span_id: v.string(),
  span_node_id: v.string(),
})

export type DatasetExampleSourceSchema = v.InferOutput<typeof DatasetExampleSourceSchema>

export const DatasetExampleSchema = v.object({
  id: v.string(),
  node_id: v.string(),
  input: v.any(),
  output: v.any(),
  metadata: v.any(),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: v.optional(v.union([DatasetExampleSourceSchema, v.null()])),
})

export type DatasetExampleSchema = v.InferOutput<typeof DatasetExampleSchema>

export const DatasetVersionSchema = v.object({
  version_id: v.string(),
  description: v.union([v.string(), v.null()]),
  metadata: v.any(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DatasetVersionSchema = v.InferOutput<typeof DatasetVersionSchema>

export const DatasetWithExampleCountSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  metadata: v.any(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  example_count: v.pipe(v.number(), v.integer()),
})

export type DatasetWithExampleCountSchema = v.InferOutput<typeof DatasetWithExampleCountSchema>

export const DeleteAnnotationConfigResponseBodySchema = v.object({
  data: v.union([
    v.intersect([CategoricalAnnotationConfigSchema, v.object({ type: v.literal('CATEGORICAL') })]),
    v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
    v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
  ]),
})

export type DeleteAnnotationConfigResponseBodySchema = v.InferOutput<
  typeof DeleteAnnotationConfigResponseBodySchema
>

export const DeleteSessionsRequestBodySchema = v.object({
  session_identifiers: v.pipe(
    v.array(v.string()),
    v.description(
      'List of session identifiers to delete. All identifiers must be the same type: either all GlobalIDs or all user-provided session_id strings.',
    ),
  ),
})

export type DeleteSessionsRequestBodySchema = v.InferOutput<typeof DeleteSessionsRequestBodySchema>

export const ExperimentEvaluationResultSchema = v.partial(
  v.object({
    label: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The label assigned by the evaluation'),
    ),
    score: v.pipe(
      v.union([v.number(), v.null()]),
      v.description('The score assigned by the evaluation'),
    ),
    explanation: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Explanation of the evaluation result'),
    ),
  }),
)

export type ExperimentEvaluationResultSchema = v.InferOutput<
  typeof ExperimentEvaluationResultSchema
>

export const ExperimentRunSchema = v.object({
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
  id: v.pipe(v.string(), v.description('The ID of the experiment run')),
  experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')),
})

export type ExperimentRunSchema = v.InferOutput<typeof ExperimentRunSchema>

export const ExperimentTagSchema = v.object({
  id: v.pipe(v.string(), v.description('The node ID of the tag')),
  name: v.pipe(v.string(), v.description('The name of the tag')),
  description: v.pipe(v.union([v.string(), v.null()]), v.description('The description of the tag')),
})

export type ExperimentTagSchema = v.InferOutput<typeof ExperimentTagSchema>

export const GetAgentSessionResponseBodySchema = v.object({ data: AgentSessionDataSchema })

export type GetAgentSessionResponseBodySchema = v.InferOutput<
  typeof GetAgentSessionResponseBodySchema
>

export const UserApiKeySchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  user: ApiKeyUserSchema,
})

export type UserApiKeySchema = v.InferOutput<typeof UserApiKeySchema>

export const GetAllUserApiKeysResponseBodySchema = v.object({
  data: v.array(UserApiKeySchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetAllUserApiKeysResponseBodySchema = v.InferOutput<
  typeof GetAllUserApiKeysResponseBodySchema
>

export const GetAnnotationConfigResponseBodySchema = v.object({
  data: v.union([
    v.intersect([CategoricalAnnotationConfigSchema, v.object({ type: v.literal('CATEGORICAL') })]),
    v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
    v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
  ]),
})

export type GetAnnotationConfigResponseBodySchema = v.InferOutput<
  typeof GetAnnotationConfigResponseBodySchema
>

export const GetAnnotationConfigsResponseBodySchema = v.object({
  data: v.array(
    v.union([
      v.intersect([
        CategoricalAnnotationConfigSchema,
        v.object({ type: v.literal('CATEGORICAL') }),
      ]),
      v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
      v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
    ]),
  ),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetAnnotationConfigsResponseBodySchema = v.InferOutput<
  typeof GetAnnotationConfigsResponseBodySchema
>

export const GetApiKeysResponseBodySchema = v.object({ data: v.array(ApiKeySchema) })

export type GetApiKeysResponseBodySchema = v.InferOutput<typeof GetApiKeysResponseBodySchema>

export const GetCustomModelProvidersResponseBodySchema = v.object({
  data: v.array(CustomModelProviderSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetCustomModelProvidersResponseBodySchema = v.InferOutput<
  typeof GetCustomModelProvidersResponseBodySchema
>

export const GetDatasetLabelResponseBodySchema = v.object({ data: DatasetLabelSchema })

export type GetDatasetLabelResponseBodySchema = v.InferOutput<
  typeof GetDatasetLabelResponseBodySchema
>

export const GetDatasetLabelsResponseBodySchema = v.object({
  data: v.array(DatasetLabelSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetDatasetLabelsResponseBodySchema = v.InferOutput<
  typeof GetDatasetLabelsResponseBodySchema
>

export const GetDatasetResponseBodySchema = v.object({ data: DatasetWithExampleCountSchema })

export type GetDatasetResponseBodySchema = v.InferOutput<typeof GetDatasetResponseBodySchema>

export const GetExperimentResponseBodySchema = v.object({ data: ExperimentSchema })

export type GetExperimentResponseBodySchema = v.InferOutput<typeof GetExperimentResponseBodySchema>

export const IncompleteExperimentEvaluationSchema = v.pipe(
  v.object({
    experiment_run: v.pipe(ExperimentRunSchema, v.description('The experiment run')),
    dataset_example: v.pipe(DatasetExampleSchema, v.description('The dataset example')),
    evaluation_names: v.pipe(
      v.array(v.string()),
      v.description('List of evaluation names that are incomplete (either missing or failed)'),
    ),
  }),
  v.description('Information about an experiment run with incomplete evaluations'),
)

export type IncompleteExperimentEvaluationSchema = v.InferOutput<
  typeof IncompleteExperimentEvaluationSchema
>

export const GetIncompleteEvaluationsResponseBodySchema = v.object({
  data: v.array(IncompleteExperimentEvaluationSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetIncompleteEvaluationsResponseBodySchema = v.InferOutput<
  typeof GetIncompleteEvaluationsResponseBodySchema
>

export const IncompleteExperimentRunSchema = v.pipe(
  v.object({
    dataset_example: v.pipe(DatasetExampleSchema, v.description('The dataset example')),
    repetition_numbers: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of repetition numbers that need to be run'),
    ),
  }),
  v.description('Information about incomplete runs for a dataset example'),
)

export type IncompleteExperimentRunSchema = v.InferOutput<typeof IncompleteExperimentRunSchema>

export const GetIncompleteExperimentRunsResponseBodySchema = v.object({
  data: v.array(IncompleteExperimentRunSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetIncompleteExperimentRunsResponseBodySchema = v.InferOutput<
  typeof GetIncompleteExperimentRunsResponseBodySchema
>

export const GetModelProvidersResponseBodySchema = v.object({
  data: v.array(BuiltInModelProviderSchema),
})

export type GetModelProvidersResponseBodySchema = v.InferOutput<
  typeof GetModelProvidersResponseBodySchema
>

export const GetProjectAnnotationConfigsResponseBodySchema = v.object({
  data: v.array(
    v.union([
      v.intersect([
        CategoricalAnnotationConfigSchema,
        v.object({ type: v.literal('CATEGORICAL') }),
      ]),
      v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
      v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
    ]),
  ),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetProjectAnnotationConfigsResponseBodySchema = v.InferOutput<
  typeof GetProjectAnnotationConfigsResponseBodySchema
>

export const GetProjectResponseBodySchema = v.object({ data: ProjectSchema })

export type GetProjectResponseBodySchema = v.InferOutput<typeof GetProjectResponseBodySchema>

export const GetProjectsResponseBodySchema = v.object({
  data: v.array(ProjectSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetProjectsResponseBodySchema = v.InferOutput<typeof GetProjectsResponseBodySchema>

export const GetPromptResponseBodySchema = v.object({ data: PromptVersionSchema })

export type GetPromptResponseBodySchema = v.InferOutput<typeof GetPromptResponseBodySchema>

export const PromptVersionTagSchema = v.object({
  name: IdentifierSchema,
  description: v.optional(v.union([v.string(), v.null()])),
  id: v.string(),
})

export type PromptVersionTagSchema = v.InferOutput<typeof PromptVersionTagSchema>

export const GetPromptVersionTagsResponseBodySchema = v.object({
  data: v.array(PromptVersionTagSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetPromptVersionTagsResponseBodySchema = v.InferOutput<
  typeof GetPromptVersionTagsResponseBodySchema
>

export const GetPromptVersionsResponseBodySchema = v.object({
  data: v.array(PromptVersionSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetPromptVersionsResponseBodySchema = v.InferOutput<
  typeof GetPromptVersionsResponseBodySchema
>

export const PromptSchema = v.object({
  name: IdentifierSchema,
  description: v.optional(v.union([v.string(), v.null()])),
  source_prompt_id: v.optional(v.union([v.string(), v.null()])),
  metadata: v.optional(v.union([v.any(), v.null()])),
  id: v.string(),
})

export type PromptSchema = v.InferOutput<typeof PromptSchema>

export const GetPromptsResponseBodySchema = v.object({
  data: v.array(PromptSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetPromptsResponseBodySchema = v.InferOutput<typeof GetPromptsResponseBodySchema>

export const SessionTraceDataSchema = v.object({
  id: v.string(),
  trace_id: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SessionTraceDataSchema = v.InferOutput<typeof SessionTraceDataSchema>

export const SessionDataSchema = v.object({
  id: v.string(),
  session_id: v.string(),
  project_id: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  traces: v.array(SessionTraceDataSchema),
  token_count_prompt: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Cumulative prompt token count across all spans in the session.'),
  ),
  token_count_completion: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Cumulative completion token count across all spans in the session.'),
  ),
  token_count_total: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description(
      'Cumulative total token count across all spans in the session (prompt + completion).',
    ),
  ),
})

export type SessionDataSchema = v.InferOutput<typeof SessionDataSchema>

export const GetSessionResponseBodySchema = v.object({ data: SessionDataSchema })

export type GetSessionResponseBodySchema = v.InferOutput<typeof GetSessionResponseBodySchema>

export const GetSessionsResponseBodySchema = v.object({
  data: v.array(SessionDataSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetSessionsResponseBodySchema = v.InferOutput<typeof GetSessionsResponseBodySchema>

export const GetSpanResponseBodySchema = v.object({ data: SpanSchema })

export type GetSpanResponseBodySchema = v.InferOutput<typeof GetSpanResponseBodySchema>

export const TraceSpanDataSchema = v.object({
  id: v.string(),
  span_id: v.string(),
  parent_id: v.union([v.string(), v.null()]),
  name: v.string(),
  span_kind: v.string(),
  status_code: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type TraceSpanDataSchema = v.InferOutput<typeof TraceSpanDataSchema>

export const TraceDataSchema = v.object({
  id: v.string(),
  trace_id: v.string(),
  project_id: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  token_count_prompt: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Cumulative prompt token count across all spans in the trace.'),
  ),
  token_count_completion: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Cumulative completion token count across all spans in the trace.'),
  ),
  token_count_total: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description(
      'Cumulative total token count across all spans in the trace (prompt + completion).',
    ),
  ),
  spans: v.optional(v.union([v.array(TraceSpanDataSchema), v.null()])),
})

export type TraceDataSchema = v.InferOutput<typeof TraceDataSchema>

export const GetTracesResponseBodySchema = v.object({
  data: v.array(TraceDataSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetTracesResponseBodySchema = v.InferOutput<typeof GetTracesResponseBodySchema>

export const GetUsersResponseBodySchema = v.object({
  data: v.array(
    v.union([
      v.intersect([LocalUserSchema, v.object({ auth_method: v.literal('LOCAL') })]),
      v.intersect([OAuth2UserSchema, v.object({ auth_method: v.literal('OAUTH2') })]),
      v.intersect([LDAPUserSchema, v.object({ auth_method: v.literal('LDAP') })]),
    ]),
  ),
  next_cursor: v.union([v.string(), v.null()]),
})

export type GetUsersResponseBodySchema = v.InferOutput<typeof GetUsersResponseBodySchema>

export const GetViewerResponseBodySchema = v.object({
  data: v.union([
    v.intersect([LocalUserSchema, v.object({ auth_method: v.literal('LOCAL') })]),
    v.intersect([OAuth2UserSchema, v.object({ auth_method: v.literal('OAUTH2') })]),
    v.intersect([LDAPUserSchema, v.object({ auth_method: v.literal('LDAP') })]),
    v.intersect([AnonymousUserSchema, v.object({ auth_method: v.literal('ANONYMOUS') })]),
  ]),
})

export type GetViewerResponseBodySchema = v.InferOutput<typeof GetViewerResponseBodySchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
  input: v.optional(v.any()),
  ctx: v.optional(v.object({})),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const LegacyAssistantMessageMetadataSchema = v.pipe(
  v.looseObject({
    type: v.optional(v.literal('assistant'), 'assistant'),
    sessionId: v.string(),
    turnTraceContext: v.optional(v.union([TurnTraceContextSchema, v.null()])),
    usage: v.optional(v.union([AssistantMessageMetadataUsageSchema, v.null()])),
    interrupted: v.optional(v.boolean(), false),
  }),
  v.description('Legacy transcripts predate the ``type`` discriminator, so default it here.'),
)

export type LegacyAssistantMessageMetadataSchema = v.InferOutput<
  typeof LegacyAssistantMessageMetadataSchema
>

export const PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('input-streaming'), 'input-streaming'),
    input: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in input-streaming state.'),
)

export type PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema = v.InferOutput<
  typeof PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-available'), 'output-available'),
    input: v.optional(v.union([v.any(), v.null()])),
    output: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    preliminary: v.optional(v.union([v.boolean(), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in output-available state.'),
)

export type PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema = v.InferOutput<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.string(), v.regex(/^tool-/)),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-error'), 'output-error'),
    input: v.optional(v.union([v.any(), v.null()])),
    rawInput: v.optional(v.union([v.any(), v.null()])),
    errorText: v.string(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Tool part in output-error state.'),
)

export type PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema = v.InferOutput<
  typeof PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('input-streaming'), 'input-streaming'),
    input: v.optional(v.union([v.any(), v.null()])),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in input-streaming state.'),
)

export type PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema = v.InferOutput<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-available'), 'output-available'),
    input: v.any(),
    output: v.any(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    preliminary: v.optional(v.union([v.boolean(), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in output-available state.'),
)

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema = v.InferOutput<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema
>

export const PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('dynamic-tool'), 'dynamic-tool'),
    toolName: v.string(),
    toolCallId: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    state: v.optional(v.literal('output-error'), 'output-error'),
    input: v.any(),
    errorText: v.string(),
    providerExecuted: v.optional(v.union([v.boolean(), v.null()])),
    callProviderMetadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    approval: v.optional(
      v.union([ToolApprovalRequestedSchema, ToolApprovalRespondedSchema, v.null()]),
    ),
  }),
  v.description('Dynamic tool part in output-error state.'),
)

export type PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema = v.InferOutput<
  typeof PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema
>

export const LegacyAssistantMetadataUIMessageSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    role: v.picklist(['system', 'user', 'assistant']),
    metadata: v.optional(v.union([LegacyAssistantMessageMetadataSchema, v.null()])),
    parts: v.array(
      v.union([
        TextUIPartSchema,
        ReasoningUIPartSchema,
        PydanticAiUiVercelAiRequestTypesToolInputStreamingPartSchema,
        ToolInputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesToolOutputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesToolOutputErrorPartSchema,
        ToolApprovalRequestedPartSchema,
        ToolApprovalRespondedPartSchema,
        ToolOutputDeniedPartSchema,
        PydanticAiUiVercelAiRequestTypesDynamicToolInputStreamingPartSchema,
        DynamicToolInputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesDynamicToolOutputAvailablePartSchema,
        PydanticAiUiVercelAiRequestTypesDynamicToolOutputErrorPartSchema,
        DynamicToolApprovalRequestedPartSchema,
        DynamicToolApprovalRespondedPartSchema,
        DynamicToolOutputDeniedPartSchema,
        SourceUrlUIPartSchema,
        SourceDocumentUIPartSchema,
        FileUIPartSchema,
        DataUIPartSchema,
        StepStartUIPartSchema,
      ]),
    ),
  }),
  v.description('``UIMessage`` with ``metadata`` narrowed to ``PhoenixAssistantMessageMetadata``.'),
)

export type LegacyAssistantMetadataUIMessageSchema = v.InferOutput<
  typeof LegacyAssistantMetadataUIMessageSchema
>

export const LegacyChatRegenerateMessageSchema = v.pipe(
  v.looseObject({
    trigger: v.literal('regenerate-message'),
    id: v.string(),
    messages: v.array(LegacyAssistantMetadataUIMessageSchema),
    messageId: v.optional(v.union([v.string(), v.null()])),
    ingestTraces: v.optional(v.boolean(), false),
    exportRemoteTraces: v.optional(v.boolean(), false),
    attachUserId: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
      ),
    ),
    contexts: v.optional(v.array(ChatContextSchema)),
    editPermission: v.optional(v.picklist(['manual', 'bypass']), 'manual'),
    requestedSkills: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
        ),
      ),
    ),
    model: AgentModelSelectionSchema,
  }),
  v.description('Regenerate message extended with Phoenix-specific fields.'),
)

export type LegacyChatRegenerateMessageSchema = v.InferOutput<
  typeof LegacyChatRegenerateMessageSchema
>

export const LegacyChatSubmitMessageSchema = v.pipe(
  v.looseObject({
    trigger: v.optional(v.literal('submit-message'), 'submit-message'),
    id: v.string(),
    messages: v.array(LegacyAssistantMetadataUIMessageSchema),
    ingestTraces: v.optional(v.boolean(), false),
    exportRemoteTraces: v.optional(v.boolean(), false),
    attachUserId: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When true and the request is authenticated as a PhoenixUser, attaches the user's email as the OpenInference ``user.id`` span attribute on all traced work for this request.",
      ),
    ),
    contexts: v.optional(v.array(ChatContextSchema)),
    editPermission: v.optional(v.picklist(['manual', 'bypass']), 'manual'),
    requestedSkills: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Skills the user explicitly requested via the prompt's slash-command affordance. Ignored by this legacy route.",
        ),
      ),
    ),
    model: AgentModelSelectionSchema,
  }),
  v.description('Submit message extended with Phoenix-specific fields.'),
)

export type LegacyChatSubmitMessageSchema = v.InferOutput<typeof LegacyChatSubmitMessageSchema>

export const LegacyChatRequestSchema = v.pipe(
  v.union([
    v.intersect([
      LegacyChatSubmitMessageSchema,
      v.object({ trigger: v.literal('submit-message') }),
    ]),
    v.intersect([
      LegacyChatRegenerateMessageSchema,
      v.object({ trigger: v.literal('regenerate-message') }),
    ]),
  ]),
  v.description('Discriminated union of legacy chat request payloads.'),
)

export type LegacyChatRequestSchema = v.InferOutput<typeof LegacyChatRequestSchema>

export const ListAgentSessionMessagesResponseBodySchema = v.object({
  data: v.array(PhoenixUIMessageSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListAgentSessionMessagesResponseBodySchema = v.InferOutput<
  typeof ListAgentSessionMessagesResponseBodySchema
>

export const ListAgentSessionsResponseBodySchema = v.object({
  data: v.array(AgentSessionSummarySchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListAgentSessionsResponseBodySchema = v.InferOutput<
  typeof ListAgentSessionsResponseBodySchema
>

export const ListDatasetExamplesDataSchema = v.object({
  dataset_id: v.string(),
  version_id: v.string(),
  filtered_splits: v.optional(v.array(v.string())),
  examples: v.array(DatasetExampleSchema),
})

export type ListDatasetExamplesDataSchema = v.InferOutput<typeof ListDatasetExamplesDataSchema>

export const ListDatasetExamplesResponseBodySchema = v.object({
  data: ListDatasetExamplesDataSchema,
})

export type ListDatasetExamplesResponseBodySchema = v.InferOutput<
  typeof ListDatasetExamplesResponseBodySchema
>

export const ListDatasetLabelsForDatasetResponseBodySchema = v.object({
  data: v.array(DatasetLabelSchema),
})

export type ListDatasetLabelsForDatasetResponseBodySchema = v.InferOutput<
  typeof ListDatasetLabelsForDatasetResponseBodySchema
>

export const ListDatasetSplitsResponseBodySchema = v.object({
  data: v.array(DatasetSplitSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListDatasetSplitsResponseBodySchema = v.InferOutput<
  typeof ListDatasetSplitsResponseBodySchema
>

export const ListDatasetVersionsResponseBodySchema = v.object({
  data: v.array(DatasetVersionSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListDatasetVersionsResponseBodySchema = v.InferOutput<
  typeof ListDatasetVersionsResponseBodySchema
>

export const ListDatasetsResponseBodySchema = v.object({
  data: v.array(DatasetSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListDatasetsResponseBodySchema = v.InferOutput<typeof ListDatasetsResponseBodySchema>

export const ListExperimentRunsResponseBodySchema = v.object({
  data: v.array(ExperimentRunSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListExperimentRunsResponseBodySchema = v.InferOutput<
  typeof ListExperimentRunsResponseBodySchema
>

export const ListExperimentTagsResponseBodySchema = v.object({ data: v.array(ExperimentTagSchema) })

export type ListExperimentTagsResponseBodySchema = v.InferOutput<
  typeof ListExperimentTagsResponseBodySchema
>

export const ListExperimentsResponseBodySchema = v.object({
  data: v.array(ExperimentSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type ListExperimentsResponseBodySchema = v.InferOutput<
  typeof ListExperimentsResponseBodySchema
>

export const OtlpDoubleValueSchema = v.picklist(['Infinity', '-Infinity', 'NaN'])

export type OtlpDoubleValueSchema = v.InferOutput<typeof OtlpDoubleValueSchema>

type OtlpAnyValueType = {
  array_value?: (v.InferOutput<typeof OtlpArrayValueSchema> | null) | undefined
  bool_value?: (boolean | null) | undefined
  bytes_value?: (string | null) | undefined
  double_value?: (number | v.InferOutput<typeof OtlpDoubleValueSchema> | string | null) | undefined
  int_value?: (number | string | null) | undefined
  kvlist_value?: null | undefined
  string_value?: (string | null) | undefined
}

export const OtlpAnyValueSchema: v.GenericSchema<OtlpAnyValueType> = v.partial(
  v.strictObject({
    array_value: v.union([v.lazy(() => OtlpArrayValueSchema), v.null()]),
    bool_value: v.union([v.boolean(), v.null()]),
    bytes_value: v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/]*={0,2}$/)), v.null()]),
    double_value: v.union([v.number(), OtlpDoubleValueSchema, v.string(), v.null()]),
    int_value: v.union([
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9223372036854776000),
        v.ltValue(9223372036854776000),
      ),
      v.pipe(v.string(), v.regex(/^-?[0-9]+$/)),
      v.null(),
    ]),
    kvlist_value: v.null(),
    string_value: v.union([v.string(), v.null()]),
  }),
)

export type OtlpAnyValueSchema = v.InferOutput<typeof OtlpAnyValueSchema>

type OtlpArrayValueType = {
  values?: (v.InferOutput<typeof OtlpAnyValueSchema>[] | null) | undefined
}

export const OtlpArrayValueSchema: v.GenericSchema<OtlpArrayValueType> = v.partial(
  v.strictObject({
    values: v.pipe(
      v.union([v.array(v.lazy(() => OtlpAnyValueSchema)), v.null()]),
      v.description('Array of values. The array may be empty (contain 0 elements).'),
    ),
  }),
)

export type OtlpArrayValueSchema = v.InferOutput<typeof OtlpArrayValueSchema>

export const OtlpKeyValueSchema = v.partial(
  v.strictObject({
    key: v.union([v.string(), v.null()]),
    value: v.union([OtlpAnyValueSchema, v.null()]),
  }),
)

export type OtlpKeyValueSchema = v.InferOutput<typeof OtlpKeyValueSchema>

export const OtlpEventSchema = v.partial(
  v.strictObject({
    attributes: v.pipe(
      v.union([v.array(OtlpKeyValueSchema), v.null()]),
      v.description(
        'attributes is a collection of attribute key/value pairs on the event. Attribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      ),
    ),
    dropped_attributes_count: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)), v.null()]),
      v.description(
        'dropped_attributes_count is the number of dropped attributes. If the value is 0, then no attributes were dropped.',
      ),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'name of the event. This field is semantically required to be set to non-empty string.',
      ),
    ),
    time_unix_nano: v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(0), v.ltValue(18446744073709552000)),
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.null(),
      ]),
      v.description(
        'time_unix_nano is the time the event occurred. Value is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.',
      ),
    ),
  }),
)

export type OtlpEventSchema = v.InferOutput<typeof OtlpEventSchema>

export const OtlpKindSchema = v.picklist([
  'SPAN_KIND_UNSPECIFIED',
  'SPAN_KIND_INTERNAL',
  'SPAN_KIND_SERVER',
  'SPAN_KIND_CLIENT',
  'SPAN_KIND_PRODUCER',
  'SPAN_KIND_CONSUMER',
])

export type OtlpKindSchema = v.InferOutput<typeof OtlpKindSchema>

export const OtlpStatusSchema = v.partial(
  v.strictObject({
    code: v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.null(),
      ]),
      v.description('The status code.'),
    ),
    message: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('A developer-facing human readable error message.'),
    ),
  }),
)

export type OtlpStatusSchema = v.InferOutput<typeof OtlpStatusSchema>

export const OtlpSpanSchema = v.strictObject({
  attributes: v.optional(
    v.pipe(
      v.union([v.array(OtlpKeyValueSchema), v.null()]),
      v.description(
        'attributes is a collection of key/value pairs. Note, global attributes like server name can be set using the resource API. Examples of attributes:\n\n    "/http/user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/71.0.3578.98 Safari/537.36"\n    "/http/server_latency": 300\n    "example.com/myattribute": true\n    "example.com/score": 10.239\n\nThe OpenTelemetry API specification further restricts the allowed value types:\nhttps://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/common/README.md#attribute\nAttribute keys MUST be unique (it is not allowed to have more than one attribute with the same key).',
      ),
    ),
  ),
  dropped_attributes_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)), v.null()]),
      v.description(
        'dropped_attributes_count is the number of attributes that were discarded. Attributes can be discarded because their keys are too long or because there are too many attributes. If this value is 0, then no attributes were dropped.',
      ),
    ),
  ),
  dropped_events_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)), v.null()]),
      v.description(
        'dropped_events_count is the number of dropped events. If the value is 0, then no events were dropped.',
      ),
    ),
  ),
  dropped_links_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)), v.null()]),
      v.description(
        'dropped_links_count is the number of dropped links after the maximum size was enforced. If this value is 0, then no links were dropped.',
      ),
    ),
  ),
  end_time_unix_nano: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(0), v.ltValue(18446744073709552000)),
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.null(),
      ]),
      v.description(
        'end_time_unix_nano is the end time of the span. On the client side, this is the time kept by the local machine where the span execution ends. On the server side, this is the time when the server application handler stops running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.',
      ),
    ),
  ),
  events: v.optional(
    v.pipe(
      v.union([v.array(OtlpEventSchema), v.null()]),
      v.description('events is a collection of Event items. A span with no events is valid.'),
    ),
  ),
  flags: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)), v.null()]),
      v.description(
        "Flags, a bit field.\n\nBits 0-7 (8 least significant bits) are the trace flags as defined in W3C Trace Context specification. To read the 8-bit W3C trace flag, use `flags & SPAN_FLAGS_TRACE_FLAGS_MASK`.\n\nSee https://www.w3.org/TR/trace-context-2/#trace-flags for the flag definitions.\n\nBits 8 and 9 represent the 3 states of whether a span's parent is remote. The states are (unknown, is not remote, is remote).\nTo read whether the value is known, use `(flags & SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK) != 0`.\nTo read whether the span is remote, use `(flags & SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK) != 0`.\n\nWhen creating span messages, if the message is logically forwarded from another source with an equivalent flags fields (i.e., usually another OTLP span message), the field SHOULD be copied as-is. If creating from a source that does not have an equivalent flags field (such as a runtime representation of an OpenTelemetry span), the high 22 bits MUST be set to zero.\nReaders MUST NOT assume that bits 10-31 (22 most significant bits) will be zero.\n\n[Optional].",
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(
      v.union([
        OtlpKindSchema,
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.null(),
      ]),
      'SPAN_KIND_INTERNAL',
    ),
    v.description(
      'Distinguishes between spans generated in a particular context. For example, two spans with the same name may be distinguished using `CLIENT` (caller) and `SERVER` (callee) to identify queueing latency associated with the span.',
    ),
  ),
  links: v.optional(v.null()),
  name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "A description of the span's operation.\n\nFor example, the name can be a qualified method name or a file name and a line number where the operation is called. A best practice is to use the same display name at the same call point in an application. This makes it easier to correlate spans in different traces.\n\nThis field is semantically required to be set to non-empty string. Empty value is equivalent to an unknown span name.\n\nThis field is required.",
      ),
    ),
  ),
  parent_span_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/]*={0,2}$/)), v.null()]),
      v.description(
        "The `span_id` of this span's parent span. If this is a root span, then this field must be empty. The ID is an 8-byte array.",
      ),
    ),
  ),
  span_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/]*={0,2}$/)), v.null()]),
      v.description(
        'A unique identifier for a span within a trace, assigned when the span is created. The ID is an 8-byte array. An ID with all zeroes OR of length other than 8 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      ),
    ),
  ),
  start_time_unix_nano: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(0), v.ltValue(18446744073709552000)),
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.null(),
      ]),
      v.description(
        "start_time_unix_nano is the start time of the span. On the client side, this is the time kept by the local machine where the span execution starts. On the server side, this is the time when the server's application handler starts running.\nValue is UNIX Epoch time in nanoseconds since 00:00:00 UTC on 1 January 1970.\n\nThis field is semantically required and it is expected that end_time >= start_time.",
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.union([OtlpStatusSchema, v.null()]),
      v.description(
        "An optional final status for this span. Semantically when Status isn't set, it means span's status code is unset, i.e. assume STATUS_CODE_UNSET (code = 0).",
      ),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/]*={0,2}$/)), v.null()]),
      v.description(
        'A unique identifier for a trace. All spans from the same trace share the same `trace_id`. The ID is a 16-byte array. An ID with all zeroes OR of length other than 16 bytes is considered invalid (empty string in OTLP/JSON is zero-length and thus is also invalid).\n\nThis field is required.',
      ),
    ),
  ),
  trace_state: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'trace_state conveys information about request position in multiple distributed tracing graphs. It is a trace_state in w3c-trace-context format: https://www.w3.org/TR/trace-context/#tracestate-header\nSee also https://github.com/w3c/distributed-tracing for more details about this field.',
      ),
    ),
  ),
})

export type OtlpSpanSchema = v.InferOutput<typeof OtlpSpanSchema>

export const OtlpSpansResponseBodySchema = v.pipe(
  v.object({ data: v.array(OtlpSpanSchema), next_cursor: v.union([v.string(), v.null()]) }),
  v.description('Paginated response where each span follows OTLP JSON structure.'),
)

export type OtlpSpansResponseBodySchema = v.InferOutput<typeof OtlpSpansResponseBodySchema>

export const PatchAgentSessionRequestBodySchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('New title for the session'),
      ),
      model: v.pipe(
        AgentModelSelectionSchema,
        v.description('New model selection for the session'),
      ),
    }),
  ),
  v.description('Fields to update on a persisted session. Omit a field to leave it unchanged.'),
)

export type PatchAgentSessionRequestBodySchema = v.InferOutput<
  typeof PatchAgentSessionRequestBodySchema
>

export const PatchAgentSessionResponseBodySchema = v.object({ data: AgentSessionDataSchema })

export type PatchAgentSessionResponseBodySchema = v.InferOutput<
  typeof PatchAgentSessionResponseBodySchema
>

export const PatchPromptRequestBodySchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('New description for the prompt (null clears the description)'),
      ),
      metadata: v.pipe(
        v.any(),
        v.description(
          'New metadata object for the prompt (replaces the existing metadata as a whole)',
        ),
      ),
    }),
  ),
  v.description('Fields to update on a prompt. Omit a field to leave it unchanged.'),
)

export type PatchPromptRequestBodySchema = v.InferOutput<typeof PatchPromptRequestBodySchema>

export const PatchPromptResponseBodySchema = v.object({ data: PromptSchema })

export type PatchPromptResponseBodySchema = v.InferOutput<typeof PatchPromptResponseBodySchema>

export const ProjectRetentionPolicyDataSchema = v.object({
  project_id: v.string(),
  policy_id: v.pipe(
    v.union([v.string(), v.null()]),
    v.description(
      'The retention policy the project now uses, or null when the project falls back to the default policy.',
    ),
  ),
})

export type ProjectRetentionPolicyDataSchema = v.InferOutput<
  typeof ProjectRetentionPolicyDataSchema
>

export const UpsertOrDeleteSecretsResultSchema = v.pipe(
  v.object({ upserted_keys: v.array(v.string()), deleted_keys: v.array(v.string()) }),
  v.description('Result payload listing which keys were upserted and which were deleted.'),
)

export type UpsertOrDeleteSecretsResultSchema = v.InferOutput<
  typeof UpsertOrDeleteSecretsResultSchema
>

export const ResponseBodyUpsertOrDeleteSecretsResultSchema = v.object({
  data: UpsertOrDeleteSecretsResultSchema,
})

export type ResponseBodyUpsertOrDeleteSecretsResultSchema = v.InferOutput<
  typeof ResponseBodyUpsertOrDeleteSecretsResultSchema
>

export const SecretKeyValueSchema = v.pipe(
  v.object({
    key: v.string(),
    value: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Provide a string to create or update the secret, or explicit null to delete it. This field is required; omitting it returns 422.',
      ),
    ),
  }),
  v.description('A single secret entry specifying a key and a required nullable value.'),
)

export type SecretKeyValueSchema = v.InferOutput<typeof SecretKeyValueSchema>

export const SessionAnnotationSchema = v.object({
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: v.picklist(['API', 'APP']),
  user_id: v.union([v.string(), v.null()]),
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  session_id: v.pipe(v.string(), v.description('Session ID')),
})

export type SessionAnnotationSchema = v.InferOutput<typeof SessionAnnotationSchema>

export const SessionAnnotationsResponseBodySchema = v.object({
  data: v.array(SessionAnnotationSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type SessionAnnotationsResponseBodySchema = v.InferOutput<
  typeof SessionAnnotationsResponseBodySchema
>

export const SetDatasetLabelsForDatasetResponseBodySchema = v.object({
  data: v.array(DatasetLabelSchema),
})

export type SetDatasetLabelsForDatasetResponseBodySchema = v.InferOutput<
  typeof SetDatasetLabelsForDatasetResponseBodySchema
>

export const SetDatasetLabelsRequestBodySchema = v.partial(
  v.object({
    dataset_label_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'The complete set of dataset label GlobalIDs to apply to the dataset. Labels not in this list are removed from the dataset; an empty list removes all labels.',
      ),
    ),
  }),
)

export type SetDatasetLabelsRequestBodySchema = v.InferOutput<
  typeof SetDatasetLabelsRequestBodySchema
>

export const SetExperimentTagRequestBodySchema = v.object({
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
})

export type SetExperimentTagRequestBodySchema = v.InferOutput<
  typeof SetExperimentTagRequestBodySchema
>

export const SetExperimentTagResponseBodySchema = v.object({ data: ExperimentTagSchema })

export type SetExperimentTagResponseBodySchema = v.InferOutput<
  typeof SetExperimentTagResponseBodySchema
>

export const SetProjectAnnotationConfigsRequestBodySchema = v.object({
  annotation_config_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'The complete set of annotation configuration GlobalIDs that should be assigned to the project. Configs not in this list are unassigned; an empty list clears all assignments.',
    ),
  ),
})

export type SetProjectAnnotationConfigsRequestBodySchema = v.InferOutput<
  typeof SetProjectAnnotationConfigsRequestBodySchema
>

export const SetProjectAnnotationConfigsResponseBodySchema = v.object({
  data: v.array(
    v.union([
      v.intersect([
        CategoricalAnnotationConfigSchema,
        v.object({ type: v.literal('CATEGORICAL') }),
      ]),
      v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
      v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
    ]),
  ),
  next_cursor: v.union([v.string(), v.null()]),
})

export type SetProjectAnnotationConfigsResponseBodySchema = v.InferOutput<
  typeof SetProjectAnnotationConfigsResponseBodySchema
>

export const SetProjectRetentionPolicyRequestBodySchema = v.object({
  policy_id: v.pipe(
    v.union([v.string(), v.null()]),
    v.description(
      'The ID (GlobalID) of an existing trace retention policy to assign, or null to reset the project to the default policy.',
    ),
  ),
})

export type SetProjectRetentionPolicyRequestBodySchema = v.InferOutput<
  typeof SetProjectRetentionPolicyRequestBodySchema
>

export const SetProjectRetentionPolicyResponseBodySchema = v.object({
  data: ProjectRetentionPolicyDataSchema,
})

export type SetProjectRetentionPolicyResponseBodySchema = v.InferOutput<
  typeof SetProjectRetentionPolicyResponseBodySchema
>

export const SpanAnnotationSchema = v.object({
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: v.picklist(['API', 'APP']),
  user_id: v.union([v.string(), v.null()]),
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  span_id: v.pipe(v.string(), v.description('OpenTelemetry Span ID (hex format w/o 0x prefix)')),
})

export type SpanAnnotationSchema = v.InferOutput<typeof SpanAnnotationSchema>

export const SpanAnnotationsResponseBodySchema = v.object({
  data: v.array(SpanAnnotationSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type SpanAnnotationsResponseBodySchema = v.InferOutput<
  typeof SpanAnnotationsResponseBodySchema
>

export const SpansResponseBodySchema = v.object({
  data: v.array(SpanSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type SpansResponseBodySchema = v.InferOutput<typeof SpansResponseBodySchema>

export const SubmitAgentSessionToolApprovalsRequestBodySchema = v.pipe(
  v.object({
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
  v.description('Persist answered tool approvals without continuing the turn.'),
)

export type SubmitAgentSessionToolApprovalsRequestBodySchema = v.InferOutput<
  typeof SubmitAgentSessionToolApprovalsRequestBodySchema
>

export const SubmitAgentSessionToolApprovalsResponseBodySchema = v.pipe(
  v.object({ data: PhoenixUIMessageSchema }),
  v.description('The trailing assistant message with the submitted approvals applied.'),
)

export type SubmitAgentSessionToolApprovalsResponseBodySchema = v.InferOutput<
  typeof SubmitAgentSessionToolApprovalsResponseBodySchema
>

export const SubmitAgentSessionToolOutputsRequestBodySchema = v.pipe(
  v.object({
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
  v.description('Persist resolved client tool outputs without continuing the turn.'),
)

export type SubmitAgentSessionToolOutputsRequestBodySchema = v.InferOutput<
  typeof SubmitAgentSessionToolOutputsRequestBodySchema
>

export const SubmitAgentSessionToolOutputsResponseBodySchema = v.pipe(
  v.object({ data: PhoenixUIMessageSchema }),
  v.description('The trailing assistant message with the submitted outputs applied.'),
)

export type SubmitAgentSessionToolOutputsResponseBodySchema = v.InferOutput<
  typeof SubmitAgentSessionToolOutputsResponseBodySchema
>

export const TraceAnnotationSchema = v.object({
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  source: v.picklist(['API', 'APP']),
  user_id: v.union([v.string(), v.null()]),
  name: v.pipe(v.string(), v.description('The name of the annotation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the annotation'),
  ),
  result: v.optional(
    v.pipe(
      v.union([AnnotationResultSchema, v.null()]),
      v.description('The result of the annotation'),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the annotation')),
  ),
  identifier: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The identifier of the annotation. If provided, the annotation will be updated if it already exists.',
    ),
  ),
  trace_id: v.pipe(v.string(), v.description('OpenTelemetry Trace ID (hex format w/o 0x prefix)')),
})

export type TraceAnnotationSchema = v.InferOutput<typeof TraceAnnotationSchema>

export const TraceAnnotationsResponseBodySchema = v.object({
  data: v.array(TraceAnnotationSchema),
  next_cursor: v.union([v.string(), v.null()]),
})

export type TraceAnnotationsResponseBodySchema = v.InferOutput<
  typeof TraceAnnotationsResponseBodySchema
>

export const TransferTracesDataSchema = v.object({
  transferred_trace_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of traces that were moved to the destination project.'),
  ),
  destination_project_id: v.pipe(
    v.string(),
    v.description('The ID (GlobalID) of the project the traces were moved to.'),
  ),
})

export type TransferTracesDataSchema = v.InferOutput<typeof TransferTracesDataSchema>

export const TransferTracesRequestBodySchema = v.object({
  trace_identifiers: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description(
      'The traces to transfer. Each identifier is either a trace ID (GlobalID) or an OpenTelemetry trace_id (hex string). Must be non-empty, and all traces must currently belong to the same source project.',
    ),
  ),
  destination_project_identifier: v.pipe(
    v.string(),
    v.description('The destination project: either project ID (GlobalID) or project name.'),
  ),
})

export type TransferTracesRequestBodySchema = v.InferOutput<typeof TransferTracesRequestBodySchema>

export const TransferTracesResponseBodySchema = v.object({ data: TransferTracesDataSchema })

export type TransferTracesResponseBodySchema = v.InferOutput<
  typeof TransferTracesResponseBodySchema
>

export const UpdateAnnotationConfigResponseBodySchema = v.object({
  data: v.union([
    v.intersect([CategoricalAnnotationConfigSchema, v.object({ type: v.literal('CATEGORICAL') })]),
    v.intersect([ContinuousAnnotationConfigSchema, v.object({ type: v.literal('CONTINUOUS') })]),
    v.intersect([FreeformAnnotationConfigSchema, v.object({ type: v.literal('FREEFORM') })]),
  ]),
})

export type UpdateAnnotationConfigResponseBodySchema = v.InferOutput<
  typeof UpdateAnnotationConfigResponseBodySchema
>

export const UpdateDatasetLabelRequestBodySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
        v.description('New name for the label (null is rejected; name is required)'),
      ),
      color: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^#([0-9a-f]{6})$/)),
            v.description("A lowercase six-digit hex color code (e.g. '#00cc88')"),
          ),
          v.null(),
        ]),
        v.description('New lowercase hex color code for the label (null is rejected)'),
      ),
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('New description for the label (null clears the description)'),
      ),
    }),
  ),
  v.description('Fields to update on a dataset label. Omit a field to leave it unchanged.'),
)

export type UpdateDatasetLabelRequestBodySchema = v.InferOutput<
  typeof UpdateDatasetLabelRequestBodySchema
>

export const UpdateDatasetLabelResponseBodySchema = v.object({ data: DatasetLabelSchema })

export type UpdateDatasetLabelResponseBodySchema = v.InferOutput<
  typeof UpdateDatasetLabelResponseBodySchema
>

export const UpdateDatasetSplitRequestBodySchema = v.partial(
  v.object({
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('A new unique name for the split.'),
    ),
    description: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('A new description, or null to clear it.'),
    ),
    color: v.pipe(v.union([v.string(), v.null()]), v.description('A new hex color for the split.')),
    metadata: v.pipe(
      v.union([v.any(), v.null()]),
      v.description('New JSON metadata that replaces the existing metadata.'),
    ),
    add_example_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'Dataset example identifiers (GlobalIDs or user-provided IDs) to add to the split. Each example must belong to this dataset. Adding an example already in the split is a no-op.',
      ),
    ),
    remove_example_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'Dataset example identifiers (GlobalIDs or user-provided IDs) to remove from the split.',
      ),
    ),
  }),
)

export type UpdateDatasetSplitRequestBodySchema = v.InferOutput<
  typeof UpdateDatasetSplitRequestBodySchema
>

export const UpdateDatasetSplitResponseBodySchema = v.object({ data: DatasetSplitSchema })

export type UpdateDatasetSplitResponseBodySchema = v.InferOutput<
  typeof UpdateDatasetSplitResponseBodySchema
>

export const UpdateExperimentRequestBodySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('New name for the experiment (null is rejected; name is required)'),
      ),
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('New description for the experiment (null clears the description)'),
      ),
      metadata: v.pipe(
        v.union([v.any(), v.null()]),
        v.description(
          'New metadata object for the experiment (replaces the existing metadata as a whole; null is rejected)',
        ),
      ),
    }),
  ),
  v.description('Fields to update on an experiment. Omit a field to leave it unchanged.'),
)

export type UpdateExperimentRequestBodySchema = v.InferOutput<
  typeof UpdateExperimentRequestBodySchema
>

export const UpdateExperimentResponseBodySchema = v.object({ data: ExperimentSchema })

export type UpdateExperimentResponseBodySchema = v.InferOutput<
  typeof UpdateExperimentResponseBodySchema
>

export const UpdateProjectRequestBodySchema = v.partial(
  v.object({ description: v.union([v.string(), v.null()]) }),
)

export type UpdateProjectRequestBodySchema = v.InferOutput<typeof UpdateProjectRequestBodySchema>

export const UpdateProjectResponseBodySchema = v.object({ data: ProjectSchema })

export type UpdateProjectResponseBodySchema = v.InferOutput<typeof UpdateProjectResponseBodySchema>

export const UploadDatasetDataSchema = v.object({
  dataset_id: v.string(),
  version_id: v.string(),
  num_created_examples: v.pipe(v.number(), v.integer()),
  num_updated_examples: v.pipe(v.number(), v.integer()),
  num_deleted_examples: v.pipe(v.number(), v.integer()),
})

export type UploadDatasetDataSchema = v.InferOutput<typeof UploadDatasetDataSchema>

export const UploadDatasetResponseBodySchema = v.object({ data: UploadDatasetDataSchema })

export type UploadDatasetResponseBodySchema = v.InferOutput<typeof UploadDatasetResponseBodySchema>

export const UpsertExperimentEvaluationRequestBodySchema = v.object({
  experiment_run_id: v.pipe(
    v.string(),
    v.description('The ID of the experiment run being evaluated'),
  ),
  name: v.pipe(v.string(), v.description('The name of the evaluation')),
  annotator_kind: v.pipe(
    v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
    v.description('The kind of annotator used for the evaluation'),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start time of the evaluation in ISO format'),
  ),
  end_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end time of the evaluation in ISO format'),
  ),
  result: v.optional(
    v.pipe(
      v.union([ExperimentEvaluationResultSchema, v.null()]),
      v.description('The result of the evaluation. Either result or error must be provided.'),
    ),
  ),
  error: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Error message if the evaluation encountered an error. Either result or error must be provided.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description('Metadata for the evaluation')),
  ),
  trace_id: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Optional trace ID for tracking')),
  ),
})

export type UpsertExperimentEvaluationRequestBodySchema = v.InferOutput<
  typeof UpsertExperimentEvaluationRequestBodySchema
>

export const UpsertExperimentEvaluationResponseBodyDataSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the upserted experiment evaluation')),
})

export type UpsertExperimentEvaluationResponseBodyDataSchema = v.InferOutput<
  typeof UpsertExperimentEvaluationResponseBodyDataSchema
>

export const UpsertExperimentEvaluationResponseBodySchema = v.object({
  data: UpsertExperimentEvaluationResponseBodyDataSchema,
})

export type UpsertExperimentEvaluationResponseBodySchema = v.InferOutput<
  typeof UpsertExperimentEvaluationResponseBodySchema
>

export const UpsertOrDeleteSecretsRequestSchema = v.pipe(
  v.object({ secrets: v.array(SecretKeyValueSchema) }),
  v.description('Request body for the PUT /secrets endpoint.'),
)

export type UpsertOrDeleteSecretsRequestSchema = v.InferOutput<
  typeof UpsertOrDeleteSecretsRequestSchema
>

export const AgentErrorDataSchema = v.pipe(
  v.strictObject({ errorText: v.string() }),
  v.description('Payload of the durable ``data-error`` part persisted for protocol errors.'),
)

export type AgentErrorDataSchema = v.InferOutput<typeof AgentErrorDataSchema>

export const AgentErrorChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('data-error'), 'data-error'),
    id: v.optional(v.union([v.string(), v.null()]), null),
    data: AgentErrorDataSchema,
    transient: v.optional(v.union([v.boolean(), v.null()]), null),
  }),
  v.description(
    'Durable data part paired with a standard protocol ``error`` chunk.\n\nStandard ``error`` chunks are transient: the reducer routes them to error\ncallbacks without adding a message part, so they vanish from persisted\ntranscripts. Pairing each one with this ``data-error`` part records the\nerror durably in the message for persistence, reload, and subagents.',
  ),
)

export type AgentErrorChunkSchema = v.InferOutput<typeof AgentErrorChunkSchema>

export const PhoenixToolCallCallbackProviderMetadataSchema = v.pipe(
  v.strictObject({
    toolExecutionEnvironment: v.picklist(['client', 'server']),
    toolInputEmittedAt: v.optional(v.union([v.string(), v.null()]), null),
    clientStartedAt: v.optional(v.union([v.string(), v.null()]), null),
    clientEndedAt: v.optional(v.union([v.string(), v.null()]), null),
    outcome: v.optional(v.union([v.literal('interrupted'), v.null()]), null),
  }),
  v.description(
    'Shape of the ``phoenix`` namespace the browser returns in\n``callProviderMetadata`` on resolved tool parts: the server-stamped fields\nplus browser-recorded execution timings.',
  ),
)

export type PhoenixToolCallCallbackProviderMetadataSchema = v.InferOutput<
  typeof PhoenixToolCallCallbackProviderMetadataSchema
>

export const PhoenixToolCallProviderMetadataSchema = v.pipe(
  v.strictObject({
    toolExecutionEnvironment: v.picklist(['client', 'server']),
    toolInputEmittedAt: v.optional(v.union([v.string(), v.null()]), null),
  }),
  v.description(
    'Payload Phoenix stamps under the ``phoenix`` namespace of Vercel AI\n``providerMetadata`` on tool-call chunks (``tool-input-start`` and\n``tool-input-available``).',
  ),
)

export type PhoenixToolCallProviderMetadataSchema = v.InferOutput<
  typeof PhoenixToolCallProviderMetadataSchema
>

export const SessionSummaryChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('data-session-summary'), 'data-session-summary'),
    id: v.optional(v.union([v.string(), v.null()]), null),
    data: v.string(),
    transient: v.optional(v.literal(true), true),
  }),
  v.description(
    "Transient ``data-session-summary`` stream chunk: the LLM-generated\nsession title, emitted on any turn that starts with the session still\nuntitled. Being transient, it reaches the client's ``onData`` callback\nbut is never appended to the message parts.\n\nSee the Vercel AI SDK data stream protocol:\n    - Data parts: https://ai-sdk.dev/docs/ai-sdk-ui/stream-protocol#data-parts\n    - Transient parts: https://ai-sdk.dev/docs/ai-sdk-ui/streaming-data#transient-data-parts-ephemeral",
  ),
)

export type SessionSummaryChunkSchema = v.InferOutput<typeof SessionSummaryChunkSchema>

export const TranscriptPersistedDataSchema = v.object({ messageId: v.string() })

export type TranscriptPersistedDataSchema = v.InferOutput<typeof TranscriptPersistedDataSchema>

export const TranscriptPersistedChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('data-transcript-persisted'), 'data-transcript-persisted'),
    id: v.optional(v.union([v.string(), v.null()]), null),
    data: TranscriptPersistedDataSchema,
    transient: v.optional(v.literal(true), true),
  }),
  v.description('Confirms that a streamed assistant message is durable.'),
)

export type TranscriptPersistedChunkSchema = v.InferOutput<typeof TranscriptPersistedChunkSchema>
