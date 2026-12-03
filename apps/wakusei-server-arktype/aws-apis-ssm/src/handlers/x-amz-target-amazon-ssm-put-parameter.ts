import { os } from '@orpc/server'
import { PutParameterRequestSchema, PutParameterResultSchema } from '../components'

export const postXAmzTargetAmazonSSMPutParameter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.PutParameter',
    description: 'Add a parameter to the system.',
    successDescription: 'Success',
  })
  .input(PutParameterRequestSchema)
  .output(PutParameterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
