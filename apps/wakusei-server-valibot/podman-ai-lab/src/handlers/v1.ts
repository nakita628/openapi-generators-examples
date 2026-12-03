import { os } from '@orpc/server'
import {
  OpenAIChatCompletionRequestSchema,
  OpenAIChatCompletionResponseSchema,
  OpenAIModelListResponseSchema,
} from '../components'

export const getV1Models = os
  .route({
    method: 'GET',
    path: '/v1/models',
    tags: ['openai'],
    summary: 'List the locally available models in the OpenAI API format',
    description:
      'List the models that are available locally, in the OpenAI API format.\nThis is the OpenAI-compatible equivalent of /api/tags: it lists the\nmodels downloaded by the user, whether their inference server is\nrunning or not.\n',
    successDescription: 'The models were successfully fetched',
  })
  .output(OpenAIModelListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChatCompletions = os
  .route({
    method: 'POST',
    path: '/v1/chat/completions',
    tags: ['openai', 'chat', 'generate'],
    summary: 'Create a chat completion in the OpenAI API format',
    description:
      "Create a chat completion for a provided model, in the OpenAI API\nformat. The inference server for the model is created and started if\nnecessary. The request is forwarded as is to the inference server's\nOpenAI endpoint (only the model field is rewritten), so any OpenAI\nchat completion field (tools, tool_choice, temperature, max_tokens,\nstream_options, ...) is passed through, and the inference server\nresponse (including streaming server-sent events) is returned\nunchanged.\n",
    successDescription:
      'The completion was successfully generated. When stream is true the\nresponse is a stream of server-sent events terminated by a\n"data: [DONE]" event\n',
  })
  .input(OpenAIChatCompletionRequestSchema)
  .output(OpenAIChatCompletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
