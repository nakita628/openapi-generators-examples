import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ api_key: ApiKeyParamSchema, query: z.string() }))
  .output(EmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
