import { os } from '@orpc/server'
import { GetDevEndpointRequestSchema, GetDevEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetDevEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDevEndpoint',
    description:
      '<p>Retrieves information about a specified development endpoint.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address, and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetDevEndpointRequestSchema)
  .output(GetDevEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
