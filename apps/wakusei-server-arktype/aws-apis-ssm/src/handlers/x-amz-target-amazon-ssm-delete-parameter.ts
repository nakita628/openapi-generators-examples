import { os } from '@orpc/server'
import { DeleteParameterRequestSchema, DeleteParameterResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteParameter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteParameter',
    description:
      'Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    successDescription: 'Success',
  })
  .input(DeleteParameterRequestSchema)
  .output(DeleteParameterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
