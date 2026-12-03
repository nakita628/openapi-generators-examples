import { os } from '@orpc/server'
import {
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729GetWebACLForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
    description: 'Retrieves the <a>WebACL</a> for the specified resource. ',
    successDescription: 'Success',
  })
  .input(GetWebACLForResourceRequestSchema)
  .output(GetWebACLForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
