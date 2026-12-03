import { oc } from '@orpc/contract'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from './components'

export const contract = {
  postEvents202609Send: oc
    .route({
      method: 'POST',
      path: '/events/2026-09/send',
      tags: ['Basic'],
      summary: 'Send a custom event occurrence',
      description: 'Send data for a single custom event occurrence.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BehavioralEventHttpCompletionRequestSchema),
  postEvents202609SendBatch: oc
    .route({
      method: 'POST',
      path: '/events/2026-09/send/batch',
      tags: ['Batch'],
      summary: 'Send a batch of event occurrences',
      description: 'Send multiple event occurrences at once.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchedBehavioralEventHttpCompletionRequestSchema),
}
