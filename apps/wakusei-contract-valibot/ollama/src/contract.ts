import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BalanceResponseSchema,
  ChatRequestSchema,
  ChatResponseSchema,
  CopyRequestSchema,
  CreateRequestSchema,
  DeleteRequestSchema,
  EmbedRequestSchema,
  EmbedResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  PsResponseSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
  StatusResponseSchema,
  SystemOneRequestSchema,
  SystemOneResponseSchema,
  UsageResponseSchema,
  VersionResponseSchema,
} from './components'

export const contract = {
  postV1Systemone: oc
    .route({
      method: 'POST',
      path: '/v1/systemone',
      summary: 'Answer typed questions',
      description:
        "Answer choice, yes/no, and scoring questions with a System One model, locally or in Ollama's cloud. Requires Ollama v0.35.0 or later, or v0.40.5 or later for cloud models. See the [decision guide](/capabilities/decision) for examples.\n",
      successDescription:
        'Answers and token usage for all questions. Example probabilities and confidence are rounded to four decimal places; results and usage can vary with the model and server configuration.',
    })
    .input(SystemOneRequestSchema)
    .output(SystemOneResponseSchema),
  postApiGenerate: oc
    .route({
      method: 'POST',
      path: '/api/generate',
      summary: 'Generate a response',
      description: 'Generates a response for the provided prompt',
      successDescription: 'Generation responses',
    })
    .input(GenerateRequestSchema)
    .output(GenerateResponseSchema),
  postApiChat: oc
    .route({
      method: 'POST',
      path: '/api/chat',
      summary: 'Generate a chat message',
      description:
        'Generate the next chat message in a conversation between a user and an assistant.',
      successDescription: 'Chat response',
    })
    .input(ChatRequestSchema)
    .output(ChatResponseSchema),
  postApiEmbed: oc
    .route({
      method: 'POST',
      path: '/api/embed',
      summary: 'Generate embeddings',
      description: 'Creates vector embeddings representing the input text',
      successDescription: 'Vector embeddings for the input text',
    })
    .input(EmbedRequestSchema)
    .output(EmbedResponseSchema),
  getApiTags: oc
    .route({
      method: 'GET',
      path: '/api/tags',
      summary: 'List models',
      description: 'Fetch a list of models and their details',
      successDescription: 'List available models',
    })
    .output(ListResponseSchema),
  getApiPs: oc
    .route({
      method: 'GET',
      path: '/api/ps',
      summary: 'List running models',
      description: 'Retrieve a list of models that are currently running',
      successDescription: 'Models currently loaded into memory',
    })
    .output(PsResponseSchema),
  postApiShow: oc
    .route({
      method: 'POST',
      path: '/api/show',
      summary: 'Show model details',
      successDescription: 'Model information',
    })
    .input(ShowRequestSchema)
    .output(ShowResponseSchema),
  postApiCreate: oc
    .route({
      method: 'POST',
      path: '/api/create',
      summary: 'Create a model',
      successDescription: 'Stream of create status updates',
    })
    .input(CreateRequestSchema)
    .output(StatusResponseSchema),
  postApiBlobsDigest: oc
    .route({
      method: 'POST',
      path: '/api/blobs/{digest}',
      summary: 'Push a blob',
      successDescription: 'Blob already exists',
    })
    .input(v.object({ digest: v.string() })),
  postApiCopy: oc
    .route({
      method: 'POST',
      path: '/api/copy',
      summary: 'Copy a model',
      successDescription: 'Model successfully copied',
    })
    .input(CopyRequestSchema)
    .output(StatusResponseSchema),
  postApiPull: oc
    .route({
      method: 'POST',
      path: '/api/pull',
      summary: 'Pull a model',
      successDescription: 'Pull status updates.',
    })
    .input(PullRequestSchema)
    .output(StatusResponseSchema),
  postApiPush: oc
    .route({
      method: 'POST',
      path: '/api/push',
      summary: 'Push a model',
      successDescription: 'Push status updates.',
    })
    .input(PushRequestSchema)
    .output(StatusResponseSchema),
  deleteApiDelete: oc
    .route({
      method: 'DELETE',
      path: '/api/delete',
      summary: 'Delete a model',
      successDescription: 'Model successfully deleted',
    })
    .input(DeleteRequestSchema),
  getApiVersion: oc
    .route({
      method: 'GET',
      path: '/api/version',
      summary: 'Get version',
      description: 'Retrieve the version of the Ollama',
      successDescription: 'Version information',
    })
    .output(VersionResponseSchema),
  getApiUsage: oc
    .route({
      method: 'GET',
      path: '/api/usage',
      summary: 'Cloud usage',
      description: 'Usage statistics for cloud inference, web search, and web fetch.',
      successDescription: 'Usage for the selected range and scope.',
    })
    .input(
      v.object({
        range: v.optional(v.optional(v.picklist(['24h', '7d', '30d']), '7d')),
        scope: v.optional(v.optional(v.picklist(['self', 'team']), 'self')),
        group_by: v.optional(v.literal('model')),
      }),
    )
    .output(UsageResponseSchema),
  getApiBalance: oc
    .route({
      method: 'GET',
      path: '/api/balance',
      summary: 'Balance',
      description: 'Check your remaining usage credits.',
      successDescription: 'Current included and purchased balances.',
    })
    .output(BalanceResponseSchema),
}
