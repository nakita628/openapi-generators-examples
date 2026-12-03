import { os } from '@orpc/server'
import { type } from 'arktype'
import { SummarizedTaskViewSchema, SwapIndexesPayloadSchema } from '../components'

export const postSwapIndexes = os
  .route({
    method: 'POST',
    path: '/swap-indexes',
    tags: ['Indexes'],
    summary: 'Swap indexes',
    description:
      'Swap the documents, settings, and task history of two or more indexes. You can only swap indexes in pairs. However, a single request can swap as many index pairs as you wish.\nSwapping indexes is an atomic transaction: either all indexes are successfully swapped, or none are.\nSwapping indexA and indexB will also replace every mention of indexA by indexB and vice-versa in the task history. enqueued tasks are left unmodified.',
    successDescription: 'Task successfully enqueued',
  })
  .input(type(SwapIndexesPayloadSchema).array())
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
