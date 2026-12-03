import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountIdsSchema,
  FunctionArnsSchema,
  GetLambdaFunctionRecommendationsResponseSchema,
  LambdaFunctionRecommendationFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendations: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          functionArns: v.intersect([
            FunctionArnsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
              ),
            ),
          ]),
          accountIds: v.intersect([
            AccountIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
              ),
            ),
          ]),
          filters: v.intersect([
            LambdaFunctionRecommendationFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of objects to specify a filter that returns a more specific list of function recommendations.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(GetLambdaFunctionRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
