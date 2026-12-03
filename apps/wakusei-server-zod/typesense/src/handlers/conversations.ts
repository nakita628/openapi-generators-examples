import { os } from '@orpc/server'
import * as z from 'zod'
import { ConversationModelCreateSchemaSchema, ConversationModelSchemaSchema } from '../components'

export const getConversationsModels = os
  .route({
    method: 'GET',
    path: '/conversations/models',
    tags: ['conversations'],
    summary: 'List all conversation models',
    description: 'Retrieve all conversation models',
    successDescription: 'List of all conversation models',
  })
  .output(z.array(ConversationModelSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsModels = os
  .route({
    method: 'POST',
    path: '/conversations/models',
    tags: ['conversations'],
    summary: 'Create a conversation model',
    description: 'Create a Conversation Model',
    successStatus: 201,
    successDescription: 'Created Conversation Model',
  })
  .input(ConversationModelCreateSchemaSchema)
  .output(ConversationModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsModelsModelId = os
  .route({
    method: 'GET',
    path: '/conversations/models/{modelId}',
    tags: ['conversations'],
    summary: 'Retrieve a conversation model',
    description: 'Retrieve a conversation model',
    successDescription: 'A conversation model',
  })
  .input(z.object({ modelId: z.string() }))
  .output(ConversationModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsModelsModelId = os
  .route({
    method: 'PUT',
    path: '/conversations/models/{modelId}',
    tags: ['conversations'],
    summary: 'Update a conversation model',
    description: 'Update a conversation model',
    successDescription: 'The conversation model was successfully updated',
  })
  .input(
    z.object({
      modelId: z.string(),
      id: z
        .string()
        .meta({
          description:
            'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
        })
        .exactOptional(),
      model_name: z
        .string()
        .meta({ description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM' })
        .exactOptional(),
      api_key: z.string().meta({ description: "The LLM service's API Key" }).exactOptional(),
      history_collection: z
        .string()
        .meta({ description: 'Typesense collection that stores the historical conversations' })
        .exactOptional(),
      account_id: z
        .string()
        .meta({ description: "LLM service's account ID (only applicable for Cloudflare)" })
        .exactOptional(),
      system_prompt: z
        .string()
        .meta({ description: 'The system prompt that contains special instructions to the LLM' })
        .exactOptional(),
      ttl: z
        .int()
        .meta({
          description:
            'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
        })
        .exactOptional(),
      max_bytes: z
        .int()
        .meta({
          description:
            "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
        })
        .exactOptional(),
      vllm_url: z.string().meta({ description: 'URL of vLLM service' }).exactOptional(),
      openai_url: z
        .string()
        .meta({
          description:
            'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
        })
        .exactOptional(),
      openai_path: z
        .string()
        .meta({
          description:
            'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
        })
        .exactOptional(),
    }),
  )
  .output(ConversationModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/conversations/models/{modelId}',
    tags: ['conversations'],
    summary: 'Delete a conversation model',
    description: 'Delete a conversation model',
    successDescription: 'The conversation model was successfully deleted',
  })
  .input(z.object({ modelId: z.string() }))
  .output(ConversationModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
