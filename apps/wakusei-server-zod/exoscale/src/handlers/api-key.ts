import { os } from '@orpc/server'
import * as z from 'zod'
import { IamApiKeyCreatedSchema, IamApiKeySchema, OperationSchema } from '../components'

export const getApiKey = os
  .route({
    method: 'GET',
    path: '/api-key',
    tags: ['api-key'],
    summary: 'List API keys',
    successDescription: '200',
  })
  .output(z.object({ 'api-keys': z.array(IamApiKeySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKey = os
  .route({
    method: 'POST',
    path: '/api-key',
    tags: ['api-key'],
    summary: 'Create a new API key',
    successDescription: '200',
  })
  .input(
    z.object({
      'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }),
      name: z.string().min(1).max(255).meta({ description: 'IAM API Key Name' }),
    }),
  )
  .output(IamApiKeyCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeyId = os
  .route({
    method: 'GET',
    path: '/api-key/{id}',
    tags: ['api-key'],
    summary: 'Get API key',
    successDescription: '200',
  })
  .input(z.object({ id: z.string() }))
  .output(IamApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeyId = os
  .route({
    method: 'DELETE',
    path: '/api-key/{id}',
    tags: ['api-key'],
    summary: 'Delete an API key',
    successDescription: '200',
  })
  .input(z.object({ id: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
