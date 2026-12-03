import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(MessageResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
