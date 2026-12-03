import { os } from '@orpc/server'
import {
  DeleteEvaluationResultsRequestSchema,
  DeleteEvaluationResultsResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteEvaluationResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
    description:
      'Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the <a>StartConfigRulesEvaluation</a> API to start evaluating your Amazon Web Services resources against the rule.',
    successDescription: 'Success',
  })
  .input(DeleteEvaluationResultsRequestSchema)
  .output(DeleteEvaluationResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
