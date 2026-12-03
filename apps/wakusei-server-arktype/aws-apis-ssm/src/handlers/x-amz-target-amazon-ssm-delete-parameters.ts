import { os } from '@orpc/server'
import { DeleteParametersRequestSchema, DeleteParametersResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteParameters',
    description:
      'Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    successDescription: 'Success',
  })
  .input(DeleteParametersRequestSchema)
  .output(DeleteParametersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
