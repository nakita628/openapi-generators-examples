import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListApplicationDPUSizesOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListApplicationDPUSizes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
    description:
      'Returns the supported DPU sizes for the supported application runtimes (for example, <code>Athena notebook version 1</code>). ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListApplicationDPUSizesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
