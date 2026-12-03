import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiV1CloudPlugin: oc
    .route({
      method: 'GET',
      path: '/api/v1/cloud-plugin',
      summary: 'Evaluate Wolfram Language code',
      successDescription: 'The result of the Wolfram Language evaluation',
    })
    .input(z.object({ input: z.string() })),
  getApiV1LlmApi: oc
    .route({
      method: 'GET',
      path: '/api/v1/llm-api',
      summary: 'Get Wolfram|Alpha results',
      successDescription: 'The result of the Wolfram|Alpha query',
    })
    .input(z.object({ input: z.string() })),
}
