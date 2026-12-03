import { os } from '@orpc/server'
import { type } from 'arktype'
import { AllBatchesSchema, BatchViewSchema, StatusSchema } from '../components'

export const getBatches = os
  .route({
    method: 'GET',
    path: '/batches',
    tags: ['Batches'],
    summary: 'Get batches',
    description:
      'List all batches, regardless of index. The batch objects are contained in the results array.\nBatches are always returned in descending order of uid. This means that by default, the most recently created batch objects appear first.\nBatch results are paginated and can be filtered with query parameters.',
    successDescription: 'Return the batches',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchUids?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
    }),
  )
  .output(AllBatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchesBatchUid = os
  .route({
    method: 'GET',
    path: '/batches/{batchUid}',
    tags: ['Batches'],
    summary: 'Get one batch',
    description: 'Get a single batch.',
    successDescription: 'Return the batch',
  })
  .input(type({ batchUid: type('string') }))
  .output(BatchViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
