import { os } from '@orpc/server'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from '../components'

export const postEvents202609Send = os
  .route({
    method: 'POST',
    path: '/events/2026-09/send',
    tags: ['Basic'],
    summary: 'Send a custom event occurrence',
    description: 'Send data for a single custom event occurrence.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BehavioralEventHttpCompletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents202609SendBatch = os
  .route({
    method: 'POST',
    path: '/events/2026-09/send/batch',
    tags: ['Batch'],
    summary: 'Send a batch of event occurrences',
    description: 'Send multiple event occurrences at once.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchedBehavioralEventHttpCompletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
