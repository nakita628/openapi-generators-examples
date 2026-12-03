import { os } from '@orpc/server'
import { type } from 'arktype'
import { IamApiKeyCreatedSchema, IamApiKeySchema, OperationSchema } from '../components'

export const getApiKey = os
  .route({
    method: 'GET',
    path: '/api-key',
    tags: ['api-key'],
    summary: 'List API keys',
    successDescription: '200',
  })
  .output(type({ 'api-keys?': type(IamApiKeySchema).array() }))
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
    type({
      'role-id': type('string.uuid').describe('IAM API Key Role ID'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('IAM API Key Name'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
