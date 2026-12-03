import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV1CloudPlugin = os
  .route({
    method: 'GET',
    path: '/api/v1/cloud-plugin',
    summary: 'Evaluate Wolfram Language code',
    successDescription: 'The result of the Wolfram Language evaluation',
  })
  .input(z.object({ input: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LlmApi = os
  .route({
    method: 'GET',
    path: '/api/v1/llm-api',
    summary: 'Get Wolfram|Alpha results',
    successDescription: 'The result of the Wolfram|Alpha query',
  })
  .input(z.object({ input: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
