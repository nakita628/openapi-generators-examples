import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('120s').exactOptional(),
        messages: z
          .array(InferenceTypesMessageSchema)
          .meta({
            description:
              'A list of objects representing the conversation.\nRequests should generally only add new messages from the user (role `user`).\nThe other message roles (`assistant`, `system`, or `tool`) should generally only be copied from the response to a previous completion request, such that the messages array is built up throughout a conversation.',
          }),
        model: z
          .string()
          .meta({
            description:
              'The ID of the model to use. By default, the model ID is set to the value included when creating the inference endpoint.',
          })
          .exactOptional(),
        max_completion_tokens: z
          .number()
          .meta({
            description:
              'The upper bound limit for the number of tokens that can be generated for a completion request.',
          })
          .exactOptional(),
        reasoning: InferenceTypesReasoningSchema.meta({
          description:
            'The reasoning configuration for the completion request.\nThis controls the model\'s reasoning process in one of two ways:\n\n* By specifying the model’s reasoning effort level with the `effort` field.\n* By enabling reasoning with default settings by setting `enabled` field to `true`.\n\nIt also includes optional settings to control:\n\n* The level of detail in the summary returned in the response with the `summary` field.\n* Whether reasoning details are included in the response at all with the `exclude` field.\n\nExample (effort):\n```\n{\n   "reasoning": {\n       "effort": "high",\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nExample (enabled):\n```\n{\n   "reasoning": {\n       "enabled": true,\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nCurrently supported only for `elastic` provider.',
        }).exactOptional(),
        cache_control: InferenceTypesCacheControlSchema.meta({
          description:
            'The prompt caching configuration for the completion request.\nExample:\n```\n{\n  "cache_control": {\n    "type": "ephemeral",\n    "ttl": "1h"\n  }\n}\n```\nUnknown fields in the object and invalid `ttl` values return an error.\nCurrently supported only for `elastic` provider.',
        }).exactOptional(),
        session_id: z
          .string()
          .meta({
            description:
              'An identifier that groups related completion requests into a session.\nCurrently supported only for `elastic` provider.',
          })
          .exactOptional(),
        stop: z
          .array(z.string())
          .meta({
            description:
              'A sequence of strings to control when the model should stop generating additional tokens.',
          })
          .exactOptional(),
        temperature: z
          .number()
          .meta({ description: 'The sampling temperature to use.' })
          .exactOptional(),
        tool_choice: InferenceTypesCompletionToolTypeSchema.meta({
          description:
            'Controls which tool is called by the model.\nString representation: One of `auto`, `none`, or `requrired`. `auto` allows the model to choose between calling tools and generating a message. `none` causes the model to not call any tools. `required` forces the model to call one or more tools.\nExample (object representation):\n```\n{\n  "tool_choice": {\n      "type": "function",\n      "function": {\n          "name": "get_current_weather"\n      }\n  }\n}\n```',
        }).exactOptional(),
        tools: z
          .array(InferenceTypesCompletionToolSchema)
          .meta({
            description:
              'A list of tools that the model can call.\nExample:\n```\n{\n  "tools": [\n      {\n          "type": "function",\n          "function": {\n              "name": "get_price_of_item",\n              "description": "Get the current price of an item",\n              "parameters": {\n                  "type": "object",\n                  "properties": {\n                      "item": {\n                          "id": "12345"\n                      },\n                      "unit": {\n                          "type": "currency"\n                      }\n                  }\n              }\n          }\n      }\n  ]\n}\n```',
          })
          .exactOptional(),
        top_p: z
          .number()
          .meta({ description: 'Nucleus sampling, an alternative to sampling with temperature.' })
          .exactOptional(),
      }),
    )
    .output(InferenceTypesChatCompletionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceChatCompletionInferenceIdStream: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('120s').exactOptional(),
        messages: z
          .array(InferenceTypesMessageSchema)
          .meta({
            description:
              'A list of objects representing the conversation.\nRequests should generally only add new messages from the user (role `user`).\nThe other message roles (`assistant`, `system`, or `tool`) should generally only be copied from the response to a previous completion request, such that the messages array is built up throughout a conversation.',
          }),
        model: z
          .string()
          .meta({
            description:
              'The ID of the model to use. By default, the model ID is set to the value included when creating the inference endpoint.',
          })
          .exactOptional(),
        max_completion_tokens: z
          .number()
          .meta({
            description:
              'The upper bound limit for the number of tokens that can be generated for a completion request.',
          })
          .exactOptional(),
        reasoning: InferenceTypesReasoningSchema.meta({
          description:
            'The reasoning configuration for the completion request.\nThis controls the model\'s reasoning process in one of two ways:\n\n* By specifying the model’s reasoning effort level with the `effort` field.\n* By enabling reasoning with default settings by setting `enabled` field to `true`.\n\nIt also includes optional settings to control:\n\n* The level of detail in the summary returned in the response with the `summary` field.\n* Whether reasoning details are included in the response at all with the `exclude` field.\n\nExample (effort):\n```\n{\n   "reasoning": {\n       "effort": "high",\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nExample (enabled):\n```\n{\n   "reasoning": {\n       "enabled": true,\n       "summary": "concise",\n       "exclude": false\n   }\n}\n```\nCurrently supported only for `elastic` provider.',
        }).exactOptional(),
        cache_control: InferenceTypesCacheControlSchema.meta({
          description:
            'The prompt caching configuration for the completion request.\nExample:\n```\n{\n  "cache_control": {\n    "type": "ephemeral",\n    "ttl": "1h"\n  }\n}\n```\nUnknown fields in the object and invalid `ttl` values return an error.\nCurrently supported only for `elastic` provider.',
        }).exactOptional(),
        session_id: z
          .string()
          .meta({
            description:
              'An identifier that groups related completion requests into a session.\nCurrently supported only for `elastic` provider.',
          })
          .exactOptional(),
        stop: z
          .array(z.string())
          .meta({
            description:
              'A sequence of strings to control when the model should stop generating additional tokens.',
          })
          .exactOptional(),
        temperature: z
          .number()
          .meta({ description: 'The sampling temperature to use.' })
          .exactOptional(),
        tool_choice: InferenceTypesCompletionToolTypeSchema.meta({
          description:
            'Controls which tool is called by the model.\nString representation: One of `auto`, `none`, or `requrired`. `auto` allows the model to choose between calling tools and generating a message. `none` causes the model to not call any tools. `required` forces the model to call one or more tools.\nExample (object representation):\n```\n{\n  "tool_choice": {\n      "type": "function",\n      "function": {\n          "name": "get_current_weather"\n      }\n  }\n}\n```',
        }).exactOptional(),
        tools: z
          .array(InferenceTypesCompletionToolSchema)
          .meta({
            description:
              'A list of tools that the model can call.\nExample:\n```\n{\n  "tools": [\n      {\n          "type": "function",\n          "function": {\n              "name": "get_price_of_item",\n              "description": "Get the current price of an item",\n              "parameters": {\n                  "type": "object",\n                  "properties": {\n                      "item": {\n                          "id": "12345"\n                      },\n                      "unit": {\n                          "type": "currency"\n                      }\n                  }\n              }\n          }\n      }\n  ]\n}\n```',
          })
          .exactOptional(),
        top_p: z
          .number()
          .meta({ description: 'Nucleus sampling, an alternative to sampling with temperature.' })
          .exactOptional(),
      }),
    )
    .output(TypesStreamResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceCompletionInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('120s').exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'Inference input.\nEither a string or an array of strings.' }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesCompletionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceDecisionInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        input: InferenceDecisionDecisionInputSchema.meta({
          description:
            'The input to answer the questions about.\nIt can be specified as a string, or as an object.\nThe object form additionally allows specifying images.\n\nstring example:\n```\n"input": "I was charged twice for my order and nobody answers my emails."\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```',
        }),
        task_settings: InferenceDecisionDecisionTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings override the task settings specified when creating the inference endpoint.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesDecisionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceInferenceId: t.procedure
    .input(z.object({ inference_id: TypesIdSchema }))
    .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
        }).exactOptional(),
        service: z.string().meta({ description: 'The service type' }),
        service_settings: InferenceTypesServiceSettingsSchema.meta({
          description: 'Settings specific to the service',
        }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description: 'Task settings specific to the service and task type',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
          })
          .exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          }),
        input_type: z
          .string()
          .meta({
            description:
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        dry_run: z.boolean().default(false).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(InferenceTypesDeleteInferenceEndpointResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceTaskTypeInferenceId: t.procedure
    .input(z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }))
    .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
        }).exactOptional(),
        service: z.string().meta({ description: 'The service type' }),
        service_settings: InferenceTypesServiceSettingsSchema.meta({
          description: 'Settings specific to the service',
        }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description: 'Task settings specific to the service and task type',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceTaskTypeInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
          })
          .exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          }),
        input_type: z
          .string()
          .meta({
            description:
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInferenceTaskTypeInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        dry_run: z.boolean().default(false).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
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
      z.object({
        force: z.boolean().default(false).exactOptional(),
        region_policy: InferenceTypesRegionPolicySchema.meta({
          description: 'The region policy configuration.',
        }),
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
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('120s').exactOptional(),
        input: InferenceDocumentExtractionDocumentExtractionInputSchema.meta({
          description:
            'The documents to extract the content from.\nEither a `content` object or an array of `content` objects.\n\n`content` object example:\n```\n"input": {\n  "content": {\n    "type": "pdf",\n    "format": "base64",\n    "value": "data:application/pdf;base64,..."\n  }\n}\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "pdf",\n      "format": "base64",\n      "value": "data:application/pdf;base64,..."\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/scanned-page.png"\n    }\n  }\n]\n```',
        }),
        task_settings: InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesDocumentExtractionInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceEmbeddingInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        input: InferenceTypesEmbeddingInputSchema.meta({
          description:
            'Inference input.\nEither a string, an array of strings, a `content` object, or an array of `content` objects.\n`content` objects may contain a single item or an array of items. Models that support multiple items per `content`\nobject will return a single embedding for each `content` object, regardless of how many items it contains.\nSupport for multiple items in a single `content` object is available in Elasticsearch 9.5.0 and later.\n\nstring example:\n```\n"input": "Some text"\n```\nstring array example:\n```\n"input": ["Some text", "Some more text"]\n```\n`content` object example:\n```\n"input": {\n    "content": {\n      "type": "image",\n      "format": "base64",\n      "value": "data:image/jpeg;base64,..."\n    }\n  }\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "text",\n      "format": "text",\n      "value": "Some text to generate an embedding"\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "base64",\n      "value": "data:image/jpeg;base64,..."\n    }\n  }\n]\n```\n`content` object using the `url` format example (available in Elasticsearch 9.6.0 and later):\n```\n"input": {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/image.jpg"\n    }\n  }\n```\nMultiple items in one `content` object example (available in Elasticsearch 9.5.0 and later):\n```\n"input": [\n  {\n    "content": [\n      {\n        "type": "image",\n        "format": "base64",\n        "value": "data:image/jpeg;base64,..."\n      },\n      {\n        "type": "text",\n        "value": "Some text to create an embedding"\n      }\n    ]\n  }\n]\n```',
        }),
        input_type: z
          .string()
          .meta({
            description:
              'The input data type for the embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\n\nNot all models support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesEmbeddingInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInference: t.procedure
    .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceTaskTypeAll: t.procedure
    .input(z.object({ task_type: InferenceTypesTaskTypeSchema }))
    .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAi21InferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesAi21TaskTypeSchema,
        ai21_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        service: InferenceTypesAi21ServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `ai21`.',
        }),
        service_settings: InferenceTypesAi21ServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `ai21` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAi21Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAlibabacloudInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesAlibabaCloudTaskTypeSchema,
        alibabacloud_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAlibabaCloudServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `alibabacloud-ai-search`.',
        }),
        service_settings: InferenceTypesAlibabaCloudServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `alibabacloud-ai-search` service.',
        }),
        task_settings: InferenceTypesAlibabaCloudTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAlibabaCloudAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAmazonbedrockInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesAmazonBedrockTaskTypeSchema,
        amazonbedrock_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `chat_completion` and `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAmazonBedrockServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `amazonbedrock`.',
        }),
        service_settings: InferenceTypesAmazonBedrockServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `amazonbedrock` service.',
        }),
        task_settings: InferenceTypesAmazonBedrockTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAmazonBedrockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAmazonsagemakerInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeAmazonSageMakerSchema,
        amazonsagemaker_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAmazonSageMakerServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `amazon_sagemaker`.',
        }),
        service_settings: InferenceTypesAmazonSageMakerServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `amazon_sagemaker` service and `service_settings.api` you specified.',
        }),
        task_settings: InferenceTypesAmazonSageMakerTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type and `service_settings.api` you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAmazonSageMakerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAnthropicInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesAnthropicTaskTypeSchema,
        anthropic_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        service: InferenceTypesAnthropicServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `anthropic`.',
        }),
        service_settings: InferenceTypesAnthropicServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `anthropic` service.',
        }),
        task_settings: InferenceTypesAnthropicTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAnthropicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAzureaistudioInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesAzureAiStudioTaskTypeSchema,
        azureaistudio_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAzureAiStudioServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `azureaistudio`.',
        }),
        service_settings: InferenceTypesAzureAiStudioServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `azureaistudio` service.',
        }),
        task_settings: InferenceTypesAzureAiStudioTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAzureAIStudioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeAzureopenaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesAzureOpenAITaskTypeSchema,
        azureopenai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` and `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesAzureOpenAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `azureopenai`.',
        }),
        service_settings: InferenceTypesAzureOpenAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `azureopenai` service.',
        }),
        task_settings: InferenceTypesAzureOpenAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoAzureOpenAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeCohereInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesCohereTaskTypeSchema,
        cohere_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesCohereServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `cohere`.',
        }),
        service_settings: InferenceTypesCohereServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `cohere` service.',
        }),
        task_settings: InferenceTypesCohereTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoCohereSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeContextualaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeContextualAISchema,
        contextualai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        service: InferenceTypesContextualAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `contextualai`.',
        }),
        service_settings: InferenceTypesContextualAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `contextualai` service.',
        }),
        task_settings: InferenceTypesContextualAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoContextualAiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeCustomInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesCustomTaskTypeSchema,
        custom_inference_id: TypesIdSchema,
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesCustomServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `custom`.',
        }),
        service_settings: InferenceTypesCustomServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `custom` service.',
        }),
        task_settings: InferenceTypesCustomTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoCustomSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeDeepseekInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeDeepSeekSchema,
        deepseek_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        service: InferenceTypesDeepSeekServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `deepseek`.',
        }),
        service_settings: InferenceTypesDeepSeekServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model.\nThese settings are specific to the `deepseek` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoDeepSeekSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeElasticsearchInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesElasticsearchTaskTypeSchema,
        elasticsearch_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesElasticsearchServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `elasticsearch`.',
        }),
        service_settings: InferenceTypesElasticsearchServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `elasticsearch` service.',
        }),
        task_settings: InferenceTypesElasticsearchTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoElasticsearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeElserInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesElserTaskTypeSchema,
        elser_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nNote that for ELSER endpoints, the max_chunk_size may not exceed `300`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesElserServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `elser`.',
        }),
        service_settings: InferenceTypesElserServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `elser` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoELSERSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeFireworksaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesFireworksAITaskTypeSchema,
        fireworksai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesFireworksAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `fireworksai`.',
        }),
        service_settings: InferenceTypesFireworksAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `fireworksai` service.',
        }),
        task_settings: InferenceTypesFireworksAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nApplies only to the `completion` or `chat_completion` task types.\nNot applicable to the `text_embedding` task type.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoFireworksAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGoogleaistudioInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesGoogleAiStudioTaskTypeSchema,
        googleaistudio_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesGoogleAiServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `googleaistudio`.',
        }),
        service_settings: InferenceTypesGoogleAiStudioServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `googleaistudio` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoGoogleAIStudioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGooglevertexaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesGoogleVertexAITaskTypeSchema,
        googlevertexai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesGoogleVertexAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `googlevertexai`.',
        }),
        service_settings: InferenceTypesGoogleVertexAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `googlevertexai` service.',
        }),
        task_settings: InferenceTypesGoogleVertexAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoGoogleVertexAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeGroqInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesGroqTaskTypeSchema,
        groq_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        service: InferenceTypesGroqServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `groq`.',
        }),
        service_settings: InferenceTypesGroqServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `groq` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoGroqSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeHuggingfaceInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesHuggingFaceTaskTypeSchema,
        huggingface_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesHuggingFaceServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `hugging_face`.',
        }),
        service_settings: InferenceTypesHuggingFaceServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `hugging_face` service.',
        }),
        task_settings: InferenceTypesHuggingFaceTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoHuggingFaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeJinaaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesJinaAITaskTypeSchema,
        jinaai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `embedding` and text_embedding` task types.\nNot applicable to the `rerank` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesJinaAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `jinaai`.',
        }),
        service_settings: InferenceTypesJinaAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `jinaai` service.',
        }),
        task_settings: InferenceTypesJinaAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoJinaAiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeLlamaInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesLlamaTaskTypeSchema,
        llama_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesLlamaServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `llama`.',
        }),
        service_settings: InferenceTypesLlamaServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `llama` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoLlamaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeMistralInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesMistralTaskTypeSchema,
        mistral_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesMistralServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `mistral`.',
        }),
        service_settings: InferenceTypesMistralServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `mistral` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoMistralSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeNvidiaInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesNvidiaTaskTypeSchema,
        nvidia_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesNvidiaServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `nvidia`.',
        }),
        service_settings: InferenceTypesNvidiaServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `nvidia` service.',
        }),
        task_settings: InferenceTypesNvidiaTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoNvidiaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeOpenaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesOpenAITaskTypeSchema,
        openai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesOpenAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `openai`.',
        }),
        service_settings: InferenceTypesOpenAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `openai` service.',
        }),
        task_settings: InferenceTypesOpenAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoOpenAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeOpenshiftaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesOpenShiftAiTaskTypeSchema,
        openshiftai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesOpenShiftAiServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `openshift_ai`.',
        }),
        service_settings: InferenceTypesOpenShiftAiServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `openshift_ai` service.',
        }),
        task_settings: InferenceTypesOpenShiftAiTaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nApplies only to the `rerank` task type.\nNot applicable to the `text_embedding`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoOpenShiftAiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeVoyageaiInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesVoyageAITaskTypeSchema,
        voyageai_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` task type.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesVoyageAIServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `voyageai`.',
        }),
        service_settings: InferenceTypesVoyageAIServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `voyageai` service.',
        }),
        task_settings: InferenceTypesVoyageAITaskSettingsSchema.meta({
          description:
            'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoVoyageAISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeWatsonxInferenceId: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesWatsonxTaskTypeSchema,
        watsonx_inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion` or `chat_completion` task types.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
          },
        }).exactOptional(),
        service: InferenceTypesWatsonxServiceTypeSchema.meta({
          description:
            'The type of service supported for the specified task type. In this case, `watsonxai`.',
        }),
        service_settings: InferenceTypesWatsonxServiceSettingsSchema.meta({
          description:
            'Settings used to install the inference model. These settings are specific to the `watsonxai` service.',
        }),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoWatsonxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceRerankInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        query: InferenceRerankRerankQuerySchema.meta({
          description:
            'Query input.\nThe query can be specified as a single string, or as an object.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text queries for the `rerank` task. For all other services, the query must be a string.\n\nstring example:\n```\n"query": "some query text"\n```\nobject example:\n```\n"query": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"query": {\n  "type": "image",\n  "format": "url",\n  "value": "https://example.com/image.jpg"\n}\n```',
        }),
        input: InferenceRerankRerankInputSchema.meta({
          description:
            'The documents to rank.\nThe input can be specified as a single string or an array of strings, or as an object or an array of objects.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text inputs for the `rerank` task. For all other services, the input must be a string or an array of strings.\n\nstring example:\n```\n"input": "some document text"\n```\nstring array example:\n```\n"input": ["some document text", "some more document text"]\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject array example:\n```\n"input": [\n  {\n    "type": "text",\n    "format": "text",\n    "value": "some document text"\n  },\n  {\n    "type": "image",\n    "format": "base64",\n    "value": "data:image/jpeg;base64,..."\n  }\n]\n```\nobject array example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"input": [\n  {\n    "type": "image",\n    "format": "url",\n    "value": "https://example.com/image.jpg"\n  }\n]\n```',
        }),
        return_documents: z
          .boolean()
          .meta({ description: 'Include the document text in the response.' })
          .exactOptional(),
        top_n: z
          .number()
          .meta({ description: 'Limit the response to the top N documents.' })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesRerankedInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceSparseEmbeddingInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'Inference input.\nEither a string or an array of strings.' }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesSparseEmbeddingInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceCompletionInferenceIdStream: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({
            description:
              'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
          }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(TypesStreamResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInferenceTextEmbeddingInferenceId: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        input: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'Inference input.\nEither a string or an array of strings.' }),
        input_type: z
          .string()
          .meta({
            description:
              'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          })
          .exactOptional(),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description:
            'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesTextEmbeddingInferenceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceInferenceIdUpdate: t.procedure
    .input(
      z.object({
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
        }).exactOptional(),
        service: z.string().meta({ description: 'The service type' }),
        service_settings: InferenceTypesServiceSettingsSchema.meta({
          description: 'Settings specific to the service',
        }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description: 'Task settings specific to the service and task type',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInferenceTaskTypeInferenceIdUpdate: t.procedure
    .input(
      z.object({
        task_type: InferenceTypesTaskTypeSchema,
        inference_id: TypesIdSchema,
        timeout: TypesDurationSchema.exactOptional(),
        chunking_settings: InferenceTypesInferenceChunkingSettingsSchema.meta({
          description:
            'The chunking configuration object.\nApplies only to the `embedding`, `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
        }).exactOptional(),
        service: z.string().meta({ description: 'The service type' }),
        service_settings: InferenceTypesServiceSettingsSchema.meta({
          description: 'Settings specific to the service',
        }),
        task_settings: InferenceTypesTaskSettingsSchema.meta({
          description: 'Task settings specific to the service and task type',
        }).exactOptional(),
      }),
    )
    .output(InferenceTypesInferenceEndpointInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
