import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ChatRequestSchema,
  ChatResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  OpenAIChatCompletionRequestSchema,
  OpenAIChatCompletionResponseSchema,
  OpenAIModelListResponseSchema,
  ProcessResponseSchema,
  PullRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
} from './components'

export const contract = {
  getApiVersion: oc
    .route({
      method: 'GET',
      path: '/api/version',
      tags: ['server'],
      summary: 'Return the Podman Desktop AI Lab API server version',
      description: 'Return the Podman Desktop AI Lab API server version',
      successDescription: 'The Podman Desktop AI Lab API server version was successfully fetched',
    })
    .output(type({ version: 'string', '+': 'reject' })),
  getApiTags: oc
    .route({
      method: 'GET',
      path: '/api/tags',
      tags: ['models'],
      summary: 'List models that are available locally',
      description: 'List models that are available locally',
      successDescription: 'The models were successfully fetched',
    })
    .output(ListResponseSchema),
  postApiPull: oc
    .route({
      method: 'POST',
      path: '/api/pull',
      tags: ['models'],
      summary: 'Download a model from the Podman AI Lab Catalog.\n',
      description: 'Download a model from the Podman AI Lab catalog.\n',
      successDescription: 'Model was successfully pulled',
    })
    .input(PullRequestSchema),
  postApiShow: oc
    .route({
      method: 'POST',
      path: '/api/show',
      tags: ['models'],
      summary:
        'Show information about a model including details, modelfile, template, \nparameters, license, and system prompt.\n',
      description:
        'Not implemented, returns an empty object - Show information about a model including details, modelfile, template, \nparameters, license, and system prompt.\n',
      successDescription: "The model's information was successfully fetched",
    })
    .input(ShowRequestSchema)
    .output(ShowResponseSchema),
  postApiGenerate: oc
    .route({
      method: 'POST',
      path: '/api/generate',
      tags: ['generate'],
      summary:
        'Generate a response for a given prompt with a provided model. This is \na streaming endpoint, so there will be a series of responses. The final \nresponse object will include statistics and additional data from the \nrequest.\n',
      description:
        'Generate a response for a given prompt with a provided model. This is \na streaming endpoint, so there will be a series of responses. The \nfinal response object will include statistics and additional data from \nthe request.\n',
      successDescription: 'A response was successfully generated for the prompt',
    })
    .input(GenerateRequestSchema)
    .output(GenerateResponseSchema),
  postApiChat: oc
    .route({
      method: 'POST',
      path: '/api/chat',
      tags: ['chat', 'generate'],
      summary:
        'Generate the next message in a chat with a provided model. This is a \nstreaming endpoint, so there will be a series of responses. Streaming \ncan be disabled using "stream": false. The final response object will \ninclude statistics and additional data from the request.\n',
      description:
        'Generate the next message in a chat with a provided model. This is a \nstreaming endpoint, so there will be a series of responses. Streaming \ncan be disabled using "stream": false. The final response object will \ninclude statistics and additional data from the request.\n',
      successDescription: 'The next message was successfully generated for the chat',
    })
    .input(ChatRequestSchema)
    .output(ChatResponseSchema),
  getApiPs: oc
    .route({
      method: 'GET',
      path: '/api/ps',
      tags: ['models'],
      summary: 'List running models',
      description: 'List running models',
      successDescription: 'The list of running models was successfully fetched',
    })
    .output(ProcessResponseSchema),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['openai'],
      summary: 'List the locally available models in the OpenAI API format',
      description:
        'List the models that are available locally, in the OpenAI API format.\nThis is the OpenAI-compatible equivalent of /api/tags: it lists the\nmodels downloaded by the user, whether their inference server is\nrunning or not.\n',
      successDescription: 'The models were successfully fetched',
    })
    .output(OpenAIModelListResponseSchema),
  postV1ChatCompletions: oc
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
    .output(OpenAIChatCompletionResponseSchema),
}
