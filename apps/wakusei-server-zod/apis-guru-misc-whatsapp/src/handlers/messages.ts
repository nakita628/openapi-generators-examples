import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageResponseSchema, SendMessageRequestBodySchema } from '../components'

export const postMessages = os
  .route({ method: 'POST', path: '/messages', tags: ['Messages'], summary: 'Send-Message' })
  .input(SendMessageRequestBodySchema)
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMessagesMessageID = os
  .route({
    method: 'PUT',
    path: '/messages/{MessageID}',
    tags: ['Messages'],
    summary: 'Mark-Message-As-Read',
  })
  .input(z.object({ MessageID: z.string(), status: z.string().default('read') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
