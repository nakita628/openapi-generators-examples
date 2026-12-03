import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const getSendFeedback = os
  .route({
    method: 'GET',
    path: '/send-feedback',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .input(type({ json: FeedbackSchema }))
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendFeedback = os
  .route({
    method: 'POST',
    path: '/send-feedback',
    tags: ['Internal'],
    successDescription: 'A successful response.',
  })
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
