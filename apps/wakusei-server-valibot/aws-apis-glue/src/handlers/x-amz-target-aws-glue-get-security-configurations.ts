import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSecurityConfigurationsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetSecurityConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    description: 'Retrieves a list of all security configurations.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(GetSecurityConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
