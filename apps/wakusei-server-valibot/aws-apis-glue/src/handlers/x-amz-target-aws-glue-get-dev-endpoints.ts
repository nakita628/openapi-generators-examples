import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDevEndpointsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetDevEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
    description:
      '<p>Retrieves all the development endpoints in this Amazon Web Services account.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(GetDevEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
