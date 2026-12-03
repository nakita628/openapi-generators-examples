import { os } from '@orpc/server'
import * as v from 'valibot'
import { IamApiKeyCreatedSchema, IamApiKeySchema, OperationSchema } from '../components'

export const getApiKey = os
  .route({
    method: 'GET',
    path: '/api-key',
    tags: ['api-key'],
    summary: 'List API keys',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'api-keys': v.array(IamApiKeySchema) })))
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
    v.object({
      'role-id': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('IAM API Key Role ID'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('IAM API Key Name'),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
