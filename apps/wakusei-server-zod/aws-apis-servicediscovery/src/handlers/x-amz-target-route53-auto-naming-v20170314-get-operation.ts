import { os } from '@orpc/server'
import { GetOperationRequestSchema, GetOperationResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314GetOperation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
    description:
      '<p>Gets information about any operation that returns an operation ID in the response, such as a <code>CreateService</code> request.</p> <note> <p>To get a list of operations that match specified criteria, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetOperationRequestSchema)
  .output(GetOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
