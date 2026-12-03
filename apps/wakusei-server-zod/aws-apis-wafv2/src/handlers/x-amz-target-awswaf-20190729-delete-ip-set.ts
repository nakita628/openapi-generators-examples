import { os } from '@orpc/server'
import { DeleteIPSetRequestSchema, DeleteIPSetResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729DeleteIPSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
    description: 'Deletes the specified <a>IPSet</a>. ',
    successDescription: 'Success',
  })
  .input(DeleteIPSetRequestSchema)
  .output(DeleteIPSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
