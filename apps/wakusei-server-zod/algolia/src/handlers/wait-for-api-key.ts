import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiKeyOperationSchema, ApiKeySchema, GetApiKeyResponseSchema } from '../components'

export const getWaitForApiKey = os
  .route({
    method: 'GET',
    path: '/waitForApiKey',
    tags: ['search'],
    summary: 'Wait for an API key operation',
    description: 'Waits for an API key to be added, updated, or deleted.',
  })
  .input(
    z.object({
      key: z.string(),
      operation: ApiKeyOperationSchema,
      apiKey: ApiKeySchema.exactOptional(),
    }),
  )
  .output(GetApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
