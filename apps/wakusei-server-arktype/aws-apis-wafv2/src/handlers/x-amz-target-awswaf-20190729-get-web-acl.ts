import { os } from '@orpc/server'
import { GetWebACLRequestSchema, GetWebACLResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetWebACL = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetWebACL',
    description: 'Retrieves the specified <a>WebACL</a>.',
    successDescription: 'Success',
  })
  .input(GetWebACLRequestSchema)
  .output(GetWebACLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
