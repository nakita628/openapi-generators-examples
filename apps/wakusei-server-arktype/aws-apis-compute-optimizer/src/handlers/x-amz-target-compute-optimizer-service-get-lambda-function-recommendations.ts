import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountIdsSchema,
  FunctionArnsSchema,
  GetLambdaFunctionRecommendationsResponseSchema,
  LambdaFunctionRecommendationFiltersSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
    description:
      '<p>Returns Lambda function recommendations.</p> <p>Compute Optimizer generates recommendations for functions that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'functionArns?': type(FunctionArnsSchema).and(
        type('unknown').describe(
          '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
        ),
      ),
      'accountIds?': type(AccountIdsSchema).and(
        type('unknown').describe(
          '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        ),
      ),
      'filters?': type(LambdaFunctionRecommendationFiltersSchema).and(
        type('unknown').describe(
          'An array of objects to specify a filter that returns a more specific list of function recommendations.',
        ),
      ),
    }),
  )
  .output(GetLambdaFunctionRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
