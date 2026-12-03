import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(20)
        .exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      reverse: z.stringbool().exactOptional(),
      batchUids: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      uids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      canceledBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StatusSchema),
        )
        .exactOptional(),
      indexUids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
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
  .input(z.object({ batchUid: z.string() }))
  .output(BatchViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
