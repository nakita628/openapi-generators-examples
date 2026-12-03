import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  InferenceDecisionDecisionInputSchema,
  InferenceDecisionDecisionTaskSettingsSchema,
  InferenceDocumentExtractionDocumentExtractionInputSchema,
  InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
  InferenceRerankRerankInputSchema,
  InferenceRerankRerankQuerySchema,
  InferenceTypesAi21ServiceSettingsSchema,
  InferenceTypesAi21ServiceTypeSchema,
  InferenceTypesAi21TaskTypeSchema,
  InferenceTypesAlibabaCloudServiceSettingsSchema,
  InferenceTypesAlibabaCloudServiceTypeSchema,
  InferenceTypesAlibabaCloudTaskSettingsSchema,
  InferenceTypesAlibabaCloudTaskTypeSchema,
  InferenceTypesAmazonBedrockServiceSettingsSchema,
  InferenceTypesAmazonBedrockServiceTypeSchema,
  InferenceTypesAmazonBedrockTaskSettingsSchema,
  InferenceTypesAmazonBedrockTaskTypeSchema,
  InferenceTypesAmazonSageMakerServiceSettingsSchema,
  InferenceTypesAmazonSageMakerServiceTypeSchema,
  InferenceTypesAmazonSageMakerTaskSettingsSchema,
  InferenceTypesAnthropicServiceSettingsSchema,
  InferenceTypesAnthropicServiceTypeSchema,
  InferenceTypesAnthropicTaskSettingsSchema,
  InferenceTypesAnthropicTaskTypeSchema,
  InferenceTypesAzureAiStudioServiceSettingsSchema,
  InferenceTypesAzureAiStudioServiceTypeSchema,
  InferenceTypesAzureAiStudioTaskSettingsSchema,
  InferenceTypesAzureAiStudioTaskTypeSchema,
  InferenceTypesAzureOpenAIServiceSettingsSchema,
  InferenceTypesAzureOpenAIServiceTypeSchema,
  InferenceTypesAzureOpenAITaskSettingsSchema,
  InferenceTypesAzureOpenAITaskTypeSchema,
  InferenceTypesCacheControlSchema,
  InferenceTypesChatCompletionInferenceResultSchema,
  InferenceTypesCohereServiceSettingsSchema,
  InferenceTypesCohereServiceTypeSchema,
  InferenceTypesCohereTaskSettingsSchema,
  InferenceTypesCohereTaskTypeSchema,
  InferenceTypesCompletionInferenceResultSchema,
  InferenceTypesCompletionToolSchema,
  InferenceTypesCompletionToolTypeSchema,
  InferenceTypesContextualAIServiceSettingsSchema,
  InferenceTypesContextualAIServiceTypeSchema,
  InferenceTypesContextualAITaskSettingsSchema,
  InferenceTypesCustomServiceSettingsSchema,
  InferenceTypesCustomServiceTypeSchema,
  InferenceTypesCustomTaskSettingsSchema,
  InferenceTypesCustomTaskTypeSchema,
  InferenceTypesDecisionInferenceResultSchema,
  InferenceTypesDeepSeekServiceSettingsSchema,
  InferenceTypesDeepSeekServiceTypeSchema,
  InferenceTypesDeleteInferenceEndpointResultSchema,
  InferenceTypesDocumentExtractionInferenceResultSchema,
  InferenceTypesElasticsearchServiceSettingsSchema,
  InferenceTypesElasticsearchServiceTypeSchema,
  InferenceTypesElasticsearchTaskSettingsSchema,
  InferenceTypesElasticsearchTaskTypeSchema,
  InferenceTypesElserServiceSettingsSchema,
  InferenceTypesElserServiceTypeSchema,
  InferenceTypesElserTaskTypeSchema,
  InferenceTypesEmbeddingInferenceResultSchema,
  InferenceTypesEmbeddingInputSchema,
  InferenceTypesFireworksAIServiceSettingsSchema,
  InferenceTypesFireworksAIServiceTypeSchema,
  InferenceTypesFireworksAITaskSettingsSchema,
  InferenceTypesFireworksAITaskTypeSchema,
  InferenceTypesGoogleAiServiceTypeSchema,
  InferenceTypesGoogleAiStudioServiceSettingsSchema,
  InferenceTypesGoogleAiStudioTaskTypeSchema,
  InferenceTypesGoogleVertexAIServiceSettingsSchema,
  InferenceTypesGoogleVertexAIServiceTypeSchema,
  InferenceTypesGoogleVertexAITaskSettingsSchema,
  InferenceTypesGoogleVertexAITaskTypeSchema,
  InferenceTypesGroqServiceSettingsSchema,
  InferenceTypesGroqServiceTypeSchema,
  InferenceTypesGroqTaskTypeSchema,
  InferenceTypesHuggingFaceServiceSettingsSchema,
  InferenceTypesHuggingFaceServiceTypeSchema,
  InferenceTypesHuggingFaceTaskSettingsSchema,
  InferenceTypesHuggingFaceTaskTypeSchema,
  InferenceTypesInferenceChunkingSettingsSchema,
  InferenceTypesInferenceEndpointInfoAi21Schema,
  InferenceTypesInferenceEndpointInfoAlibabaCloudAISchema,
  InferenceTypesInferenceEndpointInfoAmazonBedrockSchema,
  InferenceTypesInferenceEndpointInfoAmazonSageMakerSchema,
  InferenceTypesInferenceEndpointInfoAnthropicSchema,
  InferenceTypesInferenceEndpointInfoAzureAIStudioSchema,
  InferenceTypesInferenceEndpointInfoAzureOpenAISchema,
  InferenceTypesInferenceEndpointInfoCohereSchema,
  InferenceTypesInferenceEndpointInfoContextualAiSchema,
  InferenceTypesInferenceEndpointInfoCustomSchema,
  InferenceTypesInferenceEndpointInfoDeepSeekSchema,
  InferenceTypesInferenceEndpointInfoELSERSchema,
  InferenceTypesInferenceEndpointInfoElasticsearchSchema,
  InferenceTypesInferenceEndpointInfoFireworksAISchema,
  InferenceTypesInferenceEndpointInfoGoogleAIStudioSchema,
  InferenceTypesInferenceEndpointInfoGoogleVertexAISchema,
  InferenceTypesInferenceEndpointInfoGroqSchema,
  InferenceTypesInferenceEndpointInfoHuggingFaceSchema,
  InferenceTypesInferenceEndpointInfoJinaAiSchema,
  InferenceTypesInferenceEndpointInfoLlamaSchema,
  InferenceTypesInferenceEndpointInfoMistralSchema,
  InferenceTypesInferenceEndpointInfoNvidiaSchema,
  InferenceTypesInferenceEndpointInfoOpenAISchema,
  InferenceTypesInferenceEndpointInfoOpenShiftAiSchema,
  InferenceTypesInferenceEndpointInfoSchema,
  InferenceTypesInferenceEndpointInfoVoyageAISchema,
  InferenceTypesInferenceEndpointInfoWatsonxSchema,
  InferenceTypesInferenceResultSchema,
  InferenceTypesJinaAIServiceSettingsSchema,
  InferenceTypesJinaAIServiceTypeSchema,
  InferenceTypesJinaAITaskSettingsSchema,
  InferenceTypesJinaAITaskTypeSchema,
  InferenceTypesLlamaServiceSettingsSchema,
  InferenceTypesLlamaServiceTypeSchema,
  InferenceTypesLlamaTaskTypeSchema,
  InferenceTypesMessageSchema,
  InferenceTypesMistralServiceSettingsSchema,
  InferenceTypesMistralServiceTypeSchema,
  InferenceTypesMistralTaskTypeSchema,
  InferenceTypesNvidiaServiceSettingsSchema,
  InferenceTypesNvidiaServiceTypeSchema,
  InferenceTypesNvidiaTaskSettingsSchema,
  InferenceTypesNvidiaTaskTypeSchema,
  InferenceTypesOpenAIServiceSettingsSchema,
  InferenceTypesOpenAIServiceTypeSchema,
  InferenceTypesOpenAITaskSettingsSchema,
  InferenceTypesOpenAITaskTypeSchema,
  InferenceTypesOpenShiftAiServiceSettingsSchema,
  InferenceTypesOpenShiftAiServiceTypeSchema,
  InferenceTypesOpenShiftAiTaskSettingsSchema,
  InferenceTypesOpenShiftAiTaskTypeSchema,
  InferenceTypesReasoningSchema,
  InferenceTypesRegionPolicyDocSchema,
  InferenceTypesRegionPolicySchema,
  InferenceTypesRerankedInferenceResultSchema,
  InferenceTypesServiceSettingsSchema,
  InferenceTypesSparseEmbeddingInferenceResultSchema,
  InferenceTypesTaskSettingsSchema,
  InferenceTypesTaskTypeAmazonSageMakerSchema,
  InferenceTypesTaskTypeContextualAISchema,
  InferenceTypesTaskTypeDeepSeekSchema,
  InferenceTypesTaskTypeSchema,
  InferenceTypesTextEmbeddingInferenceResultSchema,
  InferenceTypesVoyageAIServiceSettingsSchema,
  InferenceTypesVoyageAIServiceTypeSchema,
  InferenceTypesVoyageAITaskSettingsSchema,
  InferenceTypesVoyageAITaskTypeSchema,
  InferenceTypesWatsonxServiceSettingsSchema,
  InferenceTypesWatsonxServiceTypeSchema,
  InferenceTypesWatsonxTaskTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesStreamResultSchema,
} from '../components'

