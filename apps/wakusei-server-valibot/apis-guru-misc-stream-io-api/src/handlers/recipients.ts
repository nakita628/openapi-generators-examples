import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ payload: v.optional(QueryRecipientsRequestSchema) }))
  .output(QueryRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
