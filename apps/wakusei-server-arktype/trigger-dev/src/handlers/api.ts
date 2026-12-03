import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateBatchRequestSchema,
  CreateBatchResponseSchema,
  EventRequestSchema,
  EventResponseSchema,
  StreamBatchItemsResponseSchema,
} from '../components'

export const postApiV1Events = os
  .route({
    method: 'POST',
    path: '/api/v1/events',
    tags: ['Events'],
    summary: 'Create an event',
    description: 'Send an event to Trigger.dev to trigger job runs through eventTrigger()',
    successDescription: 'Event successfully sent',
  })
  .input(EventRequestSchema)
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Batches = os
  .route({
    method: 'POST',
    path: '/api/v3/batches',
    tags: ['Batches'],
    summary: 'Create a batch (Phase 1)',
    description:
      'Phase 1 of 2-phase batch API. Creates a batch record and optionally blocks the parent run for batchTriggerAndWait.\nAfter creating a batch, stream items via POST /api/v3/batches/{batchId}/items.\n',
    successStatus: 202,
    successDescription: 'Batch successfully created',
  })
  .input(CreateBatchRequestSchema)
  .output(CreateBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3BatchesBatchIdItems = os
  .route({
    method: 'POST',
    path: '/api/v3/batches/{batchId}/items',
    tags: ['Batches'],
    summary: 'Stream batch items (Phase 2)',
    description:
      'Phase 2 of 2-phase batch API. Accepts an NDJSON stream of batch items and enqueues them.\nEach line in the body should be a valid BatchItemNDJSON object.\nThe stream is processed with backpressure - items are enqueued as they arrive.\nThe batch is sealed when the stream completes successfully.\n',
    successDescription: 'Items successfully processed',
  })
  .input(type({ batchId: type('string') }))
  .output(StreamBatchItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
