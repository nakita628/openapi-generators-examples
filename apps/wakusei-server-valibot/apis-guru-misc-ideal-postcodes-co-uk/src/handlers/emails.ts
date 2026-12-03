import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ api_key: ApiKeyParamSchema, query: v.string() }))
  .output(EmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
