import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListApplicationDPUSizesOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListApplicationDPUSizes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
    description:
      'Returns the supported DPU sizes for the supported application runtimes (for example, <code>Athena notebook version 1</code>). ',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListApplicationDPUSizesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
