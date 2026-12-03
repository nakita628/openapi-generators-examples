import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversationModelCreateSchemaSchema, ConversationModelSchemaSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversationsModels: t.procedure.output(z.array(ConversationModelSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConversationsModels: t.procedure
    .input(ConversationModelCreateSchemaSchema)
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(ConversationModelSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsModelsModelId: t.procedure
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
            description:
              'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
          })
          .exactOptional(),
      }),
    )
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
