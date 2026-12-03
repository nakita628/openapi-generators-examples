import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, EmailResponseSchema } from '../components'

export const getEmails = os
  .route({
    method: 'GET',
    path: '/emails',
    tags: ['Emails'],
    summary: 'Email Validation',
    description: 'Query for and validate email addresses.\n',
    successDescription: 'Success',
  })
  .input(type({ api_key: ApiKeyParamSchema, query: type('string') }))
  .output(EmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
