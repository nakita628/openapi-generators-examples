import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      batch_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(DocGenJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
