import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UntagResource',
    description: 'Removes one or more tags from an Athena resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
