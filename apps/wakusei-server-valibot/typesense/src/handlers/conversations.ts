import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(ConversationModelSchemaSchema))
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
  .input(v.object({ modelId: v.string() }))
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
    v.object({
      modelId: v.string(),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
          ),
        ),
      ),
      model_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the LLM model offered by OpenAI, Cloudflare or vLLM'),
        ),
      ),
      api_key: v.optional(v.pipe(v.string(), v.description("The LLM service's API Key"))),
      history_collection: v.optional(
        v.pipe(
          v.string(),
          v.description('Typesense collection that stores the historical conversations'),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description("LLM service's account ID (only applicable for Cloudflare)"),
        ),
      ),
      system_prompt: v.optional(
        v.pipe(
          v.string(),
          v.description('The system prompt that contains special instructions to the LLM'),
        ),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
          ),
        ),
      ),
      max_bytes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
          ),
        ),
      ),
      vllm_url: v.optional(v.pipe(v.string(), v.description('URL of vLLM service'))),
      openai_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
          ),
        ),
      ),
      openai_path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
          ),
        ),
      ),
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
  .input(v.object({ modelId: v.string() }))
  .output(ConversationModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
