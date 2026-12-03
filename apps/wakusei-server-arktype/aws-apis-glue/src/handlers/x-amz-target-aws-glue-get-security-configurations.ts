import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSecurityConfigurationsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetSecurityConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    description: 'Retrieves a list of all security configurations.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(GetSecurityConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
