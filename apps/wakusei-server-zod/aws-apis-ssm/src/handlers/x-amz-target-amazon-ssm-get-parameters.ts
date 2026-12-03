import { os } from '@orpc/server'
import { GetParametersRequestSchema, GetParametersResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetParameters',
    description:
      '<p>Get information about one or more parameters by specifying multiple parameter names.</p> <note> <p>To get information about a single parameter, you can use the <a>GetParameter</a> operation instead.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetParametersRequestSchema)
  .output(GetParametersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
