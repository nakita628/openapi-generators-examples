import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiV1CloudPlugin: oc
    .route({
      method: 'GET',
      path: '/api/v1/cloud-plugin',
      summary: 'Evaluate Wolfram Language code',
      successDescription: 'The result of the Wolfram Language evaluation',
    })
    .input(type({ input: type('string') })),
  getApiV1LlmApi: oc
    .route({
      method: 'GET',
      path: '/api/v1/llm-api',
      summary: 'Get Wolfram|Alpha results',
      successDescription: 'The result of the Wolfram|Alpha query',
    })
    .input(type({ input: type('string') })),
}
