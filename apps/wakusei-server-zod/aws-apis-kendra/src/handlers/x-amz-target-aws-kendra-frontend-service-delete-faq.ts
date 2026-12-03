import { os } from '@orpc/server'
import { DeleteFaqRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDeleteFaq = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DeleteFaq',
    description: 'Removes an FAQ from an index.',
    successDescription: 'Success',
  })
  .input(DeleteFaqRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
