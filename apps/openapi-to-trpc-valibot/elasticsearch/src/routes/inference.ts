import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '120s'),
        messages: v.pipe(
          v.array(InferenceTypesMessageSchema),
          v.description(
            'A list of objects representing the conversation.\nRequests should generally only add new messages from the user (role `user`).\nThe other message roles (`assistant`, `system`, or `tool`) should generally only be copied from the response to a previous completion request, such that the messages array is built up throughout a conversation.',
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the model to use. By default, the model ID is set to the value included when creating the inference endpoint.',
            ),
          ),
        ),
        max_completion_tokens: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The upper bound limit for the number of tokens that can be generated for a completion request.',
            ),
          ),
        ),
        reasoning: v.optional(
          v.pipe(
            InferenceTypesReasoningSchema,
            v.description(
              'The reasoning configuration for the completion request.\nThis controls the model\'s reasoning process in one of two ways:\n\n* By specifying the model’s reasoning effort level with the `effort` field.\n* By enabling reasoning with default settings by setting `enabled` field to `true`.\n\nIt also includes optional settings to control:\n\n* The level of detail in the summary returned in the response with the `summary` field.\n* Whether reasoning details are included in the response at all with the `exclude` field.\n\nExample (effort):\n```\n{\n   "reasoning": {\n       "effort": "high",\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nExample (enabled):\n```\n{\n   "reasoning": {\n       "enabled": true,\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nCurrently supported only for `elastic` provider.',
            ),
          ),
        ),
        cache_control: v.optional(
          v.pipe(
            InferenceTypesCacheControlSchema,
            v.description(
              'The prompt caching configuration for the completion request.\nExample:\n```\n{\n  "cache_control": {\n    "type": "ephemeral",\n    "ttl": "1h"\n  }\n}\n```\nUnknown fields in the object and invalid `ttl` values return an error.\nCurrently supported only for `elastic` provider.',
            ),
          ),
        ),
        session_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An identifier that groups related completion requests into a session.\nCurrently supported only for `elastic` provider.',
            ),
          ),
        ),
        stop: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A sequence of strings to control when the model should stop generating additional tokens.',
            ),
          ),
        ),
        temperature: v.optional(
          v.pipe(v.number(), v.description('The sampling temperature to use.')),
        ),
        tool_choice: v.optional(
          v.pipe(
            InferenceTypesCompletionToolTypeSchema,
            v.description(
              'Controls which tool is called by the model.\nString representation: One of `auto`, `none`, or `requrired`. `auto` allows the model to choose between calling tools and generating a message. `none` causes the model to not call any tools. `required` forces the model to call one or more tools.\nExample (object representation):\n```\n{\n  "tool_choice": {\n      "type": "function",\n      "function": {\n          "name": "get_current_weather"\n      }\n  }\n}\n```',
            ),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(InferenceTypesCompletionToolSchema),
            v.description(
              'A list of tools that the model can call.\nExample:\n```\n{\n  "tools": [\n      {\n          "type": "function",\n          "function": {\n              "name": "get_price_of_item",\n              "description": "Get the current price of an item",\n              "parameters": {\n                  "type": "object",\n                  "properties": {\n                      "item": {\n                          "id": "12345"\n                      },\n                      "unit": {\n                          "type": "currency"\n                      }\n                  }\n              }\n          }\n      }\n  ]\n}\n```',
            ),
          ),
        ),
        top_p: v.optional(
          v.pipe(
            v.number(),
            v.description('Nucleus sampling, an alternative to sampling with temperature.'),
          ),
        ),
      }),
    )
    .output(InferenceTypesChatCompletionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceChatCompletionInferenceIdStream: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '120s'),
        messages: v.pipe(
          v.array(InferenceTypesMessageSchema),
          v.description(
            'A list of objects representing the conversation.\nRequests should generally only add new messages from the user (role `user`).\nThe other message roles (`assistant`, `system`, or `tool`) should generally only be copied from the response to a previous completion request, such that the messages array is built up throughout a conversation.',
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the model to use. By default, the model ID is set to the value included when creating the inference endpoint.',
            ),
          ),
        ),
        max_completion_tokens: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The upper bound limit for the number of tokens that can be generated for a completion request.',
            ),
          ),
        ),
        reasoning: v.optional(
          v.pipe(
            InferenceTypesReasoningSchema,
            v.description(
              'The reasoning configuration for the completion request.\nThis controls the model\'s reasoning process in one of two ways:\n\n* By specifying the model’s reasoning effort level with the `effort` field.\n* By enabling reasoning with default settings by setting `enabled` field to `true`.\n\nIt also includes optional settings to control:\n\n* The level of detail in the summary returned in the response with the `summary` field.\n* Whether reasoning details are included in the response at all with the `exclude` field.\n\nExample (effort):\n```\n{\n   "reasoning": {\n       "effort": "high",\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nExample (enabled):\n```\n{\n   "reasoning": {\n       "enabled": true,\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nCurrently supported only for `elastic` provider.',
            ),
          ),
        ),
        cache_control: v.optional(
          v.pipe(
            InferenceTypesCacheControlSchema,
            v.description(
              'The prompt caching configuration for the completion request.\nExample:\n```\n{\n  "cache_control": {\n    "type": "ephemeral",\n    "ttl": "1h"\n  }\n}\n```\nUnknown fields in the object and invalid `ttl` values return an error.\nCurrently supported only for `elastic` provider.',
            ),
          ),
        ),
        session_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An identifier that groups related completion requests into a session.\nCurrently supported only for `elastic` provider.',
            ),
          ),
        ),
        stop: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A sequence of strings to control when the model should stop generating additional tokens.',
            ),
          ),
        ),
        temperature: v.optional(
          v.pipe(v.number(), v.description('The sampling temperature to use.')),
        ),
        tool_choice: v.optional(
          v.pipe(
            InferenceTypesCompletionToolTypeSchema,
            v.description(
              'Controls which tool is called by the model.\nString representation: One of `auto`, `none`, or `requrired`. `auto` allows the model to choose between calling tools and generating a message. `none` causes the model to not call any tools. `required` forces the model to call one or more tools.\nExample (object representation):\n```\n{\n  "tool_choice": {\n      "type": "function",\n      "function": {\n          "name": "get_current_weather"\n      }\n  }\n}\n```',
            ),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(InferenceTypesCompletionToolSchema),
            v.description(
              'A list of tools that the model can call.\nExample:\n```\n{\n  "tools": [\n      {\n          "type": "function",\n          "function": {\n              "name": "get_price_of_item",\n              "description": "Get the current price of an item",\n              "parameters": {\n                  "type": "object",\n                  "properties": {\n                      "item": {\n                          "id": "12345"\n                      },\n                      "unit": {\n                          "type": "currency"\n                      }\n                  }\n              }\n          }\n      }\n  ]\n}\n```',
            ),
          ),
        ),
        top_p: v.optional(
          v.pipe(
            v.number(),
            v.description('Nucleus sampling, an alternative to sampling with temperature.'),
          ),
        ),
      }),
    )
    .output(TypesStreamResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceCompletionInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '120s'),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Inference input.\nEither a string or an array of strings.'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesCompletionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceDecisionInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        input: v.pipe(
          InferenceDecisionDecisionInputSchema,
          v.description(
            'The input to answer the questions about.\nIt can be specified as a string, or as an object.\nThe object form additionally allows specifying images.\n\nstring example:\n```\n"input": "I was charged twice for my order and nobody answers my emails."\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceDecisionDecisionTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings override the task settings specified when creating the inference endpoint.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesDecisionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceInferenceId: t.procedure
    .input(v.object({ inference_id: TypesIdSchema }))
    .output(v.object({ endpoints: v.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
          ),
        ),
        service: v.pipe(v.string(), v.description('The service type')),
        service_settings: v.pipe(
          InferenceTypesServiceSettingsSchema,
          v.description('Settings specific to the service'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description('Task settings specific to the service and task type'),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
            ),
          ),
        ),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          ),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        dry_run: v.optional(v.boolean(), false),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(InferenceTypesDeleteInferenceEndpointResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceTaskTypeInferenceId: t.procedure
    .input(v.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }))
    .output(v.object({ endpoints: v.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
          ),
        ),
        service: v.pipe(v.string(), v.description('The service type')),
        service_settings: v.pipe(
          InferenceTypesServiceSettingsSchema,
          v.description('Settings specific to the service'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description('Task settings specific to the service and task type'),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceTaskTypeInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
            ),
          ),
        ),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          ),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceTaskTypeInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        dry_run: v.optional(v.boolean(), false),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(InferenceTypesDeleteInferenceEndpointResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceRegionPolicy: t.procedure.output(InferenceTypesRegionPolicyDocSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putInferenceRegionPolicy: t.procedure
    .input(
      v.object({
        force: v.optional(v.boolean(), false),
        region_policy: v.pipe(
          InferenceTypesRegionPolicySchema,
          v.description('The region policy configuration.'),
        ),
      }),
    )
    .output(InferenceTypesRegionPolicyDocSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceRegionPolicy: t.procedure
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceDocumentExtractionInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '120s'),
        input: v.pipe(
          InferenceDocumentExtractionDocumentExtractionInputSchema,
          v.description(
            'The documents to extract the content from.\nEither a `content` object or an array of `content` objects.\n\n`content` object example:\n```\n"input": {\n  "content": {\n    "type": "pdf",\n    "format": "base64",\n    "value": "data:application/pdf;base64,..."\n  }\n}\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "pdf",\n      "format": "base64",\n      "value": "data:application/pdf;base64,..."\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/scanned-page.png"\n    }\n  }\n]\n```',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesDocumentExtractionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceEmbeddingInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        input: v.pipe(
          InferenceTypesEmbeddingInputSchema,
          v.description(
            'Inference input.\nEither a string, an array of strings, a `content` object, or an array of `content` objects.\n`content` objects may contain a single item or an array of items. Models that support multiple items per `content`\nobject will return a single embedding for each `content` object, regardless of how many items it contains.\nSupport for multiple items in a single `content` object is available in Elasticsearch 9.5.0 and later.\n\nstring example:\n```\n"input": "Some text"\n```\nstring array example:\n```\n"input": ["Some text", "Some more text"]\n```\n`content` object example:\n```\n"input": {\n    "content": {\n      "type": "image",\n      "format": "base64",\n      "value": "data:image/jpeg;base64,..."\n    }\n  }\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "text",\n      "format": "text",\n      "value": "Some text to generate an embedding"\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "base64",\n      "value": "data:image/jpeg;base64,..."\n    }\n  }\n]\n```\n`content` object using the `url` format example (available in Elasticsearch 9.6.0 and later):\n```\n"input": {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/image.jpg"\n    }\n  }\n```\nMultiple items in one `content` object example (available in Elasticsearch 9.5.0 and later):\n```\n"input": [\n  {\n    "content": [\n      {\n        "type": "image",\n        "format": "base64",\n        "value": "data:image/jpeg;base64,..."\n      },\n      {\n        "type": "text",\n        "value": "Some text to create an embedding"\n      }\n    ]\n  }\n]\n```',
          ),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The input data type for the embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\n\nNot all models support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesEmbeddingInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInference: t.procedure
    .output(v.object({ endpoints: v.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceTaskTypeAll: t.procedure
    .input(v.object({ task_type: InferenceTypesTaskTypeSchema }))
    .output(v.object({ endpoints: v.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAi21InferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesAi21TaskTypeSchema,
        ai21_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        service: v.pipe(
          InferenceTypesAi21ServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `ai21`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAi21ServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `ai21` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAi21Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAlibabacloudInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesAlibabaCloudTaskTypeSchema,
        alibabacloud_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAlibabaCloudServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `alibabacloud-ai-search`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAlibabaCloudServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `alibabacloud-ai-search` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAlibabaCloudTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAlibabaCloudAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAmazonbedrockInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesAmazonBedrockTaskTypeSchema,
        amazonbedrock_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `chat_completion` and `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAmazonBedrockServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `amazonbedrock`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAmazonBedrockServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `amazonbedrock` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAmazonBedrockTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAmazonBedrockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAmazonsagemakerInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeAmazonSageMakerSchema,
        amazonsagemaker_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAmazonSageMakerServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `amazon_sagemaker`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAmazonSageMakerServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `amazon_sagemaker` service and `service_settings.api` you specified.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAmazonSageMakerTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type and `service_settings.api` you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAmazonSageMakerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAnthropicInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesAnthropicTaskTypeSchema,
        anthropic_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        service: v.pipe(
          InferenceTypesAnthropicServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `anthropic`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAnthropicServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `anthropic` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAnthropicTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAnthropicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAzureaistudioInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesAzureAiStudioTaskTypeSchema,
        azureaistudio_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAzureAiStudioServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `azureaistudio`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAzureAiStudioServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `azureaistudio` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAzureAiStudioTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAzureAIStudioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAzureopenaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesAzureOpenAITaskTypeSchema,
        azureopenai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` and `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAzureOpenAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `azureopenai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAzureOpenAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `azureopenai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAzureOpenAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAzureOpenAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeCohereInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesCohereTaskTypeSchema,
        cohere_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesCohereServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `cohere`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesCohereServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `cohere` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesCohereTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoCohereSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeContextualaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeContextualAISchema,
        contextualai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        service: v.pipe(
          InferenceTypesContextualAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `contextualai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesContextualAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `contextualai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesContextualAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoContextualAiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeCustomInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesCustomTaskTypeSchema,
        custom_inference_id: TypesIdSchema,
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesCustomServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `custom`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesCustomServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `custom` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesCustomTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoCustomSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeDeepseekInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeDeepSeekSchema,
        deepseek_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        service: v.pipe(
          InferenceTypesDeepSeekServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `deepseek`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesDeepSeekServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `deepseek` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoDeepSeekSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeElasticsearchInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesElasticsearchTaskTypeSchema,
        elasticsearch_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesElasticsearchServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `elasticsearch`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesElasticsearchServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `elasticsearch` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesElasticsearchTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoElasticsearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeElserInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesElserTaskTypeSchema,
        elser_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nNote that for ELSER endpoints, the max_chunk_size may not exceed `300`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesElserServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `elser`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesElserServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `elser` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoELSERSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeFireworksaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesFireworksAITaskTypeSchema,
        fireworksai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesFireworksAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `fireworksai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesFireworksAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `fireworksai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesFireworksAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nApplies only to the `completion` or `chat_completion` task types.\nNot applicable to the `text_embedding` task type.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoFireworksAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGoogleaistudioInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesGoogleAiStudioTaskTypeSchema,
        googleaistudio_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesGoogleAiServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `googleaistudio`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesGoogleAiStudioServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `googleaistudio` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoGoogleAIStudioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGooglevertexaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesGoogleVertexAITaskTypeSchema,
        googlevertexai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesGoogleVertexAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `googlevertexai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesGoogleVertexAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `googlevertexai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesGoogleVertexAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoGoogleVertexAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGroqInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesGroqTaskTypeSchema,
        groq_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        service: v.pipe(
          InferenceTypesGroqServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `groq`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesGroqServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `groq` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoGroqSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeHuggingfaceInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesHuggingFaceTaskTypeSchema,
        huggingface_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesHuggingFaceServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `hugging_face`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesHuggingFaceServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `hugging_face` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesHuggingFaceTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoHuggingFaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeJinaaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesJinaAITaskTypeSchema,
        jinaai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `embedding` and text_embedding` task types.\nNot applicable to the `rerank` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesJinaAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `jinaai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesJinaAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `jinaai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesJinaAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoJinaAiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeLlamaInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesLlamaTaskTypeSchema,
        llama_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesLlamaServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `llama`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesLlamaServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `llama` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoLlamaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeMistralInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesMistralTaskTypeSchema,
        mistral_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesMistralServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `mistral`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesMistralServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `mistral` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoMistralSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeNvidiaInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesNvidiaTaskTypeSchema,
        nvidia_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesNvidiaServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `nvidia`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesNvidiaServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `nvidia` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesNvidiaTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoNvidiaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeOpenaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesOpenAITaskTypeSchema,
        openai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesOpenAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `openai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesOpenAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `openai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesOpenAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoOpenAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeOpenshiftaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesOpenShiftAiTaskTypeSchema,
        openshiftai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesOpenShiftAiServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `openshift_ai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesOpenShiftAiServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `openshift_ai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesOpenShiftAiTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nApplies only to the `rerank` task type.\nNot applicable to the `text_embedding`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoOpenShiftAiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeVoyageaiInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesVoyageAITaskTypeSchema,
        voyageai_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesVoyageAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `voyageai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesVoyageAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `voyageai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesVoyageAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoVoyageAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeWatsonxInferenceId: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesWatsonxTaskTypeSchema,
        watsonx_inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesWatsonxServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `watsonxai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesWatsonxServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `watsonxai` service.',
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoWatsonxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceRerankInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        query: v.pipe(
          InferenceRerankRerankQuerySchema,
          v.description(
            'Query input.\nThe query can be specified as a single string, or as an object.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text queries for the `rerank` task. For all other services, the query must be a string.\n\nstring example:\n```\n"query": "some query text"\n```\nobject example:\n```\n"query": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"query": {\n  "type": "image",\n  "format": "url",\n  "value": "https://example.com/image.jpg"\n}\n```',
          ),
        ),
        input: v.pipe(
          InferenceRerankRerankInputSchema,
          v.description(
            'The documents to rank.\nThe input can be specified as a single string or an array of strings, or as an object or an array of objects.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text inputs for the `rerank` task. For all other services, the input must be a string or an array of strings.\n\nstring example:\n```\n"input": "some document text"\n```\nstring array example:\n```\n"input": ["some document text", "some more document text"]\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject array example:\n```\n"input": [\n  {\n    "type": "text",\n    "format": "text",\n    "value": "some document text"\n  },\n  {\n    "type": "image",\n    "format": "base64",\n    "value": "data:image/jpeg;base64,..."\n  }\n]\n```\nobject array example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"input": [\n  {\n    "type": "image",\n    "format": "url",\n    "value": "https://example.com/image.jpg"\n  }\n]\n```',
          ),
        ),
        return_documents: v.optional(
          v.pipe(v.boolean(), v.description('Include the document text in the response.')),
        ),
        top_n: v.optional(
          v.pipe(v.number(), v.description('Limit the response to the top N documents.')),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesRerankedInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceSparseEmbeddingInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Inference input.\nEither a string or an array of strings.'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesSparseEmbeddingInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceCompletionInferenceIdStream: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(TypesStreamResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceTextEmbeddingInferenceId: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Inference input.\nEither a string or an array of strings.'),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    )
    .output(InferenceTypesTextEmbeddingInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceInferenceIdUpdate: t.procedure
    .input(
      v.object({
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
          ),
        ),
        service: v.pipe(v.string(), v.description('The service type')),
        service_settings: v.pipe(
          InferenceTypesServiceSettingsSchema,
          v.description('Settings specific to the service'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description('Task settings specific to the service and task type'),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeInferenceIdUpdate: t.procedure
    .input(
      v.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema),
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
          ),
        ),
        service: v.pipe(v.string(), v.description('The service type')),
        service_settings: v.pipe(
          InferenceTypesServiceSettingsSchema,
          v.description('Settings specific to the service'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description('Task settings specific to the service and task type'),
          ),
        ),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
