import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConversationModelCreateSchemaSchema, ConversationModelSchemaSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversationsModels: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ConversationModelSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsModels: t.procedure
    .input(Schema.toStandardSchemaV1(ConversationModelCreateSchemaSchema))
    .output(Schema.toStandardSchemaV1(ConversationModelSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConversationModelSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
            }),
          ),
          model_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
            }),
          ),
          api_key: Schema.optionalKey(
            Schema.String.annotate({ description: "The LLM service's API Key" }),
          ),
          history_collection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Typesense collection that stores the historical conversations',
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: "LLM service's account ID (only applicable for Cloudflare)",
            }),
          ),
          system_prompt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The system prompt that contains special instructions to the LLM',
            }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
            }),
          ),
          max_bytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
            }),
          ),
          vllm_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of vLLM service' }),
          ),
          openai_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
            }),
          ),
          openai_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationModelSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConversationModelSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
