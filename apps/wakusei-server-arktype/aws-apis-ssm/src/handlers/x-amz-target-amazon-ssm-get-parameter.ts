import { os } from '@orpc/server'
import { GetParameterRequestSchema, GetParameterResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetParameter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetParameter',
    description:
      '<p>Get information about a single parameter by specifying the parameter name.</p> <note> <p>To get information about more than one parameter at a time, use the <a>GetParameters</a> operation.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetParameterRequestSchema)
  .output(GetParameterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