const t = initTRPC.create()

export const inferenceRouter = t.router({
  postInferenceChatCompletionInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('120s'))),
          messages: Schema.Array(InferenceTypesMessageSchema).annotate({
            description:
              'A list of objects representing the conversation.\nRequests should generally only add new messages from the user (role `user`).\nThe other message roles (`assistant`, `system`, or `tool`) should generally only be copied from the response to a previous completion request, such that the messages array is built up throughout a conversation.',
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the model to use. By default, the model ID is set to the value included when creating the inference endpoint.',
            }),
          ),
          max_completion_tokens: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The upper bound limit for the number of tokens that can be generated for a completion request.',
            }),
          ),
          reasoning: Schema.optionalKey(
            InferenceTypesReasoningSchema.annotate({
              description:
                'The reasoning configuration for the completion request.\nThis controls the model\'s reasoning process in one of two ways:\n\n* By specifying the model’s reasoning effort level with the `effort` field.\n* By enabling reasoning with default settings by setting `enabled` field to `true`.\n\nIt also includes optional settings to control:\n\n* The level of detail in the summary returned in the response with the `summary` field.\n* Whether reasoning details are included in the response at all with the `exclude` field.\n\nExample (effort):\n```\n{\n   "reasoning": {\n       "effort": "high",\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nExample (enabled):\n```\n{\n   "reasoning": {\n       "enabled": true,\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nCurrently supported only for `elastic` provider.',
            }),
          ),
          cache_control: Schema.optionalKey(
            InferenceTypesCacheControlSchema.annotate({
              description:
                'The prompt caching configuration for the completion request.\nExample:\n```\n{\n  "cache_control": {\n    "type": "ephemeral",\n    "ttl": "1h"\n  }\n}\n```\nUnknown fields in the object and invalid `ttl` values return an error.\nCurrently supported only for `elastic` provider.',
            }),
          ),
          session_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An identifier that groups related completion requests into a session.\nCurrently supported only for `elastic` provider.',
            }),
          ),
          stop: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A sequence of strings to control when the model should stop generating additional tokens.',
            }),
          ),
          temperature: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The sampling temperature to use.' }),
          ),
          tool_choice: Schema.optionalKey(
            InferenceTypesCompletionToolTypeSchema.annotate({
              description:
                'Controls which tool is called by the model.\nString representation: One of `auto`, `none`, or `requrired`. `auto` allows the model to choose between calling tools and generating a message. `none` causes the model to not call any tools. `required` forces the model to call one or more tools.\nExample (object representation):\n```\n{\n  "tool_choice": {\n      "type": "function",\n      "function": {\n          "name": "get_current_weather"\n      }\n  }\n}\n```',
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(InferenceTypesCompletionToolSchema).annotate({
              description:
                'A list of tools that the model can call.\nExample:\n```\n{\n  "tools": [\n      {\n          "type": "function",\n          "function": {\n              "name": "get_price_of_item",\n              "description": "Get the current price of an item",\n              "parameters": {\n                  "type": "object",\n                  "properties": {\n                      "item": {\n                          "id": "12345"\n                      },\n                      "unit": {\n                          "type": "currency"\n                      }\n                  }\n              }\n          }\n      }\n  ]\n}\n```',
            }),
          ),
          top_p: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Nucleus sampling, an alternative to sampling with temperature.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesChatCompletionInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceChatCompletionInferenceIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('120s'))),
          messages: Schema.Array(InferenceTypesMessageSchema).annotate({
            description:
              'A list of objects representing the conversation.\nRequests should generally only add new messages from the user (role `user`).\nThe other message roles (`assistant`, `system`, or `tool`) should generally only be copied from the response to a previous completion request, such that the messages array is built up throughout a conversation.',
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the model to use. By default, the model ID is set to the value included when creating the inference endpoint.',
            }),
          ),
          max_completion_tokens: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The upper bound limit for the number of tokens that can be generated for a completion request.',
            }),
          ),
          reasoning: Schema.optionalKey(
            InferenceTypesReasoningSchema.annotate({
              description:
                'The reasoning configuration for the completion request.\nThis controls the model\'s reasoning process in one of two ways:\n\n* By specifying the model’s reasoning effort level with the `effort` field.\n* By enabling reasoning with default settings by setting `enabled` field to `true`.\n\nIt also includes optional settings to control:\n\n* The level of detail in the summary returned in the response with the `summary` field.\n* Whether reasoning details are included in the response at all with the `exclude` field.\n\nExample (effort):\n```\n{\n   "reasoning": {\n       "effort": "high",\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nExample (enabled):\n```\n{\n   "reasoning": {\n       "enabled": true,\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nCurrently supported only for `elastic` provider.',
            }),
          ),
          cache_control: Schema.optionalKey(
            InferenceTypesCacheControlSchema.annotate({
              description:
                'The prompt caching configuration for the completion request.\nExample:\n```\n{\n  "cache_control": {\n    "type": "ephemeral",\n    "ttl": "1h"\n  }\n}\n```\nUnknown fields in the object and invalid `ttl` values return an error.\nCurrently supported only for `elastic` provider.',
            }),
          ),
          session_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An identifier that groups related completion requests into a session.\nCurrently supported only for `elastic` provider.',
            }),
          ),
          stop: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A sequence of strings to control when the model should stop generating additional tokens.',
            }),
          ),
          temperature: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The sampling temperature to use.' }),
          ),
          tool_choice: Schema.optionalKey(
            InferenceTypesCompletionToolTypeSchema.annotate({
              description:
                'Controls which tool is called by the model.\nString representation: One of `auto`, `none`, or `requrired`. `auto` allows the model to choose between calling tools and generating a message. `none` causes the model to not call any tools. `required` forces the model to call one or more tools.\nExample (object representation):\n```\n{\n  "tool_choice": {\n      "type": "function",\n      "function": {\n          "name": "get_current_weather"\n      }\n  }\n}\n```',
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(InferenceTypesCompletionToolSchema).annotate({
              description:
                'A list of tools that the model can call.\nExample:\n```\n{\n  "tools": [\n      {\n          "type": "function",\n          "function": {\n              "name": "get_price_of_item",\n              "description": "Get the current price of an item",\n              "parameters": {\n                  "type": "object",\n                  "properties": {\n                      "item": {\n                          "id": "12345"\n                      },\n                      "unit": {\n                          "type": "currency"\n                      }\n                  }\n              }\n          }\n      }\n  ]\n}\n```',
            }),
          ),
          top_p: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Nucleus sampling, an alternative to sampling with temperature.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesStreamResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceCompletionInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('120s'))),
          input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description: 'Inference input.\nEither a string or an array of strings.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesCompletionInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceDecisionInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          input: InferenceDecisionDecisionInputSchema.annotate({
            description:
              'The input to answer the questions about.\nIt can be specified as a string, or as an object.\nThe object form additionally allows specifying images.\n\nstring example:\n```\n"input": "I was charged twice for my order and nobody answers my emails."\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```',
          }),
          task_settings: Schema.optionalKey(
            InferenceDecisionDecisionTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request.\nThese settings override the task settings specified when creating the inference endpoint.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesDecisionInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceInferenceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inference_id: TypesIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpoints: Schema.Array(InferenceTypesInferenceEndpointInfoSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: Schema.optionalKey(TypesDurationSchema),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            }),
          ),
          service: Schema.String.annotate({ description: 'The service type' }),
          service_settings: InferenceTypesServiceSettingsSchema.annotate({
            description: 'Settings specific to the service',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description: 'Task settings specific to the service and task type',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
            }),
          ),
          input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          }),
          input_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            }),
          ),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesDeleteInferenceEndpointResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceTaskTypeInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpoints: Schema.Array(InferenceTypesInferenceEndpointInfoSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeSchema,
          inference_id: TypesIdSchema,
          timeout: Schema.optionalKey(TypesDurationSchema),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            }),
          ),
          service: Schema.String.annotate({ description: 'The service type' }),
          service_settings: InferenceTypesServiceSettingsSchema.annotate({
            description: 'Settings specific to the service',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description: 'Task settings specific to the service and task type',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceTaskTypeInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeSchema,
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
            }),
          ),
          input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          }),
          input_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            }),
          ),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceTaskTypeInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeSchema,
          inference_id: TypesIdSchema,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesDeleteInferenceEndpointResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceRegionPolicy: t.procedure
    .output(Schema.toStandardSchemaV1(InferenceTypesRegionPolicyDocSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceRegionPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          region_policy: InferenceTypesRegionPolicySchema.annotate({
            description: 'The region policy configuration.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesRegionPolicyDocSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceRegionPolicy: t.procedure
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceDocumentExtractionInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('120s'))),
          input: InferenceDocumentExtractionDocumentExtractionInputSchema.annotate({
            description:
              'The documents to extract the content from.\nEither a `content` object or an array of `content` objects.\n\n`content` object example:\n```\n"input": {\n  "content": {\n    "type": "pdf",\n    "format": "base64",\n    "value": "data:application/pdf;base64,..."\n  }\n}\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "pdf",\n      "format": "base64",\n      "value": "data:application/pdf;base64,..."\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/scanned-page.png"\n    }\n  }\n]\n```',
          }),
          task_settings: Schema.optionalKey(
            InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesDocumentExtractionInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceEmbeddingInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          input: InferenceTypesEmbeddingInputSchema.annotate({
            description:
              'Inference input.\nEither a string, an array of strings, a `content` object, or an array of `content` objects.\n`content` objects may contain a single item or an array of items. Models that support multiple items per `content`\nobject will return a single embedding for each `content` object, regardless of how many items it contains.\nSupport for multiple items in a single `content` object is available in Elasticsearch 9.5.0 and later.\n\nstring example:\n```\n"input": "Some text"\n```\nstring array example:\n```\n"input": ["Some text", "Some more text"]\n```\n`content` object example:\n```\n"input": {\n    "content": {\n      "type": "image",\n      "format": "base64",\n      "value": "data:image/jpeg;base64,..."\n    }\n  }\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "text",\n      "format": "text",\n      "value": "Some text to generate an embedding"\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "base64",\n      "value": "data:image/jpeg;base64,..."\n    }\n  }\n]\n```\n`content` object using the `url` format example (available in Elasticsearch 9.6.0 and later):\n```\n"input": {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/image.jpg"\n    }\n  }\n```\nMultiple items in one `content` object example (available in Elasticsearch 9.5.0 and later):\n```\n"input": [\n  {\n    "content": [\n      {\n        "type": "image",\n        "format": "base64",\n        "value": "data:image/jpeg;base64,..."\n      },\n      {\n        "type": "text",\n        "value": "Some text to create an embedding"\n      }\n    ]\n  }\n]\n```',
          }),
          input_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The input data type for the embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\n\nNot all models support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            }),
          ),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesEmbeddingInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInference: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpoints: Schema.Array(InferenceTypesInferenceEndpointInfoSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceTaskTypeAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_type: InferenceTypesTaskTypeSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpoints: Schema.Array(InferenceTypesInferenceEndpointInfoSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAi21InferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesAi21TaskTypeSchema,
          ai21_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          service: InferenceTypesAi21ServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `ai21`.',
          }),
          service_settings: InferenceTypesAi21ServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `ai21` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAi21Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAlibabacloudInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesAlibabaCloudTaskTypeSchema,
          alibabacloud_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesAlibabaCloudServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `alibabacloud-ai-search`.',
          }),
          service_settings: InferenceTypesAlibabaCloudServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `alibabacloud-ai-search` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesAlibabaCloudTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAlibabaCloudAISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAmazonbedrockInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesAmazonBedrockTaskTypeSchema,
          amazonbedrock_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `chat_completion` and `completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesAmazonBedrockServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `amazonbedrock`.',
          }),
          service_settings: InferenceTypesAmazonBedrockServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `amazonbedrock` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesAmazonBedrockTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAmazonBedrockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAmazonsagemakerInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeAmazonSageMakerSchema,
          amazonsagemaker_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesAmazonSageMakerServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `amazon_sagemaker`.',
          }),
          service_settings: InferenceTypesAmazonSageMakerServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model.\nThese settings are specific to the `amazon_sagemaker` service and `service_settings.api` you specified.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesAmazonSageMakerTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type and `service_settings.api` you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAmazonSageMakerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAnthropicInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesAnthropicTaskTypeSchema,
          anthropic_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          service: InferenceTypesAnthropicServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `anthropic`.',
          }),
          service_settings: InferenceTypesAnthropicServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `anthropic` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesAnthropicTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAnthropicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAzureaistudioInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesAzureAiStudioTaskTypeSchema,
          azureaistudio_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesAzureAiStudioServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `azureaistudio`.',
          }),
          service_settings: InferenceTypesAzureAiStudioServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `azureaistudio` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesAzureAiStudioTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAzureAIStudioSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAzureopenaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesAzureOpenAITaskTypeSchema,
          azureopenai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` and `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesAzureOpenAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `azureopenai`.',
          }),
          service_settings: InferenceTypesAzureOpenAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `azureopenai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesAzureOpenAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoAzureOpenAISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeCohereInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesCohereTaskTypeSchema,
          cohere_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task type.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesCohereServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `cohere`.',
          }),
          service_settings: InferenceTypesCohereServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model.\nThese settings are specific to the `cohere` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesCohereTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoCohereSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeContextualaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeContextualAISchema,
          contextualai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          service: InferenceTypesContextualAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `contextualai`.',
          }),
          service_settings: InferenceTypesContextualAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `contextualai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesContextualAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoContextualAiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeCustomInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesCustomTaskTypeSchema,
          custom_inference_id: TypesIdSchema,
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesCustomServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `custom`.',
          }),
          service_settings: InferenceTypesCustomServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model.\nThese settings are specific to the `custom` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesCustomTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoCustomSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeDeepseekInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeDeepSeekSchema,
          deepseek_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          service: InferenceTypesDeepSeekServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `deepseek`.',
          }),
          service_settings: InferenceTypesDeepSeekServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model.\nThese settings are specific to the `deepseek` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoDeepSeekSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeElasticsearchInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesElasticsearchTaskTypeSchema,
          elasticsearch_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank` task type.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesElasticsearchServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `elasticsearch`.',
          }),
          service_settings: InferenceTypesElasticsearchServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `elasticsearch` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesElasticsearchTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoElasticsearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeElserInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesElserTaskTypeSchema,
          elser_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nNote that for ELSER endpoints, the max_chunk_size may not exceed `300`.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesElserServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `elser`.',
          }),
          service_settings: InferenceTypesElserServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `elser` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoELSERSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeFireworksaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesFireworksAITaskTypeSchema,
          fireworksai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesFireworksAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `fireworksai`.',
          }),
          service_settings: InferenceTypesFireworksAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `fireworksai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesFireworksAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nApplies only to the `completion` or `chat_completion` task types.\nNot applicable to the `text_embedding` task type.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoFireworksAISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGoogleaistudioInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesGoogleAiStudioTaskTypeSchema,
          googleaistudio_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` task type.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesGoogleAiServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `googleaistudio`.',
          }),
          service_settings: InferenceTypesGoogleAiStudioServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `googleaistudio` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoGoogleAIStudioSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGooglevertexaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesGoogleVertexAITaskTypeSchema,
          googlevertexai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesGoogleVertexAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `googlevertexai`.',
          }),
          service_settings: InferenceTypesGoogleVertexAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `googlevertexai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesGoogleVertexAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoGoogleVertexAISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGroqInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesGroqTaskTypeSchema,
          groq_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          service: InferenceTypesGroqServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `groq`.',
          }),
          service_settings: InferenceTypesGroqServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `groq` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoGroqSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeHuggingfaceInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesHuggingFaceTaskTypeSchema,
          huggingface_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesHuggingFaceServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `hugging_face`.',
          }),
          service_settings: InferenceTypesHuggingFaceServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `hugging_face` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesHuggingFaceTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoHuggingFaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeJinaaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesJinaAITaskTypeSchema,
          jinaai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `embedding` and text_embedding` task types.\nNot applicable to the `rerank` task type.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesJinaAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `jinaai`.',
          }),
          service_settings: InferenceTypesJinaAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `jinaai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesJinaAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoJinaAiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeLlamaInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesLlamaTaskTypeSchema,
          llama_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesLlamaServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `llama`.',
          }),
          service_settings: InferenceTypesLlamaServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `llama` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoLlamaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeMistralInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesMistralTaskTypeSchema,
          mistral_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesMistralServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `mistral`.',
          }),
          service_settings: InferenceTypesMistralServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `mistral` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoMistralSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeNvidiaInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesNvidiaTaskTypeSchema,
          nvidia_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesNvidiaServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `nvidia`.',
          }),
          service_settings: InferenceTypesNvidiaServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `nvidia` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesNvidiaTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoNvidiaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeOpenaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesOpenAITaskTypeSchema,
          openai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesOpenAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `openai`.',
          }),
          service_settings: InferenceTypesOpenAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `openai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesOpenAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoOpenAISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeOpenshiftaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesOpenShiftAiTaskTypeSchema,
          openshiftai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesOpenShiftAiServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `openshift_ai`.',
          }),
          service_settings: InferenceTypesOpenShiftAiServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `openshift_ai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesOpenShiftAiTaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nApplies only to the `rerank` task type.\nNot applicable to the `text_embedding`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoOpenShiftAiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeVoyageaiInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesVoyageAITaskTypeSchema,
          voyageai_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` task type.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesVoyageAIServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `voyageai`.',
          }),
          service_settings: InferenceTypesVoyageAIServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `voyageai` service.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesVoyageAITaskSettingsSchema.annotate({
              description:
                'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoVoyageAISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeWatsonxInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesWatsonxTaskTypeSchema,
          watsonx_inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion` or `chat_completion` task types.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
          service: InferenceTypesWatsonxServiceTypeSchema.annotate({
            description:
              'The type of service supported for the specified task type. In this case, `watsonxai`.',
          }),
          service_settings: InferenceTypesWatsonxServiceSettingsSchema.annotate({
            description:
              'Settings used to install the inference model. These settings are specific to the `watsonxai` service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoWatsonxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceRerankInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          query: InferenceRerankRerankQuerySchema.annotate({
            description:
              'Query input.\nThe query can be specified as a single string, or as an object.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text queries for the `rerank` task. For all other services, the query must be a string.\n\nstring example:\n```\n"query": "some query text"\n```\nobject example:\n```\n"query": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"query": {\n  "type": "image",\n  "format": "url",\n  "value": "https://example.com/image.jpg"\n}\n```',
          }),
          input: InferenceRerankRerankInputSchema.annotate({
            description:
              'The documents to rank.\nThe input can be specified as a single string or an array of strings, or as an object or an array of objects.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text inputs for the `rerank` task. For all other services, the input must be a string or an array of strings.\n\nstring example:\n```\n"input": "some document text"\n```\nstring array example:\n```\n"input": ["some document text", "some more document text"]\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject array example:\n```\n"input": [\n  {\n    "type": "text",\n    "format": "text",\n    "value": "some document text"\n  },\n  {\n    "type": "image",\n    "format": "base64",\n    "value": "data:image/jpeg;base64,..."\n  }\n]\n```\nobject array example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"input": [\n  {\n    "type": "image",\n    "format": "url",\n    "value": "https://example.com/image.jpg"\n  }\n]\n```',
          }),
          return_documents: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include the document text in the response.' }),
          ),
          top_n: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Limit the response to the top N documents.' }),
          ),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesRerankedInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceSparseEmbeddingInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description: 'Inference input.\nEither a string or an array of strings.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesSparseEmbeddingInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceCompletionInferenceIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesStreamResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceTextEmbeddingInferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
            description: 'Inference input.\nEither a string or an array of strings.',
          }),
          input_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            }),
          ),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description:
                'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesTextEmbeddingInferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceInferenceIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inference_id: TypesIdSchema,
          timeout: Schema.optionalKey(TypesDurationSchema),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            }),
          ),
          service: Schema.String.annotate({ description: 'The service type' }),
          service_settings: InferenceTypesServiceSettingsSchema.annotate({
            description: 'Settings specific to the service',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description: 'Task settings specific to the service and task type',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeInferenceIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_type: InferenceTypesTaskTypeSchema,
          inference_id: TypesIdSchema,
          timeout: Schema.optionalKey(TypesDurationSchema),
          chunking_settings: Schema.optionalKey(
            InferenceTypesInferenceChunkingSettingsSchema.annotate({
              description:
                'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            }),
          ),
          service: Schema.String.annotate({ description: 'The service type' }),
          service_settings: InferenceTypesServiceSettingsSchema.annotate({
            description: 'Settings specific to the service',
          }),
          task_settings: Schema.optionalKey(
            InferenceTypesTaskSettingsSchema.annotate({
              description: 'Task settings specific to the service and task type',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceTypesInferenceEndpointInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
