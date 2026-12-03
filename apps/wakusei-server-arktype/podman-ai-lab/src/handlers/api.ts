import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChatRequestSchema,
  ChatResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  ProcessResponseSchema,
  PullRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
} from '../components'

export const getApiVersion = os
  .route({
    method: 'GET',
    path: '/api/version',
    tags: ['server'],
    summary: 'Return the Podman Desktop AI Lab API server version',
    description: 'Return the Podman Desktop AI Lab API server version',
    successDescription: 'The Podman Desktop AI Lab API server version was successfully fetched',
  })
  .output(type({ version: 'string', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({
    method: 'GET',
    path: '/api/tags',
    tags: ['models'],
    summary: 'List models that are available locally',
    description: 'List models that are available locally',
    successDescription: 'The models were successfully fetched',
  })
  .output(ListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPull = os
  .route({
    method: 'POST',
    path: '/api/pull',
    tags: ['models'],
    summary: 'Download a model from the Podman AI Lab Catalog.\n',
    description: 'Download a model from the Podman AI Lab catalog.\n',
    successDescription: 'Model was successfully pulled',
  })
  .input(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiShow = os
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
  .output(ShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGenerate = os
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
  .output(GenerateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiChat = os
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
  .output(ChatResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPs = os
  .route({
    method: 'GET',
    path: '/api/ps',
    tags: ['models'],
    summary: 'List running models',
    description: 'List running models',
    successDescription: 'The list of running models was successfully fetched',
  })
  .output(ProcessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
