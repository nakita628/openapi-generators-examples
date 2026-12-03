import { os } from '@orpc/server'
import {
  PutExternalEvaluationRequestSchema,
  PutExternalEvaluationResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServicePutExternalEvaluation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.PutExternalEvaluation',
    description:
      'Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided.',
    successDescription: 'Success',
  })
  .input(PutExternalEvaluationRequestSchema)
  .output(PutExternalEvaluationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
