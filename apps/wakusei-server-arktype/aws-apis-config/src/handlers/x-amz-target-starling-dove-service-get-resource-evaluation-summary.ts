import { os } from '@orpc/server'
import {
  GetResourceEvaluationSummaryRequestSchema,
  GetResourceEvaluationSummaryResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary',
    description:
      '<p>Returns a summary of resource evaluation for the specified resource evaluation ID from the proactive rules that were run. The results indicate which evaluation context was used to evaluate the rules, which resource details were evaluated, the evaluation mode that was run, and whether the resource details comply with the configuration of the proactive rules. </p> <note> <p>To see additional information about the evaluation result, such as which rule flagged a resource as NON_COMPLIANT, use the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_GetComplianceDetailsByResource.html">GetComplianceDetailsByResource</a> API. For more information, see the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_GetResourceEvaluationSummary.html#API_GetResourceEvaluationSummary_Examples">Examples</a> section.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetResourceEvaluationSummaryRequestSchema)
  .output(GetResourceEvaluationSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
