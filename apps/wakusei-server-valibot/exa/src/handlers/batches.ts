import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchListSchema,
  BatchSchema,
  CreateBatchRequestSchema,
  DeletedBatchSchema,
} from '../components'

export const getBatches = os
  .route({
    method: 'GET',
    path: '/batches',
    tags: ['Batches'],
    summary: 'List batches',
    description: 'List batches for your team, ordered from newest to oldest.',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.description(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.literal('completed'),
          v.description(
            'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
          ),
        ),
      ),
    }),
  )
  .output(BatchListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBatches = os
  .route({
    method: 'POST',
    path: '/batches',
    tags: ['Batches'],
    summary: 'Create a batch',
    description:
      'Create a batch of requests to run asynchronously. Each request is dispatched to its target route and results are made available for download when the batch completes.',
  })
  .input(CreateBatchRequestSchema)
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchesId = os
  .route({
    method: 'GET',
    path: '/batches/{id}',
    tags: ['Batches'],
    summary: 'Get a batch',
    description: 'Retrieve a single batch by ID.',
  })
  .input(
    v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchesId = os
  .route({
    method: 'DELETE',
    path: '/batches/{id}',
    tags: ['Batches'],
    summary: 'Delete a batch',
    description: 'Soft-delete a batch in a terminal status.',
  })
  .input(
    v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
  )
  .output(DeletedBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBatchesIdCancel = os
  .route({
    method: 'POST',
    path: '/batches/{id}/cancel',
    tags: ['Batches'],
    summary: 'Cancel a batch',
    description:
      'Request cancellation of a batch. The batch stops scheduling new requests and drains in-flight work before settling to `cancelled`. Cancelling a batch that is already `cancelling` or `cancelled` is idempotent and returns the batch unchanged. A batch that has already reached a terminal status (`completed` or `expired`) cannot be cancelled and the request fails with a 409.',
  })
  .input(
    v.object({ id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Batch ID.')) }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
