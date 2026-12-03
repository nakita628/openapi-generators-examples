import { os } from '@orpc/server'
import { PutEvaluationsRequestSchema, PutEvaluationsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServicePutEvaluations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
    description:
      'Used by an Lambda function to deliver evaluation results to Config. This action is required in every Lambda function that is invoked by an Config rule.',
    successDescription: 'Success',
  })
  .input(PutEvaluationsRequestSchema)
  .output(PutEvaluationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
