import { os } from '@orpc/server'
import { GetIPSetRequestSchema, GetIPSetResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetIPSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetIPSet',
    description: 'Retrieves the specified <a>IPSet</a>.',
    successDescription: 'Success',
  })
  .input(GetIPSetRequestSchema)
  .output(GetIPSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
