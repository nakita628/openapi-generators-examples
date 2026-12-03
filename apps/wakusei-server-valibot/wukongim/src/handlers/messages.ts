import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

export const postMessages = os
  .route({
    method: 'POST',
    path: '/messages',
    tags: ['Message'],
    summary: 'Search Messages',
    description: 'Search for multiple messages',
    successDescription: 'Messages found',
  })
  .input(MessagesSearchRequestSchema)
  .output(v.array(MessageResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
