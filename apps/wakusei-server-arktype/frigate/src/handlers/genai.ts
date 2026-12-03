import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenAIProbeBodySchema } from '../components'

export const getGenaiModels = os
  .route({
    method: 'GET',
    path: '/genai/models',
    tags: ['App'],
    summary: 'List available GenAI models',
    description:
      '**Access:** Admin role required.\n\nReturns available models for each configured GenAI provider.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenaiRoles = os
  .route({
    method: 'GET',
    path: '/genai/roles',
    tags: ['App'],
    summary: 'Get the model assigned to each GenAI role',
    description:
      '**Access:** Admin role required.\n\nReturns the selected model and its context size for each configured GenAI role. Reads only what the client saved when it initialized, so the provider is not queried for its model list.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGenaiProbe = os
  .route({
    method: 'POST',
    path: '/genai/probe',
    tags: ['App'],
    summary: 'Probe a GenAI provider without saving config',
    description:
      '**Access:** Admin role required.\n\nBuilds a transient client from the request body and returns its available models. Used to validate provider credentials in the UI before saving the configuration.',
    successDescription: 'Successful Response',
  })
  .input(GenAIProbeBodySchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
