import { os } from '@orpc/server'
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

export const postInferenceChatCompletionInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/chat_completion/{inference_id}',
    tags: ['inference'],
    summary: 'Perform non-streaming chat completion inference on the service',
    description:
      'The chat completion inference API enables rich responses for chat completion tasks.\nIt only works with the `chat_completion` task type.\n\nNOTE: The `chat_completion` task type supports both streaming and non-streaming.\nTo stream the response, use the streaming chat completion API (`POST _inference/chat_completion/{inference_id}/_stream`).\nThe Chat completion inference API provides more comprehensive customization options through more fields and function calling support.\nTo determine whether a given inference service supports this task type, please see the page for that service.\n\nThese services support non-streaming chat completion inference:\n- AI21\n- Azure OpenAI\n- Deepseek\n- Elastic\n- FireworksAI\n- Groq\n- Huggingface\n- IBMWatsonX\n- Llama\n- Mistral\n- NVIDIA\n- OpenAI\n- OpenShiftAI\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceChatCompletionInferenceIdStream = os
  .route({
    method: 'POST',
    path: '/_inference/chat_completion/{inference_id}/_stream',
    tags: ['inference'],
    summary: 'Perform streaming chat completion inference on the service',
    description:
      'The chat completion inference API enables real-time responses for chat completion tasks by delivering answers incrementally, reducing response times during computation.\nIt only works with the `chat_completion` task type.\n\nNOTE: The `chat_completion` task type supports both streaming and non-streaming.\nFor a single, non-streamed response, use the chat completion API (`POST _inference/chat_completion/{inference_id}`).\nThe Chat completion inference API and the Stream inference API differ in their response structure and capabilities.\nThe Chat completion inference API provides more comprehensive customization options through more fields and function calling support.\nTo determine whether a given inference service supports this task type, please see the page for that service.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceCompletionInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/completion/{inference_id}',
    tags: ['inference'],
    summary: 'Perform completion inference on the service',
    description:
      'Get responses for completion tasks.\nThis API works only with the completion task type.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThis API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceDecisionInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/decision/{inference_id}',
    tags: ['inference'],
    summary: 'Perform decision inference on the service',
    description:
      'Answer a set of named questions about an input, such as whether a customer is complaining, which team should handle a request, or how angry a customer is.\nThe questions are defined in the task settings of the inference endpoint, and can be replaced for a single request through `task_settings`.\n\n> info\n> Only the `elastic` service currently supports the `decision` task.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInferenceInferenceId = os
  .route({
    method: 'GET',
    path: '/_inference/{inference_id}',
    tags: ['inference'],
    summary: 'Get an inference endpoint',
    description:
      'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
  .input(z.object({ inference_id: TypesIdSchema }))
  .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/{inference_id}',
    tags: ['inference'],
    summary: 'Perform inference on the service',
    description:
      'This API enables you to use machine learning models to perform specific tasks on data that you provide as an input.\nIt returns a response with the results of the tasks.\nThe inference endpoint you use can perform one specific task that has been defined when the endpoint was created with the create inference API.\n\nFor details about using this API with a service, such as Amazon Bedrock, Anthropic, or HuggingFace, refer to the service-specific documentation.\n\n> info\n> The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{inference_id}',
    tags: ['inference'],
    summary: 'Create an inference endpoint',
    description:
      'IMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Mistral, Azure OpenAI, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThe following integrations are available through the inference API. You can find the available task types next to the integration name:\n* AI21 (`chat_completion`, `completion`)\n* AlibabaCloud AI Search (`completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Amazon Bedrock (`chat_completion`, `completion`, `text_embedding`)\n* Amazon SageMaker (`chat_completion`, `completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Anthropic (`chat_completion`, `completion`)\n* Azure AI Studio (`completion`, `rerank`, `text_embedding`)\n* Azure OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* Cohere (`completion`, `rerank`, `text_embedding`)\n* DeepSeek (`chat_completion`, `completion`)\n* Elasticsearch (`rerank`, `sparse_embedding`, `text_embedding` - this service is for built-in models and models uploaded through Eland)\n* ELSER (`sparse_embedding`)\n* Fireworks AI (`chat_completion`, `completion`, `text_embedding`)\n* Google AI Studio (`completion`, `text_embedding`)\n* Google Vertex AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* Groq (`chat_completion`)\n* Hugging Face (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* JinaAI (`embedding`, `rerank`, `text_embedding`)\n* Llama (`chat_completion`, `completion`, `text_embedding`)\n* Mistral (`chat_completion`, `completion`, `text_embedding`)\n* Nvidia (`chat_completion`, `completion`, `text_embedding`, `rerank`)\n* OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* OpenShift AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* VoyageAI (`rerank`, `text_embedding`)\n* Watsonx (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInferenceInferenceId = os
  .route({
    method: 'DELETE',
    path: '/_inference/{inference_id}',
    tags: ['inference'],
    summary: 'Delete an inference endpoint',
    description:
      'This API requires the manage_inference cluster privilege (the built-in `inference_admin` role grants this privilege).\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
  .input(
    z.object({
      inference_id: TypesIdSchema,
      dry_run: z.stringbool().default(false).exactOptional(),
      force: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(InferenceTypesDeleteInferenceEndpointResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInferenceTaskTypeInferenceId = os
  .route({
    method: 'GET',
    path: '/_inference/{task_type}/{inference_id}',
    tags: ['inference'],
    summary: 'Get an inference endpoint',
    description:
      'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
  .input(z.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }))
  .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceTaskTypeInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/{task_type}/{inference_id}',
    tags: ['inference'],
    summary: 'Perform inference on the service',
    description:
      'This API enables you to use machine learning models to perform specific tasks on data that you provide as an input.\nIt returns a response with the results of the tasks.\nThe inference endpoint you use can perform one specific task that has been defined when the endpoint was created with the create inference API.\n\nFor details about using this API with a service, such as Amazon Bedrock, Anthropic, or HuggingFace, refer to the service-specific documentation.\n\n> info\n> The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{inference_id}',
    tags: ['inference'],
    summary: 'Create an inference endpoint',
    description:
      'IMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Mistral, Azure OpenAI, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThe following integrations are available through the inference API. You can find the available task types next to the integration name:\n* AI21 (`chat_completion`, `completion`)\n* AlibabaCloud AI Search (`completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Amazon Bedrock (`chat_completion`, `completion`, `text_embedding`)\n* Amazon SageMaker (`chat_completion`, `completion`, `rerank`, `sparse_embedding`, `text_embedding`)\n* Anthropic (`chat_completion`, `completion`)\n* Azure AI Studio (`completion`, `rerank`, `text_embedding`)\n* Azure OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* Cohere (`completion`, `rerank`, `text_embedding`)\n* DeepSeek (`chat_completion`, `completion`)\n* Elasticsearch (`rerank`, `sparse_embedding`, `text_embedding` - this service is for built-in models and models uploaded through Eland)\n* ELSER (`sparse_embedding`)\n* Fireworks AI (`chat_completion`, `completion`, `text_embedding`)\n* Google AI Studio (`completion`, `text_embedding`)\n* Google Vertex AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* Groq (`chat_completion`)\n* Hugging Face (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* JinaAI (`embedding`, `rerank`, `text_embedding`)\n* Llama (`chat_completion`, `completion`, `text_embedding`)\n* Mistral (`chat_completion`, `completion`, `text_embedding`)\n* Nvidia (`chat_completion`, `completion`, `text_embedding`, `rerank`)\n* OpenAI (`chat_completion`, `completion`, `text_embedding`)\n* OpenShift AI (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n* VoyageAI (`rerank`, `text_embedding`)\n* Watsonx (`chat_completion`, `completion`, `rerank`, `text_embedding`)\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInferenceTaskTypeInferenceId = os
  .route({
    method: 'DELETE',
    path: '/_inference/{task_type}/{inference_id}',
    tags: ['inference'],
    summary: 'Delete an inference endpoint',
    description:
      'This API requires the manage_inference cluster privilege (the built-in `inference_admin` role grants this privilege).\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
  .input(
    z.object({
      task_type: InferenceTypesTaskTypeSchema,
      inference_id: TypesIdSchema,
      dry_run: z.stringbool().default(false).exactOptional(),
      force: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(InferenceTypesDeleteInferenceEndpointResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInferenceRegionPolicy = os
  .route({
    method: 'GET',
    path: '/_inference/_region_policy',
    tags: ['inference'],
    summary: 'Get the inference region policy',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
  .output(InferenceTypesRegionPolicyDocSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceRegionPolicy = os
  .route({
    method: 'PUT',
    path: '/_inference/_region_policy',
    tags: ['inference'],
    summary: 'Create or update the inference region policy',
    description:
      'The region policy restricts inference to a set of allowed geographic areas or cloud service provider regions.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
  .input(
    z.object({
      force: z.stringbool().default(false).exactOptional(),
      region_policy: InferenceTypesRegionPolicySchema.meta({
        description: 'The region policy configuration.',
      }),
    }),
  )
  .output(InferenceTypesRegionPolicyDocSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInferenceRegionPolicy = os
  .route({
    method: 'DELETE',
    path: '/_inference/_region_policy',
    tags: ['inference'],
    summary: 'Delete the inference region policy',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceDocumentExtractionInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/document_extraction/{inference_id}',
    tags: ['inference'],
    summary: 'Perform document extraction inference on the service',
    description:
      'Extract the content of documents, such as PDFs or images of documents, into a textual format.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceEmbeddingInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/embedding/{inference_id}',
    tags: ['inference'],
    summary: 'Perform dense embedding inference on the service',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInference = os
  .route({
    method: 'GET',
    path: '/_inference',
    tags: ['inference'],
    summary: 'Get an inference endpoint',
    description:
      'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
  .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInferenceTaskTypeAll = os
  .route({
    method: 'GET',
    path: '/_inference/{task_type}/_all',
    tags: ['inference'],
    summary: 'Get an inference endpoint',
    description:
      'This API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege).\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
  .input(z.object({ task_type: InferenceTypesTaskTypeSchema }))
  .output(z.object({ endpoints: z.array(InferenceTypesInferenceEndpointInfoSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAi21InferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{ai21_inference_id}',
    tags: ['inference'],
    summary: 'Create a AI21 inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `ai21` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAlibabacloudInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{alibabacloud_inference_id}',
    tags: ['inference'],
    summary: 'Create an AlibabaCloud AI Search inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `alibabacloud-ai-search` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAmazonbedrockInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{amazonbedrock_inference_id}',
    tags: ['inference'],
    summary: 'Create an Amazon Bedrock inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `amazonbedrock` service.\n\n>info\n> You need to provide the access and secret keys only once, during the inference model creation. The get inference API does not retrieve your access or secret keys. After creating the inference model, you cannot change the associated key pairs. If you want to use a different access and secret key pair, delete the inference model and recreate it with the same name and the updated keys.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAmazonsagemakerInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{amazonsagemaker_inference_id}',
    tags: ['inference'],
    summary: 'Create an Amazon SageMaker inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `amazon_sagemaker` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAnthropicInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{anthropic_inference_id}',
    tags: ['inference'],
    summary: 'Create an Anthropic inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `anthropic` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAzureaistudioInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{azureaistudio_inference_id}',
    tags: ['inference'],
    summary: 'Create an Azure AI studio inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `azureaistudio` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeAzureopenaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{azureopenai_inference_id}',
    tags: ['inference'],
    summary: 'Create an Azure OpenAI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `azureopenai` service.\n\nThe list of chat completion models that you can choose from in your Azure OpenAI deployment include:\n\n* [GPT-4 and GPT-4 Turbo models](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models?tabs=global-standard%2Cstandard-chat-completions#gpt-4-and-gpt-4-turbo-models)\n* [GPT-3.5](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models?tabs=global-standard%2Cstandard-chat-completions#gpt-35)\n\nThe list of embeddings models that you can choose from in your deployment can be found in the [Azure models documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/models?tabs=global-standard%2Cstandard-chat-completions#embeddings).\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeCohereInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{cohere_inference_id}',
    tags: ['inference'],
    summary: 'Create a Cohere inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `cohere` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeContextualaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{contextualai_inference_id}',
    tags: ['inference'],
    summary: 'Create an Contextual AI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `contexualai` service.\n\nTo review the available `rerank` models, refer to <https://docs.contextual.ai/api-reference/rerank/rerank#body-model>.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeCustomInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{custom_inference_id}',
    tags: ['inference'],
    summary: 'Create a custom inference endpoint',
    description:
      'The custom service gives more control over how to interact with external inference services that aren\'t explicitly supported through dedicated integrations.\nThe custom service gives you the ability to define the headers, url, query parameters, request body, and secrets.\nThe custom service supports the template replacement functionality, which enables you to define a template that can be replaced with the value associated with that key.\nTemplates are portions of a string that start with `${` and end with `}`.\nThe parameters `secret_parameters` and `task_settings` are checked for keys for template replacement. Template replacement is supported in the `request`, `headers`, `url`, and `query_parameters`.\nIf the definition (key) is not found for a template, an error message is returned.\nIn case of an endpoint definition like the following:\n```\nPUT _inference/text_embedding/test-text-embedding\n{\n  "service": "custom",\n  "service_settings": {\n     "secret_parameters": {\n          "api_key": "<some api key>"\n     },\n     "url": "...endpoints.huggingface.cloud/v1/embeddings",\n     "headers": {\n         "Authorization": "Bearer ${api_key}",\n         "Content-Type": "application/json"\n     },\n     "request": "{\\"input\\": ${input}}",\n     "response": {\n         "json_parser": {\n             "text_embeddings":"$.data[*].embedding[*]"\n         }\n     }\n  }\n}\n```\nTo replace `${api_key}` the `secret_parameters` and `task_settings` are checked for a key named `api_key`.\n\n> info\n> Templates should not be surrounded by quotes.\n\nPre-defined templates:\n* `${input}` refers to the array of input strings that comes from the `input` field of the subsequent inference requests.\n* `${input_type}` refers to the input type translation values.\n* `${query}` refers to the query field used specifically for reranking tasks.\n* `${top_n}` refers to the `top_n` field available when performing rerank requests.\n* `${return_documents}` refers to the `return_documents` field available when performing rerank requests.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeDeepseekInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{deepseek_inference_id}',
    tags: ['inference'],
    summary: 'Create a DeepSeek inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `deepseek` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeElasticsearchInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{elasticsearch_inference_id}',
    tags: ['inference'],
    summary: 'Create an Elasticsearch inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `elasticsearch` service.\n\n> info\n> Your Elasticsearch deployment contains preconfigured ELSER and E5 inference endpoints, you only need to create the enpoints using the API if you want to customize the settings.\n\nIf you use the ELSER or the E5 model through the `elasticsearch` service, the API request will automatically download and deploy the model if it isn\'t downloaded yet.\n\n> info\n> You might see a 502 bad gateway error in the response when using the Kibana Console. This error usually just reflects a timeout, while the model downloads in the background. You can check the download progress in the Machine Learning UI. If using the Python client, you can set the timeout parameter to a higher value.\n\nAfter creating the endpoint, wait for the model deployment to complete before using it.\nTo verify the deployment status, use the get trained model statistics API.\nLook for `"state": "fully_allocated"` in the response and ensure that the `"allocation_count"` matches the `"target_allocation_count"`.\nAvoid creating multiple endpoints for the same model unless required, as each endpoint consumes significant resources.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeElserInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{elser_inference_id}',
    tags: ['inference'],
    summary: 'Create an ELSER inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `elser` service.\nYou can also deploy ELSER by using the Elasticsearch inference integration.\n\n> info\n> Your Elasticsearch deployment contains a preconfigured ELSER inference endpoint, you only need to create the enpoint using the API if you want to customize the settings.\n\nThe API request will automatically download and deploy the ELSER model if it isn\'t already downloaded.\n\n> info\n> You might see a 502 bad gateway error in the response when using the Kibana Console. This error usually just reflects a timeout, while the model downloads in the background. You can check the download progress in the Machine Learning UI. If using the Python client, you can set the timeout parameter to a higher value.\n\nAfter creating the endpoint, wait for the model deployment to complete before using it.\nTo verify the deployment status, use the get trained model statistics API.\nLook for `"state": "fully_allocated"` in the response and ensure that the `"allocation_count"` matches the `"target_allocation_count"`.\nAvoid creating multiple endpoints for the same model unless required, as each endpoint consumes significant resources.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeFireworksaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{fireworksai_inference_id}',
    tags: ['inference'],
    summary: 'Create a Fireworks AI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `fireworksai` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeGoogleaistudioInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{googleaistudio_inference_id}',
    tags: ['inference'],
    summary: 'Create an Google AI Studio inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `googleaistudio` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeGooglevertexaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{googlevertexai_inference_id}',
    tags: ['inference'],
    summary: 'Create a Google Vertex AI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `googlevertexai` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeGroqInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{groq_inference_id}',
    tags: ['inference'],
    summary: 'Create a Groq inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `groq` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeHuggingfaceInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{huggingface_inference_id}',
    tags: ['inference'],
    summary: 'Create a Hugging Face inference endpoint',
    description:
      "Create an inference endpoint to perform an inference task with the `hugging_face` service.\nSupported tasks include: `text_embedding`, `completion`, and `chat_completion`.\n\nTo configure the endpoint, first visit the Hugging Face Inference Endpoints page and create a new endpoint.\nSelect a model that supports the task you intend to use.\n\nFor Elastic's `text_embedding` task:\nThe selected model must support the `Sentence Embeddings` task. On the new endpoint creation page, select the `Sentence Embeddings` task under the `Advanced Configuration` section.\nAfter the endpoint has initialized, copy the generated endpoint URL.\nRecommended models for `text_embedding` task:\n\n* `all-MiniLM-L6-v2`\n* `all-MiniLM-L12-v2`\n* `all-mpnet-base-v2`\n* `e5-base-v2`\n* `e5-small-v2`\n* `multilingual-e5-base`\n* `multilingual-e5-small`\n\nFor Elastic's `chat_completion` and `completion` tasks:\nThe selected model must support the `Text Generation` task and expose OpenAI API. HuggingFace supports both serverless and dedicated endpoints for `Text Generation`. When creating dedicated endpoint select the `Text Generation` task.\nAfter the endpoint is initialized (for dedicated) or ready (for serverless), ensure it supports the OpenAI API and includes `/v1/chat/completions` part in URL. Then, copy the full endpoint URL for use.\nRecommended models for `chat_completion` and `completion` tasks:\n\n* `Mistral-7B-Instruct-v0.2`\n* `QwQ-32B`\n* `Phi-3-mini-128k-instruct`\n\nFor Elastic's `rerank` task:\nThe selected model must support the `sentence-ranking` task and expose OpenAI API.\nHuggingFace supports only dedicated (not serverless) endpoints for `Rerank` so far.\nAfter the endpoint is initialized, copy the full endpoint URL for use.\nTested models for `rerank` task:\n\n* `bge-reranker-base`\n* `jina-reranker-v1-turbo-en-GGUF`\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeJinaaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{jinaai_inference_id}',
    tags: ['inference'],
    summary: 'Create an JinaAI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `jinaai` service.\n\nTo review the available `rerank` models, refer to <https://jina.ai/reranker>.\nTo review the available `embedding` and `text_embedding` models, refer to <https://jina.ai/embeddings/>.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeLlamaInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{llama_inference_id}',
    tags: ['inference'],
    summary: 'Create a Llama inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `llama` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeMistralInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{mistral_inference_id}',
    tags: ['inference'],
    summary: 'Create a Mistral inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `mistral` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeNvidiaInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{nvidia_inference_id}',
    tags: ['inference'],
    summary: 'Create an Nvidia inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `nvidia` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeOpenaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{openai_inference_id}',
    tags: ['inference'],
    summary: 'Create an OpenAI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `openai` service or `openai` compatible APIs.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeOpenshiftaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{openshiftai_inference_id}',
    tags: ['inference'],
    summary: 'Create an OpenShift AI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `openshift_ai` service.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeVoyageaiInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{voyageai_inference_id}',
    tags: ['inference'],
    summary: 'Create a VoyageAI inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `voyageai` service.\n\nAvoid creating multiple endpoints for the same model unless required, as each endpoint consumes significant resources.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeWatsonxInferenceId = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{watsonx_inference_id}',
    tags: ['inference'],
    summary: 'Create a Watsonx inference endpoint',
    description:
      'Create an inference endpoint to perform an inference task with the `watsonxai` service.\nYou need an IBM Cloud Databases for Elasticsearch deployment to use the `watsonxai` inference service.\nYou can provision one through the IBM catalog, the Cloud Databases CLI plug-in, the Cloud Databases API, or Terraform.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceRerankInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/rerank/{inference_id}',
    tags: ['inference'],
    summary: 'Perform reranking inference on the service',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceSparseEmbeddingInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/sparse_embedding/{inference_id}',
    tags: ['inference'],
    summary: 'Perform sparse embedding inference on the service',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceCompletionInferenceIdStream = os
  .route({
    method: 'POST',
    path: '/_inference/completion/{inference_id}/_stream',
    tags: ['inference'],
    summary: 'Perform streaming completion inference on the service',
    description:
      'Get real-time responses for completion tasks by delivering answers incrementally, reducing response times during computation.\nThis API works only with the completion task type.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face. For built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models. However, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\nThis API requires the `monitor_inference` cluster privilege (the built-in `inference_admin` and `inference_user` roles grant this privilege). You must use a client that supports streaming.\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInferenceTextEmbeddingInferenceId = os
  .route({
    method: 'POST',
    path: '/_inference/text_embedding/{inference_id}',
    tags: ['inference'],
    summary: 'Perform text embedding inference on the service',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceInferenceIdUpdate = os
  .route({
    method: 'PUT',
    path: '/_inference/{inference_id}/_update',
    tags: ['inference'],
    summary: 'Update an inference endpoint',
    description:
      'Modify `task_settings`, secrets (within `service_settings`), or `num_allocations` for an inference endpoint, depending on the specific endpoint service and `task_type`.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInferenceTaskTypeInferenceIdUpdate = os
  .route({
    method: 'PUT',
    path: '/_inference/{task_type}/{inference_id}/_update',
    tags: ['inference'],
    summary: 'Update an inference endpoint',
    description:
      'Modify `task_settings`, secrets (within `service_settings`), or `num_allocations` for an inference endpoint, depending on the specific endpoint service and `task_type`.\n\nIMPORTANT: The inference APIs enable you to use certain services, such as built-in machine learning models (ELSER, E5), models uploaded through Eland, Cohere, OpenAI, Azure, Google AI Studio, Google Vertex AI, Anthropic, Watsonx.ai, or Hugging Face.\nFor built-in models and models uploaded through Eland, the inference APIs offer an alternative way to use and manage trained models.\nHowever, if you do not plan to use the inference APIs to use these models or if you want to use non-NLP models, use the machine learning trained model APIs.\n\n## Required authorization\n\n* Cluster privileges: `manage_inference`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
