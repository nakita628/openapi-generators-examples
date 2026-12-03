import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1CloudPlugin = os
  .route({
    method: 'GET',
    path: '/api/v1/cloud-plugin',
    summary: 'Evaluate Wolfram Language code',
    successDescription: 'The result of the Wolfram Language evaluation',
  })
  .input(type({ input: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LlmApi = os
  .route({
    method: 'GET',
    path: '/api/v1/llm-api',
    summary: 'Get Wolfram|Alpha results',
    successDescription: 'The result of the Wolfram|Alpha query',
  })
  .input(type({ input: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
