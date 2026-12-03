import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversationModelCreateSchemaSchema, ConversationModelSchemaSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversationsModels: t.procedure.output(v.array(ConversationModelSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConversationsModels: t.procedure
    .input(ConversationModelCreateSchemaSchema)
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(ConversationModelSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsModelsModelId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
