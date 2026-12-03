import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSecurityConfigurationsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetSecurityConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSecurityConfigurations',
    description: 'Retrieves a list of all security configurations.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(GetSecurityConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
