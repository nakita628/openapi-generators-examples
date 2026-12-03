import { os } from '@orpc/server'
import * as z from 'zod'
import { GetDevEndpointsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetDevEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
    description:
      '<p>Retrieves all the development endpoints in this Amazon Web Services account.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(GetDevEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
