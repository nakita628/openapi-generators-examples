import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ payload: QueryRecipientsRequestSchema.exactOptional() }))
  .output(QueryRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
