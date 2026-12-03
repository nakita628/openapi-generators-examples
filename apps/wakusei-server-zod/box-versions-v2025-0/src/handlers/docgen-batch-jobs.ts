import { os } from '@orpc/server'
import * as z from 'zod'
import { DocGenJobsSchema } from '../components'

export const getDocgenBatchJobsBatchId = os
  .route({
    method: 'GET',
    path: '/docgen_batch_jobs/{batch_id}',
    tags: ['Box Doc Gen'],
    summary: 'Get Box Doc Gen jobs by batch ID',
    description: 'Lists Box Doc Gen jobs in a batch.',
    successDescription: 'Returns a list of Box Doc Gen jobs in a Box Doc Gen batch.',
  })
  .input(
    z.object({
      batch_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(DocGenJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
