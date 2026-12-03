import { os } from '@orpc/server'
import { type } from 'arktype'
import { QueryRecipientsRequestSchema, QueryRecipientsResponseSchema } from '../components'

export const getRecipients = os
  .route({
    method: 'GET',
    path: '/recipients',
    tags: ['Campaigns'],
    summary: 'Query recipients',
    description: 'Query recipients',
    successDescription: 'Successful response',
  })
  .input(type({ 'payload?': QueryRecipientsRequestSchema }))
  .output(QueryRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
