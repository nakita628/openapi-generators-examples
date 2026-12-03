import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string').describe('Pagination cursor from a previous response'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1')
        .describe(
          'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
        ),
      'status?': type("'completed'").describe(
        'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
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
    type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Batch ID.'),
    }),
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
    type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Batch ID.'),
    }),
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
    type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Batch ID.'),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
